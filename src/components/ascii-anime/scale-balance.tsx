'use client'

import { useCallback } from 'react'

import { cn } from '@/lib/utils'
import { useAsciiAnime } from './ascii-renderer'

// Legal AI: balance scales drawn as ONE rigid beam tilting around the
// pivot — left endpoint goes up, right goes down (or vice versa), but
// the beam between them is always a single straight line. Bowls hang
// from the beam ends via vertical hangers; big drops fall onto the
// bowl rims.

const COLS = 50
const ROWS = 24

const DROP_FILLS = ['##', '@@', '++']

export function ScaleBalanceAnime({ className }: { className?: string }) {
  const render = useCallback((t: number, cols: number, rows: number) => {
    const grid: string[][] = []
    for (let r = 0; r < rows; r++) grid.push(new Array(cols).fill(' '))

    const cx = Math.floor(cols / 2)
    // Tilt amplitude is small so the scale stays close to horizontal.
    const tiltRaw =
      Math.sin(t * 0.55) * 2.2 +
      Math.sin(t * 0.21 + 1.2) * 1.0 +
      Math.sin(t * 1.4) * 0.4
    const tilt = Math.max(-3, Math.min(3, Math.round(tiltRaw)))
    const armHalf = Math.floor(cols * 0.36)
    // Pivot Y — slightly above middle so the bowls + base have room below.
    const beamY = Math.floor(rows * 0.4)
    // Beam endpoints (pivot stays at center, ends move opposite).
    const leftEndY = beamY - tilt // tilt>0 → left rises (smaller Y)
    const rightEndY = beamY + tilt
    // Bowl rim hangs 2 rows below each beam end.
    const leftRimY = leftEndY + 2
    const rightRimY = rightEndY + 2

    // ===== Pivot column (fixed) =====
    // 3-char wide column from beamY down to base.
    const baseTop = rows - 2
    for (let r = beamY; r < baseTop; r++) {
      if (cx - 1 >= 0) grid[r][cx - 1] = '|'
      if (cx >= 0 && cx < cols) grid[r][cx] = '#'
      if (cx + 1 < cols) grid[r][cx + 1] = '|'
    }
    // Heavy base (2 rows).
    for (let dr = 0; dr < 2; dr++) {
      const r = baseTop + dr
      if (r >= rows) continue
      for (let c = cx - 6; c <= cx + 6; c++) {
        if (c >= 0 && c < cols) grid[r][c] = '='
      }
    }

    // ===== Single STRAIGHT beam from leftEnd through pivot to rightEnd =====
    // Drawn 2 rows thick for visibility. Always passes through (cx, beamY)
    // because (leftEnd + rightEnd) / 2 = (beamY-tilt + beamY+tilt) / 2 = beamY.
    const drawBeam = (x0: number, y0: number, x1: number, y1: number) => {
      const dx = x1 - x0
      const dy = y1 - y0
      const steps = Math.max(Math.abs(dx), Math.abs(dy))
      for (let s = 0; s <= steps; s++) {
        const k = steps === 0 ? 0 : s / steps
        const x = Math.round(x0 + dx * k)
        const y = Math.round(y0 + dy * k)
        for (let dy2 = 0; dy2 <= 1; dy2++) {
          const yy = y + dy2
          if (
            yy >= 0 &&
            yy < rows &&
            x >= 0 &&
            x < cols &&
            grid[yy][x] === ' '
          ) {
            grid[yy][x] = '='
          }
        }
      }
    }
    drawBeam(cx - armHalf, leftEndY, cx + armHalf, rightEndY)

    // ===== Hangers — vertical cords from each beam end down to bowl rim =====
    const drawHanger = (x: number, fromY: number, toY: number) => {
      for (let y = fromY + 1; y < toY; y++) {
        if (y >= 0 && y < rows && x >= 0 && x < cols && grid[y][x] === ' ') {
          grid[y][x] = '|'
        }
      }
    }
    drawHanger(cx - armHalf, leftEndY, leftRimY)
    drawHanger(cx + armHalf, rightEndY, rightRimY)

    // ===== Bowls — slanted rim + curved bottom =====
    const drawBowl = (xc: number, ycRim: number) => {
      const set = (r: number, c: number, ch: string) => {
        if (r >= 0 && r < rows && c >= 0 && c < cols) grid[r][c] = ch
      }
      // Rim row (7 cols).
      set(ycRim, xc - 3, '\\')
      set(ycRim, xc - 2, '=')
      set(ycRim, xc - 1, '=')
      set(ycRim, xc, '=')
      set(ycRim, xc + 1, '=')
      set(ycRim, xc + 2, '=')
      set(ycRim, xc + 3, '/')
      // Bottom row (5 cols, inset).
      set(ycRim + 1, xc - 2, '\\')
      set(ycRim + 1, xc - 1, '_')
      set(ycRim + 1, xc, '_')
      set(ycRim + 1, xc + 1, '_')
      set(ycRim + 1, xc + 2, '/')
    }
    drawBowl(cx - armHalf, leftRimY)
    drawBowl(cx + armHalf, rightRimY)

    // ===== Drops — 2×2 blobs falling onto bowl rims =====
    const dropCount = 6
    for (let k = 0; k < dropCount; k++) {
      const goesLeft = k % 2 === 0
      const targetX =
        (goesLeft ? cx - armHalf : cx + armHalf) +
        Math.round(Math.sin(t * 0.7 + k) * 1.2)
      const rimY = goesLeft ? leftRimY : rightRimY
      const phase = (t * 0.85 + k * 0.27) % 1
      const dropY = Math.floor(phase * (rimY - 1))
      const fill = DROP_FILLS[k % DROP_FILLS.length]
      for (let dy = 0; dy < 2; dy++) {
        const yy = dropY + dy
        if (yy < 0 || yy >= rows) continue
        for (let dx = -1; dx <= 0; dx++) {
          const xx = targetX + dx
          if (xx < 0 || xx >= cols) continue
          if (grid[yy][xx] === ' ') {
            grid[yy][xx] = fill[dx + 1]
          }
        }
      }
    }

    return grid.map((r) => r.join('')).join('\n')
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
