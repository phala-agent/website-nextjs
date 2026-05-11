'use client'

// Compute-to-data hero. A horizontal-first topology card. Each card is
// absolutely positioned in viewBox %; the SVG layer draws lines that overshoot
// slightly under each card so the connection always looks anchored.

import { ExternalLink } from 'lucide-react'

import { InlineAgentPromptButton } from '@/components/product/marketing'
import { useLocalizedHref, useSourceT } from '@/i18n/client'
import { DATA_COANALYSIS_PROMPT } from '@/lib/skills'

// % positions (centers), used by both HTML cards and SVG line endpoints.
const SILOS = [
  {
    id: 'A',
    label: 'Hospital A',
    loc: 'EU-West',
    records: '820k EHR',
    x: 12,
    y: 18,
  },
  {
    id: 'B',
    label: 'Hospital B',
    loc: 'EU-North',
    records: '410k imaging',
    x: 12,
    y: 38,
  },
  { id: 'C', label: 'Bank C', loc: 'US-East', records: '12M tx', x: 12, y: 58 },
  {
    id: 'D',
    label: 'Research D',
    loc: 'APAC',
    records: '56k samples',
    x: 12,
    y: 78,
  },
  { id: 'E', label: 'Lab E', loc: 'CH', records: '230k assays', x: 32, y: 90 },
] as const

const CVM = { x: 50, y: 46 }
const MULTI = { x: 50, y: 86 }
const OUT = { x: 86, y: 36 }
const RECEIPT = { x: 86, y: 70 }

function TopologyCanvas() {
  const translateSource = useSourceT()

  return (
    <div className="relative isolate w-full max-w-[600px] shrink-0 overflow-hidden border border-border bg-[#f7f8f3] shadow-none">
      {/* Header strip */}
      <div className="relative z-30 flex items-center justify-between border-b border-border/60 bg-white/60 px-4 py-2.5">
        <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-700">
          {translateSource('data topology · 5 sealed sources')}
        </p>
        <p className="font-mono text-[10px] text-muted-foreground">
          {translateSource('data has gravity · compute travels')}
        </p>
      </div>

      {/* Canvas — wider, shorter aspect ratio */}
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {/* Background grid + soft glow */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,12,8,.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,12,8,.05)_1px,transparent_1px)] bg-[size:24px_24px] opacity-50" />
        <div className="absolute inset-[14%] bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,.12),rgba(247,248,243,0)_60%)]" />

        {/* SVG line layer — viewBox 0–100, stretched non-uniformly. All
            endpoints sit slightly inside their cards so the strokes always
            tuck under the borders, regardless of card width. */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden
        >
          <defs>
            {SILOS.map((s) => (
              <path
                key={`p-${s.id}`}
                id={`travel-${s.id}`}
                d={`M ${s.x} ${s.y} L ${CVM.x} ${CVM.y}`}
              />
            ))}
            <path id="agg-out" d={`M ${CVM.x} ${CVM.y} L ${OUT.x} ${OUT.y}`} />
          </defs>

          {/* Silo → CVM dashed connectors (compute travels) */}
          {SILOS.map((s) => (
            <line
              key={`l-${s.id}`}
              x1={s.x}
              y1={s.y}
              x2={CVM.x}
              y2={CVM.y}
              stroke="rgba(34,211,238,0.7)"
              strokeWidth="1.4"
              strokeDasharray="3 3"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {/* Travelling lime particles silo → CVM */}
          {SILOS.map((s, i) => (
            <circle
              key={`c-${s.id}`}
              r="1.1"
              fill="rgb(197,255,46)"
              vectorEffect="non-scaling-stroke"
            >
              <animateMotion
                dur="3.5s"
                repeatCount="indefinite"
                begin={`${i * 0.6}s`}
              >
                <mpath href={`#travel-${s.id}`} />
              </animateMotion>
            </circle>
          ))}

          {/* CVM → multi-sig owner (vertical down) */}
          <line
            x1={CVM.x}
            y1={CVM.y}
            x2={MULTI.x}
            y2={MULTI.y}
            stroke="rgba(245,158,11,0.55)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
          />

          {/* CVM → output (solid amber, the only output channel) */}
          <line
            x1={CVM.x}
            y1={CVM.y}
            x2={OUT.x}
            y2={OUT.y}
            stroke="rgba(245,158,11,0.9)"
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            r="1.3"
            fill="rgb(245,158,11)"
            vectorEffect="non-scaling-stroke"
          >
            <animateMotion dur="2.6s" repeatCount="indefinite" begin="1.4s">
              <mpath href="#agg-out" />
            </animateMotion>
          </circle>

          {/* Output → receipt (vertical down to receipt card) */}
          <line
            x1={OUT.x}
            y1={OUT.y}
            x2={RECEIPT.x}
            y2={RECEIPT.y}
            stroke="rgba(245,158,11,0.55)"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Silo cards (left rail, top–bottom) */}
        {SILOS.map((s) => (
          <div
            key={`silo-${s.id}`}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2 border border-cyan-500/60 bg-card px-2.5 py-1.5 shadow-none"
            style={{ left: `${s.x}%`, top: `${s.y}%`, minWidth: '128px' }}
          >
            <p className="font-mono text-[9px] uppercase tracking-wider text-cyan-700">
              {s.loc} · sealed
            </p>
            <p className="text-[12px] font-medium text-foreground leading-tight">
              {s.label}
            </p>
            <p className="font-mono text-[10px] text-muted-foreground">
              {s.records}
            </p>
          </div>
        ))}

        {/* Center: Analysis CVM card with telemetry */}
        <div
          className="absolute z-20 -translate-x-1/2 -translate-y-1/2 border border-primary/60 bg-[#090b0a] text-white px-3 py-3 shadow-none"
          style={{ left: `${CVM.x}%`, top: `${CVM.y}%`, minWidth: '170px' }}
        >
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[9px] uppercase tracking-wider text-primary">
              analysis CVM
            </p>
            <span className="size-1.5 rounded-full bg-primary animate-[exa-status-blink_1.4s_ease-in-out_infinite]" />
          </div>
          <p className="mt-1.5 text-[14px] font-medium leading-tight">
            TDX + H100
          </p>
          <p className="font-mono text-[10px] text-white/55">
            cohort risk model
          </p>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            {[
              { k: 'cpu', v: 62 },
              { k: 'gpu', v: 84 },
              { k: 'mem', v: 48 },
            ].map((m) => (
              <div key={m.k}>
                <p className="font-mono text-[8px] uppercase tracking-wider text-white/50">
                  {m.k}
                </p>
                <div className="mt-1 h-[3px] bg-white/10">
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${m.v}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Multi-sig owner card — connected to CVM via vertical line */}
        <div
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2 border border-amber-500/40 bg-card px-2.5 py-1.5 shadow-none"
          style={{ left: `${MULTI.x}%`, top: `${MULTI.y}%`, minWidth: '180px' }}
        >
          <p className="font-mono text-[9px] uppercase tracking-wider text-amber-700">
            multi-sig owner · 5 / 5
          </p>
          <p className="font-mono text-[10px] text-muted-foreground leading-snug">
            DstackApp.sol · 0x73c2…be09
          </p>
        </div>

        {/* Output: signed aggregate */}
        <div
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2 border border-amber-500/60 bg-card px-2.5 py-1.5 shadow-none"
          style={{ left: `${OUT.x}%`, top: `${OUT.y}%`, minWidth: '160px' }}
        >
          <p className="font-mono text-[9px] uppercase tracking-wider text-amber-700">
            signed output
          </p>
          <p className="text-[12px] font-medium text-foreground leading-tight">
            dp-aggregate
          </p>
          <p className="font-mono text-[10px] text-muted-foreground">
            ε = 1.5 · ✓ verified
          </p>
        </div>

        {/* Receipt — connected to output via vertical line */}
        <div
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2 border border-border bg-card px-2.5 py-1.5"
          style={{
            left: `${RECEIPT.x}%`,
            top: `${RECEIPT.y}%`,
            minWidth: '170px',
          }}
        >
          <p className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
            receipt
          </p>
          <p className="font-mono text-[10px] text-muted-foreground leading-snug">
            sig chains TDX root + on-chain DstackApp
          </p>
        </div>
      </div>

      {/* Footer column legend */}
      <div className="grid grid-cols-3 border-t border-border/60 bg-white/40 font-mono text-[9px] uppercase tracking-wider">
        <div className="border-r border-border/60 px-3 py-2 text-cyan-700">
          {translateSource('sealed at source')}
        </div>
        <div className="border-r border-border/60 px-3 py-2 text-foreground text-center">
          {translateSource('attested compute')}
        </div>
        <div className="px-3 py-2 text-amber-700 text-right">
          {translateSource('signed aggregate out')}
        </div>
      </div>
    </div>
  )
}

export function DataHero() {
  const translateSource = useSourceT()
  const localizedHref = useLocalizedHref()

  return (
    <section className="overflow-hidden border-border border-b bg-[#f7f8f3] pt-8 pb-10 md:pt-10 md:pb-14">
      <div className="container max-w-[1440px]">
        <div className="mx-auto flex max-w-[1180px] flex-col items-stretch gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
          <div className="min-w-0">
            <p className="exa-kicker mb-4">
              {translateSource('Private AI Data · Compute-to-Data')}
            </p>
            <h1 className="font-display max-w-2xl text-balance leading-[1.05] tracking-tight text-foreground text-[34px] sm:text-[44px] lg:text-[52px]">
              {translateSource('Compute travels. Data stays.')}
            </h1>
            <p className="mt-4 max-w-lg text-balance text-[16px] leading-[1.4] text-muted-foreground sm:text-[18px]">
              {translateSource(
                'Sealed at source. Multi-sig on-chain. Only the agreed aggregate leaves the CVM, signed.',
              )}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <InlineAgentPromptButton prompt={DATA_COANALYSIS_PROMPT} />
              <a
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-border bg-card px-4 text-[15px] text-foreground transition hover:bg-muted"
                href="https://docs.phala.com/phala-cloud/confidential-ai/overview"
              target="_blank"
              rel="noopener noreferrer"
            >
                {translateSource('Read data docs')}
                <ExternalLink className="size-4" />
              </a>
              <a
                className="inline-flex h-11 items-center justify-center rounded-[4px] px-3 text-[15px] text-foreground transition hover:bg-muted"
                href={localizedHref('/contact')}
              >
                {translateSource('Talk to sales')}
              </a>
            </div>
          </div>
          <TopologyCanvas />
        </div>
      </div>
    </section>
  )
}
