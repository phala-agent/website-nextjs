import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { use } from 'react'

import type { ParsedListPage } from '@/lib/notion-client'

interface PostNavigationProps {
  navigation: Promise<{
    beforePages: ParsedListPage[]
    nextPages: ParsedListPage[]
  }>
  basePath?: string
  labels?: {
    previous: string
    next: string
  }
}

function PostNavigation({
  navigation,
  basePath = '/posts',
  labels = { previous: 'Previous', next: 'Next' },
}: PostNavigationProps) {
  const { beforePages, nextPages } = use(navigation)

  const placeholder = <div className="flex-1 p-4 max-sm:hidden" />
  if (beforePages.length === 0 && nextPages.length === 0) {
    return null
  }

  return (
    <nav className="grid gap-px border border-border bg-border sm:grid-cols-2">
      {beforePages.length > 0 ? (
        <Link
          href={`${basePath}/${beforePages[0].slug}`}
          className="space-y-4 bg-background p-5 transition hover:bg-primary md:p-6"
        >
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
            <ArrowLeft size={16} />
            <span>{labels.previous}</span>
          </div>

          <div className="line-clamp-2 font-[var(--exa-ui)] text-[18px] leading-[1.35]">
            {beforePages[0].title}
          </div>
        </Link>
      ) : (
        placeholder
      )}

      {nextPages.length > 0 ? (
        <Link
          href={`${basePath}/${nextPages[0].slug}`}
          className="space-y-4 bg-background p-5 text-right transition hover:bg-primary md:p-6"
        >
          <div className="flex items-center justify-end gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
            <span>{labels.next}</span>
            <ArrowRight size={16} />
          </div>

          <div className="line-clamp-2 font-[var(--exa-ui)] text-[18px] leading-[1.35]">
            {nextPages[0].title}
          </div>
        </Link>
      ) : (
        placeholder
      )}
    </nav>
  )
}

export default PostNavigation
