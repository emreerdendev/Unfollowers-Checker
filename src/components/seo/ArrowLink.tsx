import type { ComponentProps } from 'react'
import { ArrowRight } from 'lucide-react'
import { PageLink } from './PageLink'

/** A text link to another page, with a trailing arrow. */
export const ArrowLink = ({
  children,
  ...link
}: Omit<ComponentProps<typeof PageLink>, 'className'>) => (
  <PageLink
    {...link}
    className="text-brand-400 focus-visible:ring-brand-400 inline-flex items-center gap-1.5 rounded-md px-1 text-sm font-medium underline-offset-2 outline-none hover:underline focus-visible:ring-2"
  >
    {children}
    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
  </PageLink>
)
