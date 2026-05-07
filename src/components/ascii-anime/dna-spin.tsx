'use client'

import { useCallback } from 'react'

import { cn } from '@/lib/utils'
import { useAsciiAnime } from './ascii-renderer'

// Healthcare Research: bigger, denser DNA double helix. Each strand
// renders as a 2-char-wide bead so the spiral shape is unmistakable.
// Background "cell" clusters drift inward and dissolve into base-pair
// connectors. Locks at every other rung pulse to suggest compose-hash
// gating per-rung.

const COLS = 46
const ROWS = 24

export function DnaSpinAnime({ className }: { className?: string }) {
  const render = useCallback((t: number, cols: number, rows: number) => {
    const grid: string[][] = []
    for (let r = 0; r < rows; r++) grid.push(new Array(cols).fill(' '))

    // ===== Background cells — slow drift =====
    // 14 small 2x1 cell clusters drifting right, low contrast so they read
    // as background noise.
    const cellCount = 14
    for (let k = 0; k < cellCount; k++) {
      const x = ((k * 19.7 + t * 5) % (cols + 6)) - 3
      const y = ((k * 13.3) % rows) | 0
      const cx = x | 0
      const cy = y
      // Render as `oo` or `..` depending on phase.
      const phase = ((t * 1.2 + k * 0.8) % 2) | 0
      const ch = phase === 0 ? 'o' : '.'
      for (let dx = 0; dx < 2; dx++) {
        const xx = cx + dx
        if (xx >= 0 && xx < cols && cy >= 0 && cy < rows && grid[cy][xx] === ' ') {
          grid[cy][xx] = ch
        }
      }
    }

    // ===== DNA helix — 2-char wide strands =====
    const cx = cols / 2
    const ampX = cols * 0.3
    const angV = 1.6 // wave density across the height
    const spin = t * 1.3

    // Track strand positions per row for connectors.
    const aPos: number[] = []
    const bPos: number[] = []
    for (let r = 0; r < rows; r++) {
      const v = (r / (rows - 1)) * Math.PI * angV
      const xa = cx + Math.cos(v + spin) * ampX
      const xb = cx + Math.cos(v + spin + Math.PI) * ampX
      aPos.push(xa)
      bPos.push(xb)
    }

    // Draw strands FIRST as 2-char beads (thicker line).
    for (let r = 0; r < rows; r++) {
      const v = (r / (rows - 1)) * Math.PI * angV
      const za = Math.sin(v + spin) // -1 (back) .. 1 (front)
      const zb = Math.sin(v + spin + Math.PI)
      const beadA = za > 0.4 ? '@@' : za > -0.2 ? '##' : za > -0.7 ? '**' : '..'
      const beadB = zb > 0.4 ? '@@' : zb > -0.2 ? '##' : zb > -0.7 ? '**' : '..'
      const ia = Math.round(aPos[r])
      const ib = Math.round(bPos[r])
      writeBead(grid, ia, r, beadA, cols, rows)
      writeBead(grid, ib, r, beadB, cols, rows)
    }

    // Connectors every 2 rows where strands aren't crossed (thicker `==`
    // bridge). Mid-bridge gets a pulsing lock symbol.
    for (let r = 0; r < rows; r += 2) {
      const ia = Math.round(aPos[r])
      const ib = Math.round(bPos[r])
      if (Math.abs(ia - ib) < 4) continue // strands crossing — skip
      const lo = Math.min(ia, ib) + 2
      const hi = Math.max(ia, ib) - 1
      for (let cc = lo; cc <= hi; cc++) {
        if (cc >= 0 && cc < cols && grid[r][cc] === ' ') grid[r][cc] = '='
      }
      // Lock at midpoint, pulses with sin(t).
      const mid = Math.round((ia + ib) / 2)
      const pulse = (Math.sin(t * 2.4 + r * 0.8) + 1) * 0.5
      if (mid >= 0 && mid < cols) {
        grid[r][mid] = pulse > 0.65 ? '+' : '#'
      }
    }

    return grid.map((row) => row.join('')).join('\n')
  }, [])

  const { frame, ref } = useAsciiAnime(render, COLS, ROWS, 24)

  return (
    <div ref={ref} className={cn('text-current', className)}>
      <pre
        className="whitespace-pre font-mono text-[10px] leading-[1] sm:text-[11px]"
        aria-hidden
      >
        {frame}
      </pre>
    </div>
  )
}

function writeBead(
  grid: string[][],
  x: number,
  y: number,
  bead: string,
  cols: number,
  rows: number,
) {
  if (y < 0 || y >= rows) return
  for (let i = 0; i < bead.length; i++) {
    const xx = x + i
    if (xx >= 0 && xx < cols) grid[y][xx] = bead[i]
  }
}
