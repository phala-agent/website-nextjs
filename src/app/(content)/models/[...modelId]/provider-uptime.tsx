'use client'

import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

import {
  getModelProviderIcon,
  type ModelUptime,
  type ProviderUptimeBucket,
  type ProviderUptimeEntry,
} from '@/lib/ai-models'
import { cn } from '@/lib/utils'

const utcDate = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC',
  month: 'short',
  day: 'numeric',
})
const utcHour = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC',
  hour: 'numeric',
})
const utcWeekday = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC',
  weekday: 'short',
})

function fmtMs(ms: number): string {
  if (ms >= 1000) return `${(ms / 1000).toFixed(ms >= 10000 ? 0 : 1)}s`
  return `${Math.round(ms)}ms`
}

function fmtTps(t: number): string {
  return `${Math.round(t)} tps`
}

function fmtPct(u: number | null): string {
  return u === null ? '—' : `${(u * 100).toFixed(2)}%`
}

function latestUptime(buckets: ProviderUptimeBucket[]): number | null {
  for (let i = buckets.length - 1; i >= 0; i--) {
    if (buckets[i].uptime !== null) return buckets[i].uptime
  }
  return null
}

function thirdsHealth(buckets: ProviderUptimeBucket[]): (number | null)[] {
  const size = Math.ceil(buckets.length / 3) || 1
  return [0, 1, 2].map((k) => {
    const slice = buckets
      .slice(k * size, (k + 1) * size)
      .filter((b) => b.uptime !== null)
    if (slice.length === 0) return null
    return slice.reduce((s, b) => s + (b.uptime ?? 0), 0) / slice.length
  })
}

function healthColor(u: number | null): string {
  if (u === null) return 'bg-muted-foreground/25'
  if (u >= 0.99) return 'bg-emerald-500'
  if (u >= 0.95) return 'bg-amber-500'
  return 'bg-red-500'
}

function uptimeTextClass(uptime: number | null): string {
  if (uptime === null) return 'text-muted-foreground'
  if (uptime >= 0.99) return 'text-emerald-600'
  if (uptime >= 0.95) return 'text-amber-600'
  return 'text-red-600'
}

function hourRangeLabel(hourISO: string): string {
  const start = new Date(hourISO)
  const end = new Date(start.getTime() + 3_600_000)
  const startDate = utcDate.format(start)
  const endDate = utcDate.format(end)
  const startTime = utcHour.format(start)
  const endTime = utcHour.format(end)
  return startDate === endDate
    ? `${startDate}, ${startTime} – ${endTime}`
    : `${startDate}, ${startTime} – ${endDate}, ${endTime}`
}

function fullRangeLabel(buckets: ProviderUptimeBucket[]): string {
  if (buckets.length === 0) return ''
  const first = new Date(buckets[0].hour)
  const last = new Date(
    new Date(buckets[buckets.length - 1].hour).getTime() + 3_600_000,
  )
  return `${utcDate.format(first)} – ${utcDate.format(last)}`
}

function weekdayTicks(
  buckets: ProviderUptimeBucket[],
): { index: number; label: string }[] {
  if (buckets.length === 0) return []
  const dayKey = (d: Date) =>
    `${d.getUTCFullYear()}-${d.getUTCMonth()}-${d.getUTCDate()}`
  const currentDay = dayKey(new Date(buckets[buckets.length - 1].hour))
  const ticks: { index: number; label: string }[] = []
  let last: string | null = null
  buckets.forEach((b, i) => {
    const d = new Date(b.hour)
    const key = dayKey(d)
    if (key !== last && key !== currentDay) {
      ticks.push({ index: i, label: utcWeekday.format(d) })
    }
    last = key
  })
  return ticks
}

// Friendlier display names than the raw API provider slugs. Covers every
// provider the catalog currently returns; unknown ones fall back to title case.
const PROVIDER_LABELS: Record<string, string> = {
  phala: 'Phala',
  'near-ai': 'Near AI',
  nearai: 'Near AI',
  near: 'Near AI',
  chutes: 'Chutes',
  tinfoil: 'Tinfoil',
  '0g': '0G',
  zerog: '0G',
  redpill: 'RedPill',
  openai: 'OpenAI',
  anthropic: 'Anthropic',
  google: 'Google',
  'x-ai': 'xAI',
  xai: 'xAI',
  openrouter: 'OpenRouter',
}

function titleCase(slug: string): string {
  return slug
    .split(/[-_\s]+/)
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ')
}

function providerLabel(name: string): string {
  return PROVIDER_LABELS[name.toLowerCase()] ?? titleCase(name)
}

const MINI_KEYS = ['old', 'mid', 'recent']

function MiniUptimeBars({ buckets }: { buckets: ProviderUptimeBucket[] }) {
  const thirds = thirdsHealth(buckets)
  return (
    <span className="inline-flex h-3.5 items-end gap-px" aria-hidden="true">
      {thirds.map((v, i) => (
        <span key={MINI_KEYS[i]} className={cn('h-full w-1', healthColor(v))} />
      ))}
    </span>
  )
}

function UptimeChart({ buckets }: { buckets: ProviderUptimeBucket[] }) {
  const [hovered, setHovered] = useState<number | null>(null)
  const hoveredBucket = hovered !== null ? buckets[hovered] : undefined
  const rangeLabel = hoveredBucket
    ? hourRangeLabel(hoveredBucket.hour)
    : fullRangeLabel(buckets)
  const shown = hoveredBucket ? hoveredBucket.uptime : latestUptime(buckets)

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-mono text-[11px] text-muted-foreground">
          {rangeLabel}
        </span>
        <span
          className={cn(
            'font-mono text-[13px] font-semibold',
            uptimeTextClass(shown),
          )}
        >
          {fmtPct(shown)}
        </span>
      </div>

      <div className="relative pt-2">
        {hoveredBucket && (
          <span
            className={cn(
              'pointer-events-none absolute top-0 h-1.5 w-1.5 -translate-x-1/2',
              healthColor(hoveredBucket.uptime),
            )}
            style={{
              left: `${(((hovered ?? 0) + 0.5) / buckets.length) * 100}%`,
            }}
          />
        )}
        <div
          role="img"
          aria-label="Hourly uptime, last 72 hours"
          className="flex h-6 items-stretch gap-px overflow-hidden"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            const idx = Math.floor(
              ((e.clientX - rect.left) / rect.width) * buckets.length,
            )
            setHovered(Math.min(buckets.length - 1, Math.max(0, idx)))
          }}
          onMouseLeave={() => setHovered(null)}
        >
          {buckets.map((bucket) => (
            <span
              key={bucket.hour}
              className={cn('flex-1', healthColor(bucket.uptime))}
            />
          ))}
        </div>
      </div>

      <div className="relative h-4 font-mono text-[11px] text-muted-foreground">
        {weekdayTicks(buckets).map((tick, ti) => (
          <span
            key={tick.index}
            className={cn('absolute', ti !== 0 && '-translate-x-1/2')}
            style={
              ti === 0
                ? { left: 0 }
                : { left: `${((tick.index + 0.5) / buckets.length) * 100}%` }
            }
          >
            {tick.label}
          </span>
        ))}
        <span className="absolute right-0">Now</span>
      </div>
    </div>
  )
}

function ProviderRow({
  entry,
  routeLabel,
  labels,
}: {
  entry: ProviderUptimeEntry
  routeLabel?: string
  labels: UptimeLabels
}) {
  const [expanded, setExpanded] = useState(false)
  const buckets = entry.buckets ?? []
  const canExpand = buckets.length > 0
  const name = entry.provider

  return (
    <div className="bg-card">
      <button
        type="button"
        disabled={!canExpand}
        onClick={canExpand ? () => setExpanded((e) => !e) : undefined}
        className={cn(
          'grid w-full grid-cols-[1fr_auto] items-center gap-3 p-3 text-left sm:grid-cols-[minmax(150px,1fr)_84px_104px_128px]',
          canExpand && 'cursor-pointer transition-colors hover:bg-[#f7f8f3]',
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <ChevronRight
            className={cn(
              'size-4 shrink-0 text-muted-foreground transition-transform',
              canExpand ? 'opacity-100' : 'opacity-0',
              expanded && 'rotate-90',
            )}
          />
          <span className="flex size-8 items-center justify-center border border-border bg-background">
            <Image
              alt=""
              className="size-5 object-contain"
              height={20}
              width={20}
              src={getModelProviderIcon(name)}
              unoptimized
            />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[14px] font-medium">
              {providerLabel(name)}
            </p>
            {routeLabel && entry.is_self ? (
              <p className="font-mono text-[11px] text-muted-foreground">
                {routeLabel}
              </p>
            ) : null}
          </div>
        </div>

        <div className="hidden text-right sm:block">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            {labels.ttft}
          </p>
          <p className="mt-1 font-mono text-[13px]">
            {entry.ttft_ms != null ? fmtMs(entry.ttft_ms) : '—'}
          </p>
        </div>

        <div className="hidden text-right sm:block">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            {labels.throughput}
          </p>
          <p className="mt-1 font-mono text-[13px]">
            {entry.tps != null ? fmtTps(entry.tps) : '—'}
          </p>
        </div>

        <div className="text-right">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            {labels.uptime}
          </p>
          <span className="mt-1 inline-flex items-center justify-end gap-2">
            {canExpand && <MiniUptimeBars buckets={buckets} />}
            <span
              className={cn(
                'font-mono text-[13px] font-semibold',
                uptimeTextClass(entry.uptime),
              )}
            >
              {fmtPct(entry.uptime)}
            </span>
          </span>
        </div>
      </button>

      {expanded && canExpand ? (
        <div className="border-border border-t bg-[#f7f8f3] p-3">
          <UptimeChart buckets={buckets} />
        </div>
      ) : null}
    </div>
  )
}

interface UptimeLabels {
  title: string
  window: string
  ttft: string
  throughput: string
  uptime: string
}

export function ProviderUptimeSection({
  data,
  routeLabel,
  labels,
}: {
  data: ModelUptime
  routeLabel?: string
  labels: UptimeLabels
}) {
  if (!data?.providers?.length) return null

  return (
    <div className="mt-4 overflow-hidden border border-border bg-card">
      <div className="flex items-center justify-between gap-3 border-border border-b p-3">
        <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted-foreground">
          {labels.title}
        </p>
        <span className="font-mono text-[11px] text-muted-foreground">
          {labels.window}
        </span>
      </div>
      <div className="grid gap-px bg-border">
        {data.providers.map((entry) => (
          <ProviderRow
            key={entry.provider}
            entry={entry}
            routeLabel={routeLabel}
            labels={labels}
          />
        ))}
      </div>
    </div>
  )
}
