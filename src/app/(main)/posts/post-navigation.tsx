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

  const hasPrevious = beforePages.length > 0
  const hasNext = nextPages.length > 0
  if (!hasPrevious && !hasNext) {
    return null
  }

  return (
    <nav className="flex flex-col gap-4 border-border border-b pb-8 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10">
      {hasPrevious && (
        <Link
          href={`${basePath}/${beforePages[0].slug}`}
          className="group flex min-w-0 items-baseline gap-3"
        >
          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
            <ArrowLeft className="size-3.5 self-center transition group-hover:-translate-x-0.5" />
            {labels.previous}
          </span>
          <span className="truncate text-[15px] transition group-hover:text-muted-foreground">
            {beforePages[0].title}
          </span>
        </Link>
      )}

      {hasNext && (
        <Link
          href={`${basePath}/${nextPages[0].slug}`}
          className="group flex min-w-0 items-baseline gap-3 sm:ml-auto sm:flex-row-reverse"
        >
          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
            {labels.next}
            <ArrowRight className="size-3.5 self-center transition group-hover:translate-x-0.5" />
          </span>
          <span className="truncate text-[15px] transition group-hover:text-muted-foreground">
            {nextPages[0].title}
          </span>
        </Link>
      )}
    </nav>
  )
}

export default PostNavigation
