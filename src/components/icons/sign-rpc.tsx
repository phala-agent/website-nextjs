import { Signature } from 'lucide-react'

import { cn } from '@/lib/utils'
import { type IconSize, lucideRestyle, sizeMap } from './lucide-base'

type Props = {
  size?: IconSize | number
  className?: string
  strokeWidth?: number
}

// Sign-RPC: per-app signing key issuing receipts. lucide `Signature` framed
// in a sharp square so it reads as a stamped receipt rather than a casual
// autograph.
export function SignRpcIcon({ size, className, strokeWidth }: Props) {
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
      aria-label="Sign-RPC"
    >
      <span className="absolute inset-[6%] border border-current" />
      <Signature
        {...lucideRestyle}
        strokeWidth={sw}
        className="size-[68%]"
      />
    </span>
  )
}
