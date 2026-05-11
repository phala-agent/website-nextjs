'use client'
import { useState } from 'react'

import TagLink from '@/components/tag-link'
import { Button } from '@/components/ui/button'
import { useLocalizedHref, useT } from '@/i18n/client'

interface Props {
  tags: string[]
  tagCounts?: Record<string, number>
  basePath?: string
}

export default function TagSearch({
  tags,
  tagCounts = {},
  basePath = '/tags',
}: Props) {
  const [isExpanded, setIsExpanded] = useState(false)
  const hrefFor = useLocalizedHref()
  const translate = useT()

  const sortedTags = [...tags].sort((a, b) => {
    const countDiff = (tagCounts[b] || 0) - (tagCounts[a] || 0)
    return countDiff || a.localeCompare(b)
  })

  const displayTags = isExpanded ? sortedTags : sortedTags.slice(0, 14)

  const hasMoreTags = sortedTags.length > displayTags.length

  return (
    <div className="flex w-full flex-col items-start gap-4">
      <div className="flex max-w-[1040px] flex-wrap gap-2.5">
        {displayTags.map((tag) => (
          <div key={tag}>
            <TagLink href={hrefFor(`${basePath}/${encodeURIComponent(tag)}`)}>
              {tag}
              <span className="ml-2 font-mono text-[11px] text-muted-foreground">
                {tagCounts[tag] || 0}
              </span>
            </TagLink>
          </div>
        ))}
      </div>

      {hasMoreTags && (
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className="h-9 rounded-none border-border bg-background px-3 font-mono text-xs uppercase tracking-[.08em] hover:bg-primary hover:text-[#070908]"
        >
          {isExpanded
            ? translate('content.showLess', 'Show Less')
            : translate('content.showAll', 'Show All ({count})').replace(
                '{count}',
                String(sortedTags.length),
              )}
        </Button>
      )}
    </div>
  )
}
