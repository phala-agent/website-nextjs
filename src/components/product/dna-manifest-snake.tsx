'use client'

import { layoutWithLines, prepareWithSegments } from '@chenglou/pretext'
import Image from 'next/image'
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from 'react'

import { useLocale, useSourceT } from '@/i18n/client'

const CHAIN_CHIPS = [
  '/dna-chips/intel-xeon.png',
  '/dna-chips/intel-xeon.png',
  '/dna-chips/nvidia-h100.png',
  '/dna-chips/intel-xeon.png',
  '/dna-chips/nvidia-h200.png',
  '/dna-chips/intel-xeon.png',
  '/dna-chips/amd-instinct.png',
  '/dna-chips/intel-xeon.png',
  '/dna-chips/amd-epyc.png',
  '/dna-chips/intel-xeon.png',
  '/dna-chips/nvidia-b300.png',
  '/dna-chips/intel-xeon.png',
  '/dna-chips/google-tpu.png',
]

const SNAKE_SEGMENTS = Array.from({ length: 18 }, (_, index) => ({
  id: `snake-segment-${index}`,
  index,
}))

export type ManifestToken = {
  text: string
  highlight?: 'white' | 'green' | 'orange'
  size?: 'hero' | 'wide'
}

export type ManifestLines = ManifestToken[][]

const AI_PRIVACY_MANIFEST: ManifestLines = [
  [{ text: 'AI needs privacy', highlight: 'white', size: 'hero' }],
  [
    { text: 'prompts,' },
    { text: 'keys,' },
    { text: 'tools,' },
    { text: 'and' },
    { text: 'memory' },
    { text: 'are' },
    { text: 'sensitive' },
    { text: 'runtime' },
    { text: 'state.' },
  ],
  [
    { text: 'model' },
    { text: 'calls' },
    { text: 'carry' },
    { text: 'user' },
    { text: 'intent,' },
    { text: 'tool' },
    { text: 'outputs,' },
    { text: 'and' },
    { text: 'business' },
    { text: 'logic.' },
  ],
  [{ text: 'It needs verified runtime', highlight: 'green', size: 'hero' }],
  [
    { text: 'when' },
    { text: 'agents' },
    { text: 'execute' },
    { text: 'code' },
    { text: 'and' },
    { text: 'move' },
    { text: 'value.' },
  ],
  [
    { text: 'the' },
    { text: 'host' },
    { text: 'should' },
    { text: 'not' },
    { text: 'read' },
    { text: 'memory,' },
    { text: 'weights,' },
    { text: 'or' },
    { text: 'results.' },
  ],
  [
    { text: 'public proof', highlight: 'orange', size: 'wide' },
    { text: 'with' },
    { text: 'hardware' },
    { text: 'receipts.' },
  ],
  [
    { text: 'attestation' },
    { text: 'binds' },
    { text: 'machine,' },
    { text: 'image,' },
    { text: 'runtime,' },
    { text: 'and' },
    { text: 'API' },
    { text: 'response.' },
  ],
]

const AI_PRIVACY_COMPACT_MANIFEST: ManifestLines = [
  [
    { text: 'AI prompts', highlight: 'white', size: 'hero' },
    { text: 'carry' },
    { text: 'secrets', size: 'hero' },
  ],
  [
    { text: 'prompts,' },
    { text: 'keys,' },
    { text: 'tools,' },
    { text: 'memory' },
  ],
  [
    { text: 'model' },
    { text: 'calls' },
    { text: 'carry' },
    { text: 'user' },
    { text: 'intent' },
    { text: 'and' },
    { text: 'business' },
    { text: 'logic.' },
  ],
  [
    { text: 'should' },
    { text: 'stay' },
    { text: 'inside' },
    { text: 'the' },
    { text: 'runtime.' },
  ],
  [
    { text: 'the' },
    { text: 'host' },
    { text: 'should' },
    { text: 'not' },
    { text: 'read' },
    { text: 'the' },
    { text: 'context.' },
  ],
  [
    { text: 'third-party' },
    { text: 'APIs' },
    { text: 'should' },
    { text: 'not' },
    { text: 'become' },
    { text: 'the' },
    { text: 'privacy' },
    { text: 'boundary.' },
  ],
  [
    { text: 'provider' },
    { text: 'logs,' },
    { text: 'routing' },
    { text: 'layers,' },
    { text: 'and' },
    { text: 'debug' },
    { text: 'tools' },
    { text: 'stay' },
    { text: 'outside.' },
  ],
  [
    { text: 'Proof follows', highlight: 'green', size: 'hero' },
    { text: 'the call', size: 'wide' },
  ],
  [
    { text: 'OpenAI-compatible' },
    { text: 'requests' },
    { text: 'can' },
    { text: 'return' },
    { text: 'hardware-backed' },
    { text: 'evidence.' },
  ],
  [
    { text: 'hardware receipt', highlight: 'orange', size: 'wide' },
    { text: 'for' },
    { text: 'every' },
    { text: 'answer.' },
  ],
  [
    { text: 'verify' },
    { text: 'the' },
    { text: 'GPU,' },
    { text: 'container,' },
    { text: 'model' },
    { text: 'route,' },
    { text: 'and' },
    { text: 'response.' },
  ],
  [
    { text: 'verify' },
    { text: 'machine,' },
    { text: 'image,' },
    { text: 'runtime,' },
    { text: 'and' },
    { text: 'response.' },
  ],
  [
    { text: 'private' },
    { text: 'inference' },
    { text: 'should' },
    { text: 'feel' },
    { text: 'like' },
    { text: 'normal' },
    { text: 'SaaS.' },
  ],
  [
    { text: 'keep' },
    { text: 'latency,' },
    { text: 'streaming,' },
    { text: 'and' },
    { text: 'developer' },
    { text: 'ergonomics.' },
  ],
  [
    { text: 'auditors' },
    { text: 'can' },
    { text: 'inspect' },
    { text: 'proof' },
    { text: 'without' },
    { text: 'reading' },
    { text: 'secrets.' },
  ],
  [
    { text: 'applications' },
    { text: 'route' },
    { text: 'model' },
    { text: 'calls' },
    { text: 'through' },
    { text: 'verified' },
    { text: 'infrastructure.' },
  ],
]

const TEE_MANIFEST: ManifestLines = [
  [{ text: 'What is TEE', highlight: 'white', size: 'hero' }],
  [
    { text: 'hardware' },
    { text: 'creates' },
    { text: 'an' },
    { text: 'isolated' },
    { text: 'runtime' },
    { text: 'for' },
    { text: 'your' },
    { text: 'workload.' },
  ],
  [
    { text: 'the' },
    { text: 'CPU' },
    { text: 'or' },
    { text: 'GPU' },
    { text: 'runs' },
    { text: 'code' },
    { text: 'inside' },
    { text: 'a' },
    { text: 'measured' },
    { text: 'boundary.' },
  ],
  [
    { text: 'that' },
    { text: 'measurement' },
    { text: 'covers' },
    { text: 'firmware,' },
    { text: 'runtime,' },
    { text: 'image,' },
    { text: 'and' },
    { text: 'configuration.' },
  ],
  [{ text: 'Private memory', highlight: 'green', size: 'hero' }],
  [
    { text: 'keeps' },
    { text: 'operators,' },
    { text: 'hosts,' },
    { text: 'and' },
    { text: 'cloud' },
    { text: 'admins' },
    { text: 'out.' },
  ],
  [
    { text: 'secrets' },
    { text: 'stay' },
    { text: 'in' },
    { text: 'encrypted' },
    { text: 'memory' },
    { text: 'while' },
    { text: 'apps' },
    { text: 'keep' },
    { text: 'running.' },
  ],
  [
    { text: 'operators' },
    { text: 'can' },
    { text: 'schedule' },
    { text: 'the' },
    { text: 'workload' },
    { text: 'without' },
    { text: 'reading' },
    { text: 'it.' },
  ],
  [{ text: 'attestation proof', highlight: 'orange', size: 'wide' }],
  [
    { text: 'Phala' },
    { text: 'turns' },
    { text: 'TEE' },
    { text: 'hardware' },
    { text: 'into' },
    { text: 'a' },
    { text: 'developer' },
    { text: 'primitive.' },
  ],
  [
    { text: 'proof' },
    { text: 'can' },
    { text: 'leave' },
    { text: 'the' },
    { text: 'cloud' },
    { text: 'and' },
    { text: 'travel' },
    { text: 'with' },
    { text: 'the' },
    { text: 'output.' },
  ],
  [
    { text: 'verify' },
    { text: 'hardware,' },
    { text: 'firmware,' },
    { text: 'image,' },
    { text: 'and' },
    { text: 'runtime' },
    { text: 'before' },
    { text: 'trusting' },
    { text: 'the' },
    { text: 'result.' },
  ],
]

type CanvasLetter = {
  char: string
  font: string
  color: string
  alpha: number
  homeX: number
  homeY: number
  x: number
  y: number
  vx: number
  vy: number
  angle: number
  angularVelocity: number
  width: number
  burn: number
  scale: number
}

type ChainPoint = {
  x: number
  y: number
  previousX: number
  previousY: number
}

type CanvasManifestEntry = {
  text: string
  tone: 'hero' | 'wide' | 'body'
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function manifestToEntries(lines: ManifestLines): CanvasManifestEntry[] {
  return lines.map((line) => {
    const hasHero = line.some((token) => token.size === 'hero')
    const hasWide = line.some((token) => token.size === 'wide')

    return {
      text: line.map((token) => token.text).join(' '),
      tone: hasHero ? 'hero' : hasWide ? 'wide' : 'body',
    }
  })
}

function translateManifestLines(
  lines: ManifestLines,
  translateSource: (fallback: string) => string,
): ManifestLines {
  return lines.map((line) => {
    const source = line.map((token) => token.text).join(' ')
    const firstToken = line[0]

    return [
      {
        ...firstToken,
        text: translateSource(source),
      },
    ]
  })
}

function charBaseFor(
  manifestLines: ManifestLines,
  lineIndex: number,
  tokenIndex: number,
) {
  return (
    manifestLines
      .slice(0, lineIndex)
      .flat()
      .reduce((sum, item) => sum + item.text.length, 0) +
    manifestLines[lineIndex]
      .slice(0, tokenIndex)
      .reduce((sum, item) => sum + item.text.length, 0)
  )
}

export function DnaManifestSnake({
  variant = 'ai-privacy',
  compact = false,
  showCards = true,
  manifestLines: customManifestLines,
  snakeHome = { x: 84, y: 22 },
  minHeightClass,
  copyClassName = '',
}: {
  variant?: 'ai-privacy' | 'tee'
  compact?: boolean
  showCards?: boolean
  manifestLines?: ManifestLines
  snakeLayer?: 'above' | 'behind'
  snakeHome?: { x: number; y: number }
  minHeightClass?: string
  copyClassName?: string
}) {
  const locale = useLocale()
  const translateSource = useSourceT()
  const isTranslatedLocale = locale !== 'en'
  const defaultMinHeightClass = showCards
    ? 'min-h-[620px] md:min-h-[720px]'
    : compact
      ? 'min-h-[540px]'
      : 'min-h-[720px]'
  const manifestLines = useMemo(
    () =>
      translateManifestLines(
        customManifestLines ??
          (variant === 'tee'
            ? TEE_MANIFEST
            : compact
              ? AI_PRIVACY_COMPACT_MANIFEST
              : AI_PRIVACY_MANIFEST),
        translateSource,
      ),
    [compact, customManifestLines, translateSource, variant],
  )
  const panelRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const fallbackText = manifestToEntries(manifestLines)
    .map((entry) => entry.text)
    .join(' ')

  useEffect(() => {
    const panel = panelRef.current
    const canvas = canvasRef.current
    if (!panel || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const entries = manifestToEntries(manifestLines)
    const letters: CanvasLetter[] = []
    const chain: ChainPoint[] = []
    const images = CHAIN_CHIPS.map((src) => {
      const image = new window.Image()
      image.src = src
      return image
    })
    const target = { x: 0, y: 0 }
    let width = 0
    let height = 0
    let chipSize = 50
    let chainSpacing = 46
    let raf = 0
    let disposed = false
    let pointerDown = false
    let lastTime = performance.now()
    let blastCooldown = 0
    let shakeIntensity = 0
    let shakeX = 0
    let shakeY = 0

    const physicsConfig = {
      spring: 0.08,
      damping: 0.8,
      gravity: 0,
      fireRadius: 160,
      fireForce: 40,
      screenShake: true,
    }

    const getFamilies = () => {
      const styles = getComputedStyle(panel)
      const heading =
        styles.getPropertyValue('--exa-heading').trim() ||
        '"ABCArizonaFlare", Georgia, serif'
      const body =
        styles.getPropertyValue('--exa-body').trim() ||
        '"ABCDiatype", "Trebuchet MS", sans-serif'
      return { body, heading }
    }

    const makeFont = (
      tone: CanvasManifestEntry['tone'],
      fontSize: number,
      families = getFamilies(),
    ) =>
      tone === 'body'
        ? `400 ${fontSize}px ${families.body}`
        : `400 ${fontSize}px ${families.heading}`

    const layoutLetters = () => {
      letters.length = 0
      const families = getFamilies()
      const padX = clamp(width * 0.055, 28, 58)
      const reservedTop = Number.parseFloat(
        copyClassName.match(/!top-\[(\d+)px\]/)?.[1] ?? '0',
      )
      const isMobileManifest = width < 640
      const reservedBottomBase = Number.parseFloat(
        copyClassName.match(/!bottom-\[(\d+)px\]/)?.[1] ?? '0',
      )
      const reservedBottom =
        reservedBottomBase + (isMobileManifest && !showCards ? 82 : 0)
      const padY = Math.max(clamp(height * 0.06, 30, 58), reservedTop)
      const cardReserve = showCards ? clamp(height * 0.3, 188, 236) : 0
      const usableHeight = Math.max(
        260,
        height -
          padY -
          clamp(height * 0.06, 30, 58) -
          cardReserve -
          reservedBottom,
      )
      const useColumns = showCards && width > 720
      const columnGap = clamp(width * 0.055, 34, 78)
      const columnWidth = useColumns
        ? (width - padX * 2 - columnGap) / 2
        : width - padX * 2
      const columns = useColumns
        ? [
            { x: padX, y: padY, width: columnWidth },
            { x: padX + columnWidth + columnGap, y: padY, width: columnWidth },
          ]
        : [{ x: padX, y: padY, width: columnWidth }]
      const columnY = columns.map((column) => column.y)
      const splitIndex = useColumns ? Math.ceil(entries.length / 2) : Infinity
      const sizeScale =
        clamp(width / (showCards ? 1120 : 560), 0.82, 1.18) *
        clamp(height / (showCards ? 660 : 680), 0.86, 1.14) *
        (compact ? 0.9 : 1) *
        (isMobileManifest ? 0.84 : 1) *
        (isTranslatedLocale ? 0.78 : 1)

      entries.forEach((entry, entryIndex) => {
        const columnIndex = useColumns && entryIndex >= splitIndex ? 1 : 0
        const column = columns[columnIndex]
        const fontSize =
          entry.tone === 'hero'
            ? clamp(
                56 * sizeScale,
                isMobileManifest ? 30 : 40,
                isMobileManifest ? 46 : showCards ? 72 : 84,
              )
            : entry.tone === 'wide'
              ? clamp(
                  44 * sizeScale,
                  isMobileManifest ? 24 : 32,
                  isMobileManifest ? 38 : showCards ? 58 : 68,
                )
              : clamp(
                  28 * sizeScale,
                  isMobileManifest ? 15 : 18,
                  isMobileManifest ? 24 : showCards ? 32 : 38,
                )
        const lineHeight = fontSize * (entry.tone === 'body' ? 1.18 : 1.08)
        const font = makeFont(entry.tone, fontSize, families)

        try {
          const prepared = prepareWithSegments(entry.text, font)
          const { lines } = layoutWithLines(prepared, column.width, lineHeight)
          ctx.font = font

          lines.forEach((line, lineIndex) => {
            const lineY =
              columnY[columnIndex] + lineIndex * lineHeight + lineHeight / 2
            if (lineY > padY + usableHeight - lineHeight / 2) return

            let x = column.x
            const y = lineY
            for (const char of line.text) {
              if (char === '\n') continue
              const charWidth =
                char === ' '
                  ? ctx.measureText('n').width * 0.36
                  : ctx.measureText(char).width
              if (char !== ' ') {
                letters.push({
                  char,
                  font,
                  color: '#111412',
                  alpha: entry.tone === 'body' ? 0.9 : 1,
                  homeX: x + charWidth / 2,
                  homeY: y,
                  x: x + charWidth / 2,
                  y,
                  vx: 0,
                  vy: 0,
                  angle: 0,
                  angularVelocity: 0,
                  width: charWidth,
                  burn: 0,
                  scale: 1,
                })
              }
              x += charWidth
            }
          })

          columnY[columnIndex] += lines.length * lineHeight
          columnY[columnIndex] += clamp(fontSize * 0.18, 5, 13)
        } catch {
          // Pretext can reject malformed font strings; skip a line instead of breaking the page.
        }
      })
    }

    const buildChain = () => {
      chain.length = 0
      const isMobile = width < 640
      const chainCount = isMobile ? 8 : showCards ? 11 : 12
      chipSize = clamp(
        Math.min(width, height) * (showCards ? 0.075 : 0.082),
        isMobile ? 34 : 42,
        isMobile ? 42 : 56,
      )
      chainSpacing = chipSize * 0.88
      const homeX =
        ((isMobile && !showCards ? Math.min(snakeHome.x, 64) : snakeHome.x) /
          100) *
        width
      const homeY =
        ((isMobile && !showCards ? Math.max(snakeHome.y, 80) : snakeHome.y) /
          100) *
        height
      target.x = homeX
      target.y = homeY

      for (let index = 0; index < chainCount; index += 1) {
        const x = homeX - index * chainSpacing
        const y = homeY + Math.sin(index * 0.58) * chipSize * 0.34
        chain.push({ previousX: x, previousY: y, x, y })
      }
    }

    const resize = () => {
      const rect = panel.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      layoutLetters()
      buildChain()
    }

    const updateChain = () => {
      if (!chain.length) return

      chain.forEach((point) => {
        point.previousX = point.x
        point.previousY = point.y
      })

      const head = chain[0]
      head.x += (target.x - head.x) * 0.17
      head.y += (target.y - head.y) * 0.17
      head.x = clamp(head.x, chipSize, width - chipSize)
      head.y = clamp(head.y, chipSize, height - chipSize)

      for (let index = 1; index < chain.length; index += 1) {
        const previous = chain[index - 1]
        const point = chain[index]
        const dx = point.x - previous.x
        const dy = point.y - previous.y
        const distance = Math.max(0.001, Math.hypot(dx, dy))
        const ratio = chainSpacing / distance
        const desiredX = previous.x + dx * ratio
        const desiredY = previous.y + dy * ratio
        point.x += (desiredX - point.x) * 0.86
        point.y += (desiredY - point.y) * 0.86
        point.x = clamp(point.x, chipSize * 0.55, width - chipSize * 0.55)
        point.y = clamp(point.y, chipSize * 0.55, height - chipSize * 0.55)
      }
    }

    const blastLetters = (dt: number) => {
      if (!pointerDown || !chain.length) return
      blastCooldown -= dt
      if (blastCooldown > 0) return
      blastCooldown = 0.045

      const head = chain[0]
      const neck = chain[Math.min(2, chain.length - 1)]
      const dx = head.x - neck.x
      const dy = head.y - neck.y
      const length = Math.max(1, Math.hypot(dx, dy))
      const nx = dx / length
      const ny = dy / length
      const bx = head.x + nx * chipSize * 1.2
      const by = head.y + ny * chipSize * 1.2
      const radius = physicsConfig.fireRadius
      let hits = 0

      letters.forEach((letter) => {
        const ldx = letter.x - bx
        const ldy = letter.y - by
        const distance = Math.max(0.001, Math.hypot(ldx, ldy))
        if (distance > radius) return

        const force = (1 - distance / radius) ** 2 * physicsConfig.fireForce
        letter.vx += (ldx / distance) * force + nx * force * 0.55
        letter.vy += (ldy / distance) * force + ny * force * 0.55
        letter.angularVelocity += (Math.random() - 0.5) * force * 0.08
        letter.burn = Math.max(letter.burn, 0.7)
        hits += 1
      })

      if (physicsConfig.screenShake && hits > 3) {
        shakeIntensity = Math.max(shakeIntensity, Math.min(8, hits * 0.16))
      }
    }

    const updateLetters = (dt: number) => {
      const checkSegments = Math.min(chain.length, showCards ? 8 : 10)
      const { damping, spring } = physicsConfig
      const pushForce = showCards ? 5.4 : 6.4

      letters.forEach((letter) => {
        let vx = letter.vx
        let vy = letter.vy
        let angularVelocity = letter.angularVelocity

        for (let index = 0; index < checkSegments; index += 1) {
          const point = chain[index]
          const dx = letter.x - point.x
          const dy = letter.y - point.y
          const distance = Math.max(0.001, Math.hypot(dx, dy))
          const minDistance = chipSize * 0.46 + letter.width * 0.22 + 4
          if (distance >= minDistance) continue

          const force = pushForce * ((minDistance - distance) / minDistance)
          vx += (dx / distance) * force + (point.x - point.previousX) * 0.38
          vy += (dy / distance) * force + (point.y - point.previousY) * 0.38
          angularVelocity +=
            ((dx / distance) * 0.26 - (dy / distance) * 0.2) * force * 0.08
        }

        const homeDx = letter.homeX - letter.x
        const homeDy = letter.homeY - letter.y
        const homeDistance = Math.hypot(homeDx, homeDy)
        if (homeDistance > 0.35) {
          vx += homeDx * spring
          vy += homeDy * spring
          angularVelocity -= letter.angle * 0.045
        } else {
          letter.angle *= 0.9
        }

        if (letter.burn > 0) {
          letter.burn = Math.max(0, letter.burn - dt)
          letter.scale = 1 + letter.burn * 0.18
          vy += letter.burn * physicsConfig.gravity
        } else {
          letter.scale += (1 - letter.scale) * 0.2
        }

        letter.vx = vx * damping
        letter.vy = vy * damping
        letter.angularVelocity = angularVelocity * 0.9
        letter.x += letter.vx
        letter.y += letter.vy
        letter.angle += letter.angularVelocity
      })
    }

    const updateShake = () => {
      if (!physicsConfig.screenShake || shakeIntensity <= 0.1) {
        shakeIntensity = 0
        shakeX = 0
        shakeY = 0
        return
      }

      shakeX = (Math.random() - 0.5) * shakeIntensity
      shakeY = (Math.random() - 0.5) * shakeIntensity
      shakeIntensity *= 0.85
    }

    const drawLetters = () => {
      let previousFont = ''

      letters.forEach((letter) => {
        if (letter.font !== previousFont) {
          ctx.font = letter.font
          previousFont = letter.font
        }

        ctx.save()
        ctx.translate(letter.x, letter.y)
        if (letter.angle) ctx.rotate(letter.angle)
        if (letter.scale !== 1) ctx.scale(letter.scale, letter.scale)
        ctx.globalAlpha = letter.burn > 0 ? 1 : letter.alpha
        ctx.fillStyle = letter.burn > 0 ? '#c5ff2e' : letter.color
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(letter.char, 0, 0)
        ctx.restore()
      })
      ctx.globalAlpha = 1
    }

    const drawChain = () => {
      if (!chain.length) return

      ctx.save()
      ctx.lineWidth = 2
      ctx.strokeStyle = 'rgba(17, 20, 18, .22)'
      ctx.beginPath()
      chain.forEach((point, index) => {
        if (index === 0) ctx.moveTo(point.x, point.y)
        else ctx.lineTo(point.x, point.y)
      })
      ctx.stroke()

      for (let index = chain.length - 1; index >= 0; index -= 1) {
        const point = chain[index]
        const previous = chain[Math.max(0, index - 1)]
        const angle = Math.atan2(previous.y - point.y, previous.x - point.x)
        const image = images[index % images.length]

        ctx.save()
        ctx.translate(point.x, point.y)
        ctx.rotate(angle)
        ctx.shadowColor = 'rgba(17, 20, 18, .18)'
        ctx.shadowBlur = 18
        ctx.shadowOffsetY = 10
        if (image.complete && image.naturalWidth > 0) {
          ctx.drawImage(image, -chipSize / 2, -chipSize / 2, chipSize, chipSize)
        } else {
          ctx.fillStyle = '#c5ff2e'
          ctx.fillRect(-chipSize / 2, -chipSize / 2, chipSize, chipSize)
        }
        ctx.restore()
      }

      ctx.restore()
    }

    const draw = (time: number) => {
      if (disposed) return

      const dt = Math.min(0.033, (time - lastTime) / 1000 || 0.016)
      lastTime = time
      ctx.clearRect(0, 0, width, height)
      updateChain()
      blastLetters(dt)
      updateLetters(dt)
      updateShake()
      ctx.save()
      ctx.translate(shakeX, shakeY)
      drawLetters()
      drawChain()
      ctx.restore()
      raf = requestAnimationFrame(draw)
    }

    const moveTarget = (clientX: number, clientY: number) => {
      const rect = panel.getBoundingClientRect()
      target.x = clamp(clientX - rect.left, chipSize, width - chipSize)
      target.y = clamp(clientY - rect.top, chipSize, height - chipSize)
    }

    const handlePointerMove = (event: PointerEvent) => {
      moveTarget(event.clientX, event.clientY)
    }
    const handlePointerDown = (event: PointerEvent) => {
      pointerDown = true
      moveTarget(event.clientX, event.clientY)
      panel.setPointerCapture?.(event.pointerId)
    }
    const handlePointerUp = (event: PointerEvent) => {
      pointerDown = false
      panel.releasePointerCapture?.(event.pointerId)
    }

    resize()
    document.fonts?.ready.then(() => {
      if (!disposed) {
        layoutLetters()
      }
    })
    const observer = new ResizeObserver(resize)
    observer.observe(panel)
    panel.addEventListener('pointermove', handlePointerMove)
    panel.addEventListener('pointerdown', handlePointerDown)
    panel.addEventListener('pointerup', handlePointerUp)
    panel.addEventListener('pointercancel', handlePointerUp)
    images.forEach((image) => {
      image.onload = () => {
        if (!disposed) drawChain()
      }
    })
    raf = requestAnimationFrame(draw)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      observer.disconnect()
      panel.removeEventListener('pointermove', handlePointerMove)
      panel.removeEventListener('pointerdown', handlePointerDown)
      panel.removeEventListener('pointerup', handlePointerUp)
      panel.removeEventListener('pointercancel', handlePointerUp)
    }
  }, [
    compact,
    copyClassName,
    isTranslatedLocale,
    manifestLines,
    showCards,
    snakeHome.x,
    snakeHome.y,
  ])

  return (
    <div
      ref={panelRef}
      className={`dna-manifest-snake relative isolate overflow-hidden border border-black/10 bg-[#f7f8f3] text-[#111412] ${minHeightClass ?? defaultMinHeightClass}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_48%_42%,rgba(197,255,46,.18),transparent_30%),linear-gradient(to_right,rgba(17,20,18,.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.045)_1px,transparent_1px)] bg-[size:auto,44px_44px,44px_44px]" />
      <canvas ref={canvasRef} className="absolute inset-0 z-20 h-full w-full" />
      <p className="sr-only">{fallbackText}</p>

      {showCards ? (
        <div className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-end p-6 md:p-8">
          <div className="mt-auto grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] md:grid-cols-3">
            {[
              [
                'privacy',
                'TEE memory keeps secrets away from hosts and operators.',
              ],
              [
                'verified runtime',
                'Attestation binds hardware, OS, VM, image, and app config.',
              ],
              [
                'public proof',
                'Agents can attach an inspectable proof to the output.',
              ],
            ].map(([title, body], index) => (
              <div key={title} className="bg-[#f7f8f3]/92 p-4 ">
                <p className="font-mono text-[11px] text-[#5c6059]">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-4 text-[#111412] text-lg leading-6">
                  {translateSource(title)}
                </h3>
                <p className="mt-3 text-[#5c6059] text-sm leading-6">
                  {translateSource(body)}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}

function _LegacyDnaManifestSnake({
  variant = 'ai-privacy',
  compact = false,
  showCards = true,
  manifestLines: customManifestLines,
  snakeLayer = 'above',
  snakeHome = { x: 84, y: 22 },
  minHeightClass,
  copyClassName = '',
}: {
  variant?: 'ai-privacy' | 'tee'
  compact?: boolean
  showCards?: boolean
  manifestLines?: ManifestLines
  snakeLayer?: 'above' | 'behind'
  snakeHome?: { x: number; y: number }
  minHeightClass?: string
  copyClassName?: string
}) {
  const defaultMinHeightClass = showCards
    ? 'min-h-[620px] md:min-h-[720px]'
    : compact
      ? 'min-h-[540px]'
      : 'min-h-[720px]'
  const manifestLines =
    customManifestLines ??
    (variant === 'tee'
      ? TEE_MANIFEST
      : compact
        ? AI_PRIVACY_COMPACT_MANIFEST
        : AI_PRIVACY_MANIFEST)
  const panelRef = useRef<HTMLDivElement | null>(null)
  const copyRef = useRef<HTMLDivElement | null>(null)
  const lineRefs = useRef<Array<HTMLParagraphElement | null>>([])
  const snakeRefs = useRef<Array<HTMLImageElement | null>>([])
  const charRefs = useRef<Array<HTMLSpanElement | null>>([])
  const targetRef = useRef(snakeHome)
  const segments = SNAKE_SEGMENTS.length

  useLayoutEffect(() => {
    let raf = 0
    let cancelled = false

    const fitLines = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const copy = copyRef.current
        if (!copy || cancelled) return

        const copyStyle = getComputedStyle(copy)
        const columnGap = showCards
          ? Number.parseFloat(copyStyle.columnGap || '0') || 0
          : 0
        const availableWidth = showCards
          ? (copy.clientWidth - columnGap) / 2
          : copy.clientWidth * (compact ? 0.72 : 0.82)
        if (!availableWidth) return

        lineRefs.current.forEach((line) => {
          if (!line) return

          const tokens = Array.from(
            line.querySelectorAll<HTMLElement>('.manifest-token'),
          )
          tokens.forEach((token) => {
            token.style.fontSize = ''
          })
        })

        requestAnimationFrame(() => {
          if (cancelled) return

          lineRefs.current.forEach((line) => {
            if (!line) return

            const tokens = Array.from(
              line.querySelectorAll<HTMLElement>('.manifest-token'),
            )
            if (!tokens.length) return

            const lineWidth = line.getBoundingClientRect().width
            if (!lineWidth) return

            const hasHeroToken = tokens.some(
              (token) =>
                token.dataset.size === 'hero' || token.dataset.size === 'wide',
            )
            const maxFit = compact
              ? hasHeroToken
                ? 1.08
                : 1.22
              : hasHeroToken
                ? 1.08
                : 1.28
            const fit = Math.min(
              maxFit,
              Math.max(0.86, availableWidth / lineWidth),
            )

            tokens.forEach((token) => {
              const baseSize = Number.parseFloat(
                getComputedStyle(token).fontSize,
              )
              if (Number.isFinite(baseSize)) {
                token.style.fontSize = `${baseSize * fit}px`
              }
            })
          })
        })
      })
    }

    fitLines()
    document.fonts?.ready.then(fitLines)
    window.addEventListener('resize', fitLines)

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', fitLines)
    }
  }, [compact, showCards])

  useEffect(() => {
    const points = Array.from({ length: segments }, (_, index) => ({
      x: snakeHome.x - index * 2.15,
      y: snakeHome.y + Math.sin(index * 0.45) * 4,
    }))
    let raf = 0

    const animate = () => {
      const rect = panelRef.current?.getBoundingClientRect()
      if (!rect) {
        raf = requestAnimationFrame(animate)
        return
      }

      const head = points[0]
      head.x += (targetRef.current.x - head.x) * 0.16
      head.y += (targetRef.current.y - head.y) * 0.16
      head.x = Math.max(12, Math.min(88, head.x))
      head.y = Math.max(16, Math.min(78, head.y))

      const spacing = 2.35
      for (let index = 1; index < points.length; index += 1) {
        const prev = points[index - 1]
        const point = points[index]
        const dx = point.x - prev.x
        const dy = point.y - prev.y
        const distance = Math.max(0.001, Math.hypot(dx, dy))
        const desiredX = prev.x + (dx / distance) * spacing
        const desiredY = prev.y + (dy / distance) * spacing
        point.x += (desiredX - point.x) * 0.82
        point.y += (desiredY - point.y) * 0.82
        point.x = Math.max(8, Math.min(92, point.x))
        point.y = Math.max(14, Math.min(82, point.y))
      }

      points.forEach((point, index) => {
        const el = snakeRefs.current[index]
        if (!el) return

        const next = points[Math.max(0, index - 1)]
        const rotation =
          Math.atan2(next.y - point.y, next.x - point.x) * (180 / Math.PI)
        const progress = index / (points.length - 1)
        const scale = 0.52 + (1 - progress) * 0.88
        el.style.left = `${point.x}%`
        el.style.top = `${point.y}%`
        el.style.opacity =
          snakeLayer === 'behind'
            ? `${0.12 + (1 - progress) * 0.13}`
            : `${0.7 + (1 - progress) * 0.3}`
        el.style.setProperty('--r', `${rotation}deg`)
        el.style.setProperty('--s', `${scale}`)
      })

      charRefs.current.forEach((el) => {
        if (!el) return

        const currentTx = Number.parseFloat(
          el.style.getPropertyValue('--tx') || '0',
        )
        const currentTy = Number.parseFloat(
          el.style.getPropertyValue('--ty') || '0',
        )
        const charRect = el.getBoundingClientRect()
        const charX =
          ((charRect.left + charRect.width / 2 - currentTx - rect.left) /
            rect.width) *
          100
        const charY =
          ((charRect.top + charRect.height / 2 - currentTy - rect.top) /
            rect.height) *
          100
        let nearest = points[0]
        let nearestDistance = Infinity

        points.slice(0, 14).forEach((point) => {
          const distance = Math.hypot(charX - point.x, charY - point.y)
          if (distance < nearestDistance) {
            nearest = point
            nearestDistance = distance
          }
        })

        const dx = charX - nearest.x
        const dy = charY - nearest.y
        const distance = Math.max(0.001, Math.hypot(dx, dy))
        const radius = showCards ? 11 : 15
        const maxPush = showCards ? 19 : 36
        const force = Math.max(0, 1 - distance / radius)
        const easedForce = force * force * (3 - 2 * force)
        const push = easedForce * maxPush
        const targetTx = (dx / distance) * push
        const targetTy = (dy / distance) * push
        const nextTx = currentTx + (targetTx - currentTx) * 0.22
        const nextTy = currentTy + (targetTy - currentTy) * 0.22
        el.style.setProperty(
          '--tx',
          `${Math.abs(nextTx) < 0.08 ? 0 : nextTx}px`,
        )
        el.style.setProperty(
          '--ty',
          `${Math.abs(nextTy) < 0.08 ? 0 : nextTy}px`,
        )
      })

      raf = requestAnimationFrame(animate)
    }

    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [segments, showCards, snakeHome.x, snakeHome.y, snakeLayer])

  const moveSnake = (clientX: number, clientY: number) => {
    const rect = panelRef.current?.getBoundingClientRect()
    if (!rect) return

    targetRef.current = {
      x: Math.max(12, Math.min(88, ((clientX - rect.left) / rect.width) * 100)),
      y: Math.max(16, Math.min(78, ((clientY - rect.top) / rect.height) * 100)),
    }
  }

  return (
    <div
      ref={panelRef}
      className={`dna-manifest-snake relative isolate overflow-hidden border border-black/10 bg-[#f7f8f3] text-[#111412] ${minHeightClass ?? defaultMinHeightClass}`}
      onPointerMove={(event) => {
        moveSnake(event.clientX, event.clientY)
      }}
    >
      <style>{`
        .dna-manifest-snake .snake-chip {
          transform: translate(-50%, -50%) rotate(var(--r)) scale(var(--s));
          transition: opacity 120ms ease-out;
          transform-origin: center;
          will-change: left, top, transform;
        }

        .dna-manifest-snake .snake-char {
          transform: translate3d(var(--tx), var(--ty), 0);
          transition: transform 260ms cubic-bezier(.22, 1, .36, 1), opacity 180ms ease-out;
          white-space: nowrap;
        }

        .dna-manifest-snake {
          container-type: size;
        }

        .dna-manifest-snake .manifest-copy {
          inset-inline: clamp(24px, 4.2cqw, 48px);
          top: clamp(24px, 5cqh, 48px);
          bottom: clamp(24px, 5cqh, 48px);
          gap: clamp(6px, 1.2cqh, 14px);
        }

        .dna-manifest-snake .manifest-copy[data-cards='true'] {
          display: block;
          columns: 2;
          column-gap: clamp(28px, 5cqw, 76px);
          bottom: clamp(184px, 25cqh, 224px);
          justify-content: start;
        }

        .dna-manifest-snake .manifest-line {
          width: fit-content;
          max-width: 100%;
          line-height: 1.08;
        }

        .dna-manifest-snake .manifest-copy[data-cards='true'] .manifest-line {
          break-inside: avoid;
          margin-bottom: clamp(5px, 1cqh, 10px);
        }

        .dna-manifest-snake .manifest-token {
          color: #111412;
          font-family: var(--exa-body, "ABCDiatype", "Trebuchet MS", sans-serif);
          font-size: clamp(18px, min(2.35cqw, 5.6cqh), 35px);
          font-weight: 400;
          letter-spacing: 0;
        }

        .dna-manifest-snake .manifest-token[data-size='hero'] {
          font-family: var(--exa-heading, "ABCArizonaFlare", Georgia, serif);
          font-size: clamp(38px, min(5.5cqw, 10cqh), 84px);
          line-height: 0.98;
        }

        .dna-manifest-snake .manifest-token[data-size='wide'] {
          font-family: var(--exa-heading, "ABCArizonaFlare", Georgia, serif);
          font-size: clamp(32px, min(4.7cqw, 8.5cqh), 70px);
          line-height: 1;
        }

        .dna-manifest-snake .manifest-token[data-emphasis='green'] {
          color: #070908;
        }

        .dna-manifest-snake .manifest-token[data-emphasis='orange'] {
          color: #070908;
        }

        .dna-manifest-snake .manifest-token[data-emphasis='white'] {
          color: #070908;
        }

        .dna-manifest-snake .manifest-copy[data-compact='true'] .manifest-token {
          font-size: clamp(17px, min(2.35cqw, 5.8cqh), 31px);
        }

        .dna-manifest-snake .manifest-copy[data-compact='true'] .manifest-token[data-size='hero'] {
          font-size: clamp(38px, min(5.55cqw, 10.2cqh), 70px);
        }

        .dna-manifest-snake .manifest-copy[data-compact='true'] .manifest-token[data-size='wide'] {
          font-size: clamp(32px, min(4.8cqw, 9cqh), 62px);
        }

        .dna-manifest-snake .manifest-copy[data-compact='true'][data-cards='false'] {
          gap: clamp(3px, .75cqh, 8px);
        }

        .dna-manifest-snake .manifest-copy[data-compact='true'][data-cards='false'] .manifest-token {
          font-size: clamp(15px, min(2cqw, 4.2cqh), 24px);
        }

        .dna-manifest-snake .manifest-copy[data-compact='true'][data-cards='false'] .manifest-token[data-size='hero'] {
          font-size: clamp(30px, min(4.4cqw, 7cqh), 50px);
        }

        .dna-manifest-snake .manifest-copy[data-compact='true'][data-cards='false'] .manifest-token[data-size='wide'] {
          font-size: clamp(26px, min(3.8cqw, 6.4cqh), 44px);
        }

        @media (max-width: 639px) {
          .dna-manifest-snake .manifest-copy {
            inset-inline: 16px;
            top: 88px;
            bottom: 92px;
            gap: 4px;
          }

          .dna-manifest-snake .manifest-line {
            width: 100%;
            line-height: 1.12;
          }

          .dna-manifest-snake .manifest-token {
            font-size: clamp(14px, 4.25vw, 17px) !important;
            white-space: normal !important;
          }

          .dna-manifest-snake .manifest-token[data-size='hero'] {
            font-size: clamp(27px, 9.1vw, 34px) !important;
            line-height: 1.02;
          }

          .dna-manifest-snake .manifest-token[data-size='wide'] {
            font-size: clamp(23px, 7.6vw, 30px) !important;
            line-height: 1.04;
          }

          .dna-manifest-snake .snake-chip {
            transform: translate(-50%, -50%) rotate(var(--r)) scale(calc(var(--s) * .72));
          }
        }
      `}</style>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_48%_42%,rgba(197,255,46,.18),transparent_30%),linear-gradient(to_right,rgba(17,20,18,.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.045)_1px,transparent_1px)] bg-[size:auto,44px_44px,44px_44px]" />
      <div
        ref={copyRef}
        className={`manifest-copy absolute z-20 ${
          showCards ? '' : 'flex flex-col justify-center'
        } ${copyClassName}`}
        data-cards={showCards}
        data-compact={compact}
      >
        {manifestLines.map((line, lineIndex) => (
          <p
            key={line.map((token) => token.text).join('|')}
            ref={(el) => {
              lineRefs.current[lineIndex] = el
            }}
            className="manifest-line flex flex-wrap items-baseline gap-x-[.32em] gap-y-[.14em]"
          >
            {line.map((token, tokenIndex) => {
              const charBase = charBaseFor(manifestLines, lineIndex, tokenIndex)

              return (
                <span
                  key={`${lineIndex}-${tokenIndex}-${token.text}`}
                  className="manifest-token whitespace-nowrap"
                  data-emphasis={token.highlight}
                  data-size={token.size}
                >
                  {token.text.split('').map((char, charIndex) => (
                    <span
                      key={`${token.text}-${charIndex}`}
                      ref={(el) => {
                        charRefs.current[charBase + charIndex] = el
                      }}
                      className="snake-char inline-block"
                      style={
                        {
                          '--tx': '0px',
                          '--ty': '0px',
                        } as CSSProperties
                      }
                    >
                      {char === ' ' ? '\u00a0' : char}
                    </span>
                  ))}
                </span>
              )
            })}
          </p>
        ))}
      </div>

      {SNAKE_SEGMENTS.map(({ id, index }) => {
        const chip = CHAIN_CHIPS[index % CHAIN_CHIPS.length]

        return (
          <Image
            key={id}
            ref={(el) => {
              snakeRefs.current[index] = el
            }}
            src={chip}
            alt=""
            width={96}
            height={96}
            className="snake-chip pointer-events-none absolute drop-shadow-none"
            style={
              {
                left: `${Math.max(8, 18 - index * 0.55)}%`,
                top: `${Math.max(14, Math.min(82, 72 + Math.sin(index * 0.5) * 7))}%`,
                zIndex: snakeLayer === 'behind' ? 2 : 80 - index,
                width: `${index === 0 ? 78 : index < 3 ? 66 : index < 8 ? 56 : 44}px`,
                opacity: snakeLayer === 'behind' ? 0.24 : 0.92,
                '--r': '0deg',
                '--s': '1',
              } as CSSProperties
            }
          />
        )
      })}

      {showCards ? (
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-8">
          <div className="mt-auto grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] md:grid-cols-3">
            {[
              [
                'privacy',
                'TEE memory keeps secrets away from hosts and operators.',
              ],
              [
                'verified runtime',
                'Attestation binds hardware, OS, VM, image, and app config.',
              ],
              [
                'public proof',
                'Agents can attach an inspectable proof to the output.',
              ],
            ].map(([title, body], index) => (
              <div key={title} className="bg-[#f7f8f3]/92 p-4 ">
                <p className="font-mono text-[11px] text-[#5c6059]">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-4 text-[#111412] text-lg leading-6">
                  {title}
                </h3>
                <p className="mt-3 text-[#5c6059] text-sm leading-6">{body}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}
