import { Handshake, Lock } from 'lucide-react'

import { cn } from '@/lib/utils'
import { type IconSize, lucideRestyle, sizeMap } from './lucide-base'

type Props = {
  size?: IconSize | number
  className?: string
  strokeWidth?: number
}

// RA-TLS handshake. lucide `Handshake` with a `Lock` corner badge — denotes
// the channel is sealed by attestation, not just CA-signed.
export function RaTlsIcon({ size, className, strokeWidth }: Props) {
  const sw = strokeWidth ?? lucideRestyle.strokeWidth
  const explicitPx =
    size !== undefined
      ? typeof size === 'number'
        ? size
        : sizeMap[size]
      : null

  return (
    <span
      className={cn(
        'relative inline-flex items-center justify-center',
        explicitPx === null && 'size-6',
        className,
      )}
      style={
        explicitPx !== null
          ? { width: explicitPx, height: explicitPx }
          : undefined
      }
      aria-label="RA-TLS handshake"
    >
      <Handshake {...lucideRestyle} strokeWidth={sw} className="size-full" />
      <span className="absolute right-[-2px] bottom-[-2px] inline-flex size-1/2 items-center justify-center bg-background">
        <Lock {...lucideRestyle} strokeWidth={sw + 0.25} className="size-[80%]" />
      </span>
    </span>
  )
}
