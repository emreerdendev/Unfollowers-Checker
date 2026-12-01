import { useTranslation } from 'react-i18next'
import { guidesFor } from '../../content/guides'
import { seoFor } from '../../content/seo'
import { TAB_META } from '../../platforms'
import { TAB_SLUGS, type Lang, type Page } from '../../lib/routes'
import { ArrowLink } from '../seo/ArrowLink'
import { Accordion } from '../ui/Accordion'

interface AboutSectionProps {
  lang: Lang
  page: Extract<Page, { kind: 'home' } | { kind: 'platform' }>
}

/**
 * A collapsed "how it works" under the tool, plus links to the matching FAQ
 * section and the platform's guides. Those live on their own pages.
 */
export const AboutSection = ({ lang, page }: AboutSectionProps) => {
  const { t } = useTranslation()
  const tab = page.kind === 'platform' ? page.tab : null
  const copy = tab ? seoFor(lang).platforms[tab] : seoFor(lang).home
  const guides = guidesFor(lang).filter(({ platform }) => platform === tab)

  return (
    <section className="mt-16 space-y-3">
      {/* Collapsed by default: the tool comes first, the explanation is one
          click away (and still in the page for search engines). */}
      <div className="rounded-card border-border bg-surface overflow-hidden border">
        <Accordion
          headingLevel={2}
          title={
            tab
              ? t('seo.aboutPlatform', { platform: TAB_META[tab].label })
              : t('seo.aboutTitle')
          }
        >
          <div className="space-y-3">
            {copy.intro.map((paragraph) => (
              <p
                key={paragraph}
                className="text-fg-muted text-sm leading-relaxed wrap-break-word"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Accordion>
      </div>
      <div className="flex flex-col items-start gap-2">
        <ArrowLink
          lang={lang}
          page={{ kind: 'faq' }}
          hash={tab ? TAB_SLUGS[tab] : 'general'}
        >
          {t('seo.faqLink')}
        </ArrowLink>
        {guides.map((guide) => (
          <ArrowLink
            key={guide.slug}
            lang={lang}
            page={{ kind: 'guide', slug: guide.slug }}
          >
            {guide.title}
          </ArrowLink>
        ))}
      </div>
    </section>
  )
}
