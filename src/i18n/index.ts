import i18n, { type BackendModule } from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector, {
  type CustomDetector,
} from 'i18next-browser-languagedetector'
import { en, type Translation } from './locales/en'
import { loadSeoContent } from '../content/seo'
import { GUIDE_SLUGS, loadGuides } from '../content/guides'
import { parsePath, toLang } from '../lib/routes'
import { readPendingAuth } from '../lib/pendingAuth'

import { SUPPORTED_LANGUAGES } from './languages'

export { SUPPORTED_LANGUAGES, type LanguageCode } from './languages'

/** English is bundled; the other UI translations load on demand (own chunk). */
const localeLoaders: Record<string, () => Promise<Translation>> = {
  tr: () => import('./locales/tr').then((m) => m.tr),
  de: () => import('./locales/de').then((m) => m.de),
  fr: () => import('./locales/fr').then((m) => m.fr),
  es: () => import('./locales/es').then((m) => m.es),
}

const lazyLocales: BackendModule = {
  type: 'backend',
  init: () => {},
  read: (lng, _ns, callback) => {
    const load = localeLoaders[lng]
    if (!load) return callback(null, {})
    load().then(
      (translation) => callback(null, translation),
      // `true` asks i18next to retry (see maxRetries below).
      (error: Error) => callback(error, true),
    )
  },
}

/**
 * On "/" right after a sign-in, the language the sign-in started in: OAuth
 * providers redirect back to "/", which is otherwise English.
 */
const signInReturn: CustomDetector = {
  name: 'signInReturn',
  lookup: () =>
    window.location.pathname === '/'
      ? (readPendingAuth()?.lang ?? undefined)
      : undefined,
}

// The language used to be remembered in storage; drop what earlier visits
// saved.
try {
  localStorage.removeItem('lang')
} catch {
  // storage unavailable — nothing to drop
}

const detector = new LanguageDetector()
detector.addDetector(signInReturn)

const i18nReady = i18n
  .use(lazyLocales)
  .use(detector)
  .use(initReactI18next)
  .init({
    resources: { en: { translation: en } },
    // Bundled English plus lazily loaded others.
    partialBundledLanguages: true,
    fallbackLng: 'en',
    supportedLngs: SUPPORTED_LANGUAGES.map((l) => l.code),
    interpolation: { escapeValue: false }, // React already escapes
    backend: { maxRetries: 2 },
    // Languages are loaded before they're shown (see loadLanguage), so
    // components never need to suspend.
    react: { useSuspense: false },
    detection: {
      // The URL alone decides: /tr/... is Turkish, an unprefixed URL is
      // English. No switching by browser language or an earlier choice, which
      // would send someone who followed an English link (from search, or one
      // opened in a new tab) to another language's page; Google also advises
      // against it. The one exception is the return from a sign-in.
      order: ['path', 'signInReturn'],
      lookupFromPathIndex: 0,
      caches: [],
    },
  })

/** Page copy and guides for a language (UI strings load via i18next). */
const loadContent = (code: string) => {
  const lang = toLang(code)
  return Promise.all([loadSeoContent(lang), loadGuides(lang)])
}

/**
 * Resolves once the starting language — UI strings, copy, guides — is ready.
 * Rejects if the language in the URL couldn't be loaded: i18next would fall
 * back to English, and the app would then move /fr/… to the English URL and
 * canonical, which search engines read as a redirect.
 */
export const languageReady = i18nReady.then(() => {
  const { lang, explicitLang } = parsePath(
    window.location.pathname,
    GUIDE_SLUGS,
  )
  const resolved = toLang(i18n.resolvedLanguage)
  if (explicitLang && resolved !== lang)
    throw new Error(`Could not load the "${lang}" translation`)
  return loadContent(resolved)
})

/** Switch language after everything it needs has loaded, so nothing flickers. */
export const loadLanguage = async (code: string) => {
  await Promise.all([loadContent(code), i18n.loadLanguages(code)])
  await i18n.changeLanguage(code)
}

// Keep <html lang> in sync for accessibility / SEO.
i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng
})
document.documentElement.lang = i18n.language || 'en'

export default i18n
