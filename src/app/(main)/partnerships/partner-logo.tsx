'use client'

import { useState } from 'react'

import { cn } from '@/lib/utils'
import type { PartnerTone } from './partner-theme'

interface PartnerLogoProps {
  name: string
  src?: string
  className?: string
  imageClassName?: string
  tone?: PartnerTone
}

function getInitials(name: string) {
  const parts = name
    .replace(/\.io/gi, '')
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)

  if (parts.length === 0) return name.slice(0, 2).toUpperCase()
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()

  return parts
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export default function PartnerLogo({
  name,
  src,
  className,
  imageClassName,
  tone,
}: PartnerLogoProps) {
  const [failed, setFailed] = useState(!src)
  const fallbackTone = tone ?? {
    background: '#c5ff2e',
    border: '#b6f61e',
    hover: '#f4ffd8',
    text: '#070908',
  }

  return (
    <div
      className={cn(
        'flex min-h-24 items-center justify-center border border-border bg-[#f7f8f3] p-4',
        className,
      )}
    >
      {failed ? (
        <div
          className="flex size-16 items-center justify-center border font-mono text-[22px] leading-none"
          style={{
            backgroundColor: fallbackTone.background,
            borderColor: fallbackTone.border,
            color: fallbackTone.text,
          }}
        >
          {getInitials(name)}
        </div>
      ) : (
        // biome-ignore lint/performance/noImgElement: partner logos are mixed svg/png/external assets.
        <img
          src={src}
          alt={`${name} logo`}
          className={cn(
            'max-h-14 max-w-[190px] object-contain transition group-hover:scale-[1.02]',
            imageClassName,
          )}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
