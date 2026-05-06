'use client'

import { useCallback } from 'react'

import { cn } from '@/lib/utils'
import { densityChar, useAsciiAnime } from './ascii-renderer'

// Rotating shaded cube — concept: sealed CVM enclave.
// Per-pixel ray-AABB raycaster with Lambertian shading + ambient. The cube is
// kept axis-aligned and we rotate the camera ray inversely; normals are
// rotated back to world before lighting so the lit face changes as the box
// turns.

const COLS = 80
const ROWS = 24

type V3 = [number, number, number]

const rotY = (v: V3, a: number): V3 => {
  const c = Math.cos(a)
  const s = Math.sin(a)
  return [v[0] * c - v[2] * s, v[1], v[0] * s + v[2] * c]
}
const rotX = (v: V3, a: number): V3 => {
  const c = Math.cos(a)
  const s = Math.sin(a)
  return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c]
}
const norm = (v: V3): V3 => {
  const m = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / m, v[1] / m, v[2] / m]
}
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

// Ray vs centered AABB of half-extent `h`. Returns nearest hit + normal.
function intersectBox(
  ro: V3,
  rd: V3,
  h: number,
): { t: number; normal: V3 } | null {
  let tmin = -Infinity
  let tmax = Infinity
  let normal: V3 = [0, 0, 0]
  for (let i = 0; i < 3; i++) {
    if (Math.abs(rd[i]) < 1e-6) {
      if (Math.abs(ro[i]) > h) return null
      continue
    }
    const t1 = (-h - ro[i]) / rd[i]
    const t2 = (h - ro[i]) / rd[i]
    const tEnter = Math.min(t1, t2)
    const tExit = Math.max(t1, t2)
    if (tEnter > tmin) {
      tmin = tEnter
      const n: V3 = [0, 0, 0]
      n[i] = t1 < t2 ? -1 : 1
      normal = n
    }
    if (tExit < tmax) tmax = tExit
  }
  if (tmin > tmax || tmax < 0) return null
  return { t: Math.max(tmin, 0), normal }
}

const LIGHT_DIR: V3 = norm([0.45, 0.65, -0.6])

export function CvmCubeAnime({ className }: { className?: string }) {
  const render = useCallback((t: number, cols: number, rows: number) => {
    const angY = t * 0.55
    const angX = t * 0.32
    // Char cell aspect: chars are ~2× as tall as wide, so we squash X in NDC.
    const aspect = (cols / rows) * 0.5
    const lines: string[] = []
    for (let r = 0; r < rows; r++) {
      let line = ''
      for (let c = 0; c < cols; c++) {
        const u = ((c + 0.5) / cols) * 2 - 1
        const v = ((r + 0.5) / rows) * 2 - 1

        // Camera at -3.5 looking +Z. Build ray, then rotate inversely so the
        // box stays axis-aligned for the slab test.
        const roW: V3 = [0, 0, -3.5]
        const rdW = norm([u * aspect, v, 1.6])
        const ro = rotY(rotX(roW, -angX), -angY)
        const rd = rotY(rotX(rdW, -angX), -angY)

        const hit = intersectBox(ro, rd, 1)
        if (hit) {
          // Rotate normal back to world space for lighting.
          const nWorld = rotX(rotY(hit.normal, angY), angX)
          const diff = Math.max(0, dot(nWorld, LIGHT_DIR))
          // Slight rim-light boost on edges that face away from the camera.
          const edge = 1 - Math.abs(nWorld[2])
          const b = 0.12 + 0.78 * diff + 0.08 * edge
          line += densityChar(b)
        } else {
          line += ' '
        }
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
        <span>cvm-enclave · {COLS}×{ROWS} · 24fps</span>
        <span className="ml-auto">density: .:-=+*#%@</span>
      </div>
    </div>
  )
}
