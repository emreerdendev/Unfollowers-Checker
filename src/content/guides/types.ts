import type { SelectorTab } from '../../platforms'

export interface GuideSection {
  heading?: string
  paragraphs?: string[]
  /** Rendered as an ordered list. */
  steps?: string[]
  /** Rendered as a bullet list. */
  bullets?: string[]
}

export interface Guide {
  /** Shared across languages so the translations pair up (hreflang). */
  slug: string
  title: string
  description: string
  /** ISO date. */
  published: string
  /** ISO date of the last content change, if any since publishing. */
  updated?: string
  /** The platform page the guide's call to action links to. */
  platform: SelectorTab
  /** A pointer for readers who wanted another platform, shown at the top. */
  seeAlso?: { text: string; platform: SelectorTab; link: string }
  sections: GuideSection[]
}
