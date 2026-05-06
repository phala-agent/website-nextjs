'use client'

// Performance-optimized Lottie wrapper. Only plays when visible in viewport;
// pauses when scrolled out. Reuses lottie-react with intersection-observer
// gating. Mirrors the redpill-web LazyLottie implementation.

import { useEffect, useRef, useState } from 'react'
import Lottie, { type LottieRefCurrentProps } from 'lottie-react'

interface LazyLottieProps {
  animationData: object
  loop?: boolean
  className?: string
  playOnlyWhenVisible?: boolean
  threshold?: number
  rootMargin?: string
}

export function LazyLottie({
  animationData,
  loop = true,
  className,
  playOnlyWhenVisible = true,
  threshold = 0.1,
  rootMargin = '100px',
}: LazyLottieProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const lottieRef = useRef<LottieRefCurrentProps>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!playOnlyWhenVisible || !containerRef.current) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        setIsVisible(entry.isIntersecting)
      },
      { threshold, rootMargin },
    )

    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [playOnlyWhenVisible, threshold, rootMargin])

  useEffect(() => {
    if (!lottieRef.current) return
    if (isVisible) lottieRef.current.play()
    else lottieRef.current.pause()
  }, [isVisible])

  return (
    <div ref={containerRef} className="size-full">
      <Lottie
        lottieRef={lottieRef}
        animationData={animationData}
        loop={loop}
        className={className}
        autoplay={isVisible}
        rendererSettings={{
          preserveAspectRatio: 'xMidYMid meet',
          progressiveLoad: true,
        }}
      />
    </div>
  )
}
