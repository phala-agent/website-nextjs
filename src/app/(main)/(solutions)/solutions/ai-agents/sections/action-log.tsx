'use client'

import {
  Calendar,
  Mail,
  Search,
  Settings,
  TrendingUp,
  Users,
} from 'lucide-react'
import { useState } from 'react'

import { cn } from '@/lib/utils'

// Live Sign-RPC action-log viewer. Replaces the generic UseCaseGrid on the
// agents page. 14 rows of real-shaped log entries, filterable by tool category.

type LogEntry = {
  ts: string
  agent: string
  tool: string
  args: string
  sig: string
  cat: 'email' | 'calendar' | 'crm' | 'finance' | 'ops' | 'research'
}

const ENTRIES: LogEntry[] = [
  {
    ts: '14:00:01',
    agent: 'support-bot-v3.2',
    tool: 'crm.read',
    args: 'lookup(account=acme)',
    sig: '0x9c1a…f7e2',
    cat: 'crm',
  },
  {
    ts: '14:00:03',
    agent: 'inbox-triage',
    tool: 'gmail.read',
    args: 'list(after=09:00)',
    sig: '0x4f2c…a91e',
    cat: 'email',
  },
  {
    ts: '14:00:04',
    agent: 'support-bot-v3.2',
    tool: 'stripe.read',
    args: 'charge(id=ch_3O…)',
    sig: '0xc3d4…f7e2',
    cat: 'finance',
  },
  {
    ts: '14:00:08',
    agent: 'cal-bot',
    tool: 'calendar.read',
    args: 'free(2026-05-05, 30m)',
    sig: '0xa1b2…d4f6',
    cat: 'calendar',
  },
  {
    ts: '14:00:11',
    agent: 'pnl-monitor',
    tool: 'wallet.read',
    args: 'balance(addr=0xab…)',
    sig: '0xe5f6…b8c0',
    cat: 'finance',
  },
  {
    ts: '14:00:14',
    agent: 'inbox-triage',
    tool: 'gmail.compose',
    args: 'draft(thread=18b4…)',
    sig: '0x7d8e…2f1a',
    cat: 'email',
  },
  {
    ts: '14:00:18',
    agent: 'research-bot',
    tool: 'web.search',
    args: '"phala dstack v0.6"',
    sig: '0x6e9f…c3d4',
    cat: 'research',
  },
  {
    ts: '14:00:21',
    agent: 'devops-bot',
    tool: 'github.write',
    args: 'pr.merge(123)',
    sig: '0xb1a2…f0e7',
    cat: 'ops',
  },
  {
    ts: '14:00:24',
    agent: 'support-bot-v3.2',
    tool: 'zendesk.write',
    args: 'ticket.reply(8421)',
    sig: '0x3d4e…7a8b',
    cat: 'crm',
  },
  {
    ts: '14:00:27',
    agent: 'cal-bot',
    tool: 'calendar.write',
    args: 'create(slot=15:00)',
    sig: '0x8c9d…e1f2',
    cat: 'calendar',
  },
  {
    ts: '14:00:31',
    agent: 'pnl-monitor',
    tool: 'webhook.send',
    args: 'alert(threshold=2.5%)',
    sig: '0xf2e3…d4c5',
    cat: 'finance',
  },
  {
    ts: '14:00:35',
    agent: 'devops-bot',
    tool: 'sentry.read',
    args: 'errors(env=prod)',
    sig: '0x5b6c…7d8e',
    cat: 'ops',
  },
  {
    ts: '14:00:39',
    agent: 'inbox-triage',
    tool: 'gmail.read',
    args: 'list(label=INBOX)',
    sig: '0xa9b8…c7d6',
    cat: 'email',
  },
  {
    ts: '14:00:43',
    agent: 'research-bot',
    tool: 'doc.write',
    args: 'append(notes.md)',
    sig: '0x4e5f…6a7b',
    cat: 'research',
  },
]

const FILTERS = [
  { key: 'all', label: 'all', count: ENTRIES.length, Icon: null },
  {
    key: 'email',
    label: 'email',
    count: ENTRIES.filter((e) => e.cat === 'email').length,
    Icon: Mail,
  },
  {
    key: 'calendar',
    label: 'calendar',
    count: ENTRIES.filter((e) => e.cat === 'calendar').length,
    Icon: Calendar,
  },
  {
    key: 'crm',
    label: 'CRM',
    count: ENTRIES.filter((e) => e.cat === 'crm').length,
    Icon: Users,
  },
  {
    key: 'finance',
    label: 'finance',
    count: ENTRIES.filter((e) => e.cat === 'finance').length,
    Icon: TrendingUp,
  },
  {
    key: 'ops',
    label: 'ops',
    count: ENTRIES.filter((e) => e.cat === 'ops').length,
    Icon: Settings,
  },
  {
    key: 'research',
    label: 'research',
    count: ENTRIES.filter((e) => e.cat === 'research').length,
    Icon: Search,
  },
] as const

export function AgentsActionLog() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['key']>('all')
  const rows =
    filter === 'all' ? ENTRIES : ENTRIES.filter((e) => e.cat === filter)

  return (
    <section className="overflow-hidden border-border border-b bg-background py-16 md:py-24">
      <div className="container max-w-7xl">
        <div className="mb-8 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-start">
          <div>
            <p className="exa-kicker mb-4">live · Sign-RPC action log</p>
            <h2 className="exa-section-title max-w-2xl text-foreground">
              Every tool call leaves a tamper-evident receipt.
            </h2>
          </div>
          <p className="max-w-xl text-muted-foreground text-base leading-7 lg:pt-12">
            Each row is a real-shaped Sign-RPC entry: agent identity, tool, args
            hash, and a per-app key signature that chains to the TDX root.
            Auditors verify the log offline — Phala isn't in the trust chain.
          </p>
        </div>

        {/* Filter chips */}
        <div className="mb-6 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={cn(
                'inline-flex h-8 items-center gap-2 border px-3 font-mono text-[11px] transition',
                f.key === filter
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-card text-foreground hover:bg-muted',
              )}
            >
              {f.Icon ? (
                <f.Icon className="size-3.5" />
              ) : (
                <span
                  className={cn(
                    'size-1.5 rounded-full',
                    f.key === filter ? 'bg-primary' : 'bg-muted-foreground/40',
                  )}
                />
              )}
              {f.label}
              <span className="text-muted-foreground">{f.count}</span>
            </button>
          ))}
        </div>

        {/* Log viewer */}
        <div className="border border-border bg-[#070908] text-white">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500/70" />
              <span className="font-mono text-[11px] text-white/55">
                action.log · streaming
              </span>
            </div>
            <p className="font-mono text-[10px] text-primary tracking-wider">
              tamper detected · 0
            </p>
          </div>
          <div className="grid grid-cols-[80px_minmax(0,1.6fr)_minmax(0,1.2fr)_minmax(0,1.6fr)_minmax(0,1.2fr)_72px] items-stretch border-b border-white/10 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-white/45">
            <span>ts</span>
            <span>agent</span>
            <span>tool</span>
            <span>args</span>
            <span>signature</span>
            <span className="text-right">verify</span>
          </div>
          <div className="divide-y divide-white/5">
            {rows.map((e, i) => (
              <div
                key={`${e.ts}-${e.tool}-${i}`}
                className="grid grid-cols-[80px_minmax(0,1.6fr)_minmax(0,1.2fr)_minmax(0,1.6fr)_minmax(0,1.2fr)_72px] items-stretch px-4 py-2.5 font-mono text-[11px]"
              >
                <span className="text-white/45">{e.ts}</span>
                <span className="text-white/85 truncate">{e.agent}</span>
                <span className="text-orange-400 truncate">{e.tool}</span>
                <span className="text-white/65 truncate">{e.args}</span>
                <span className="text-amber-400 truncate">{e.sig}</span>
                <span className="text-emerald-400 text-right">✓</span>
              </div>
            ))}
            {/* live indicator row */}
            <div className="grid grid-cols-[80px_minmax(0,1.6fr)_minmax(0,1.2fr)_minmax(0,1.6fr)_minmax(0,1.2fr)_72px] px-4 py-2.5 font-mono text-[11px] text-white/35">
              <span>14:00:47</span>
              <span className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary animate-[exa-status-blink_1s_ease-in-out_infinite]" />
                <span className="text-white/55">awaiting next call</span>
              </span>
              <span>—</span>
              <span>—</span>
              <span>—</span>
              <span className="text-right">—</span>
            </div>
          </div>
          <div className="border-t border-white/10 px-4 py-2.5 font-mono text-[10px] text-white/45 flex items-center justify-between">
            <span>
              chain · per-app key → KMS root → TDX root + DstackApp.sol
            </span>
            <span className="text-primary">
              {rows.length} rows · all verified offline
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
