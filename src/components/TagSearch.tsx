'use client'
import { useState } from 'react'

import TagLink from '@/components/tag-link'
import { Button } from '@/components/ui/button'

interface Props {
  tags: string[]
  priorityTags: string[]
}

export default function TagSearch({ tags, priorityTags }: Props) {
  const [isExpanded, setIsExpanded] = useState(false)

  // Filter priority tags to only include ones that exist in the tags array
  const availablePriorityTags = priorityTags.filter((tag) => tags.includes(tag))

  // Show priority tags by default, all tags when expanded
  const displayTags = isExpanded ? tags : availablePriorityTags

  // Only show expand button if there are more tags than priority tags
  const hasMoreTags = tags.length > availablePriorityTags.length

  return (
    <div className="mt-8 flex w-full flex-col items-center">
      <div className="flex max-w-4xl flex-wrap justify-center gap-3">
        {displayTags.map((tag) => (
          <div key={tag}>
            <TagLink href={`/tags/${tag}`}>{tag}</TagLink>
          </div>
        ))}
      </div>

      {hasMoreTags && (
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-6 rounded-none border-border bg-background font-mono uppercase tracking-[.08em] hover:bg-[#c5ff2e] hover:text-[#070908]"
        >
          {isExpanded ? 'Show Less' : `Show All (${tags.length})`}
        </Button>
      )}
    </div>
  )
}
