import { Fingerprint } from 'lucide-react'

import { cn } from '@/lib/utils'
import { type IconSize, lucideRestyle, sizeMap } from './lucide-base'

type Props = {
  size?: IconSize | number
  className?: string
  strokeWidth?: number
}

// Compose-hash: the unique fingerprint of a docker-compose bundle. Lucide
// `Fingerprint` framed in a sharp square so it reads as a registry entry
// rather than biometric ID.
export function ComposeHashIcon({ size, className, strokeWidth }: Props) {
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
      aria-label="Compose hash"
    >
      <span className="absolute inset-[6%] border border-current" />
      <Fingerprint {...lucideRestyle} strokeWidth={sw} className="size-[68%]" />
    </span>
  )
}
