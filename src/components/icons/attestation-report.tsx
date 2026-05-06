import { FileBadge2 } from 'lucide-react'

import { cn } from '@/lib/utils'
import { type IconSize, lucideRestyle, sizeMap } from './lucide-base'

type Props = {
  size?: IconSize | number
  className?: string
  strokeWidth?: number
}

// Attestation report: signed quote bundle a verifier inspects.
// lucide `FileBadge2` (sealed/badged document) framed in a sharp square so
// it reads as an issued report rather than a generic file.
export function AttestationReportIcon({
  size,
  className,
  strokeWidth,
}: Props) {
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
      aria-label="Attestation report"
    >
      <span className="absolute inset-[6%] border border-current" />
      <FileBadge2
        {...lucideRestyle}
        strokeWidth={sw}
        className="size-[68%]"
      />
    </span>
  )
}
