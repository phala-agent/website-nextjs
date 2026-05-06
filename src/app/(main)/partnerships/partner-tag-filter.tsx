'use client'

import { useState } from 'react'

import { cn } from '@/lib/utils'
import { getTagTone } from './partner-theme'

interface PartnerTagFilterProps {
  allTags: string[]
  selectedTags: string[]
  onTagToggle: (tag: string) => void
  onClearAll: () => void
  filteredCount: number
  totalCount: number
}

export default function PartnerTagFilter({
  allTags,
  selectedTags,
  onTagToggle,
  onClearAll,
  filteredCount,
  totalCount,
}: PartnerTagFilterProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const visibleTags = isExpanded ? allTags : allTags.slice(0, 10)
  const hiddenCount = Math.max(allTags.length - visibleTags.length, 0)

  return (
    <div className="border border-border bg-card">
      <div className="flex flex-col gap-3 border-border border-b p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[12px] text-muted-foreground">
          {selectedTags.length > 0
            ? `${filteredCount} of ${totalCount} partners`
            : `${totalCount} partners`}
        </p>
        {selectedTags.length > 0 ? (
          <button
            type="button"
            onClick={onClearAll}
            className="h-9 border border-border px-3 text-[13px] transition hover:border-foreground"
          >
            Clear filters
          </button>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-px bg-border">
        {visibleTags.map((tag) => {
          const tagTone = getTagTone(tag)
          const isSelected = selectedTags.includes(tag)

          return (
            <button
              key={tag}
              type="button"
              onClick={() => onTagToggle(tag)}
              className={cn(
                'h-10 border-r border-border bg-card px-3 font-mono text-[12px] transition',
                isSelected
                  ? 'text-foreground'
                  : 'text-muted-foreground hover:text-foreground',
              )}
              style={
                isSelected
                  ? {
                      backgroundColor: tagTone.background,
                      borderColor: tagTone.border,
                      color: tagTone.text,
                    }
                  : undefined
              }
            >
              {tag}
            </button>
          )
        })}
        {hiddenCount > 0 ? (
          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            className="h-10 bg-card px-3 font-mono text-[12px] text-muted-foreground transition hover:bg-[#f7f8f3] hover:text-foreground"
          >
            +{hiddenCount} tags
          </button>
        ) : isExpanded ? (
          <button
            type="button"
            onClick={() => setIsExpanded(false)}
            className="h-10 bg-card px-3 font-mono text-[12px] text-muted-foreground transition hover:bg-[#f7f8f3] hover:text-foreground"
          >
            Show less
          </button>
        ) : null}
      </div>
    </div>
  )
}
