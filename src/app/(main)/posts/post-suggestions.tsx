import { format } from 'date-fns'
import Link from 'next/link'
import { use } from 'react'
import { FiClock, FiTag } from 'react-icons/fi'

import type { ParsedListPage } from '@/lib/notion-client'

interface PostSuggestionsProps {
  pages: Promise<ParsedListPage[]>
  type: 'recent' | 'related'
  basePath?: string
}

export default function PostSuggestions({
  pages,
  type,
  basePath = '/posts',
}: PostSuggestionsProps) {
  const pagesData = use(pages)

  if (pagesData.length === 0) {
    return null
  }

  const icon = type === 'recent' ? FiClock : FiTag
  const isLearn = basePath === '/learn'
  const contentType = isLearn ? 'Articles' : 'Posts'
  const title =
    type === 'recent' ? `Recent ${contentType}` : `Related ${contentType}`
  const Icon = icon

  return (
    <div className="border border-border bg-background p-5">
      <h3 className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
        <Icon className="size-4" />
        {title}
      </h3>
      <div className="space-y-px border border-border bg-border">
        {pagesData.map((page) => (
          <Link
            href={`${basePath}/${page.slug}`}
            key={page.id}
            className="block bg-background p-4 transition hover:bg-[#c5ff2e]"
          >
            <h4 className="mb-3 line-clamp-2 text-lg leading-tight">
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
