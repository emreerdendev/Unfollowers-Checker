import type { Lang } from '../../lib/routes'

/** "13 December 2026" in the page's language (UTC, so it never shifts a day). */
export const formatDate = (lang: Lang, iso: string) =>
  new Intl.DateTimeFormat(lang, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso))
