import type { SelectorTab } from '../../platforms'
import type { GuideSection } from '../guides/types'

export interface Faq {
  q: string
  a: string
}

/** Search-facing copy for one page: <head> metadata plus the on-page section. */
export interface PageCopy {
  /** <title>; keep it under ~60 characters. */
  title: string
  /** <meta name="description">; keep it under ~155 characters. */
  description: string
  heading: string
  /** Answer-first paragraphs shown under the tool. */
  intro: string[]
  faq: Faq[]
  /** ISO date this page's copy last changed, if later than the language's. */
  updated?: string
}

export interface SeoContent {
  /** ISO date this language's copy last changed; bump it with the copy. */
  updated: string
  home: PageCopy
  platforms: Record<SelectorTab, PageCopy>
  /** Questions that apply everywhere; the FAQ page's "General" section. */
  general: Faq[]
  guides: { title: string; description: string; heading: string; intro: string }
  faq: {
    title: string
    description: string
    heading: string
    intro: string
    general: string
  }
  /** The About page: what the tool is, how it works, what it doesn't do. */
  about: {
    title: string
    description: string
    heading: string
    intro: string
    /** ISO date the About copy last changed. */
    updated: string
    sections: GuideSection[]
  }
  notFound: { title: string; body: string; backHome: string }
}
