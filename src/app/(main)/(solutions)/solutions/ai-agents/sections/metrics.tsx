'use client'

// Agents · live on Phala Cloud. Numbers are from the Metabase discovery
// report (2026-05-05); only metrics with high-confidence sources are shown.
// Layout mirrors the GPU comparison column pattern: a row of headline KPIs
// followed by a per-framework column chart. Numbers count up and bars grow
// when the card scrolls into view (same animation primitive as the GPU
// comparison page).

import { BadgeCheck, Clock } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties } from 'react'

import { ComposeHashIcon } from '@/components/icons/compose-hash'
import { CvmIcon } from '@/components/icons/cvm'

const HEADLINE = [
  {
    label: 'Agent CVMs deployed',
    value: 12783,
    suffix: '',
    caption: 'cumulative · all frameworks',
    format: (v: number) => Math.round(v).toLocaleString(),
    Icon: CvmIcon,
  },
  {
    label: 'Compute hours',
    value: 16.9,
    suffix: 'M',
    caption: 'fleet-wide · since Feb 2025',
    format: (v: number) => `${v.toFixed(1)}M`,
    Icon: Clock,
  },
  {
    label: 'TDX quotes verified',
    value: 1.1,
    suffix: 'M',
    caption: 'KMS attestation',
    format: (v: number) => `${v.toFixed(2)}M`,
    Icon: BadgeCheck,
  },
  {
    label: 'Compose-hashes observed',
    value: 2591,
    suffix: '',
    caption: 'distinct agent builds',
    format: (v: number) => Math.round(v).toLocaleString(),
    Icon: ComposeHashIcon,
  },
] as const

// Per-framework: total CVMs deployed (cumulative). Sorted big → small.
const FRAMEWORKS = [
  {
    id: 'eliza',
    name: 'Eliza',
    org: 'character agents',
    total: 1585,
    active: 7,
    since: '2024-12',
    logo: '/partnerships/eliza-os.svg',
    logoBg: '#ffffff',
  },
  {
    id: 'clawdi',
    name: 'Clawdi',
    org: 'OpenClaw',
    total: 1545,
    active: 193,
    since: '2026-01',
    logo: '/confidential-ai-models/solution-assets/clawdi-agent/openclaw-logo.png',
    logoBg: '#ffffff',
  },
  {
    id: 'bluenexus',
    name: 'BlueNexus',
    org: 'MCP servers',
    total: 604,
    active: 5,
    since: '2025-10',
    logo: '/agents/bluenexus.png',
    logoBg: '#ffffff',
  },
  {
    id: 'vijil',
    name: 'Vijil',
    org: 'verifiable CI',
    total: 279,
    active: 0,
    since: '2025-04',
    logo: '/partnerships/vijil.png',
    logoBg: '#ffffff',
  },
  {
    id: 'wallet',
    name: 'Agent Wallet',
    org: 'x402 · ERC-8004',
    total: 168,
    active: 1,
    since: '2025-05',
    logo: '/agents/coinbase.png',
    logoBg: '#ffffff',
  },
  {
    id: 'hermes',
    name: 'Hermes',
    org: 'Nous Research',
    total: 98,
    active: 7,
    since: '2025-01',
    logo: '/confidential-ai-models/solution-assets/clawdi-agent/hermes-logo.png',
    logoBg: '#d8d6cc',
  },
] as const

const FLEET_FACTS = [
  ['TDX nodes', '17'],
  ['GPU TEE teepods', '8 · 64 GPUs'],
  ['Regions', '5'],
  ['KMS instances', '34'],
  ['Failed quotes / 24h', '1 / 35'],
] as const

export function AgentsFleet() {
  const cardRef = useRef<HTMLDivElement>(null)
  const [animationRun, setAnimationRun] = useState(0)
  const maxTotal = Math.max(...FRAMEWORKS.map((f) => f.total))

  useEffect(() => {
    const node = cardRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setAnimationRun((run) => run + 1)
      },
      { threshold: 0.32 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={cardRef}
      className="overflow-hidden border-border border-b bg-background py-12 md:py-16"
    >
      <style>{`
        @keyframes agents-bar-grow {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }
        .agents-bar { transform-origin: bottom; }
        .agents-bar[data-active="true"] {
          animation: agents-bar-grow 980ms cubic-bezier(.18,.86,.28,1) both;
        }
      `}</style>

      <div className="container max-w-7xl">
        <div className="mb-8 grid gap-6 border-border border-b pb-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-center">
          <h2 className="exa-section-title max-w-2xl text-foreground">
            Agents · live on Phala Cloud.
          </h2>
          <p className="max-w-xl text-muted-foreground text-[15px] leading-7 lg:pt-1">
            Verified counts from Phala Cloud + ClickHouse. Compose-hashes are
            observed in the Cloud DB; trust-by-construction primitives sit in an
            attested CVM.
          </p>
        </div>

        {/* Headline KPI row — 4 columns, count-up on scroll-in */}
        <div className="grid grid-cols-2 gap-px border border-border bg-border md:grid-cols-4">
          {HEADLINE.map((m, i) => {
            const { Icon } = m
            return (
              <div key={m.label} className="bg-card p-5">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {m.label}
                  </p>
                  <Icon className="size-5 text-foreground/55" />
                </div>
                <p className="mt-2 font-display text-[36px] leading-none text-foreground md:text-[44px]">
                  <AnimatedNumber
                    value={m.value}
                    format={m.format}
                    animationRun={animationRun}
                    delay={i * 90}
                  />
                </p>
                <p className="mt-2 font-mono text-[11px] text-muted-foreground">
                  {m.caption}
                </p>
              </div>
            )
          })}
        </div>

        {/* Per-framework bar columns — bars grow + numbers count up */}
        <div className="mt-8 border border-border bg-card p-5 md:p-7">
          <div className="mb-5 flex items-baseline justify-between gap-3 border-b border-border pb-3">
            <p className="font-display text-[18px] font-medium text-foreground">
              Total CVMs deployed by framework
            </p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              cumulative · since first deploy
            </p>
          </div>

          <div
            className="grid min-h-[280px] items-end gap-3 md:gap-4"
            style={{
              gridTemplateColumns: `repeat(${FRAMEWORKS.length}, minmax(0, 1fr))`,
            }}
          >
            {FRAMEWORKS.map((f, i) => {
              const height = Math.max(28, (f.total / maxTotal) * 220)
              const isLeader = i < 2
              return (
                <div key={f.id} className="flex flex-col items-center">
                  <p className="mb-2 font-mono text-[14px] text-foreground md:text-[16px]">
                    <AnimatedNumber
                      value={f.total}
                      format={(v) => Math.round(v).toLocaleString()}
                      animationRun={animationRun}
                      delay={i * 110}
                    />
                  </p>
                  <div
                    key={`${f.id}-${animationRun}`}
                    className="agents-bar w-full max-w-[72px] border border-foreground/10"
                    data-active={animationRun > 0}
                    style={
                      {
                        height,
                        background: isLeader
                          ? 'var(--primary, #c5ff2e)'
                          : '#aabbff',
                        animationDelay: `${i * 90}ms`,
                      } as CSSProperties
                    }
                  />
                </div>
              )
            })}
          </div>

          {/* Logos + framework labels under the bars */}
          <div
            className="mt-3 grid gap-3 border-t border-border pt-4 md:gap-4"
            style={{
              gridTemplateColumns: `repeat(${FRAMEWORKS.length}, minmax(0, 1fr))`,
            }}
          >
            {FRAMEWORKS.map((f) => (
              <div
                key={f.id}
                className="flex flex-col items-center text-center"
              >
                <span
                  className="flex size-9 items-center justify-center overflow-hidden border border-black/10"
                  style={{ background: f.logoBg }}
                >
                  <Image
                    src={f.logo}
                    alt={f.name}
                    width={28}
                    height={28}
                    className="size-7 object-contain"
                  />
                </span>
                <p className="mt-2 text-[13px] font-medium text-foreground">
                  {f.name}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-muted-foreground">
                  {f.org}
                </p>
                <p className="mt-1.5 font-mono text-[10px] text-muted-foreground">
                  {f.active > 0 ? `${f.active} live · ` : ''}since {f.since}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Fleet facts strip */}
        <div className="mt-6 grid gap-3 border border-border bg-card p-5 text-[13px] sm:grid-cols-2 md:grid-cols-5">
          {FLEET_FACTS.map(([k, v]) => (
            <div
              key={k}
              className="border-l border-border/70 pl-3 first:border-l-0 first:pl-0"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-foreground">
                {k}
              </p>
              <p className="mt-1 font-mono text-[12px] text-muted-foreground">
                {v}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Count-up animation. Cubic ease-out over 940ms, fired when `animationRun`
// changes (driven by IntersectionObserver up-section). Honours
// prefers-reduced-motion.
function AnimatedNumber({
  value,
  format,
  animationRun,
  delay = 0,
}: {
  value: number
  format: (v: number) => string
  animationRun: number
  delay?: number
}) {
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (animationRun === 0) {
      setDisplay(value)
      return
    }
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplay(value)
      return
    }

    let frame = 0
    let start: number | null = null
    const duration = 940
    const timeout = window.setTimeout(() => {
      const tick = (t: number) => {
        start ??= t
        const progress = Math.min((t - start) / duration, 1)
        const eased = 1 - (1 - progress) ** 3
        setDisplay(value * eased)
        if (progress < 1) frame = window.requestAnimationFrame(tick)
        else setDisplay(value)
      }
      frame = window.requestAnimationFrame(tick)
    }, delay)

    return () => {
      window.clearTimeout(timeout)
      window.cancelAnimationFrame(frame)
    }
  }, [animationRun, delay, value])

  return <>{format(display)}</>
}
