'use client'

import Lottie from 'lottie-react'
import { useEffect, useRef, useState } from 'react'

import { InlineCommandButton } from '@/components/product/marketing'

export function CopyCommandButton({
  command,
  label,
  variant = 'default',
}: {
  command: string
  label: string
  variant?: 'default' | 'outline' | 'secondary'
}) {
  return (
    <InlineCommandButton
      command={command}
      label={label.replace(/^\$\s*/, '')}
      variant={variant === 'outline' ? 'outline' : 'solid'}
    />
  )
}

export function FastLottie({
  animationData,
  className,
  speed = 1.6,
  preserveAspectRatio = 'xMidYMid meet',
}: {
  animationData: unknown
  className?: string
  speed?: number
  preserveAspectRatio?: string
}) {
  const lottieRef = useRef<any>(null)

  useEffect(() => {
    lottieRef.current?.setSpeed?.(speed)
  }, [speed])

  return (
    <Lottie
      animationData={animationData}
      className={className}
      loop={true}
      lottieRef={lottieRef}
      rendererSettings={{ preserveAspectRatio }}
    />
  )
}
