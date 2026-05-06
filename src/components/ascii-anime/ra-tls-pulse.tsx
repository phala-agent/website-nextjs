'use client'

import { useCallback } from 'react'

import { cn } from '@/lib/utils'
import { densityChar, useAsciiAnime } from './ascii-renderer'

// Pulsing sealed channel — concept: two-hop RA-TLS handshake.
// Two solid endpoint blocks (client + server CVMs) with bidirectional
// gaussian pulses traveling between them. Brightness is computed per cell
// from a vertical envelope × the sum of forward/back pulse intensities.

const COLS = 80
const ROWS = 22

const PULSE_SPEED = 0.55 // pulses per second across the channel
const PULSE_WIDTH = 0.085 // gaussian sigma in normalized channel coords

function pulse(x: number, center: number) {
  const d = (x - center) / PULSE_WIDTH
  return Math.exp(-d * d)
}

export function RaTlsPulseAnime({ className }: { className?: string }) {
  const render = useCallback((t: number, cols: number, rows: number) => {
    const midY = (rows - 1) / 2

    const clientX0 = 4
    const clientX1 = 14
    const serverX0 = cols - 15
    const serverX1 = cols - 5
    const boxYTop = midY - 3
    const boxYBot = midY + 3

    // Two pulses moving in opposite directions, looping seamlessly.
    const phase = (t * PULSE_SPEED) % 1

    const lines: string[] = []
    for (let r = 0; r < rows; r++) {
      let line = ''
      for (let c = 0; c < cols; c++) {
        let b = 0

        const inClient =
          c >= clientX0 &&
          c <= clientX1 &&
          r >= boxYTop &&
          r <= boxYBot
        const inServer =
          c >= serverX0 &&
          c <= serverX1 &&
          r >= boxYTop &&
          r <= boxYBot

        if (inClient || inServer) {
          const x0 = inClient ? clientX0 : serverX0
          const x1 = inClient ? clientX1 : serverX1
          const onBorder =
            c === x0 || c === x1 || r === boxYTop || r === boxYBot
          // Subtle interior shimmer, sharp border.
          const shimmer = 0.32 + 0.18 * Math.sin(t * 1.6 + (c + r) * 0.55)
          b = onBorder ? 0.95 : shimmer
        } else if (c > clientX1 + 1 && c < serverX0 - 1) {
          // Channel coordinates: 0 at client edge, 1 at server edge.
          const cs = clientX1 + 2
          const ce = serverX0 - 2
          const x = (c - cs) / (ce - cs)

          // Forward pulse (left → right) and back pulse (right → left).
          const pR = pulse(x, phase)
          const pL = pulse(x, 1 - phase)

          // Vertical gaussian centered on midY: tight beam with soft falloff.
          const dy = (r - midY) / 1.6
          const env = Math.exp(-dy * dy)

          // Add a faint baseline so the channel always reads as "live".
          b = env * (0.18 + 0.95 * (pR + pL))
        }

        line += densityChar(b)
      }
      lines.push(line)
    }
    return lines.join('\n')
  }, [])

  const { frame, ref } = useAsciiAnime(render, COLS, ROWS, 24)

  return (
    <div
      ref={ref}
      className={cn(
        'border border-border bg-card p-5 text-phala-blue-500 sm:p-6 dark:text-primary',
        className,
      )}
    >
      <pre
        className="overflow-hidden whitespace-pre font-mono text-[8px] leading-[1] sm:text-[11px]"
        aria-hidden
      >
        {frame}
      </pre>
      <div className="mt-3 flex items-center gap-1.5 border-border border-t pt-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:text-[11px]">
        <span>ra-tls-pulse · {COLS}×{ROWS} · 24fps</span>
        <span className="ml-auto">density: .:-=+*#%@</span>
      </div>
    </div>
  )
}
