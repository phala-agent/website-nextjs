'use client'

import { useMemo, useState } from 'react'

import PartnerTagFilter from './partner-tag-filter'
import type { PartnerItem } from './partners-data'
import PartnersGrid from './partners-grid'

interface PartnershipsClientProps {
  partnersData: PartnerItem[]
}

const priorityTags = ['AI', 'GPU', 'Data', 'Agent', 'Security', 'Blockchain']

export default function PartnershipsClient({
  partnersData,
}: PartnershipsClientProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const allTags = useMemo(() => {
    const tagSet = new Set<string>()
    partnersData.forEach((item) => {
      item.tags.forEach((tag) => {
        tagSet.add(tag)
      })
    })
    return Array.from(tagSet).sort((a, b) => {
      const aPriority = priorityTags.indexOf(a)
      const bPriority = priorityTags.indexOf(b)
      if (aPriority !== -1 || bPriority !== -1) {
        return (
          (aPriority === -1 ? 999 : aPriority) -
          (bPriority === -1 ? 999 : bPriority)
        )
      }
      return a.localeCompare(b)
    })
  }, [partnersData])

  const filteredItems = useMemo(() => {
    if (selectedTags.length === 0) return partnersData
    return partnersData.filter((item) =>
      selectedTags.some((selectedTag) => item.tags.includes(selectedTag)),
    )
  }, [selectedTags, partnersData])

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    )
  }

  return (
    <div className="grid gap-8">
      <div className="grid gap-5 lg:grid-cols-[320px_1fr] lg:items-center">
        <div>
          <p className="exa-kicker font-mono">Partner directory</p>
          <h2 className="exa-section-title mt-4">
            Filter by the work they make possible.
          </h2>
        </div>
        <PartnerTagFilter
          allTags={allTags}
          selectedTags={selectedTags}
          onTagToggle={handleTagToggle}
          onClearAll={() => setSelectedTags([])}
          filteredCount={filteredItems.length}
          totalCount={partnersData.length}
        />
      </div>

      <PartnersGrid filteredItems={filteredItems} />
    </div>
  )
}
