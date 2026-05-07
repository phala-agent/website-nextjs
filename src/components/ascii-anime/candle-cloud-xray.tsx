'use client'

import { useCallback } from 'react'

import { cn } from '@/lib/utils'
import { densityChar, useAsciiAnime } from './ascii-renderer'

// Financial Services hero: 3D dollar coin spinning around its vertical
// axis. Per-pixel ray vs cylinder intersection (faces + side wall),
// Lambertian shading via density ramp. A `$` glyph is rendered on the
// face when the camera-facing side is showing, and the coin's reeded
// edge becomes visible as it tips toward edge-on.

const COLS = 50
const ROWS = 24

type V3 = [number, number, number]

const norm = (v: V3): V3 => {
  const m = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / m, v[1] / m, v[2] / m]
}
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

const LIGHT: V3 = norm([0.45, 0.6, -0.65])

interface CoinHit {
  t: number
  normal: V3 // local-space normal
  faceHit: boolean
  facePos: { x: number; y: number } | null // local x/y on face plane
  edgeAngle: number // angle around cylinder axis (for reeded edge texture)
}

// Ray vs upright cylinder centered at origin (axis = Z, radius R, half-thickness T)
function intersectCylinder(
  ro: V3,
  rd: V3,
  R: number,
  T: number,
): CoinHit | null {
  let best: CoinHit | null = null

  // Caps (z = ±T)
  if (Math.abs(rd[2]) > 1e-6) {
    for (const sign of [-1, 1] as const) {
      const tCap = (sign * T - ro[2]) / rd[2]
      if (tCap <= 0) continue
      const px = ro[0] + rd[0] * tCap
      const py = ro[1] + rd[1] * tCap
      if (px * px + py * py > R * R) continue
      if (!best || tCap < best.t) {
        best = {
          t: tCap,
          normal: [0, 0, sign],
          faceHit: true,
          facePos: { x: px, y: py },
          edgeAngle: 0,
        }
      }
    }
  }

  // Side wall (x² + y² = R²)
  const a = rd[0] * rd[0] + rd[1] * rd[1]
  if (a > 1e-6) {
    const b = 2 * (rd[0] * ro[0] + rd[1] * ro[1])
    const cQ = ro[0] * ro[0] + ro[1] * ro[1] - R * R
    const disc = b * b - 4 * a * cQ
    if (disc >= 0) {
      const sq = Math.sqrt(disc)
      const ts = [(-b - sq) / (2 * a), (-b + sq) / (2 * a)]
      for (const tt of ts) {
        if (tt <= 0) continue
        const pz = ro[2] + rd[2] * tt
        if (pz < -T || pz > T) continue
        if (!best || tt < best.t) {
          const px = ro[0] + rd[0] * tt
          const py = ro[1] + rd[1] * tt
          best = {
            t: tt,
            normal: [px / R, py / R, 0],
            faceHit: false,
            facePos: null,
            edgeAngle: Math.atan2(py, px),
          }
        }
      }
    }
  }

  return best
}

// Tiny 5x7 `$` bitmap: 1 = on, 0 = off. Used to mask the dollar glyph
// onto the visible face.
const DOLLAR_GLYPH = [
  [0, 0, 1, 0, 0],
  [0, 1, 1, 1, 0],
  [1, 0, 1, 0, 0],
  [0, 1, 1, 0, 0],
  [0, 0, 1, 1, 0],
  [0, 1, 1, 1, 0],
  [0, 0, 1, 0, 0],
]
const GLYPH_W = 5
const GLYPH_H = 7

function isInDollarGlyph(localX: number, localY: number, R: number): boolean {
  // Glyph fits in a box of size 0.55 R wide × 0.85 R tall, centered.
  const halfW = R * 0.32
  const halfH = R * 0.52
  if (localX < -halfW || localX > halfW) return false
  if (localY < -halfH || localY > halfH) return false
  // Map to glyph coords. Y flipped: top of glyph = positive y.
  const u = ((localX + halfW) / (2 * halfW)) * GLYPH_W
  const v = ((halfH - localY) / (2 * halfH)) * GLYPH_H
  const ix = Math.min(GLYPH_W - 1, Math.max(0, Math.floor(u)))
  const iy = Math.min(GLYPH_H - 1, Math.max(0, Math.floor(v)))
  return DOLLAR_GLYPH[iy][ix] === 1
}

export function CandleCloudXrayAnime({ className }: { className?: string }) {
  const render = useCallback((t: number, cols: number, rows: number) => {
    const θ = t * 0.9 // spin angle around Y axis
    const cs = Math.cos(θ)
    const sn = Math.sin(θ)
    const R = 0.85
    const T = 0.07
    const aspect = (cols / rows) * 0.5

    const lines: string[] = []
    for (let r = 0; r < rows; r++) {
      let line = ''
      for (let c = 0; c < cols; c++) {
        const u = ((c + 0.5) / cols) * 2 - 1
        const v = ((r + 0.5) / rows) * 2 - 1

        // World ray.
        const roW: V3 = [0, 0, -3.5]
        const rdW: V3 = norm([u * aspect, -v, 1.7])

        // Transform ray to coin-local space (inverse Y rotation).
        const ang = -θ
        const acs = Math.cos(ang)
        const asn = Math.sin(ang)
        const ro: V3 = [
          roW[0] * acs - roW[2] * asn,
          roW[1],
          roW[0] * asn + roW[2] * acs,
        ]
        const rd: V3 = [
          rdW[0] * acs - rdW[2] * asn,
          rdW[1],
          rdW[0] * asn + rdW[2] * acs,
        ]

        const hit = intersectCylinder(ro, rd, R, T)
        if (!hit) {
          line += ' '
          continue
        }

        // Rotate normal back to world space.
        const nL = hit.normal
        const nW: V3 = [nL[0] * cs - nL[2] * sn, nL[1], nL[0] * sn + nL[2] * cs]
        const diff = Math.max(0, dot(nW, LIGHT))
        const brightness = 0.18 + 0.78 * diff

        // Face: render `$` glyph mask on top of shaded face.
        if (hit.faceHit && hit.facePos) {
          // Only show $ on the front-facing side (normal facing camera).
          // World z component < 0 means normal points toward camera.
          if (nW[2] < 0 && isInDollarGlyph(hit.facePos.x, hit.facePos.y, R)) {
            line += '$'
            continue
          }
          line += densityChar(brightness)
          continue
        }

        // Side wall: draw reeded edge by alternating density on the
        // angle around the axis. Each "ridge" is a small density bump.
        const ridge = (Math.cos(hit.edgeAngle * 16) + 1) * 0.5
        const edgeBright = brightness * (0.7 + 0.3 * ridge)
        line += densityChar(edgeBright)
      }
      lines.push(line)
    }
    return lines.join('\n')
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
