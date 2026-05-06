import PartnerCard from './partner-card'
import type { PartnerItem } from './partners-data'

interface PartnersGridProps {
  filteredItems: PartnerItem[]
}

export default function PartnersGrid({ filteredItems }: PartnersGridProps) {
  if (filteredItems.length === 0) {
    return (
      <div className="border border-border bg-card p-10 text-center">
        <p className="text-[16px] text-muted-foreground">
          No partners found for the selected tags.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {filteredItems.map((item) => (
        <PartnerCard key={`${item.name}-${item.url}`} partner={item} />
      ))}
    </div>
  )
}
