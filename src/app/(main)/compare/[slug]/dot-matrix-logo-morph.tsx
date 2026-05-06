'use client'

import { useEffect, useMemo, useState, type CSSProperties } from 'react'

export const dotMatrixLogoPaths = {
  phala: '/compare/dot-matrix/phala.svg',
  aws: '/compare/dot-matrix/aws.svg',
  gcp: '/compare/dot-matrix/gcp.svg',
  tinfoil: '/compare/dot-matrix/tinfoil.svg',
} as const

export type DotMatrixLogoKey = keyof typeof dotMatrixLogoPaths

type Dot = {
  x: number
  y: number
  width: number
  height: number
  fill: string
}

type SvgDots = {
  viewBoxWidth: number
  viewBoxHeight: number
  dots: Dot[]
}

const dotCache = new Map<string, Promise<SvgDots>>()

function parseSvgDots(svgText: string): SvgDots {
  const document = new DOMParser().parseFromString(svgText, 'image/svg+xml')
  const svg = document.querySelector('svg')
  const viewBox = svg?.getAttribute('viewBox')?.split(/\s+/).map(Number)
  const viewBoxWidth = viewBox?.[2] || Number(svg?.getAttribute('width')) || 1024
  const viewBoxHeight =
    viewBox?.[3] || Number(svg?.getAttribute('height')) || 1024

  const dots = Array.from(document.querySelectorAll('rect[x][y]')).map(
    (rect) => ({
      x: Number(rect.getAttribute('x')) || 0,
      y: Number(rect.getAttribute('y')) || 0,
      width: Number(rect.getAttribute('width')) || 12,
      height: Number(rect.getAttribute('height')) || 12,
      fill: rect.getAttribute('fill') || '#c5ff2e',
    }),
  )

  return { viewBoxWidth, viewBoxHeight, dots }
}

function loadSvgDots(path: string) {
  const cached = dotCache.get(path)
  if (cached) return cached

  const request = fetch(path)
    .then((response) => {
      if (!response.ok) throw new Error(`Failed to load ${path}`)
      return response.text()
    })
    .then(parseSvgDots)

  dotCache.set(path, request)
  return request
}

function sampleDots(dots: Dot[], count: number) {
  if (dots.length <= count) return dots

  return Array.from({ length: count }, (_, index) => {
    const sourceIndex = Math.floor(
      (index / Math.max(count - 1, 1)) * (dots.length - 1),
    )
    return dots[sourceIndex]
  })
}

function fitDotsToCount(dots: Dot[], count: number) {
  if (dots.length === count) return dots
  if (dots.length > count) return sampleDots(dots, count)

  return Array.from({ length: count }, (_, index) => {
    const sourceIndex = Math.floor(
      (index / Math.max(count - 1, 1)) * Math.max(dots.length - 1, 0),
    )
    return dots[sourceIndex]
  })
}

export default function DotMatrixLogoMorph({
  competitorKey,
  compact = false,
}: {
  competitorKey: Exclude<DotMatrixLogoKey, 'phala'>
  compact?: boolean
}) {
  const [source, setSource] = useState<SvgDots | null>(null)
  const [target, setTarget] = useState<SvgDots | null>(null)

  useEffect(() => {
    let cancelled = false

    Promise.all([
      loadSvgDots(dotMatrixLogoPaths.phala),
      loadSvgDots(dotMatrixLogoPaths[competitorKey]),
    ]).then(([sourceDots, targetDots]) => {
      if (cancelled) return
      setSource(sourceDots)
      setTarget(targetDots)
    })

    return () => {
      cancelled = true
    }
  }, [competitorKey])

  const morphDots = useMemo(() => {
    if (!source || !target) return []

    const count = source.dots.length
    const sourceDots = source.dots
    const targetDots = fitDotsToCount(target.dots, count)

    return sourceDots.map((start, index) => ({
      start,
      end: targetDots[index],
      delay: (index % 17) * 0.026 + Math.floor(index / 17) * 0.002,
    }))
  }, [source, target])

  return (
    <div
      className={
        compact
          ? 'absolute left-1/2 top-1/2 w-[min(86%,150px)] -translate-x-1/2 -translate-y-1/2'
          : 'absolute left-1/2 top-1/2 w-[min(92%,440px)] -translate-x-1/2 -translate-y-1/2'
      }
      style={{ aspectRatio: '1 / 1' }}
      aria-hidden="true"
    >
      {morphDots.length === 0 ? (
        <div className="absolute inset-[22%] border border-[#c5ff2e]/45 bg-[#c5ff2e]/15" />
      ) : (
        morphDots.map((dot, index) => (
          <span
            key={`${dot.start.x}-${dot.start.y}-${index}`}
            className="dot-matrix-morph-box absolute"
            style={
              {
                '--sx': `${(dot.start.x / (source?.viewBoxWidth || 1024)) * 100}%`,
                '--sy': `${(dot.start.y / (source?.viewBoxHeight || 1024)) * 100}%`,
                '--tx': `${(dot.end.x / (target?.viewBoxWidth || 1024)) * 100}%`,
                '--ty': `${(dot.end.y / (target?.viewBoxHeight || 1024)) * 100}%`,
                '--sw': `${(dot.start.width / (source?.viewBoxWidth || 1024)) * 100}%`,
                '--sh': `${(dot.start.height / (source?.viewBoxHeight || 1024)) * 100}%`,
                '--tw': `${(dot.end.width / (target?.viewBoxWidth || 1024)) * 100}%`,
                '--th': `${(dot.end.height / (target?.viewBoxHeight || 1024)) * 100}%`,
                '--from': dot.start.fill,
                '--to': dot.end.fill,
                animationDelay: `${dot.delay}s`,
              } as CSSProperties
            }
          />
        ))
      )}

      <style jsx>{`
        .dot-matrix-morph-box {
          left: var(--sx);
          top: var(--sy);
          width: var(--sw);
          height: var(--sh);
          background-color: var(--from);
          border: 1px solid rgba(16, 19, 16, 0.08);
          animation: dot-matrix-logo-morph 7.2s cubic-bezier(0.65, 0.05, 0.35, 1)
            infinite;
          will-change: left, top, width, height, background-color, transform;
        }

        @keyframes dot-matrix-logo-morph {
          0%,
          24% {
            left: var(--sx);
            top: var(--sy);
            width: var(--sw);
            height: var(--sh);
            background-color: var(--from);
            transform: scale(1);
          }
          50%,
          74% {
            left: var(--tx);
            top: var(--ty);
            width: var(--tw);
            height: var(--th);
            background-color: var(--to);
            transform: scale(1.08);
          }
          100% {
            left: var(--sx);
            top: var(--sy);
            width: var(--sw);
            height: var(--sh);
            background-color: var(--from);
            transform: scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .dot-matrix-morph-box {
            animation: none;
            left: var(--tx);
            top: var(--ty);
            width: var(--tw);
            height: var(--th);
            background-color: var(--to);
          }
        }
      `}</style>
    </div>
  )
}
