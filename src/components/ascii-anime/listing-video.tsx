'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

import { FPS, FRAMES } from './listing-frames'

// Listing /success-stories: composited ASCII playback. Each frame is
// pre-baked by /tmp/video-to-ascii.mjs with --lock-time + --lock-cutoff
// so that the TOP rows (the flame) come from the animated source and
// the BOTTOM rows (the hand gripping the torch) come from a single
// "lock" frame. Result: the fire flickers; the hand stays put.
//
// Inherits text-current so the anime picks up the parent hero panel's
// color (Phala lime by default).

export function ListingVideoAnime({ className }: { className?: string }) {
  const [currentFrame, setCurrentFrame] = useState(0)
  const [scale, setScale] = useState(1)
  const [playing, setPlaying] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLPreElement>(null)

  // Pause when out of view.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => setPlaying(entry.isIntersecting),
      { threshold: 0.2 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Frame ticker.
  useEffect(() => {
    if (!playing || FRAMES.length <= 1) return
    let raf = 0
    let lastTime = 0
    const frameDuration = 1000 / FPS
    const animate = (time: number) => {
      if (!lastTime) lastTime = time
      const delta = time - lastTime
      if (delta >= frameDuration) {
        setCurrentFrame((c) => (c + 1) % FRAMES.length)
        lastTime = time - (delta % frameDuration)
      }
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  // Auto-fit: scale the rendered <pre> down if its natural width exceeds
  // the container's available width.
  useEffect(() => {
    const measure = () => {
      const container = containerRef.current
      const content = contentRef.current
      if (!container || !content) return
      const availableWidth = container.clientWidth
      const naturalWidth = content.scrollWidth
      if (
        availableWidth > 0 &&
        naturalWidth > 0 &&
        naturalWidth > availableWidth
      ) {
        setScale(availableWidth / naturalWidth)
      } else {
        setScale(1)
      }
    }
    measure()
    const observer = new ResizeObserver(measure)
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative flex items-center justify-center overflow-hidden text-current',
        className,
      )}
    >
      <div style={{ transform: `scale(${scale})`, transformOrigin: 'center' }}>
        <pre
          ref={contentRef}
          className="m-0 whitespace-pre font-mono text-[7px] leading-[0.9] sm:text-[8px]"
          aria-hidden
        >
          {FRAMES[currentFrame]}
        </pre>
      </div>
    </div>
  )
}
