import { KeyRound } from 'lucide-react'

import { cn } from '@/lib/utils'
import { type IconSize, lucideRestyle, sizeMap } from './lucide-base'

type Props = {
  size?: IconSize | number
  className?: string
  strokeWidth?: number
}

// KMS = Key Management Service. lucide `KeyRound` framed in a sharp square so
// it reads as a keyring / managed identity rather than a single key.
export function KmsIcon({ size, className, strokeWidth }: Props) {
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
      aria-label="KMS"
    >
      <span className="absolute inset-[6%] border border-current" />
      <KeyRound
        {...lucideRestyle}
        strokeWidth={sw}
        className="size-[68%]"
      />
    </span>
  )
}
