'use client'

import { Check, Copy, ExternalLink, X } from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'

import { TypingAnimation } from '@/components/magicui/terminal'
import {
  InlineAgentPromptButton,
  InlineCommandButton,
} from '@/components/product/marketing'
import { useLocalizedHref, useSourceT } from '@/i18n/client'
import { cn } from '@/lib/utils'

// Shared sharp blocks that replace the V2 marketing components on the
// solutions pages: FinalCta (replaces Cta4 + SolutionsCTA), TrustPanel (a black
// proof-rail band — provides visual contrast between cream sections),
// ComplianceStrip (replaces Compliance5), and FaqList (replaces Faq14).
// Square borders, mono labels, lime accent, no rounded card chrome.

type FinalCtaProps = {
  eyebrow?: string
  title: string
  description: string
  command: string
  commandLabel?: string
  /** Optional natural-language prompt to paste into Claude Code / Cursor / Codex.
   *  Renders an InlineAgentPromptButton next to the command button. */
  agentPrompt?: string
  agentPromptLabel?: string
  docsHref?: string
  docsLabel?: string
  contactHref?: string
  contactLabel?: string
  bullets?: string[]
}

export function FinalCta({
  eyebrow = 'Ready to deploy?',
  title,
  description,
  command,
  commandLabel,
  agentPrompt,
  agentPromptLabel,
  docsHref = 'https://docs.phala.com/phala-cloud/confidential-ai/overview',
  docsLabel = 'Read the docs',
  contactHref = '/contact',
  contactLabel = 'Talk to sales',
  bullets,
}: FinalCtaProps) {
  const translateSource = useSourceT()
  const localizedHref = useLocalizedHref()

  return (
    <section className="overflow-hidden border-border border-y bg-[#090b0a] py-12 text-white md:py-16">
      <div className="container max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.6fr)] lg:gap-20">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[.18em] text-primary">
              {translateSource(eyebrow)}
            </p>
            <h2 className="exa-section-title mt-5 max-w-3xl text-white">
              {translateSource(title)}
            </h2>
            <p className="mt-6 max-w-2xl text-base text-white/70 md:text-lg">
              {translateSource(description)}
            </p>

            <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row sm:items-center">
              <InlineCommandButton
                command={command}
                label={
                  commandLabel
                    ? translateSource(commandLabel)
                    : command.split(' ').slice(0, 2).join(' ')
                }
              />
              {agentPrompt ? (
                <InlineAgentPromptButton
                  prompt={agentPrompt}
                  label={translateSource(
                    agentPromptLabel ?? 'Vibe-code with Claude / Cursor / Codex',
                  )}
                  className="border-white/15 bg-white/[0.04] text-white hover:border-white/40 hover:bg-white/10"
                />
              ) : null}
              <a
                href={docsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-white/15 bg-white/[0.04] px-4 text-[15px] text-white transition hover:bg-white/10"
              >
                {translateSource(docsLabel)}
                <ExternalLink className="size-4" />
              </a>
              <a
                href={localizedHref(contactHref)}
                className="inline-flex h-11 items-center justify-center rounded-[4px] px-3 text-[15px] text-white/80 transition hover:text-white"
              >
                {translateSource(contactLabel)}
              </a>
            </div>
          </div>

          {bullets ? (
            <ul className="grid gap-px border border-white/10 bg-white/10">
              {bullets.map((b, i) => (
                <li
                  key={b}
                  className="flex items-start gap-3 bg-[#090b0a] p-4 text-[14px] text-white/80"
                >
                  <span className="font-mono text-[11px] text-primary mt-[3px]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="leading-snug">{translateSource(b)}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  )
}

type TrustPanelItem = {
  label: string
  value: string
  hint?: string
}

type TrustPanelProps = {
  eyebrow?: string
  title: string
  description?: string
  items: TrustPanelItem[]
}

export function TrustPanel({
  eyebrow = 'hardware proof rail',
  title,
  description,
  items,
}: TrustPanelProps) {
  const translateSource = useSourceT()

  return (
    <section className="overflow-hidden border-border border-y bg-[#090b0a] py-12 text-white md:py-16">
      <div className="container max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[.18em] text-primary">
              {translateSource(eyebrow)}
            </p>
            <h2 className="exa-section-title mt-5 max-w-2xl text-white">
              {translateSource(title)}
            </h2>
            {description ? (
              <p className="mt-6 max-w-xl text-base text-white/70 md:text-lg">
                {translateSource(description)}
              </p>
            ) : null}
            <div className="mt-8 h-px w-full bg-primary/40">
              <div className="h-full w-[40%] bg-primary animate-[exa-proof-pulse_3.6s_ease-in-out_infinite] origin-left" />
            </div>
          </div>
          <div className="grid gap-px border border-white/10 bg-white/10">
            {items.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between gap-6 bg-[#090b0a] p-5"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                    {translateSource(item.label)}
                  </p>
                  {item.hint ? (
                    <p className="mt-1 text-[13px] text-white/55">
                      {translateSource(item.hint)}
                    </p>
                  ) : null}
                </div>
                <p className="text-right text-[15px] text-white">
                  {translateSource(item.value)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

type ComplianceItem = {
  label: string
  status?: string
}

const DEFAULT_COMPLIANCE: ComplianceItem[] = [
  { label: 'SOC 2 Type I', status: 'certified' },
  { label: 'HIPAA', status: 'compliant' },
  { label: 'ISO 27001', status: 'in progress' },
  { label: 'GDPR', status: 'compliant' },
  { label: 'Uptime SLA', status: '99.9%' },
  { label: 'Enterprise support', status: '24/7' },
]

export function ComplianceStrip({
  items = DEFAULT_COMPLIANCE,
}: {
  items?: ComplianceItem[]
}) {
  const translateSource = useSourceT()

  return (
    <section className="border-border border-y bg-background py-12">
      <div className="container max-w-7xl">
        <p className="exa-kicker mb-5">
          {translateSource('Enterprise grade · audit ready')}
        </p>
        <div className="grid grid-cols-2 gap-px border border-border bg-border md:grid-cols-3 lg:grid-cols-6">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1 bg-card p-4 transition hover:bg-muted/50"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                {translateSource(item.label)}
              </p>
              {item.status ? (
                <p className="text-[13px] text-foreground">
                  {translateSource(item.status)}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

type LogoItem = {
  name: string
  src?: string
  mark?: string
  href?: string
}

type LogoStripProps = {
  eyebrow?: string
  items: LogoItem[]
}

export function LogoStrip({ eyebrow, items }: LogoStripProps) {
  return (
    <section className="border-border border-y bg-background">
      <div className="container max-w-7xl py-8">
        {eyebrow ? <p className="exa-kicker mb-4">{eyebrow}</p> : null}
        <div className="flex flex-wrap items-center gap-3">
          {items.map((item, i) => {
            const inner = (
              <span className="inline-flex h-11 items-center gap-2 border border-border bg-card px-3">
                <span className="flex size-5 items-center justify-center overflow-hidden bg-muted/40">
                  {item.src ? (
                    <img
                      src={item.src}
                      alt=""
                      className="max-h-4 max-w-4 object-contain"
                    />
                  ) : (
                    <span className="font-mono text-[9px] text-foreground">
                      {item.mark ?? item.name.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </span>
                <span className="font-mono text-[10px] text-primary">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[13px] text-foreground">{item.name}</span>
              </span>
            )
            return item.href ? (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:bg-muted/40"
              >
                {inner}
              </a>
            ) : (
              <div key={item.name}>{inner}</div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

type MetricCalloutItem = {
  value: string
  label: string
  hint?: string
  /** 0..1 progress fill in the visual rail under the metric */
  fill?: number
  /** sparkline series 0..1 normalized; if provided, drawn instead of fill bar */
  trend?: number[]
}

type MetricCalloutProps = {
  eyebrow?: string
  title: string
  body?: string
  attribution?: string
  metrics: MetricCalloutItem[]
}

export function MetricCallout({
  eyebrow = 'in production today',
  title,
  body,
  attribution,
  metrics,
}: MetricCalloutProps) {
  return (
    <section className="overflow-hidden border-border border-y bg-[#f7f8f3] py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(360px,0.55fr)] lg:gap-20">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[.18em] text-primary">
              {eyebrow}
            </p>
            <h2 className="exa-section-title mt-5 max-w-3xl text-foreground">
              {title}
            </h2>
            {body ? (
              <p className="mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">
                {body}
              </p>
            ) : null}
            {attribution ? (
              <p className="mt-6 font-mono text-[12px] text-muted-foreground">
                — {attribution}
              </p>
            ) : null}
          </div>
          <div className="grid gap-px border border-border bg-border">
            {metrics.map((m, i) => (
              <div key={m.label} className="bg-card p-5">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="exa-section-title text-foreground">{m.value}</p>
                  <p className="font-mono text-[10px] text-primary tracking-[.18em]">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                </div>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-primary">
                  {m.label}
                </p>
                {m.hint ? (
                  <p className="mt-1 text-[13px] text-muted-foreground">
                    {m.hint}
                  </p>
                ) : null}
                <MetricVisual fill={m.fill} trend={m.trend} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function MetricVisual({
  fill,
  trend,
  index = 0,
}: {
  fill?: number
  trend?: number[]
  index?: number
}) {
  if (trend && trend.length >= 2) {
    const max = Math.max(...trend, 0.0001)
    const points = trend
      .map((v, i) => {
        const x = (i / (trend.length - 1)) * 100
        const y = 24 - (v / max) * 22 - 1
        return `${x},${y}`
      })
      .join(' ')
    return (
      <svg
        viewBox="0 0 100 24"
        preserveAspectRatio="none"
        className="mt-4 h-6 w-full"
        aria-hidden
      >
        <polyline
          points={points}
          fill="none"
          stroke="rgb(197,255,46)"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points={`${points} 100,24 0,24`}
          fill="rgba(197,255,46,0.12)"
          stroke="none"
        />
      </svg>
    )
  }
  // Default: an animated meter bar that fills on first paint.
  const pct = Math.min(Math.max(fill ?? 1, 0), 1)
  return (
    <div className="mt-4 h-1 bg-border overflow-hidden">
      <div
        className="exa-meter h-full bg-primary"
        style={
          {
            ['--meter' as string]: pct,
            ['--i' as string]: index,
            width: `${pct * 100}%`,
          } as React.CSSProperties
        }
      />
    </div>
  )
}

type PipelineStep = {
  n: string
  title: string
  body: string
  icon?: ReactNode
}

type PipelineVisualProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  steps: PipelineStep[]
}

export function PipelineVisual({
  eyebrow,
  title,
  subtitle,
  steps,
}: PipelineVisualProps) {
  return (
    <section className="overflow-hidden py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="mb-10 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-center">
          <div>
            {eyebrow ? <p className="exa-kicker mb-4">{eyebrow}</p> : null}
            <h2 className="exa-section-title max-w-2xl text-foreground">
              {title}
            </h2>
          </div>
          {subtitle ? (
            <p className="max-w-xl text-muted-foreground text-base leading-7">
              {subtitle}
            </p>
          ) : null}
        </div>

        {/* Pipeline track */}
        <div className="relative">
          {/* Proof rail behind the icons */}
          <div className="absolute left-0 right-0 top-[28px] hidden h-px bg-border md:block" />
          <div className="absolute left-0 right-0 top-[28px] hidden h-px md:block">
            <div className="h-full w-[100%] origin-left bg-primary animate-[exa-proof-pulse_4s_ease-in-out_infinite]" />
          </div>

          <div className="grid gap-px border border-border bg-border md:grid-cols-5">
            {steps.map((step, i) => (
              <div
                key={step.n}
                className="group relative flex flex-col gap-3 bg-card p-5 transition hover:bg-muted/40"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="exa-cell-rise relative z-10 flex size-14 items-center justify-center border border-border bg-card text-foreground shadow-none transition group-hover:border-primary/60 group-hover:text-primary"
                    style={{ ['--i' as string]: i }}
                  >
                    {step.icon ?? null}
                  </span>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                    {step.n}
                  </p>
                </div>
                <h3 className="font-display text-[15px] font-semibold text-foreground leading-snug">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-[13px] leading-6">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// =====================================================================
// Page-specific signature blocks — each solution page should foreground
// ONE of these to give the page its own visual identity.
// =====================================================================

// Comparison table — for /solutions/confidential-training (Phala vs central)
type ComparisonRow = {
  label: string
  hint?: string
  ours: ReactNode
  theirs: ReactNode
}

type ComparisonTableProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  ourLabel: string
  ourSublabel?: string
  theirLabel: string
  theirSublabel?: string
  rows: ComparisonRow[]
}

export function ComparisonTable({
  eyebrow = 'side-by-side',
  title,
  subtitle,
  ourLabel,
  ourSublabel,
  theirLabel,
  theirSublabel,
  rows,
}: ComparisonTableProps) {
  return (
    <section className="overflow-hidden border-border border-b bg-background py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="mb-10 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-center">
          <div>
            <p className="exa-kicker mb-4">{eyebrow}</p>
            <h2 className="exa-section-title max-w-2xl text-foreground">
              {title}
            </h2>
          </div>
          {subtitle ? (
            <p className="max-w-xl text-muted-foreground text-base leading-7">
              {subtitle}
            </p>
          ) : null}
        </div>

        <div className="border border-border">
          {/* Header row */}
          <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)] items-stretch border-b border-border">
            <div className="bg-muted/30 p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                capability
              </p>
            </div>
            <div className="border-l border-border bg-[#090b0a] p-5 text-white">
              <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                {ourLabel}
              </p>
              {ourSublabel ? (
                <p className="mt-1 text-[12px] text-white/60">{ourSublabel}</p>
              ) : null}
            </div>
            <div className="border-l border-border bg-card p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {theirLabel}
              </p>
              {theirSublabel ? (
                <p className="mt-1 text-[12px] text-muted-foreground/70">
                  {theirSublabel}
                </p>
              ) : null}
            </div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <div
              key={row.label}
              className={cn(
                'grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)] items-stretch',
                i < rows.length - 1 && 'border-b border-border',
              )}
            >
              <div className="p-5">
                <p className="text-[14px] font-medium text-foreground">
                  {row.label}
                </p>
                {row.hint ? (
                  <p className="mt-1 text-[12px] text-muted-foreground">
                    {row.hint}
                  </p>
                ) : null}
              </div>
              <div className="border-l border-border bg-[#090b0a] p-5 text-white">
                {typeof row.ours === 'string' ? (
                  <span className="inline-flex items-center gap-1.5 text-[13px]">
                    <Check className="size-4 text-primary" />
                    {row.ours}
                  </span>
                ) : (
                  row.ours
                )}
              </div>
              <div className="border-l border-border p-5">
                {typeof row.theirs === 'string' ? (
                  <span className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground">
                    <X className="size-4 text-red-500/70" />
                    {row.theirs}
                  </span>
                ) : (
                  row.theirs
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Job catalog — for /solutions/fine-tuned-models (recipe templates)
type JobItem = {
  name: string
  base: string
  method: string
  hardware: string
  duration: string
  cost: string
  status?: 'ready' | 'busy'
}

type JobCatalogProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  jobs: JobItem[]
}

export function JobCatalog({
  eyebrow = 'fine-tune templates',
  title,
  subtitle,
  jobs,
}: JobCatalogProps) {
  return (
    <section className="overflow-hidden border-border border-b bg-background py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="mb-8 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-center">
          <div>
            <p className="exa-kicker mb-4">{eyebrow}</p>
            <h2 className="exa-section-title max-w-2xl text-foreground">
              {title}
            </h2>
          </div>
          {subtitle ? (
            <p className="max-w-xl text-muted-foreground text-base leading-7">
              {subtitle}
            </p>
          ) : null}
        </div>

        <div className="border border-border">
          {/* Header row */}
          <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,0.9fr)_minmax(0,0.9fr)_minmax(0,0.9fr)_minmax(0,0.7fr)] items-stretch border-b border-border bg-muted/30">
            {[
              'Recipe',
              'Base model',
              'Method',
              'Hardware',
              'Duration',
              'Est. cost',
            ].map((h) => (
              <div
                key={h}
                className="border-l border-border first:border-l-0 px-5 py-3"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {h}
                </p>
              </div>
            ))}
          </div>
          {jobs.map((job, i) => (
            <div
              key={job.name}
              className={cn(
                'grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,0.9fr)_minmax(0,0.9fr)_minmax(0,0.9fr)_minmax(0,0.7fr)] items-stretch transition hover:bg-muted/40',
                i < jobs.length - 1 && 'border-b border-border',
              )}
            >
              <div className="px-5 py-4">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      'size-1.5 rounded-full',
                      job.status === 'busy'
                        ? 'bg-amber-500 animate-[exa-status-blink_1.4s_ease-in-out_infinite]'
                        : 'bg-emerald-400',
                    )}
                  />
                  <p className="text-[14px] font-medium text-foreground">
                    {job.name}
                  </p>
                </div>
              </div>
              <div className="border-l border-border px-5 py-4 font-mono text-[12px] text-foreground/85">
                {job.base}
              </div>
              <div className="border-l border-border px-5 py-4 font-mono text-[12px] text-foreground/85">
                {job.method}
              </div>
              <div className="border-l border-border px-5 py-4 font-mono text-[12px] text-foreground/85">
                {job.hardware}
              </div>
              <div className="border-l border-border px-5 py-4 font-mono text-[12px] text-foreground/85">
                {job.duration}
              </div>
              <div className="border-l border-border px-5 py-4 font-mono text-[12px] text-primary">
                {job.cost}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Agent template gallery — for /solutions/ai-agents
type AgentTemplate = {
  name: string
  role: string
  model: string
  tools: string[]
  scope: string
  status?: 'live' | 'beta'
}

type AgentGalleryProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  agents: AgentTemplate[]
}

export function AgentGallery({
  eyebrow = 'agent templates',
  title,
  subtitle,
  agents,
}: AgentGalleryProps) {
  return (
    <section className="overflow-hidden border-border border-b bg-background py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="mb-8 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-center">
          <div>
            <p className="exa-kicker mb-4">{eyebrow}</p>
            <h2 className="exa-section-title max-w-2xl text-foreground">
              {title}
            </h2>
          </div>
          {subtitle ? (
            <p className="max-w-xl text-muted-foreground text-base leading-7">
              {subtitle}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {agents.map((a) => (
            <div
              key={a.name}
              className="flex flex-col gap-3 bg-card p-6 transition hover:bg-muted/40"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-orange-700">
                    {a.role}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-foreground">
                    {a.name}
                  </h3>
                </div>
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider',
                    a.status === 'beta'
                      ? 'border-amber-500/40 bg-amber-500/10 text-amber-700'
                      : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700',
                  )}
                >
                  <span
                    className={cn(
                      'size-1.5 rounded-full',
                      a.status === 'beta'
                        ? 'bg-amber-500'
                        : 'bg-emerald-500 animate-[exa-status-blink_1.4s_ease-in-out_infinite]',
                    )}
                  />
                  {a.status ?? 'live'}
                </span>
              </div>

              <div className="space-y-2 border-t border-border pt-3 text-[12px]">
                <div className="flex justify-between gap-3">
                  <span className="font-mono text-muted-foreground">model</span>
                  <span className="font-mono text-foreground/85">
                    {a.model}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="font-mono text-muted-foreground">scope</span>
                  <span className="font-mono text-orange-700">{a.scope}</span>
                </div>
              </div>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {a.tools.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1 border border-border bg-muted/30 px-2 py-0.5 font-mono text-[10px] text-foreground/75"
                  >
                    <span className="size-1 rounded-full bg-orange-500" />
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Consortium directory — for /solutions/private-ai-data
type ConsortiumEntry = {
  name: string
  domain: string
  members: number
  records: string
  jurisdictions: string[]
  status: 'live' | 'forming'
}

type ConsortiumDirectoryProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  entries: ConsortiumEntry[]
}

export function ConsortiumDirectory({
  eyebrow = 'active multi-party studies',
  title,
  subtitle,
  entries,
}: ConsortiumDirectoryProps) {
  return (
    <section className="overflow-hidden border-border border-b bg-background py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="mb-8 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-center">
          <div>
            <p className="exa-kicker mb-4">{eyebrow}</p>
            <h2 className="exa-section-title max-w-2xl text-foreground">
              {title}
            </h2>
          </div>
          {subtitle ? (
            <p className="max-w-xl text-muted-foreground text-base leading-7">
              {subtitle}
            </p>
          ) : null}
        </div>

        <div className="border border-border">
          <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)_minmax(0,0.7fr)_minmax(0,0.9fr)_minmax(0,1.4fr)_minmax(0,0.7fr)] items-stretch border-b border-border bg-muted/30">
            {[
              'Consortium',
              'Domain',
              'Owners',
              'Records',
              'Jurisdictions',
              'Status',
            ].map((h) => (
              <div
                key={h}
                className="border-l border-border first:border-l-0 px-5 py-3"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {h}
                </p>
              </div>
            ))}
          </div>
          {entries.map((e, i) => (
            <div
              key={e.name}
              className={cn(
                'grid grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)_minmax(0,0.7fr)_minmax(0,0.9fr)_minmax(0,1.4fr)_minmax(0,0.7fr)] items-stretch transition hover:bg-muted/40',
                i < entries.length - 1 && 'border-b border-border',
              )}
            >
              <div className="px-5 py-4">
                <p className="text-[14px] font-medium text-foreground">
                  {e.name}
                </p>
              </div>
              <div className="border-l border-border px-5 py-4 text-[13px] text-foreground/85">
                {e.domain}
              </div>
              <div className="border-l border-border px-5 py-4 font-mono text-[13px] text-cyan-700">
                {e.members}
              </div>
              <div className="border-l border-border px-5 py-4 font-mono text-[13px] text-foreground/85">
                {e.records}
              </div>
              <div className="border-l border-border px-5 py-4">
                <div className="flex flex-wrap gap-1">
                  {e.jurisdictions.map((j) => (
                    <span
                      key={j}
                      className="inline-flex items-center border border-border bg-muted/30 px-1.5 py-0.5 font-mono text-[10px] text-foreground/70"
                    >
                      {j}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border-l border-border px-5 py-4">
                <span
                  className={cn(
                    'inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider',
                    e.status === 'live'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700'
                      : 'border-amber-500/40 bg-amber-500/10 text-amber-700',
                  )}
                >
                  <span
                    className={cn(
                      'size-1.5 rounded-full',
                      e.status === 'live'
                        ? 'bg-emerald-500 animate-[exa-status-blink_1.4s_ease-in-out_infinite]'
                        : 'bg-amber-500',
                    )}
                  />
                  {e.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Use-case grid (3-up cards with mini system diagrams)
type UseCase = {
  icon?: ReactNode
  diagram?: ReactNode
  title: string
  body: string
  example?: string
}

type UseCaseGridProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  cases: UseCase[]
}

export function UseCaseGrid({
  eyebrow = 'what you can build',
  title,
  subtitle,
  cases,
}: UseCaseGridProps) {
  return (
    <section className="overflow-hidden py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="mb-10 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-center">
          <div>
            <p className="exa-kicker mb-4">{eyebrow}</p>
            <h2 className="exa-section-title max-w-2xl text-foreground">
              {title}
            </h2>
          </div>
          {subtitle ? (
            <p className="max-w-xl text-muted-foreground text-base leading-7">
              {subtitle}
            </p>
          ) : null}
        </div>
        <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
          {cases.map((c, i) => (
            <div
              key={c.title}
              className="flex flex-col gap-4 bg-card p-6 transition hover:bg-muted/40"
            >
              <div className="relative h-32 overflow-hidden border border-border bg-muted/20">
                {c.diagram ?? <DefaultUseCaseDiagram i={i} />}
                <p className="absolute top-2 right-2 font-mono text-[10px] uppercase tracking-wider text-primary">
                  {String(i + 1).padStart(2, '0')}
                </p>
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {c.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-6">
                {c.body}
              </p>
              {c.example ? (
                <p className="font-mono text-[11px] text-foreground/70 border-t border-border pt-3 mt-auto">
                  e.g. {c.example}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function DefaultUseCaseDiagram({ i }: { i: number }) {
  const palette = ['rgba(34,211,238,', 'rgba(167,139,250,', 'rgba(251,146,60,']
  const c = palette[i % 3]
  return (
    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,12,8,.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,12,8,.04)_1px,transparent_1px)] bg-[size:16px_16px]">
      <svg
        aria-hidden
        viewBox="0 0 200 96"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <rect
          x="14"
          y="22"
          width="40"
          height="22"
          fill="white"
          stroke={`${c}.7)`}
          strokeWidth="1.2"
        />
        <rect
          x="14"
          y="50"
          width="40"
          height="22"
          fill="white"
          stroke={`${c}.7)`}
          strokeWidth="1.2"
        />
        <rect
          x="80"
          y="32"
          width="44"
          height="32"
          fill="#090b0a"
          stroke="rgb(197,255,46)"
          strokeWidth="1.2"
        />
        <rect
          x="86"
          y="38"
          width="32"
          height="2"
          fill="rgb(197,255,46)"
          opacity="0.5"
        />
        <rect
          x="86"
          y="44"
          width="22"
          height="2"
          fill="rgb(197,255,46)"
          opacity="0.4"
        />
        <rect
          x="86"
          y="50"
          width="28"
          height="2"
          fill="rgb(197,255,46)"
          opacity="0.6"
        />
        <rect
          x="146"
          y="38"
          width="40"
          height="20"
          fill="white"
          stroke="rgba(245,158,11,0.7)"
          strokeWidth="1.2"
        />
        <line
          x1="150"
          y1="44"
          x2="178"
          y2="44"
          stroke="rgba(245,158,11,0.7)"
          strokeWidth="1"
        />
        <line
          x1="150"
          y1="49"
          x2="172"
          y2="49"
          stroke="rgba(245,158,11,0.7)"
          strokeWidth="1"
        />
        <path
          d={`M 54 33 C 68 33, 68 48, 80 48`}
          stroke={`${c}.85)`}
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d={`M 54 61 C 68 61, 68 48, 80 48`}
          stroke={`${c}.85)`}
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d={`M 124 48 C 134 48, 136 48, 146 48`}
          stroke="rgba(245,158,11,0.85)"
          strokeWidth="1.5"
          fill="none"
          strokeDasharray="2.5 2.5"
        />
        <circle cx="102" cy="48" r="2" fill="rgb(197,255,46)">
          <animate
            attributeName="opacity"
            values="0.4;1;0.4"
            dur="1.6s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>
    </div>
  )
}

type CodeTab = {
  language: string
  filename?: string
  code: string
}

type CodeTabPanelProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  tabs: CodeTab[]
  trailing?: ReactNode
}

export function CodeTabPanel({
  eyebrow = 'API · CLI · SDK',
  title,
  subtitle,
  tabs,
  trailing,
}: CodeTabPanelProps) {
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const tab = tabs[active]

  async function copyCode() {
    if (!tab) return
    await navigator.clipboard.writeText(tab.code)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <section className="overflow-hidden py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="mb-8 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-center">
          <div>
            <p className="exa-kicker mb-4">{eyebrow}</p>
            <h2 className="exa-section-title max-w-2xl text-foreground">
              {title}
            </h2>
          </div>
          {subtitle ? (
            <p className="max-w-xl text-muted-foreground text-base leading-7">
              {subtitle}
            </p>
          ) : null}
        </div>

        <div className="border border-border bg-[#070908]">
          <div className="flex items-center justify-between border-white/10 border-b px-1 py-1">
            <div className="flex">
              {tabs.map((t, i) => (
                <button
                  key={t.language}
                  onClick={() => setActive(i)}
                  className={cn(
                    'inline-flex h-9 items-center gap-2 px-4 font-mono text-[12px] transition',
                    i === active
                      ? 'bg-white/8 text-white'
                      : 'text-white/50 hover:text-white',
                  )}
                  type="button"
                >
                  <span className="text-primary">●</span>
                  {t.language}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={copyCode}
              className="inline-flex h-9 items-center gap-2 px-3 font-mono text-[12px] text-white/55 transition hover:text-primary"
            >
              {copied ? 'copied' : 'copy'}
              <Copy className="size-3.5" />
            </button>
          </div>
          {tab?.filename ? (
            <div className="border-white/10 border-b px-5 py-2 font-mono text-[11px] text-white/45">
              {tab.filename}
            </div>
          ) : null}
          <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-6 text-white/90">
            <TypingAnimation
              key={active}
              as="code"
              className="font-mono text-[13px] leading-6 text-white/90"
              duration={8}
            >
              {tab?.code ?? ''}
            </TypingAnimation>
          </pre>
        </div>

        {trailing ? <div className="mt-6">{trailing}</div> : null}
      </div>
    </section>
  )
}

// Customer proof — a single section combining named customers/case studies
// with the compliance strip. Replaces the previous separate ComplianceStrip
// and Casestudies sections per the design-system doc's 6-section template.

type CustomerProofItem = {
  name: string
  role?: string
  href?: string
  src?: string
  metric?: string
  quote?: string
}

type CustomerProofProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  customers: CustomerProofItem[]
  compliance?: ComplianceItem[]
}

export function CustomerProof({
  eyebrow = 'in production today',
  title,
  subtitle,
  customers,
  compliance = DEFAULT_COMPLIANCE,
}: CustomerProofProps) {
  return (
    <section className="overflow-hidden border-border border-y bg-background py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="mb-10 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-center">
          <div>
            <p className="exa-kicker mb-4">{eyebrow}</p>
            <h2 className="exa-section-title max-w-2xl text-foreground">
              {title}
            </h2>
          </div>
          {subtitle ? (
            <p className="max-w-xl text-muted-foreground text-base leading-7">
              {subtitle}
            </p>
          ) : null}
        </div>

        {/* Customer / case study row */}
        <div className="grid grid-cols-1 gap-px border border-border bg-border md:grid-cols-3">
          {customers.map((c) => {
            const inner = (
              <div className="flex h-full flex-col gap-3 bg-card p-5 transition hover:bg-muted/40">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {c.src ? (
                      <img
                        src={c.src}
                        alt=""
                        className="h-5 max-w-24 object-contain object-left"
                      />
                    ) : (
                      <span className="font-mono text-[11px] uppercase tracking-wider text-foreground">
                        {c.name}
                      </span>
                    )}
                  </div>
                  {c.role ? (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {c.role}
                    </span>
                  ) : null}
                </div>
                {c.src ? (
                  <p className="text-[14px] font-medium text-foreground">
                    {c.name}
                  </p>
                ) : null}
                {c.quote ? (
                  <p className="text-[13px] leading-6 text-muted-foreground">
                    “{c.quote}”
                  </p>
                ) : null}
                {c.metric ? (
                  <p className="mt-auto border-t border-border pt-3 font-mono text-[11px] text-primary">
                    {c.metric}
                  </p>
                ) : null}
              </div>
            )
            return c.href ? (
              <a
                key={c.name}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {inner}
              </a>
            ) : (
              <div key={c.name}>{inner}</div>
            )
          })}
        </div>

        {/* Compliance row */}
        <div className="mt-10">
          <p className="exa-kicker mb-4">enterprise grade · audit ready</p>
          <div className="grid grid-cols-2 gap-px border border-border bg-border md:grid-cols-3 lg:grid-cols-6">
            {compliance.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 bg-card p-4 transition hover:bg-muted/50"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                  {item.label}
                </p>
                {item.status ? (
                  <p className="text-[13px] text-foreground">{item.status}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

type FaqItem = { q: string; a: ReactNode }

type FaqGroup = {
  category?: string
  items: FaqItem[]
}

type FaqListProps = {
  title?: string
  subtitle?: string
  groups: FaqGroup[]
}

export function FaqList({
  title = 'Frequently asked',
  subtitle,
  groups,
}: FaqListProps) {
  return (
    <section className="overflow-hidden py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="mb-10 grid gap-6 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.6fr)] lg:items-center">
          <h2 className="exa-section-title max-w-xl text-foreground">
            {title}
          </h2>
          {subtitle ? (
            <p className="max-w-xl text-muted-foreground text-base leading-7">
              {subtitle}
            </p>
          ) : null}
        </div>
        <div className="grid gap-12 lg:grid-cols-3">
          {groups.map((group, gi) => (
            <div key={group.category ?? gi}>
              {group.category ? (
                <p className="font-mono text-[11px] uppercase tracking-wider text-primary mb-4">
                  {String(gi + 1).padStart(2, '0')} · {group.category}
                </p>
              ) : null}
              <dl className="grid gap-px border border-border bg-border">
                {group.items.map((item) => (
                  <div
                    key={typeof item.q === 'string' ? item.q : undefined}
                    className="bg-card p-5"
                  >
                    <dt className="text-[15px] font-medium text-foreground">
                      {item.q}
                    </dt>
                    <dd className="mt-2 text-[14px] leading-6 text-muted-foreground">
                      {item.a}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
