/**
 * The supported languages and their own names. Free of browser globals, so
 * the build-time prerender can import it (the i18n setup in ./index can't).
 */
export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'de', label: 'Deutsch' },
  { code: 'fr', label: 'Français' },
  { code: 'es', label: 'Español' },
  { code: 'tr', label: 'Türkçe' },
] as const

export type LanguageCode = (typeof SUPPORTED_LANGUAGES)[number]['code']
