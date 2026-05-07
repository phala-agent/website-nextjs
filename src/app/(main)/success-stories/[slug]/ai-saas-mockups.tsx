'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Check, LockKeyhole, Search, ShieldCheck } from 'lucide-react'

import { cn } from '@/lib/utils'

const CHAT_CPS = 38
const MSG_GAP = 0.5

type Msg = {
  sender: 'user' | 'openclaw' | 'security'
  name: string
  time: string
  kicker?: string
  text: string
  attachment?: string
}

function useElapsed(resetKey: string, loopAfter: number) {
  const [now, setNow] = useState(0)
  const startRef = useRef(0)

  useEffect(() => {
    startRef.current = performance.now()
    setNow(0)
    let raf = 0

    const tick = (time: number) => {
      const elapsed = (time - startRef.current) / 1000
      setNow(loopAfter > 0 ? elapsed % loopAfter : elapsed)
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [resetKey, loopAfter])

  return now
}

function timeline(items: { len: number }[], cps: number, gap: number) {
  let t = 0
  return items.map((item) => {
    const start = t
    t += item.len / cps + gap
    return start
  })
}

function Typed({
  text,
  cps,
  startAt,
  now,
}: {
  text: string
  cps: number
  startAt: number
  now: number
}) {
  const visibleChars = Math.max(
    0,
    Math.min(text.length, Math.floor((now - startAt) * cps)),
  )
  const done = visibleChars >= text.length

  return (
    <>
      {text.slice(0, visibleChars)}
      {!done ? <span className="animate-pulse">|</span> : null}
    </>
  )
}

function BrowserFrame({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex h-[520px] overflow-hidden border border-border bg-background">
      <div className="flex w-full flex-col">
        <div className="flex h-10 items-center gap-3 border-border border-b bg-[#f7f8f3] px-3">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex h-6 flex-1 items-center justify-center border border-border bg-background font-mono text-[10px] text-muted-foreground">
            {title}
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}

function SlackMessage({
  sender,
  name,
  time,
  kicker,
  attachment,
  children,
}: {
  sender: Msg['sender']
  name: string
  time: string
  kicker?: string
  attachment?: string
  children: React.ReactNode
}) {
  const isBot = sender === 'openclaw'
  return (
    <div className="group grid grid-cols-[32px_1fr] gap-2 px-3 py-2 transition hover:bg-[#f8f8f8]">
      <span
        className={cn(
          'mt-0.5 flex size-8 items-center justify-center overflow-hidden rounded-[6px] text-[12px] font-semibold text-white',
          sender === 'user' && 'bg-[#1264a3]',
          sender === 'security' && 'bg-[#2d3250]',
          isBot && 'bg-white ring-1 ring-border',
        )}
      >
        {isBot ? (
          <Image
            src="/confidential-ai-models/solution-assets/clawdi-agent/openclaw-logo.png"
            alt=""
            width={24}
            height={24}
            className="size-6 object-contain"
          />
        ) : sender === 'security' ? (
          'SC'
        ) : (
          'MC'
        )}
      </span>
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <p className="text-[13px] font-semibold leading-none text-[#1d1c1d]">
            {name}
          </p>
          {isBot ? (
            <span className="rounded-[3px] bg-[#e8f5ff] px-1.5 py-0.5 text-[9px] font-semibold uppercase leading-none text-[#1264a3]">
              app
            </span>
          ) : null}
          <p className="text-[10px] text-[#616061]">{time}</p>
        </div>
        {kicker ? (
          <p className="mt-1 font-mono text-[9px] uppercase tracking-[.1em] text-[#6b80cc]">
            {kicker}
          </p>
        ) : null}
        <p className="mt-0.5 text-[13px] leading-5 text-[#1d1c1d]">
          {children}
        </p>
        {attachment ? (
          <div className="mt-2 border-l-4 border-primary bg-[#f7f8f3] px-3 py-2">
            <p className="font-mono text-[10px] uppercase tracking-[.08em] text-[#5c6059]">
              private evidence
            </p>
            <p className="mt-1 text-[12px] leading-5 text-[#1d1c1d]">
              {attachment}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  )
}

function SlackOpenClawMockup() {
  const chatRef = useRef<HTMLDivElement>(null)
  const messages: Msg[] = [
    {
      sender: 'user',
      name: 'Maya Chen',
      time: '9:41 AM',
      text: 'OpenClaw, review the Enterprise QBR workspace for churn risks.',
    },
    {
      sender: 'openclaw',
      name: 'OpenClaw',
      time: '9:42 AM',
      kicker: 'tool call · notion.search + gmail.search',
      text: 'Found 4 account notes, 19 emails, and 2 Jira escalations.',
      attachment: 'Sources are tenant-scoped. Raw emails and docs stay sealed inside the CVM.',
    },
    {
      sender: 'openclaw',
      name: 'OpenClaw',
      time: '9:43 AM',
      kicker: 'private inference · sealed',
      text: 'Drafted the risk summary. No source text left the CVM boundary.',
      attachment: 'Model request used compose 0xa1b2… and generated an audit receipt.',
    },
    {
      sender: 'security',
      name: 'Security Console',
      time: '9:43 AM',
      kicker: 'receipt',
      text: 'attestation 0x8f3c…91a · compose 0xa1b2… · logs sealed',
    },
  ]
  const starts = timeline(
    messages.map((m) => ({ len: m.text.length + (m.kicker?.length ?? 0) })),
    CHAT_CPS,
    MSG_GAP,
  )
  const totalLen = messages.reduce(
    (s, m) => s + m.text.length + (m.kicker?.length ?? 0),
    0,
  )
  const now = useElapsed(
    'success-ai-saas-slack-openclaw',
    totalLen / CHAT_CPS + (messages.length - 1) * MSG_GAP + 4,
  )

  useEffect(() => {
    let innerFrame = 0
    const frame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => {
        const el = chatRef.current
        if (!el) return
        el.scrollTop = el.scrollHeight
      })
    })
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(innerFrame)
    }
  }, [now])

  return (
    <BrowserFrame title="app.slack.com / phala-enterprise / openclaw">
      <div className="grid min-h-0 flex-1 grid-cols-[150px_1fr] bg-background">
        <aside className="border-border border-r bg-[#3f0e40] p-2 text-white">
          <div className="mb-2 flex h-10 items-center gap-2 border-white/10 border-b px-2">
            <span className="flex size-7 items-center justify-center rounded-[5px] bg-white">
              <Image
                src="/confidential-ai-models/solution-assets/clawdi-agent/logos/slack.png"
                alt="Slack"
                width={22}
                height={22}
                className="size-5 object-contain"
              />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold">
                Enterprise AI
              </p>
              <p className="text-[10px] text-white/55">3 online</p>
            </div>
          </div>
          <p className="px-2 py-1 font-mono text-[10px] uppercase tracking-[.1em] text-white/45">
            channels
          </p>
          {['# qbr-risk', '# customer-ops', '# security-review', '# ai-audit'].map(
            (channel, index) => (
              <div
                key={channel}
                className={cn(
                  'mb-0.5 rounded-[4px] px-2 py-1.5 text-[12px]',
                  index === 0 ? 'bg-[#1164a3] text-white' : 'text-white/62',
                )}
              >
                {channel}
              </div>
            ),
          )}
          <div className="mt-5 border-white/15 border-t pt-4">
            <p className="px-2 font-mono text-[10px] uppercase tracking-[.12em] text-white/45">
              apps
            </p>
            <div className="mt-2 flex items-center gap-2 rounded-[4px] bg-white/10 px-2 py-1.5">
              <Image
                src="/confidential-ai-models/solution-assets/clawdi-agent/openclaw-logo.png"
                alt=""
                width={24}
                height={24}
                className="size-6 rounded-full bg-white object-contain"
              />
              <span className="text-[12px]">OpenClaw</span>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-col">
          <div className="flex h-14 items-center justify-between border-border border-b bg-white px-4">
            <div>
              <p className="text-[15px] font-semibold leading-none">
                # qbr-risk
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                QBR research with sealed customer context
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center border border-border bg-[#f7f8f3]">
                <Search className="size-4 text-muted-foreground" />
              </span>
              <span className="flex size-8 items-center justify-center border border-border bg-primary/20">
                <LockKeyhole className="size-4 text-[#101310]" />
              </span>
            </div>
          </div>
          <div
            ref={chatRef}
            className="min-h-0 flex-1 overflow-y-auto bg-white pb-8 pt-2"
          >
            <div className="mx-3 mb-2 border border-border bg-[#f7f8f3] px-3 py-2">
              <p className="text-[12px] font-semibold text-[#1d1c1d]">
                Today
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                OpenClaw can read approved workspace sources through Phala CVM.
              </p>
            </div>
            {messages.map((m, i) => {
              if (now < starts[i]) return null
              return (
                <SlackMessage
                  key={i}
                  sender={m.sender}
                  name={m.name}
                  time={m.time}
                  kicker={m.kicker}
                  attachment={m.attachment}
                >
                  <Typed
                    text={m.text}
                    cps={CHAT_CPS}
                    startAt={
                      starts[i] + (m.kicker ? m.kicker.length / CHAT_CPS : 0)
                    }
                    now={now}
                  />
                </SlackMessage>
              )
            })}
          </div>
          <div className="border-border border-t bg-background p-3">
            <div className="flex h-10 items-center justify-between rounded-[4px] border border-border px-3 text-[12px] text-muted-foreground">
              <span>Message #qbr-risk</span>
              <span className="rounded-[3px] bg-primary/20 px-2 py-1 font-mono text-[10px] uppercase tracking-[.08em] text-[#101310]">
                sealed tools
              </span>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  )
}

const LOG_SOURCES = [
  {
    name: 'GitHub',
    logo: '/confidential-ai-models/solution-assets/clawdi-agent/logos/github.png',
    event: 'summarize risky PRs',
    requester: 'Sam Lee',
    team: 'Security',
    records: '18.2k',
    policy: 'code only',
    status: 'verified',
  },
  {
    name: 'Notion',
    logo: '/confidential-ai-models/solution-assets/clawdi-agent/logos/notion.png',
    event: 'prepare QBR brief',
    requester: 'Maya Chen',
    team: 'RevOps',
    records: '7.4k',
    policy: 'QBR scope',
    status: 'verified',
  },
  {
    name: 'Gmail',
    logo: '/confidential-ai-models/solution-assets/clawdi-agent/logos/gmail.png',
    event: 'find churn signals',
    requester: 'Nora Patel',
    team: 'Success',
    records: '3.1k',
    policy: 'domain allowlist',
    status: 'verified',
  },
  {
    name: 'Jira',
    logo: 'https://api.iconify.design/simple-icons:jira.svg',
    event: 'rank escalations',
    requester: 'Luis Romero',
    team: 'Support',
    records: '946',
    policy: 'ticket scope',
    status: 'verified',
  },
  {
    name: 'Snowflake',
    logo: 'https://api.iconify.design/simple-icons:snowflake.svg',
    event: 'usage anomaly scan',
    requester: 'Anika Rao',
    team: 'Data',
    records: '12 jobs',
    policy: 'read-only',
    status: 'pending',
  },
]

function EnterpriseLogsDashboard() {
  return (
    <div className="relative min-h-[520px] overflow-hidden border border-primary/40 bg-primary/80 p-4">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.14)_1px,transparent_1px)] bg-[size:48px_48px] opacity-35" />
      <div className="relative flex h-full flex-col">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.12em] text-foreground/70">
              zero trust log mesh
            </p>
            <h3 className="mt-2 text-[26px] leading-tight">
              Enterprise sources sealed into one AI audit trail.
            </h3>
          </div>
          <span className="flex size-10 shrink-0 items-center justify-center border border-foreground/15 bg-background/70">
            <ShieldCheck className="size-5" />
          </span>
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-[12px]">
          <span className="text-foreground/70">show logs with</span>
          <span className="border border-cyan-500/40 bg-cyan-300/20 px-2 py-1 text-cyan-900">
            tenant scoped
          </span>
          <span className="text-foreground/70">and</span>
          <span className="border border-violet-500/40 bg-violet-300/20 px-2 py-1 text-violet-900">
            TEE receipt
          </span>
          <span className="text-foreground/70">and</span>
          <span className="border border-orange-500/40 bg-orange-300/20 px-2 py-1 text-orange-900">
            no provider logs
          </span>
        </div>

        <div className="min-h-0 flex-1 overflow-hidden border border-border bg-background">
          <div className="grid grid-cols-[1.05fr_1.15fr_1fr_.62fr_.82fr_.72fr] border-border border-b bg-muted/30">
            {['source', 'request', 'user / team', 'records', 'policy', 'status'].map((h) => (
              <div
                key={h}
                className="border-border border-l px-3 py-3 first:border-l-0"
              >
                <p className="font-mono text-[10px] uppercase tracking-[.08em] text-muted-foreground">
                  {h}
                </p>
              </div>
            ))}
          </div>
          {LOG_SOURCES.map((source, index) => (
            <div
              key={source.name}
              className={cn(
                'grid grid-cols-[1.05fr_1.15fr_1fr_.62fr_.82fr_.72fr] items-center text-[12px]',
                index < LOG_SOURCES.length - 1 && 'border-border border-b',
              )}
            >
              <div className="flex min-w-0 items-center gap-2 px-3 py-3">
                <span className="flex size-7 shrink-0 items-center justify-center border border-border bg-background">
                  <img
                    src={source.logo}
                    alt=""
                    className="max-h-4 max-w-4 object-contain"
                    loading="lazy"
                  />
                </span>
                <span className="truncate font-medium">{source.name}</span>
              </div>
              <div className="border-border border-l px-3 py-3 text-muted-foreground">
                {source.event}
              </div>
              <div className="border-border border-l px-3 py-3">
                <p className="font-medium leading-tight">{source.requester}</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[.06em] text-muted-foreground">
                  {source.team}
                </p>
              </div>
              <div className="border-border border-l px-3 py-3 font-mono">
                {source.records}
              </div>
              <div className="border-border border-l px-3 py-3">
                {source.policy}
              </div>
              <div className="border-border border-l px-3 py-3">
                <span
                  className={cn(
                    'inline-flex items-center gap-1 border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[.06em]',
                    source.status === 'verified'
                      ? 'border-emerald-600/35 bg-emerald-500/10 text-emerald-700'
                      : 'border-amber-600/35 bg-amber-500/10 text-amber-700',
                  )}
                >
                  {source.status === 'verified' ? (
                    <Check className="size-3" />
                  ) : null}
                  {source.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function AiSaasEnterpriseMockups() {
  return (
    <div className="grid gap-px border border-border bg-border lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
      <SlackOpenClawMockup />
      <EnterpriseLogsDashboard />
    </div>
  )
}
