'use client'

import { RefreshCcw } from 'lucide-react'
import { useState, useTransition } from 'react'

import PostCard from '@/components/post-card'
import { Button } from '@/components/ui/button'
import { useT } from '@/i18n/client'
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
  const translate = useT()
  const [pages, setPages] = useState(initialPages)
  const [cursor, setCursor] = useState(nextCursor)
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  const loadMore = () => {
    setError(null)
    startTransition(async () => {
      try {
        const result = await getLearnArticles({ cursor, tag })
        startTransition(() => {
          setPages((currentPages) => [...currentPages, ...result.pages])
          setCursor(result.next_cursor || '')
        })
      } catch (error) {
        console.error('Failed to load more articles:', error)
        setError(
          translate('content.learn.loadError', 'Could not load more articles. Try again.'),
        )
      }
    })
  }

  return (
    <>
      {pages.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-8 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((page) => (
            <PostCard key={page.id} page={page} basePath="/learn" />
          ))}
        </div>
      ) : (
        <div className="border border-border bg-background p-8">
          <p className="text-center text-muted-foreground">
            {translate('content.learn.emptyTag', 'No articles found for this tag.')}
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
                ? translate('content.learn.loading', 'Loading')
                : translate('content.learn.loadMore', 'Load more')}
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
