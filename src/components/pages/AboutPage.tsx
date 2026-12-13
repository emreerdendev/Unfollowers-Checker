import { useTranslation } from 'react-i18next'
import { seoFor } from '../../content/seo'
import { PERSON } from '../../seo/meta'
import type { Lang } from '../../lib/routes'
import { ContentSections } from '../seo/Guides'
import { formatDate } from '../seo/formatDate'
import { GithubIcon } from '../ui/BrandIcons'
import { Breadcrumbs } from './Breadcrumbs'

const REPO_URL = 'https://github.com/emreerdendev/Unfollowers-Checker'

/**
 * What the tool is, how it works on each platform, what it doesn't do and who
 * makes it, in plain sentences, so people (and AI assistants) describe it
 * correctly.
 */
export const AboutPage = ({ lang }: { lang: Lang }) => {
  const { t } = useTranslation()
  const copy = seoFor(lang).about

  return (
    <article className="flex flex-col gap-8 pt-6">
      <div className="space-y-3">
        <Breadcrumbs lang={lang} items={[{ label: copy.heading }]} />
        <h1 className="text-fg text-2xl font-semibold tracking-tight sm:text-3xl">
          {copy.heading}
        </h1>
        <p className="text-fg-muted text-sm">
          <a
            href={PERSON.url}
            target="_blank"
            rel="author noopener noreferrer"
            className="hover:text-fg focus-visible:ring-brand-400 rounded-sm underline-offset-2 outline-none hover:underline focus-visible:ring-2"
          >
            {t('seo.author', { name: PERSON.name })}
          </a>
          {' · '}
          <time dateTime={copy.updated}>
            {t('seo.updated', { date: formatDate(lang, copy.updated) })}
          </time>
        </p>
        <p className="text-fg-muted leading-relaxed">{copy.intro}</p>
      </div>

      <ContentSections sections={copy.sections} />

      <a
        href={REPO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-brand-400 focus-visible:ring-brand-400 inline-flex items-center gap-2 self-start rounded-sm text-sm font-medium underline-offset-2 outline-none hover:underline focus-visible:ring-2"
      >
        <GithubIcon className="h-4 w-4" />
        {t('footer.viewSource')}
      </a>
    </article>
  )
}
