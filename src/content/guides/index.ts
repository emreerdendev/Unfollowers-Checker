import type { Lang } from '../../lib/routes'
import type { Guide } from './types'
import { en } from './en'

export type { Guide, GuideSection } from './types'

/** Shared across languages, so translations pair up (hreflang). */
export const GUIDE_SLUGS = [
  'see-who-unfollowed-you-on-instagram',
  'are-instagram-unfollower-apps-safe',
  'bluesky-who-doesnt-follow-you-back',
  'download-your-x-twitter-archive',
  'github-who-doesnt-follow-you-back',
  'instagram-action-blocked',
  'gitlab-who-doesnt-follow-you-back',
  'mastodon-who-doesnt-follow-you-back',
  'unfollower-apps-scripts-or-by-hand',
] as const

export type GuideSlug = (typeof GUIDE_SLUGS)[number]

/** Guides to suggest at the end of each guide. */
const RELATED: Record<GuideSlug, GuideSlug[]> = {
  'see-who-unfollowed-you-on-instagram': [
    'instagram-action-blocked',
    'are-instagram-unfollower-apps-safe',
  ],
  'are-instagram-unfollower-apps-safe': [
    'see-who-unfollowed-you-on-instagram',
    'unfollower-apps-scripts-or-by-hand',
  ],
  'unfollower-apps-scripts-or-by-hand': [
    'are-instagram-unfollower-apps-safe',
    'download-your-x-twitter-archive',
  ],
  'instagram-action-blocked': [
    'see-who-unfollowed-you-on-instagram',
    'are-instagram-unfollower-apps-safe',
  ],
  'bluesky-who-doesnt-follow-you-back': [
    'mastodon-who-doesnt-follow-you-back',
    'download-your-x-twitter-archive',
  ],
  'mastodon-who-doesnt-follow-you-back': [
    'bluesky-who-doesnt-follow-you-back',
    'github-who-doesnt-follow-you-back',
  ],
  'github-who-doesnt-follow-you-back': [
    'gitlab-who-doesnt-follow-you-back',
    'bluesky-who-doesnt-follow-you-back',
  ],
  'gitlab-who-doesnt-follow-you-back': [
    'github-who-doesnt-follow-you-back',
    'mastodon-who-doesnt-follow-you-back',
  ],
  'download-your-x-twitter-archive': [
    'see-who-unfollowed-you-on-instagram',
    'bluesky-who-doesnt-follow-you-back',
  ],
}

/** English ships with the app; other languages load on demand (own chunk). */
const loaders: Record<Exclude<Lang, 'en'>, () => Promise<Guide[]>> = {
  tr: () => import('./tr').then((m) => m.tr),
  de: () => import('./de').then((m) => m.de),
  fr: () => import('./fr').then((m) => m.fr),
  es: () => import('./es').then((m) => m.es),
}

const loaded: Partial<Record<Lang, Guide[]>> = { en }

/** Load a language's guides (no-op once loaded). */
export const loadGuides = async (lang: Lang) => {
  if (lang === 'en' || loaded[lang]) return
  loaded[lang] = await loaders[lang]()
}

/** Guides in a language; English until that language has loaded. */
export const guidesFor = (lang: Lang): Guide[] => loaded[lang] ?? en

export const findGuide = (lang: Lang, slug: string): Guide | undefined =>
  guidesFor(lang).find((guide) => guide.slug === slug)

export const relatedGuides = (lang: Lang, slug: string): Guide[] =>
  (RELATED[slug as GuideSlug] ?? []).flatMap(
    (related) => findGuide(lang, related) ?? [],
  )
