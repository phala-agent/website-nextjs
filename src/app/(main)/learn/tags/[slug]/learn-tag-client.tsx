'use client'

import { RefreshCcw } from 'lucide-react'
import { useState, useTransition } from 'react'

import PostCard from '@/components/post-card'
import { Button } from '@/components/ui/button'
import { getLearnArticles } from '@/lib/actions/learn'
import type { ParsedListPage } from '@/lib/notion-client'
import { cn } from '@/lib/utils'

interface Props {
  tag: string
  initialPages: ParsedListPage[]
  nextCursor: string
}

export default function LearnTagClient({
  tag,
  initialPages,
  nextCursor,
}: Props) {
  const [pages, setPages] = useState(initialPages)
  const [cursor, setCursor] = useState(nextCursor)
  const [isPending, startTransition] = useTransition()

  const loadMore = () => {
    startTransition(async () => {
      try {
        const result = await getLearnArticles({ cursor, tag })
        startTransition(() => {
          setPages([...pages, ...result.pages])
          setCursor(result.next_cursor || '')
        })
      } catch (error) {
        console.error('Failed to load more articles:', error)
      }
    })
  }

  return (
    <>
      {pages.length > 0 ? (
        <div className="grid grid-cols-1 border-border border-t border-l sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((page) => (
            <PostCard key={page.id} page={page} basePath="/learn" />
          ))}
        </div>
      ) : (
        <div className="border border-border bg-background p-8">
          <p className="text-center text-muted-foreground">
            No articles found for this tag.
          </p>
        </div>
      )}
      <div className={cn('flex w-full items-center justify-center pt-10 pb-4')}>
        {cursor ? (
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
            Load more
          </Button>
        ) : null}
      </div>
    </>
  )
}
