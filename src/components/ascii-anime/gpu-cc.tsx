'use client'

import { useCallback } from 'react'

import { cn } from '@/lib/utils'
import { densityChar, useAsciiAnime } from './ascii-renderer'

// GPU Confidential Computing mode — concept: NVIDIA CC seals model data in
// HBM memory. Visual: a chip outline with an inner grid of memory cells; a
// scan line sweeps top-to-bottom sealing each row. Cells above scan = sealed
// (dense), at-scan = peak (brightest), below scan = open (sparse). After full
// sweep, brief hold at "all sealed" then loop.

const COLS = 80
const ROWS = 22

export function GpuCcAnime({ className }: { className?: string }) {
  const render = useCallback((t: number, cols: number, rows: number) => {
    const chipLeft = 6
    const chipRight = cols - 7
    const chipTop = 2
    const chipBottom = rows - 2

    const innerLeft = chipLeft + 3
    const innerRight = chipRight - 3
    const innerTop = chipTop + 2
    const innerBottom = chipBottom - 2

    const cycleLen = 4.5
    const t01 = (t % cycleLen) / cycleLen
    const innerHeight = innerBottom - innerTop + 1

    let scanRow: number
    let allSealed = false
    if (t01 < 0.7) {
      scanRow = innerTop + Math.floor((t01 / 0.7) * innerHeight)
      if (scanRow > innerBottom) scanRow = innerBottom
    } else if (t01 < 0.95) {
      scanRow = innerBottom + 1
      allSealed = true
    } else {
      scanRow = innerTop - 1
    }

    const cellWidth = 5

    const lines: string[] = []
    for (let r = 0; r < rows; r++) {
      let line = ''
      for (let c = 0; c < cols; c++) {
        let b = 0

        if (r < chipTop || r > chipBottom || c < chipLeft || c > chipRight) {
          b = 0
        } else if (
          r === chipTop ||
          r === chipBottom ||
          c === chipLeft ||
          c === chipRight
        ) {
          b = 0.92
        } else if (
          r < innerTop ||
          r > innerBottom ||
          c < innerLeft ||
          c > innerRight
        ) {
          b = 0.05
        } else {
          // Inner grid: 4-char-wide cells with 1-char gap
          const cellCol = (c - innerLeft) % cellWidth
          const inCell = cellCol < 4 && c <= innerRight - 1

          if (inCell) {
            if (allSealed) {
              b = 0.82 + 0.06 * Math.sin(t * 4 + c * 0.4 + r * 0.3)
            } else if (r < scanRow) {
              b = 0.82
            } else if (r === scanRow) {
              b = 1
            } else {
              b = 0.22 + 0.04 * Math.sin(t * 1.6 + c * 0.5)
            }
          } else {
            b = 0.05
          }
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
          gpu-cc · {COLS}×{ROWS} · 24fps
        </span>
        <span className="ml-auto">density: .:-=+*#%@</span>
      </div>
    </div>
  )
}
