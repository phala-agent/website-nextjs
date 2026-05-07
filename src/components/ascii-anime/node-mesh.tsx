'use client'

import { useCallback, useMemo } from 'react'

import { cn } from '@/lib/utils'
import { useAsciiAnime } from './ascii-renderer'

// Decentralized AI: 10 computers arranged on an ellipse, every pair
// connected (full mesh) → 45 lines. Each line carries a sparse dotted
// trail with a bright `@` packet flowing along it. One computer pulses
// active per cycle. Computer icons are 3×3 boxes so they read as
// machines, not just abstract dots.

const COLS = 60
const ROWS = 22
const NODE_COUNT = 10

interface MeshNode {
  cx: number
  cy: number
}

function buildNodes(): MeshNode[] {
  const out: MeshNode[] = []
  const centerX = COLS / 2
  const centerY = ROWS / 2 + 0.5
  const rx = COLS * 0.4
  const ry = ROWS * 0.36
  for (let i = 0; i < NODE_COUNT; i++) {
    // Start at top, go clockwise.
    const ang = -Math.PI / 2 + (Math.PI * 2 * i) / NODE_COUNT
    out.push({
      cx: Math.round(centerX + rx * Math.cos(ang)),
      cy: Math.round(centerY + ry * Math.sin(ang)),
    })
  }
  return out
}

function drawComputer(
  grid: string[][],
  cx: number,
  cy: number,
  cols: number,
  rows: number,
  lit: boolean,
) {
  const inside = lit ? '@' : '#'
  // 3×3 box: top/bot rows are +--+, middle is |X|
  const set = (r: number, c: number, ch: string) => {
    if (r >= 0 && r < rows && c >= 0 && c < cols) grid[r][c] = ch
  }
  // Top row
  set(cy - 1, cx - 1, '+')
  set(cy - 1, cx, '-')
  set(cy - 1, cx + 1, '+')
  // Middle row
  set(cy, cx - 1, '|')
  set(cy, cx, inside)
  set(cy, cx + 1, '|')
  // Bottom row
  set(cy + 1, cx - 1, '+')
  set(cy + 1, cx, '-')
  set(cy + 1, cx + 1, '+')
}

function isInsideAnyNode(x: number, y: number, nodes: MeshNode[]): boolean {
  for (const n of nodes) {
    if (Math.abs(x - n.cx) <= 1 && Math.abs(y - n.cy) <= 1) return true
  }
  return false
}

export function NodeMeshAnime({ className }: { className?: string }) {
  const nodes = useMemo(() => buildNodes(), [])

  const render = useCallback(
    (t: number, cols: number, rows: number) => {
      const grid: string[][] = []
      for (let r = 0; r < rows; r++) grid.push(new Array(cols).fill(' '))

      // ===== Mesh edges (every pair) =====
      for (let i = 0; i < NODE_COUNT; i++) {
        for (let j = i + 1; j < NODE_COUNT; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = b.cx - a.cx
          const dy = b.cy - a.cy
          const steps = Math.max(Math.abs(dx), Math.abs(dy))
          if (steps === 0) continue
          // Travelling pulse position (per-edge phase so pulses scatter).
          const phase = (t * 0.4 + i * 0.27 + j * 0.31) % 1
          const pulseStep = phase * steps
          for (let s = 1; s < steps; s++) {
            const k = s / steps
            const x = Math.round(a.cx + dx * k)
            const y = Math.round(a.cy + dy * k)
            if (x < 0 || x >= cols || y < 0 || y >= rows) continue
            if (isInsideAnyNode(x, y, nodes)) continue
            const dist = Math.abs(s - pulseStep)
            let ch: string | null = null
            if (dist < 0.7) ch = '@'
            else if (dist < 1.7) ch = '*'
            else if (s % 3 === 0) ch = '.'
            if (ch && grid[y][x] === ' ') grid[y][x] = ch
          }
        }
      }

      // ===== Sequential active node =====
      const cycle = NODE_COUNT * 0.7
      const tt = t % cycle
      const activeI = Math.min(NODE_COUNT - 1, Math.floor(tt / 0.7))

      // ===== Computer icons (overlay on mesh) =====
      for (let i = 0; i < NODE_COUNT; i++) {
        drawComputer(grid, nodes[i].cx, nodes[i].cy, cols, rows, i === activeI)
      }

      return grid.map((r) => r.join('')).join('\n')
    },
    [nodes],
  )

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
