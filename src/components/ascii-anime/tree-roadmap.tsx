'use client'

import { useCallback } from 'react'

import { cn } from '@/lib/utils'
import { useAsciiAnime } from './ascii-renderer'

// Listing /success-stories: 3D atom model. Central nucleus = the shared
// confidential-AI core; 5 electrons orbiting on a tilted ring = the 5
// industry case studies built on top of it. The ring tilt slowly
// oscillates so the orbit reads as a 3D plane (foreshortened ellipse).
// One electron pulses active per cycle, walking through the 5 sectors.
//
// Export name kept as TreeRoadmapAnime so the existing import in
// success-stories/page.tsx keeps working.

const COLS = 50
const ROWS = 24
const ELECTRON_COUNT = 5
// Industry glyphs (one per electron, in cycle order):
//   $ Financial · ^ Legal · + Healthcare · # SaaS · * Decentralized
const ICONS = ['$', '^', '+', '#', '*']

interface ElectronPos {
  i: number
  sx: number
  sy: number
  z: number // depth: positive = toward camera
}

export function TreeRoadmapAnime({ className }: { className?: string }) {
  const render = useCallback((t: number, cols: number, rows: number) => {
    const grid: string[][] = []
    for (let r = 0; r < rows; r++) grid.push(new Array(cols).fill(' '))

    const cx = cols / 2
    const cy = rows / 2
    // Char aspect: chars are ~2× as tall as wide, so squash Y in projection
    // to keep the orbit looking round.
    const yScale = 0.5

    // Orbit parameters.
    const orbitR = 16
    const revAngle = t * 0.45
    // Tilt oscillates between ~0.35 and ~0.95 rad, so the ring breathes
    // between near-edge-on and tilted-circle.
    const tilt = 0.65 + Math.sin(t * 0.18) * 0.3
    const cs = Math.cos(tilt)
    const sn = Math.sin(tilt)

    // ===== Orbit ring (faint dotted ellipse) =====
    const ringSamples = 64
    for (let s = 0; s < ringSamples; s++) {
      const θ = (Math.PI * 2 * s) / ringSamples
      let x = Math.cos(θ) * orbitR
      let y = 0
      let z = Math.sin(θ) * orbitR
      // Rotate around X axis by `tilt`.
      const ty = y * cs - z * sn
      const tz = y * sn + z * cs
      y = ty
      z = tz
      const sx = Math.round(cx + x)
      const sy = Math.round(cy - y * yScale)
      if (sx < 0 || sx >= cols || sy < 0 || sy >= rows) continue
      if (grid[sy][sx] !== ' ') continue
      // Front of ring (positive z) gets a brighter dot than back.
      grid[sy][sx] = z >= 0 ? '.' : '·'
    }

    // ===== Electrons =====
    // Sequential lighting: one electron is "active" per cycle step.
    const stepDur = 0.9
    const cycle = ELECTRON_COUNT * stepDur + stepDur
    const tt = ((t % cycle) + cycle) % cycle
    const litCount = Math.min(ELECTRON_COUNT, Math.floor(tt / stepDur) + 1)
    const justLit = litCount - 1
    const pulsePhase = (tt - justLit * stepDur) / stepDur

    // Compute positions, then render back-to-front for proper depth.
    const positions: ElectronPos[] = []
    for (let i = 0; i < ELECTRON_COUNT; i++) {
      const θ = (Math.PI * 2 * i) / ELECTRON_COUNT + revAngle
      let x = Math.cos(θ) * orbitR
      let y = 0
      let z = Math.sin(θ) * orbitR
      const ty = y * cs - z * sn
      const tz = y * sn + z * cs
      y = ty
      z = tz
      positions.push({
        i,
        sx: Math.round(cx + x),
        sy: Math.round(cy - y * yScale),
        z,
      })
    }
    positions.sort((a, b) => a.z - b.z) // far first

    for (const p of positions) {
      const isLit = p.i < litCount
      const isJustLit = p.i === justLit && pulsePhase < 0.5
      // Active pulses bright `@`. Lit electrons show their industry glyph.
      // Unlit electrons appear as small `·`.
      const ch = isJustLit ? '@' : isLit ? ICONS[p.i] : '·'
      // Render electron as a 2×1 block so it has weight on the ring.
      for (let dx = -1; dx <= 0; dx++) {
        const x = p.sx + dx
        if (x < 0 || x >= cols || p.sy < 0 || p.sy >= rows) continue
        // Don't overdraw the nucleus area.
        if (Math.abs(x - cx) < 2 && Math.abs(p.sy - cy) < 1) continue
        grid[p.sy][x] = ch
      }
    }

    // ===== Central nucleus (3-row solid blob) =====
    const cxR = Math.round(cx)
    const cyR = Math.round(cy)
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -2; dx <= 1; dx++) {
        const x = cxR + dx
        const y = cyR + dy
        if (x < 0 || x >= cols || y < 0 || y >= rows) continue
        const ax = dx + 0.5
        const ay = dy
        const r2 = ax * ax + ay * ay * 4 // squashed to look round in chars
        if (r2 < 1.5) grid[y][x] = '@'
        else if (r2 < 4) grid[y][x] = '#'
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
