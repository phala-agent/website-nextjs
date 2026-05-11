import { format } from 'date-fns'
import Link from 'next/link'
import { use } from 'react'
import { FiClock, FiTag } from 'react-icons/fi'

import type { ParsedListPage } from '@/lib/notion-client'

interface PostSuggestionsProps {
  pages: Promise<ParsedListPage[]>
  type: 'recent' | 'related'
  basePath?: string
  titles?: {
    recent: string
    related: string
  }
}

export default function PostSuggestions({
  pages,
  type,
  basePath = '/posts',
  titles,
}: PostSuggestionsProps) {
  const pagesData = use(pages)

  if (pagesData.length === 0) {
    return null
  }

  const icon = type === 'recent' ? FiClock : FiTag
  const isLearn = basePath === '/learn'
  const contentType = isLearn ? 'Articles' : 'Posts'
  const title =
    type === 'recent'
      ? (titles?.recent ?? `Recent ${contentType}`)
      : (titles?.related ?? `Related ${contentType}`)
  const Icon = icon

  return (
    <div className="border border-border bg-background p-5 md:p-6">
      <h3 className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
        <Icon className="size-4" />
        {title}
      </h3>
      <div className="space-y-4">
        {pagesData.map((page) => (
          <Link
            href={`${basePath}/${page.slug}`}
            key={page.id}
            className="block border-border border-b pb-4 transition last:border-b-0 last:pb-0 hover:text-muted-foreground"
          >
            <h4 className="mb-3 line-clamp-2 font-[var(--exa-ui)] text-[16px] leading-[1.35]">
              {page.title}
            </h4>
            {page.publishedTime && (
              <p
                className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground"
                suppressHydrationWarning
              >
                {format(new Date(page.publishedTime), 'MMM dd, yyyy')}
              </p>
            )}
          </Link>
        ))}
      </div>
    </div>
  )
}
