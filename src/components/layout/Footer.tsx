import { useState, type MouseEvent } from 'react'
import {
  BookOpen,
  CircleHelp,
  Globe,
  ShieldCheck,
  Heart,
  Mail,
  CircleDot,
  History,
  Info,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PrivacyDialog } from './PrivacyDialog'
import { DiscordIcon, GithubIcon } from '../ui/BrandIcons'
import { PageLink } from '../seo/PageLink'
import { PixelLinkStrip, type StripLink } from '../ui/PixelLinkStrip'
import { SUPPORTED_LANGUAGES } from '../../i18n/languages'
import {
  isLang,
  langsFor,
  pathFor,
  toLang,
  type Lang,
  type Page,
} from '../../lib/routes'

const REPO_URL = 'https://github.com/emreerdendev/Unfollowers-Checker'
const ISSUES_URL = 'https://github.com/emreerdendev/Unfollowers-Checker/issues'
const SITE_URL = 'https://emreerden.dev'
const SPONSOR_URL = 'https://github.com/sponsors/emreerdendev'
const CONTACT_EMAIL = 'emreerden@pm.me'
const DISCORD_URL = 'https://discord.gg/2C8pYMVAw5'
/** PSIBS! — Product, Startup, Indie, Build, Software! */
const COMMUNITY_NAME = 'PSIBS!'
const COMMUNITY_FULL_NAME = 'Product, Startup, Indie, Build, Software'
const COFFEE_URL = 'https://www.buymeacoffee.com/emreerdendev'
const COFFEE_BUTTON_IMG =
  'https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png'

/** Separator between items in a row; rows stack on phones, where it's hidden. */
const Dot = () => (
  <span aria-hidden="true" className="text-border hidden sm:inline">
    •
  </span>
)

/**
 * The same page in each language, as plain links. The header's language menu
 * is buttons only, so without this row crawlers would find the other language
 * versions through the sitemap alone. A click switches the language in place,
 * like the menu does; the URL follows.
 */
const LanguageLinks = ({ lang, page }: { lang: Lang; page: Page }) => {
  const { t } = useTranslation()
  const available = langsFor(page)
  if (available.length < 2) return null

  const choose = (event: MouseEvent<HTMLAnchorElement>, code: string) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return
    event.preventDefault()
    // Loaded lazily: the i18n setup needs the browser, and this footer is
    // also rendered at build time. In the app it's already loaded.
    void import('../../i18n').then(({ loadLanguage }) => loadLanguage(code))
  }

  return (
    <nav
      aria-label={t('language.label')}
      className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs sm:gap-x-1"
    >
      {SUPPORTED_LANGUAGES.flatMap(({ code, label }) =>
        isLang(code) && available.includes(code) ? [{ code, label }] : [],
      ).map(({ code, label }, index) => (
        <span key={code} className="inline-flex items-center gap-1">
          {index > 0 && (
            <span aria-hidden="true" className="text-border hidden sm:inline">
              •
            </span>
          )}
          {code === lang ? (
            <span aria-current="page" lang={code} className="text-fg px-1.5">
              {label}
            </span>
          ) : (
            <a
              href={pathFor(code, page) ?? '/'}
              hrefLang={code}
              lang={code}
              onClick={(event) => choose(event, code)}
              className="hover:text-fg focus-visible:ring-brand-400 rounded-sm px-1.5 transition-colors outline-none focus-visible:ring-2"
            >
              {label}
            </a>
          )}
        </span>
      ))}
    </nav>
  )
}

/** `page` is the page being shown, for the language links. */
export const Footer = ({ page }: { page: Page }) => {
  const { t, i18n } = useTranslation()
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const lang = toLang(i18n.resolvedLanguage)

  const linkClass =
    'inline-flex items-center gap-2 rounded-md px-2 py-1 outline-none transition-colors hover:text-fg focus-visible:ring-2 focus-visible:ring-brand-400'

  // The cards (Discord, Support, Buy Me a Coffee) are h-7. The plain text
  // links are only as tall as their text (h-4, tight leading): a taller
  // invisible box would add unseen space, so stacked rows would look
  // unevenly spaced.
  const plainLink =
    'hover:text-fg focus-visible:ring-brand-400 inline-flex h-4 items-center gap-1.5 rounded-sm px-2 leading-none transition-colors outline-none focus-visible:ring-2'
  const card =
    'focus-visible:ring-brand-400 inline-flex h-7 items-center gap-1.5 px-2.5 font-medium transition-colors outline-none focus-visible:ring-2'

  // Grouped: contact, community, sponsorship.
  const authorGroups: StripLink[][] = [
    [
      {
        id: 'site',
        href: SITE_URL,
        rel: 'me author',
        className: plainLink,
        children: (
          <>
            <Globe className="h-4 w-4" aria-hidden="true" />
            emreerden.dev
          </>
        ),
      },
      {
        id: 'mail',
        href: `mailto:${CONTACT_EMAIL}`,
        className: plainLink,
        children: (
          <>
            <Mail className="h-4 w-4" aria-hidden="true" />
            {t('footer.contact', { email: CONTACT_EMAIL })}
          </>
        ),
      },
    ],
    [
      {
        id: 'discord',
        href: DISCORD_URL,
        title: `${t('footer.discord')} — ${COMMUNITY_FULL_NAME}`,
        // The icon keeps wiggling while hovered.
        className: `${card} group rounded-md bg-[#5865F2] text-white hover:bg-[#4752C4]`,
        children: (
          <>
            <DiscordIcon className="group-hover:animate-icon-wiggle h-4 w-4 motion-reduce:animate-none" />
            {COMMUNITY_NAME}
          </>
        ),
      },
    ],
    [
      {
        id: 'sponsor',
        href: SPONSOR_URL,
        // Hover lifts the pill one shade with an opaque colour, never a
        // translucent one: a see-through hover lets the strip show through,
        // so the pill dims and its text loses contrast. The border firms up
        // and the heart gives one beat (scale) instead.
        className: `${card} group rounded-full border border-emerald-600/35 bg-emerald-50 text-emerald-800 hover:border-emerald-600/70 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950 dark:text-emerald-400 dark:hover:border-emerald-400/60 dark:hover:bg-emerald-900`,
        children: (
          <>
            <Heart
              className="h-4 w-4 fill-current transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none"
              aria-hidden="true"
            />
            {t('footer.sponsor')}
          </>
        ),
      },
      {
        id: 'coffee',
        href: COFFEE_URL,
        className:
          'focus-visible:ring-brand-400 inline-flex h-7 rounded-md transition-transform duration-200 outline-none hover:scale-105 focus-visible:ring-2 motion-reduce:transition-none motion-reduce:hover:scale-100',
        children: (
          <img
            src={COFFEE_BUTTON_IMG}
            alt="Buy Me a Coffee"
            width={217}
            height={60}
            loading="lazy"
            decoding="async"
            className="h-7 w-auto"
          />
        ),
      },
    ],
  ]

  const rowClass =
    'flex flex-col items-center justify-center gap-x-2 gap-y-2 sm:flex-row sm:flex-wrap'

  return (
    <footer className="text-fg-muted text-sm">
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <div className="rounded-card border-border bg-surface/40 flex flex-col items-center gap-4 border px-4 py-6 sm:px-8">
          {/* Privacy, the legal fine print and the project's own links. */}
          <nav
            aria-label={t('footer.siteLinks')}
            className="flex flex-col items-center gap-1.5"
          >
            <div className={rowClass}>
              <button
                onClick={() => setPrivacyOpen(true)}
                className={`cursor-pointer ${linkClass}`}
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t('footer.privacy')}</span>
              </button>

              <Dot />
              <PageLink
                lang={lang}
                page={{ kind: 'about' }}
                className={linkClass}
              >
                <Info className="h-4 w-4" aria-hidden="true" />
                <span>{t('footer.about')}</span>
              </PageLink>

              <Dot />
              <PageLink
                lang={lang}
                page={{ kind: 'faq' }}
                className={linkClass}
              >
                <CircleHelp className="h-4 w-4" aria-hidden="true" />
                <span>{t('nav.faq')}</span>
              </PageLink>

              <Dot />
              <PageLink
                lang={lang}
                page={{ kind: 'guides' }}
                className={linkClass}
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>{t('footer.guides')}</span>
              </PageLink>
              <Dot />
              <PageLink
                lang={lang}
                page={{ kind: 'changelog' }}
                className={linkClass}
              >
                <History className="h-4 w-4" aria-hidden="true" />
                <span>{t('nav.changelog')}</span>
              </PageLink>
            </div>

            <p className="text-fg-muted max-w-md text-center text-xs">
              {t('footer.disclaimer')}
            </p>

            <div className={`mt-1 ${rowClass}`}>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-brand-400 ${linkClass}`}
              >
                <GithubIcon className="h-4 w-4" />
                <span>{t('footer.viewSource')}</span>
              </a>

              <Dot />

              <a
                href={ISSUES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                <CircleDot className="h-4 w-4" aria-hidden="true" />
                <span>{t('footer.reportIssue')}</span>
              </a>
            </div>
          </nav>

          <LanguageLinks lang={lang} page={page} />
        </div>
      </div>

      {/* The author strip: full width on a faint, twinkling pixel grid. */}
      <PixelLinkStrip
        groups={authorGroups}
        label={t('footer.authorLabel')}
        className="border-border border-y"
        separatorClassName="text-border"
      />

      <PrivacyDialog open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </footer>
  )
}
