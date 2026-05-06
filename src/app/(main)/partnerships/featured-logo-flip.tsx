'use client'

import { useEffect, useMemo, useState } from 'react'

import PartnerLogo from './partner-logo'
import { getPartnerTone } from './partner-theme'
import type { PartnerItem } from './partners-data'

interface FeaturedLogoFlipProps {
  partners: PartnerItem[]
}

const visibleLogoCount = 4

export default function FeaturedLogoFlip({ partners }: FeaturedLogoFlipProps) {
  const [page, setPage] = useState(0)
  const pageCount = Math.max(1, Math.ceil(partners.length / visibleLogoCount))

  useEffect(() => {
    if (partners.length <= visibleLogoCount) return

    const timer = window.setInterval(() => {
      setPage((current) => (current + 1) % pageCount)
    }, 3200)

    return () => window.clearInterval(timer)
  }, [pageCount, partners.length])

  const visiblePartners = useMemo(
    () => {
      if (partners.length === 0) return []

      return Array.from({ length: visibleLogoCount }, (_, slot) => {
        const index = (page * visibleLogoCount + slot) % partners.length
        return partners[index]
      })
    },
    [page, partners],
  )

  if (visiblePartners.length === 0) return null

  return (
    <div className="grid grid-cols-2 gap-px border border-border bg-border">
      {visiblePartners.map((partner, slot) => (
        <a
          key={`${page}-${slot}-${partner.name}`}
          href={partner.url}
          target="_blank"
          rel="noopener noreferrer"
          className="partner-logo-flip-cell group block bg-card"
        >
          <div
            className="partner-logo-flip-panel h-full"
            style={{ animationDelay: `${slot * 70}ms` }}
          >
            <PartnerLogo
              name={partner.name}
              src={partner.icon}
              tone={getPartnerTone(partner.tags)}
              className="h-[138px] min-h-0 border-0 bg-transparent p-5 sm:h-[150px] lg:h-[164px]"
              imageClassName="max-h-12 max-w-[170px]"
            />
          </div>
        </a>
      ))}

      <style jsx>{`
        .partner-logo-flip-cell {
          perspective: 900px;
        }

        .partner-logo-flip-panel {
          transform-origin: 50% 50%;
          transform-style: preserve-3d;
          animation: partner-logo-flip 720ms cubic-bezier(0.2, 0.8, 0.2, 1)
            both;
        }

        @keyframes partner-logo-flip {
          0% {
            opacity: 0.18;
            transform: rotateY(-72deg) translateY(8px) scale(0.98);
          }
          58% {
            opacity: 1;
            transform: rotateY(7deg) translateY(0) scale(1);
          }
          100% {
            opacity: 1;
            transform: rotateY(0deg) translateY(0) scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .partner-logo-flip-panel {
            animation: none;
          }
        }
      `}</style>
    </div>
  )
}
