'use client'

import { type CSSProperties, useEffect, useRef } from 'react'

const CHAIN_CHIPS = [
  '/dna-chips/nvidia-h100.png',
  '/dna-chips/nvidia-h200.png',
  '/dna-chips/nvidia-b300.png',
  '/dna-chips/amd-instinct.png',
  '/dna-chips/intel-xeon.png',
  '/dna-chips/amd-epyc.png',
  '/dna-chips/google-tpu.png',
  '/dna-chips/apple-m4.png',
]

type ManifestToken = {
  text: string
  highlight?: 'white' | 'green' | 'orange'
  size?: 'hero' | 'wide'
}

type ManifestLines = ManifestToken[][]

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
    { text: 'public proof', highlight: 'orange', size: 'wide' },
    { text: 'with' },
    { text: 'hardware' },
    { text: 'receipts.' },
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
    { text: 'should' },
    { text: 'stay' },
    { text: 'inside' },
    { text: 'the' },
    { text: 'runtime.' },
  ],
  [
    { text: 'Proof follows', highlight: 'green', size: 'hero' },
    { text: 'the call', size: 'wide' },
  ],
  [
    { text: 'hardware receipt', highlight: 'orange', size: 'wide' },
    { text: 'for' },
    { text: 'every' },
    { text: 'answer.' },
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
    { text: 'attestation proof', highlight: 'orange', size: 'wide' },
    { text: 'shows' },
    { text: 'what' },
    { text: 'actually' },
    { text: 'ran.' },
  ],
]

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
  tone = 'dark',
}: {
  variant?: 'ai-privacy' | 'tee'
  compact?: boolean
  showCards?: boolean
  tone?: 'dark' | 'warm'
}) {
  const isWarm = tone === 'warm'
  const manifestLines =
    variant === 'tee'
      ? TEE_MANIFEST
      : compact && isWarm
        ? AI_PRIVACY_COMPACT_MANIFEST
        : AI_PRIVACY_MANIFEST
  const panelRef = useRef<HTMLDivElement | null>(null)
  const snakeRefs = useRef<Array<HTMLImageElement | null>>([])
  const charRefs = useRef<Array<HTMLSpanElement | null>>([])
  const targetRef = useRef({ x: 84, y: 22 })
  const segments = 18

  useEffect(() => {
    const points = Array.from({ length: segments }, (_, index) => ({
      x: 82 - index * 2.15,
      y: 22 + Math.sin(index * 0.45) * 4,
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
        el.style.opacity = `${0.72 + (1 - progress) * 0.28}`
        el.style.setProperty('--r', `${rotation}deg`)
        el.style.setProperty('--s', `${scale}`)
      })

      charRefs.current.forEach((el) => {
        if (!el) return

        const charRect = el.getBoundingClientRect()
        const charX =
          ((charRect.left + charRect.width / 2 - rect.left) / rect.width) * 100
        const charY =
          ((charRect.top + charRect.height / 2 - rect.top) / rect.height) * 100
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
        const force = Math.max(0, 1 - distance / 8.5)
        const push = force * 30
        el.style.setProperty('--tx', `${(dx / distance) * push}px`)
        el.style.setProperty('--ty', `${(dy / distance) * push}px`)
      })

      raf = requestAnimationFrame(animate)
    }

    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [])

  const moveSnake = (clientX: number, clientY: number) => {
    const rect = panelRef.current?.getBoundingClientRect()
    if (!rect) return

    targetRef.current = {
      x: Math.max(7, Math.min(93, ((clientX - rect.left) / rect.width) * 100)),
      y: Math.max(12, Math.min(78, ((clientY - rect.top) / rect.height) * 100)),
    }
  }

  return (
    <div
      ref={panelRef}
      className={`dna-manifest-snake relative overflow-hidden ${
        isWarm
          ? 'border border-black/10 bg-[#f3f5ef] text-[#111412]'
          : 'border border-[#1b1b18] bg-[#090b0a] text-white'
      } ${compact ? 'min-h-[620px]' : 'min-h-[760px]'}`}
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
          transition: transform 120ms ease-out, opacity 120ms ease-out;
          white-space: nowrap;
        }

        .dna-manifest-snake .snake-highlight {
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
        }
      `}</style>

      <div
        className={
          isWarm
            ? 'absolute inset-0 bg-[radial-gradient(circle_at_48%_42%,rgba(197,255,46,.24),transparent_30%),linear-gradient(to_right,rgba(17,20,18,.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.045)_1px,transparent_1px)] bg-[size:auto,44px_44px,44px_44px]'
            : 'absolute inset-0 bg-[radial-gradient(circle_at_48%_42%,rgba(197,255,46,.08),transparent_28%),linear-gradient(to_right,rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:auto,44px_44px,44px_44px]'
        }
      />
      <div
        className={`absolute inset-x-8 z-20 flex flex-col gap-3 md:inset-x-10 ${
          showCards
            ? 'top-12 bottom-56 justify-start md:top-14 md:bottom-60'
            : 'top-10 bottom-10 justify-center md:top-12 md:bottom-12'
        }`}
      >
        {manifestLines.map((line, lineIndex) => (
          <p
            key={lineIndex}
            className={`flex max-w-[1220px] flex-wrap items-baseline gap-x-3 gap-y-2 leading-[1.02] ${
              isWarm ? 'font-sans' : 'font-mono'
            }`}
          >
            {line.map((token, tokenIndex) => {
              const highlightClass =
                isWarm && token.highlight === 'white'
                  ? 'snake-highlight bg-[#111412] px-2 text-[#f7f8f3]'
                  : isWarm && token.highlight === 'green'
                    ? 'snake-highlight bg-[#c5ff2e] px-2 text-[#111412]'
                    : isWarm && token.highlight === 'orange'
                      ? 'snake-highlight bg-[#df842a] px-2 text-[#111412]'
                      : isWarm
                        ? 'text-[#111412]'
                        : token.highlight === 'white'
                          ? 'snake-highlight bg-white px-2 text-[#090b0a]'
                          : token.highlight === 'green'
                            ? 'snake-highlight bg-[#c5ff2e] px-2 text-[#090b0a]'
                            : token.highlight === 'orange'
                              ? 'snake-highlight bg-[#df842a] px-2 text-[#090b0a]'
                              : 'text-white'
              const sizeClass =
                compact && token.size === 'hero'
                  ? 'text-[clamp(30px,3vw,44px)] font-semibold'
                  : compact && token.size === 'wide'
                    ? 'text-[clamp(25px,2.6vw,36px)] font-semibold'
                    : compact
                      ? 'text-[clamp(18px,1.8vw,25px)] font-medium'
                      : token.size === 'hero'
                        ? 'text-[clamp(38px,4.6vw,62px)]'
                        : token.size === 'wide'
                          ? 'text-[clamp(32px,4.2vw,56px)]'
                          : 'text-[clamp(25px,3.2vw,42px)]'
              const charBase = charBaseFor(
                manifestLines,
                lineIndex,
                tokenIndex,
              )

              return (
                <span
                  key={token.text}
                  className={`${sizeClass} ${highlightClass} whitespace-nowrap`}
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

      {Array.from({ length: segments }).map((_, index) => {
        const chip = CHAIN_CHIPS[index % CHAIN_CHIPS.length]

        return (
          <img
            key={`${chip}-${index}`}
            ref={(el) => {
              snakeRefs.current[index] = el
            }}
            src={chip}
            alt=""
            className={`snake-chip pointer-events-none absolute z-30 ${
              isWarm
                ? 'drop-shadow-[0_18px_20px_rgba(17,20,18,.22)]'
                : 'drop-shadow-[0_18px_20px_rgba(0,0,0,.45)]'
            }`}
            style={
              {
                left: `${18 - index * 1.05}%`,
                top: `${72 + Math.sin(index * 0.5) * 7}%`,
                zIndex: 80 - index,
                width: `${index === 0 ? 116 : index < 3 ? 88 : index < 8 ? 70 : 54}px`,
                opacity: 0.9,
                '--r': '0deg',
                '--s': '1',
              } as CSSProperties
            }
          />
        )
      })}

      {showCards ? (
        <div className="relative z-20 flex min-h-[760px] flex-col justify-end p-6 md:p-10">
          <div className="mt-auto grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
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
              <div key={title} className="bg-[#090b0a]/90 p-4 backdrop-blur">
                <p className="font-mono text-[#df842a] text-[11px]">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-4 text-lg leading-6 text-white">{title}</h3>
                <p className="mt-3 text-white/55 text-sm leading-6">{body}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}
