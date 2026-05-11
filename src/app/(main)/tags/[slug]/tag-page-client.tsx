'use client'

import { RefreshCcw } from 'lucide-react'
import { useState } from 'react'

import PostCard from '@/components/post-card'
import { Button } from '@/components/ui/button'
import { useT } from '@/i18n/client'
import type { ParsedListPage } from '@/lib/notion-client'
import { cn } from '@/lib/utils'

interface Props {
  tag: string
  initialPages: ParsedListPage[]
  initialCursor: string | null
}

export default function TagPageClient({
  tag,
  initialPages,
  initialCursor,
}: Props) {
  const translate = useT()
  const [pages, setPages] = useState(initialPages)
  const [cursor, setCursor] = useState(initialCursor)
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadMore = async () => {
    if (isPending || !cursor) return
    setIsPending(true)
    setError(null)
    try {
      const res = await fetch(
        `/api/posts/tag/${encodeURIComponent(tag)}/${encodeURIComponent(cursor)}`,
      )
      if (!res.ok) {
        const result = await res.json().catch(() => null)
        throw new Error(result?.error || 'Failed to fetch')
      }
      const result = await res.json()
      setPages((currentPages) => [...currentPages, ...result.pages])
      setCursor(result.nextCursor || null)
    } catch (error) {
      console.error('Failed to load more posts:', error)
      setError(translate('content.blog.loadError', 'Could not load more posts. Try again.'))
    } finally {
      setIsPending(false)
    }
  }

  return (
    <>
      {pages.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-8 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((page) => (
            <PostCard key={page.id} page={page} />
          ))}
        </div>
      ) : (
        <div className="border border-border bg-background p-8">
          <p className="text-center text-muted-foreground">
            {translate('content.blog.emptyTag', 'No posts found for this tag.')}
          </p>
        </div>
      )}
      <div className={cn('flex w-full items-center justify-center pt-10 pb-4')}>
        {cursor ? (
          <div className="flex flex-col items-center gap-3">
            <Button
              variant="outline"
              className={cn(
                'rounded-none border-border bg-background font-mono uppercase tracking-[.08em] hover:bg-primary hover:text-[#070908]',
                isPending ? 'opacity-75' : null,
              )}
              onClick={loadMore}
              disabled={isPending}
            >
              <RefreshCcw
                className={cn('h-5 w-5', isPending ? 'animate-spin' : '')}
              />
              {isPending
                ? translate('content.blog.loading', 'Loading')
                : translate('content.blog.loadMore', 'Load more')}
            </Button>
            {error && (
              <p className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
                {error}
              </p>
            )}
          </div>
        ) : null}
      </div>
    </>
  )
}
