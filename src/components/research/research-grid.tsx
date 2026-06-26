'use client'

import { useMemo, useState } from 'react'

import {
  type ResearchCategory,
  type ResearchPaper,
  researchCategories,
} from '@/data/research-papers'
import { type Locale, localizeHref } from '@/i18n/config'
import { cn } from '@/lib/utils'
import { PaperCard } from './paper-card'

interface ResearchGridProps {
  papers: ResearchPaper[]
  /** Active locale, used to build locale-aware detail hrefs. */
  locale: Locale
  /** Localized label for the "All" filter. */
  allLabel?: string
}

type Filter = 'All' | ResearchCategory

export function ResearchGrid({
  papers,
  locale,
  allLabel = 'All',
}: ResearchGridProps) {
  const [filter, setFilter] = useState<Filter>('All')

  const filters: Filter[] = useMemo(() => {
    const present = researchCategories.filter((c) =>
      papers.some((p) => p.category === c),
    )
    return ['All', ...present]
  }, [papers])

  const visible = useMemo(
    () =>
      filter === 'All' ? papers : papers.filter((p) => p.category === filter),
    [papers, filter],
  )

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {filters.map((f) => {
          const count =
            f === 'All'
              ? papers.length
              : papers.filter((p) => p.category === f).length
          const active = filter === f
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                'inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[.08em] transition',
                active
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-card text-muted-foreground hover:border-foreground/40 hover:text-foreground',
              )}
            >
              {f === 'All' ? allLabel : f}
              <span
                className={cn(
                  'tabular-nums',
                  active ? 'text-background/60' : 'text-muted-foreground/60',
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {visible.map((paper, i) => (
          <PaperCard
            key={paper.slug}
            paper={paper}
            priority={i < 3}
            href={localizeHref(`/research/${paper.slug}`, locale)}
          />
        ))}
      </div>
    </div>
  )
}
