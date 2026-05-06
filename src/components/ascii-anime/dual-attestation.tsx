'use client'

import { useCallback } from 'react'

import { cn } from '@/lib/utils'
import { densityChar, useAsciiAnime } from './ascii-renderer'

// Dual attestation — concept: Intel TDX (CPU) and NVIDIA (GPU) each emit a
// signed quote. Both streams converge at the verifier. Visual: two source
// blocks on the left (top: TDX, bottom: NVIDIA) emit pulses that travel along
// diagonal paths to a verifier block on the right. Pulses are offset 50% so
// the channel always reads as live.

const COLS = 80
const ROWS = 20

// Path density: gaussian beam along the line from `from` to `to`, with a
// pulse envelope at parametric position `pulse`. All geometry computed in
// "visual" coordinates where r is doubled to compensate for char cell aspect
// (chars are ~2× as tall as wide).
function pathDensity(
  c: number,
  r: number,
  from: { x: number; y: number },
  to: { x: number; y: number },
  pulse: number,
) {
  const fx = from.x
  const fy = from.y * 2
  const tx = to.x
  const ty = to.y * 2
  const px = c
  const py = r * 2

  const dx = tx - fx
  const dy = ty - fy
  const lenSq = dx * dx + dy * dy
  if (lenSq < 0.01) return 0

  const t = ((px - fx) * dx + (py - fy) * dy) / lenSq
  if (t < 0 || t > 1) return 0

  const cx = fx + dx * t
  const cy = fy + dy * t
  const dCrossSq = (px - cx) * (px - cx) + (py - cy) * (py - cy)
  const beam = Math.exp(-dCrossSq / 2.2)

  const dPulse = (t - pulse) / 0.07
  const pulseEnv = Math.exp(-dPulse * dPulse)

  return beam * (0.18 + 0.92 * pulseEnv)
}

export function DualAttestationAnime({ className }: { className?: string }) {
  const render = useCallback((t: number, cols: number, rows: number) => {
    const tdxBox = { l: 5, r: 16, t: 3, b: 6 }
    const nvBox = { l: 5, r: 16, t: 13, b: 16 }
    const vBox = { l: cols - 17, r: cols - 5, t: 7, b: 12 }

    const tdxOut = { x: tdxBox.r, y: (tdxBox.t + tdxBox.b) / 2 }
    const nvOut = { x: nvBox.r, y: (nvBox.t + nvBox.b) / 2 }
    const vIn = { x: vBox.l, y: (vBox.t + vBox.b) / 2 }

    const speed = 0.55
    const tdxPulse = (t * speed) % 1
    const nvPulse = ((t * speed) + 0.5) % 1

    const lines: string[] = []
    for (let r = 0; r < rows; r++) {
      let line = ''
      for (let c = 0; c < cols; c++) {
        let b = 0

        if (
          c >= tdxBox.l &&
          c <= tdxBox.r &&
          r >= tdxBox.t &&
          r <= tdxBox.b
        ) {
          const onBorder =
            c === tdxBox.l ||
            c === tdxBox.r ||
            r === tdxBox.t ||
            r === tdxBox.b
          b = onBorder ? 0.95 : 0.42 + 0.15 * Math.sin(t * 1.8 + c * 0.5)
        } else if (
          c >= nvBox.l &&
          c <= nvBox.r &&
          r >= nvBox.t &&
          r <= nvBox.b
        ) {
          const onBorder =
            c === nvBox.l || c === nvBox.r || r === nvBox.t || r === nvBox.b
          b = onBorder ? 0.95 : 0.42 + 0.15 * Math.sin(t * 1.8 + c * 0.5 + 1.2)
        } else if (
          c >= vBox.l &&
          c <= vBox.r &&
          r >= vBox.t &&
          r <= vBox.b
        ) {
          const onBorder =
            c === vBox.l || c === vBox.r || r === vBox.t || r === vBox.b
          // Verifier maintains a steady "verifying" density.
          b = onBorder ? 0.95 : 0.55 + 0.12 * Math.sin(t * 2 + (c + r) * 0.4)
        } else {
          const tdxStream = pathDensity(c, r, tdxOut, vIn, tdxPulse)
          const nvStream = pathDensity(c, r, nvOut, vIn, nvPulse)
          b = Math.max(tdxStream, nvStream)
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
        <span>
          dual-attestation · {COLS}×{ROWS} · 24fps
        </span>
        <span className="ml-auto">density: .:-=+*#%@</span>
      </div>
    </div>
  )
}
