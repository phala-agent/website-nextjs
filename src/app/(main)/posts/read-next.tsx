import { use } from 'react'

import PostCard from '@/components/post-card'
import type { ParsedListPage } from '@/lib/notion-client'

interface ReadNextProps {
  similarPages: Promise<ParsedListPage[]>
  recentPages: Promise<ParsedListPage[]>
  basePath?: string
  title?: string
}

export default function ReadNext({
  similarPages,
  recentPages,
  basePath = '/posts',
  title = 'Read Next',
}: ReadNextProps) {
  const similar = use(similarPages)
  const recent = use(recentPages)

  // Related posts first, backfilled with recent ones, deduped, capped at 3.
  const seen = new Set<string>()
  const pages = [...similar, ...recent]
    .filter((page) => {
      if (seen.has(page.id)) {
        return false
      }
      seen.add(page.id)
      return true
    })
    .slice(0, 3)

  if (pages.length === 0) {
    return null
  }

  return (
    <div>
      <h3 className="mb-6 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
        {title}
      </h3>
      <div className="grid grid-cols-1 gap-x-8 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((page) => (
          <PostCard
            key={page.id}
            page={page}
            basePath={basePath}
            prefetch={false}
          />
        ))}
      </div>
    </div>
  )
}
