'use client'

import { useEffect, useRef, useState } from 'react'

// Light→dark density ramp matching ascii-studio's "terminal" preset.
// Add more chars for smoother gradients; fewer for chunkier silhouettes.
export const RAMP = ' .:-=+*#%@'

export function densityChar(brightness: number, ramp = RAMP) {
  const b = Math.min(1, Math.max(0, brightness))
  const idx = Math.min(ramp.length - 1, Math.floor(b * ramp.length))
  return ramp[idx]
}

// Drives a video-style ASCII animation. Calls `render(t, cols, rows)` each
// tick at the target FPS and stores the resulting frame string in state.
// Pauses when the host element scrolls out of view.
export function useAsciiAnime(
  render: (t: number, cols: number, rows: number) => string,
  cols = 80,
  rows = 24,
  fps = 24,
) {
  const ref = useRef<HTMLDivElement>(null)
  const [frame, setFrame] = useState(() => render(0, cols, rows))
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => setPlaying(entry.isIntersecting),
      { threshold: 0.2 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    let raf = 0
    let lastTick = 0
    const interval = 1000 / fps
    const start = performance.now()
    const tick = (now: number) => {
      if (now - lastTick >= interval) {
        lastTick = now
        setFrame(render((now - start) / 1000, cols, rows))
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, render, cols, rows, fps])

  return { frame, ref }
}
