// Cross-silo cohort directory in the Notion-database mockup idiom.
// Top: criteria chips that read as a sentence (HIPAA / GDPR / ≥3 owners).
// Below: a database-style table with a Match/Miss/Forming pill per criterion
// per cohort, exactly like the user's reference screenshot.

import { Check, Minus, X } from 'lucide-react'

import { cn } from '@/lib/utils'

type Status = 'match' | 'miss' | 'partial'

type Cohort = {
  name: string
  domain: string
  members: number
  records: string
  jurisdictions: string[]
  status: 'live' | 'forming'
  c1: Status // ≥3 owners
  c2: Status // multi-jurisdiction
  c3: Status // healthcare-grade compliance
}

const CRITERIA = [
  { tone: 'cyan', label: 'criteria 1', text: '≥ 3 owner orgs' },
  { tone: 'violet', label: 'criteria 2', text: 'multi-jurisdiction' },
  { tone: 'orange', label: 'criteria 3', text: 'HIPAA / GDPR-grade' },
] as const

const COHORTS: Cohort[] = [
  {
    name: 'Cardio-renal cohort study',
    domain: 'healthcare research',
    members: 4,
    records: '1.6M',
    jurisdictions: ['EU-West', 'EU-North', 'US-East', 'CH'],
    status: 'live',
    c1: 'match',
    c2: 'match',
    c3: 'match',
  },
  {
    name: 'Cross-bank fraud signals',
    domain: 'financial · AML',
    members: 6,
    records: '78M',
    jurisdictions: ['US-East', 'UK', 'SG', 'DE'],
    status: 'live',
    c1: 'match',
    c2: 'match',
    c3: 'partial',
  },
  {
    name: 'Rare-disease genomics',
    domain: 'genomics · research',
    members: 3,
    records: '54k',
    jurisdictions: ['EU-North', 'US-East', 'JP'],
    status: 'live',
    c1: 'match',
    c2: 'match',
    c3: 'match',
  },
  {
    name: 'Supply-chain risk benchmark',
    domain: 'B2B intelligence',
    members: 8,
    records: '12M',
    jurisdictions: ['US-East', 'EU', 'APAC'],
    status: 'forming',
    c1: 'match',
    c2: 'match',
    c3: 'miss',
  },
  {
    name: 'ICU readmission cohort',
    domain: 'clinical operations',
    members: 5,
    records: '320k',
    jurisdictions: ['US-East', 'CA', 'AU'],
    status: 'forming',
    c1: 'match',
    c2: 'match',
    c3: 'match',
  },
  {
    name: 'Insurance claim adjudication',
    domain: 'insurance · ops',
    members: 2,
    records: '4M',
    jurisdictions: ['US-East'],
    status: 'forming',
    c1: 'miss',
    c2: 'miss',
    c3: 'partial',
  },
]

const TONE: Record<(typeof CRITERIA)[number]['tone'], string> = {
  cyan: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-700',
  violet: 'border-violet-500/40 bg-violet-500/10 text-violet-700',
  orange: 'border-orange-500/40 bg-orange-500/10 text-orange-700',
}

function StatusPill({ status, label }: { status: Status; label: string }) {
  if (status === 'match') {
    return (
      <span className="inline-flex items-center gap-1 border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[11px] text-emerald-700">
        <Check className="size-3" />
        {label}
      </span>
    )
  }
  if (status === 'partial') {
    return (
      <span className="inline-flex items-center gap-1 border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[11px] text-amber-700">
        <Minus className="size-3" />
        {label}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 border border-red-500/40 bg-red-500/10 px-1.5 py-0.5 font-mono text-[11px] text-red-700">
      <X className="size-3" />
      {label}
    </span>
  )
}

export function CohortDirectory() {
  return (
    <section className="overflow-hidden border-border border-b bg-background py-16 md:py-24">
      <div className="container max-w-7xl">
        <div className="mb-8 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-start">
          <div>
            <p className="exa-kicker mb-4">multi-party studies on dstack</p>
            <h2 className="exa-section-title max-w-2xl text-foreground">
              Cross-silo cohorts running today.
            </h2>
          </div>
          <p className="max-w-xl text-muted-foreground text-base leading-7 lg:pt-12">
            Each consortium pins a single compose-hash; KMS only releases per-
            dataset keys when every owner has signed off through the multi-sig
            DstackApp owner.
          </p>
        </div>

        {/* Phala-green panel idiom matching landing "Every result can carry proof":
            bg-primary/80 with white grid-pattern overlay at low opacity. */}
        <div className="relative overflow-hidden border border-primary/40 bg-primary/80 p-5 md:p-8">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.14)_1px,transparent_1px)] bg-[size:64px_64px] opacity-35" />
          <div className="relative">
            {/* Criteria chips read as a sentence */}
            <div className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[13px]">
              <span className="text-foreground/70">show cohorts with</span>
              <span
                className={cn(
                  'inline-flex items-center gap-2 border px-2 py-1',
                  TONE.cyan,
                )}
              >
                <span className="text-[10px] uppercase tracking-wider opacity-70">
                  criteria 1
                </span>
                <span className="text-[12px] text-foreground">≥ 3 owners</span>
              </span>
              <span className="text-foreground/70">and</span>
              <span
                className={cn(
                  'inline-flex items-center gap-2 border px-2 py-1',
                  TONE.violet,
                )}
              >
                <span className="text-[10px] uppercase tracking-wider opacity-70">
                  criteria 2
                </span>
                <span className="text-[12px] text-foreground">
                  multi-jurisdiction
                </span>
              </span>
              <span className="text-foreground/70">and</span>
              <span
                className={cn(
                  'inline-flex items-center gap-2 border px-2 py-1',
                  TONE.orange,
                )}
              >
                <span className="text-[10px] uppercase tracking-wider opacity-70">
                  criteria 3
                </span>
                <span className="text-[12px] text-foreground">
                  HIPAA / GDPR-grade
                </span>
              </span>
            </div>

            {/* Database-style table */}
            <div className="overflow-x-auto border border-border bg-card">
              <div className="grid min-w-[820px] grid-cols-[minmax(220px,1.6fr)_minmax(120px,0.9fr)_minmax(120px,0.9fr)_minmax(140px,1.1fr)_minmax(140px,1.1fr)_minmax(160px,1.2fr)_120px] items-stretch border-b border-border bg-muted/30">
                {[
                  { l: 'name', tone: 'foreground' as const },
                  { l: 'owners', tone: 'foreground' as const },
                  { l: 'records', tone: 'foreground' as const },
                  { l: 'criteria 1', tone: 'cyan' as const },
                  { l: 'criteria 2', tone: 'violet' as const },
                  { l: 'criteria 3', tone: 'orange' as const },
                  { l: 'status', tone: 'foreground' as const },
                ].map((h) => (
                  <div
                    key={h.l}
                    className="border-l border-border first:border-l-0 px-4 py-3"
                  >
                    <p
                      className={cn(
                        'font-mono text-[10px] uppercase tracking-wider',
                        h.tone === 'cyan' && 'text-cyan-700',
                        h.tone === 'violet' && 'text-violet-700',
                        h.tone === 'orange' && 'text-orange-700',
                        h.tone === 'foreground' && 'text-muted-foreground',
                      )}
                    >
                      {h.l}
                    </p>
                  </div>
                ))}
              </div>
              {COHORTS.map((c, i) => (
                <div
                  key={c.name}
                  className={cn(
                    'grid min-w-[820px] grid-cols-[minmax(220px,1.6fr)_minmax(120px,0.9fr)_minmax(120px,0.9fr)_minmax(140px,1.1fr)_minmax(140px,1.1fr)_minmax(160px,1.2fr)_120px] items-stretch transition hover:bg-muted/30',
                    i < COHORTS.length - 1 && 'border-b border-border',
                  )}
                >
                  <div className="px-4 py-3">
                    <p className="text-[14px] font-medium text-foreground leading-tight">
                      {c.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                      {c.domain}
                    </p>
                  </div>
                  <div className="border-l border-border px-4 py-3 font-mono text-[12px] text-foreground">
                    {c.members}
                  </div>
                  <div className="border-l border-border px-4 py-3 font-mono text-[12px] text-foreground">
                    {c.records}
                  </div>
                  <div className="border-l border-border px-4 py-3">
                    <StatusPill
                      status={c.c1}
                      label={
                        c.c1 === 'match'
                          ? 'match'
                          : c.c1 === 'partial'
                            ? 'partial'
                            : 'miss'
                      }
                    />
                  </div>
                  <div className="border-l border-border px-4 py-3">
                    <StatusPill
                      status={c.c2}
                      label={
                        c.c2 === 'match'
                          ? 'match'
                          : c.c2 === 'partial'
                            ? 'partial'
                            : 'miss'
                      }
                    />
                  </div>
                  <div className="border-l border-border px-4 py-3">
                    <StatusPill
                      status={c.c3}
                      label={
                        c.c3 === 'match'
                          ? 'match'
                          : c.c3 === 'partial'
                            ? 'partial'
                            : 'miss'
                      }
                    />
                  </div>
                  <div className="border-l border-border px-4 py-3">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider',
                        c.status === 'live'
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700'
                          : 'border-amber-500/40 bg-amber-500/10 text-amber-700',
                      )}
                    >
                      <span
                        className={cn(
                          'size-1.5 rounded-full',
                          c.status === 'live'
                            ? 'bg-emerald-500 animate-[exa-status-blink_1.4s_ease-in-out_infinite]'
                            : 'bg-amber-500',
                        )}
                      />
                      {c.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 font-mono text-[11px] text-foreground/70">
              Match / partial / miss reflect on-chain state of each consortium's
              DstackApp multi-sig vs the criteria.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
