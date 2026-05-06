import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { CSSProperties } from 'react'

import PartnerLogo from './partner-logo'
import { getPartnerTone, getTagTone } from './partner-theme'
import type { PartnerItem } from './partners-data'

interface PartnerCardProps {
  partner: PartnerItem
}

export default function PartnerCard({ partner }: PartnerCardProps) {
  const mainHref = partner.post || partner.url
  const isExternal = mainHref.startsWith('http')
  const partnerTone = getPartnerTone(partner.tags)

  return (
    <article
      className="group relative grid min-h-[260px] bg-card p-5 transition hover:bg-[var(--partner-hover)]"
      style={
        {
          '--partner-accent': partnerTone.accent,
          '--partner-hover': partnerTone.hover,
        } as CSSProperties
      }
    >
      <span
        className="absolute top-0 left-5 h-1 w-16"
        style={{ backgroundColor: 'var(--partner-accent)' }}
      />
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap gap-1">
          {partner.tags.slice(0, 3).map((tag) => {
            const tagTone = getTagTone(tag)

            return (
              <span
                key={tag}
                className="border px-2 py-1 font-mono text-[11px]"
                style={{
                  backgroundColor: tagTone.background,
                  borderColor: tagTone.border,
                  color: tagTone.text,
                }}
              >
                {tag}
              </span>
            )
          })}
        </div>
        <Link
          href={partner.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${partner.name}`}
          className="flex size-8 shrink-0 items-center justify-center border border-border transition group-hover:border-foreground group-hover:bg-[var(--partner-accent)]"
        >
          <ArrowUpRight className="size-4" />
        </Link>
      </div>

      <Link
        href={mainHref}
        {...(isExternal
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
        className="my-7 block"
      >
        <PartnerLogo
          name={partner.name}
          src={partner.icon}
          tone={partnerTone}
        />
      </Link>

      <div className="mt-auto border-border border-t pt-4">
        <h3 className="text-[24px] leading-tight">{partner.name}</h3>
        {partner.description ? (
          <p className="mt-3 line-clamp-2 text-[14px] leading-6 text-muted-foreground">
            {partner.description}
          </p>
        ) : null}
      </div>
    </article>
  )
}
