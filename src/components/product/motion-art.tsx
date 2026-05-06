'use client'

import Lottie from 'lottie-react'
import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

type MotionArtProps = {
  animationData: object
  title?: string
  caption?: string
  children?: ReactNode
  className?: string
}

export function MotionArt({
  animationData,
  title,
  caption,
  children,
  className,
}: MotionArtProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-[2px] border bg-background shadow-none',
        className,
      )}
    >
      {(title || caption) && (
        <div className="border-b px-4 py-3">
          {title ? (
            <p className="font-display text-sm font-semibold">{title}</p>
          ) : null}
          {caption ? (
            <p className="mt-1 text-muted-foreground text-xs">{caption}</p>
          ) : null}
        </div>
      )}
      <div className="relative min-h-[260px]">
        <Lottie
          animationData={animationData}
          loop={true}
          className="h-full min-h-[260px] w-full"
        />
        {children ? (
          <div className="absolute right-3 bottom-3 left-3">{children}</div>
        ) : null}
      </div>
    </div>
  )
}
