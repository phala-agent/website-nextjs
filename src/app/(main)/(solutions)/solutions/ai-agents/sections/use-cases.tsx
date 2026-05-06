'use client'

// Use cases for /solutions/ai-agents — two-level tabbed layout:
//   • Left rail   = agent CATEGORY (Personal, Coding, Security, Financial,
//                   Social, Memory, MCP) — clean category-only tabs.
//   • Right top   = framework SUB-TABS within the active category.
//   • Right body  = framework-specific mockup with sequenced typewriter
//                   motion. Every dialog turn (human + agent), every tool
//                   call, and every command types out in order, then loops.
//                   Financial + Social use a split mockup: a terminal on the
//                   left shows the human talking to the agent; a phone or
//                   browser on the right shows the agent doing the work.

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowUpRight,
  Brain,
  Check,
  Code2,
  Lock,
  type LucideIcon,
  MessageCircle,
  Plug,
  Shield,
  ShieldCheck,
  TrendingUp,
  User,
} from 'lucide-react'

import { TerminalMockup } from '@/components/product/terminal-mockup'
import { cn } from '@/lib/utils'

// ─── Time / typewriter primitives ─────────────────────────────────────

/** Elapsed seconds since `resetKey` last changed. Loops at `loopAfter`. */
function useElapsed(resetKey: string, loopAfter: number) {
  const [now, setNow] = useState(0)
  const startRef = useRef(0)
  useEffect(() => {
    startRef.current = performance.now()
    setNow(0)
    let raf = 0
    const tick = (t: number) => {
      const e = (t - startRef.current) / 1000
      setNow(loopAfter > 0 ? e % loopAfter : e)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [resetKey, loopAfter])
  return now
}

function Typed({
  text,
  cps,
  startAt,
  now,
  cursor = true,
}: {
  text: string
  cps: number
  startAt: number
  now: number
  cursor?: boolean
}) {
  const elapsed = Math.max(0, now - startAt)
  const visible = Math.min(text.length, Math.floor(elapsed * cps))
  const done = visible >= text.length
  return (
    <span className="inline-grid align-baseline">
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 whitespace-pre-wrap"
      >
        {text}
      </span>
      <span className="col-start-1 row-start-1 whitespace-pre-wrap">
        {now >= startAt ? text.slice(0, visible) : '\u00A0'}
        {now >= startAt && cursor && !done ? <BlinkingCursor /> : null}
      </span>
    </span>
  )
}

function BlinkingCursor() {
  return (
    <span className="inline-block h-[1em] w-[2px] -translate-y-[1px] translate-x-[1px] bg-current align-middle [animation:blink_1.1s_step-end_infinite]" />
  )
}

/** Compute start-time for each message in a sequence. */
function timeline(
  segments: { len: number; gap?: number }[],
  cps: number,
  defaultGap = 0.6,
) {
  let t = 0
  return segments.map(({ len, gap }) => {
    const start = t
    t = start + len / cps + (gap ?? defaultGap)
    return start
  })
}

// ─── Data: categories → frameworks ────────────────────────────────────

type Framework = {
  id: string
  name: string
  org: string
  href: string
  logo: string
  logoBg: string
  b: string
}

type Category = {
  id: string
  label: string
  kicker: string
  Icon: LucideIcon
  frameworks: Framework[]
}

const CATEGORIES: Category[] = [
  {
    id: 'personal',
    label: 'Personal agents',
    kicker: 'phone · sealed sessions',
    Icon: User,
    frameworks: [
      {
        id: 'clawdi',
        name: 'Clawdi',
        org: 'on OpenClaw',
        href: 'https://clawdi.ai/',
        logo: '/confidential-ai-models/solution-assets/clawdi-agent/openclaw-logo.png',
        logoBg: '#ffffff',
        b: 'Personal computer-use agent. Sessions, calendars, and inbox sealed in a CVM whose compose-hash IS the permission scope.',
      },
      {
        id: 'hermes',
        name: 'Hermes',
        org: 'Nous Research',
        href: 'https://nousresearch.com/',
        logo: '/confidential-ai-models/solution-assets/clawdi-agent/hermes-logo.png',
        logoBg: '#d8d6cc',
        b: 'Tool-use model with sealed system prompt + Sign-RPC action log. Every external call attested against the registered build.',
      },
    ],
  },
  {
    id: 'coding',
    label: 'Coding agents',
    kicker: 'terminal · sealed repo',
    Icon: Code2,
    frameworks: [
      {
        id: 'claude-code',
        name: 'Claude Code',
        org: 'Anthropic',
        href: 'https://claude.com/code',
        logo: '/confidential-ai-models/solution-assets/clawdi-agent/claudecode-logo.png',
        logoBg: '#f7f8f3',
        b: 'Wrap Claude Code in a CVM so the repo, secrets, and tool tokens stay sealed against the registered compose-hash.',
      },
      {
        id: 'codex',
        name: 'Codex',
        org: 'OpenAI',
        href: 'https://github.com/openai/codex',
        logo: '/confidential-ai-models/solution-assets/clawdi-agent/codex-new.png',
        logoBg: '#f7f8f3',
        b: "OpenAI's autonomous coding agent. Sandbox + sealed env vars + signed action log — every diff is attested before merge.",
      },
    ],
  },
  {
    id: 'security',
    label: 'Security',
    kicker: 'on-chain revoke · verifiable CI',
    Icon: Shield,
    frameworks: [
      {
        id: 'ironclaw',
        name: 'Ironclaw',
        org: 'on NEAR',
        href: 'https://www.ironclaw.com/',
        logo: '/agents/ironclaw.png',
        logoBg: '#000000',
        b: 'Security-first agent orchestration. Revoking the compose-hash on-chain kills agent access globally in one tx.',
      },
      {
        id: 'vijil',
        name: 'Vijil',
        org: 'verifiable agent CI',
        href: 'https://vijil.ai/',
        logo: '/partnerships/vijil.png',
        logoBg: '#ffffff',
        b: 'Verifiable agent CI. Every PR carries a Sign-RPC receipt binding the build, prompt, and tool calls — security review you can verify offline.',
      },
    ],
  },
  {
    id: 'financial',
    label: 'Financial',
    kicker: 'wallet scope = compose-hash',
    Icon: TrendingUp,
    frameworks: [
      {
        id: 'wallet',
        name: 'Agent Wallet',
        org: 'ERC-8004 · Coinbase x402',
        href: 'https://www.x402.org/',
        logo: '/agents/coinbase.png',
        logoBg: '#ffffff',
        b: 'Wallet-bound agents. Spending scope is fixed at the compose-hash; multi-sig DstackApp gates every signing key.',
      },
    ],
  },
  {
    id: 'social',
    label: 'Social',
    kicker: 'browser · attested post',
    Icon: MessageCircle,
    frameworks: [
      {
        id: 'eliza',
        name: 'Eliza',
        org: 'character agent framework',
        href: 'https://elizaos.ai/',
        logo: '/partnerships/eliza-os.svg',
        logoBg: '#ffffff',
        b: 'Social/personality agents whose memory and persona are sealed to the build — character drift becomes physically impossible.',
      },
    ],
  },
  {
    id: 'memory',
    label: 'Agent memory',
    kicker: 'sealed memory shards',
    Icon: Brain,
    frameworks: [
      {
        id: 'xtrace',
        name: 'Xtrace',
        org: 'sealed agent memory',
        href: 'https://xtrace.ai/',
        logo: '/partnerships/xtrace.jpg',
        logoBg: '#ffffff',
        b: 'Long-term agent memory backend. Memory shards KMS-wrapped per app-id; revoking the build evicts memory cleanly.',
      },
    ],
  },
  {
    id: 'mcp',
    label: 'MCP runtime',
    kicker: 'mutual RA-TLS tools',
    Icon: Plug,
    frameworks: [
      {
        id: 'bluenexus',
        name: 'BlueNexus',
        org: 'attested MCP servers',
        href: 'https://bluenexus.ai/',
        logo: '/agents/bluenexus.png',
        logoBg: '#ffffff',
        b: 'MCP server runtime with mutual RA-TLS between agent CVMs. Tool servers attest to clients before they accept a connection.',
      },
    ],
  },
]

// ─── Section ──────────────────────────────────────────────────────────

export function AgentsUseCases() {
  const [categoryId, setCategoryId] = useState(CATEGORIES[0].id)
  const category = CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0]
  const [frameworkId, setFrameworkId] = useState(category.frameworks[0].id)
  const framework =
    category.frameworks.find((f) => f.id === frameworkId) ??
    category.frameworks[0]

  const handleCategory = (id: string) => {
    const cat = CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0]
    setCategoryId(cat.id)
    setFrameworkId(cat.frameworks[0].id)
  }

  return (
    <section className="overflow-hidden border-border border-b bg-background py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="mb-8 grid gap-6 border-border border-b pb-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-center">
          <h2 className="exa-section-title max-w-2xl text-foreground">
            Confidential agents, in production.
          </h2>
          <p className="max-w-xl text-muted-foreground text-[15px] leading-7 lg:pt-1">
            Personal, coding, security, financial, social, memory, MCP — pick a
            category, then drill into a specific framework to see how Phala
            slots into the runtime.
          </p>
        </div>

        {(() => {
          const categoriesRail = (
            <div className="flex flex-col gap-1.5">
              {CATEGORIES.map((c) => {
                const isActive = c.id === categoryId
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleCategory(c.id)}
                    className={cn(
                      'flex flex-col items-start gap-0.5 border px-3.5 py-3 text-left transition',
                      isActive
                        ? 'border-foreground bg-card shadow-none'
                        : 'border-border bg-card/60 hover:bg-card',
                    )}
                  >
                    <p className="flex items-center gap-2 font-display text-[16px] font-medium leading-tight text-foreground">
                      <c.Icon className="size-4 text-foreground/65" />
                      {c.label}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {c.kicker}
                    </p>
                  </button>
                )
              })}
            </div>
          )

          const tabsAndDescription = (
            <div className="flex flex-col gap-5">
              {category.frameworks.length > 1 ? (
                <div className="flex flex-col gap-1.5">
                  {category.frameworks.map((f) => {
                    const isActive = f.id === framework.id
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFrameworkId(f.id)}
                        className={cn(
                          'flex items-center gap-3 border px-3.5 py-3 text-left transition',
                          isActive
                            ? 'border-foreground bg-card shadow-none'
                            : 'border-border bg-card/60 hover:bg-card',
                        )}
                      >
                        <span
                          className="flex size-9 shrink-0 items-center justify-center overflow-hidden border border-black/10"
                          style={{ background: f.logoBg }}
                        >
                          <Image
                            src={f.logo}
                            alt=""
                            width={28}
                            height={28}
                            className="size-7 object-contain"
                          />
                        </span>
                        <span className="min-w-0 flex-1 truncate text-[15px] font-medium text-foreground">
                          {f.name}
                        </span>
                        {isActive ? (
                          <ArrowUpRight className="size-4 shrink-0 text-foreground/60" />
                        ) : null}
                      </button>
                    )
                  })}
                  <Link
                    href={framework.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 self-start px-1 text-[12px] font-medium text-muted-foreground transition hover:text-foreground"
                  >
                    Visit {framework.name}
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-phala-blue-500">
                    {category.label}
                  </p>
                  <Link
                    href={framework.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground transition hover:text-foreground"
                  >
                    Visit {framework.name}
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              )}
              <p className="text-[14px] leading-6 text-muted-foreground">
                {framework.b}
              </p>
            </div>
          )

          const mockupBox = (
            <div className="flex justify-center bg-[#f7f8f3] p-4 md:p-6">
              <Mockup id={framework.id} />
            </div>
          )

          // Unified 3-column layout for every mockup type — phones AND
          // terminals/splits all sit inline between the categories rail
          // (left) and the sub-tabs + description rail (right).
          // The center column flexes to whatever the mockup needs.
          return (
            <div className="grid gap-6 lg:grid-cols-[minmax(200px,240px)_minmax(0,1fr)_minmax(180px,220px)] lg:items-start">
              {categoriesRail}
              {mockupBox}
              {tabsAndDescription}
            </div>
          )
        })()}

        <style>{`@keyframes blink { 50% { opacity: 0 } }`}</style>
      </div>
    </section>
  )
}

function Mockup({ id }: { id: string }) {
  switch (id) {
    case 'clawdi':
      return (
        <PhoneFrame>
          <TelegramChat resetKey={id} />
        </PhoneFrame>
      )
    case 'hermes':
      return (
        <PhoneFrame>
          <WhatsappChat resetKey={id} />
        </PhoneFrame>
      )
    case 'ironclaw':
      return (
        <PhoneFrame>
          <SecurityScopeView resetKey={id} />
        </PhoneFrame>
      )
    case 'wallet':
      return <SplitFinancial resetKey={id} />
    case 'eliza':
      return <SplitSocial resetKey={id} />
    case 'claude-code':
      return (
        <TerminalMockup
          variant="default"
          agentLabel="Claude Code"
          agentLogo="/pixel-crab-vector.svg"
          agentMeta="Opus 4.7 · sealed CVM · compose 0xa1b2…"
          animated
          prompt="refactor agents/use-cases.tsx into category + sub-tabs"
          lines={[
            { kind: 'warn', text: 'reading 12 files · sealed vault' },
            { kind: 'ok', text: 'tools: github.write, fs.read · scope-bound' },
            { kind: 'out', text: 'extracting tabs into shared component' },
            { kind: 'out', text: 'writing src/app/.../use-cases.tsx' },
            { kind: 'ok', text: 'Sign-RPC receipt: 0x9c1a…f7e2' },
          ]}
          className="w-full max-w-[640px]"
        />
      )
    case 'codex':
      return (
        <TerminalFrame title="codex — OpenAI's coding agent">
          <CodexSession resetKey={id} />
        </TerminalFrame>
      )
    case 'vijil':
      return (
        <TerminalFrame title="vijil — verifiable coding agent">
          <VijilSession resetKey={id} />
        </TerminalFrame>
      )
    case 'xtrace':
      return (
        <PhoneFrame>
          <MemoryToolView resetKey={id} />
        </PhoneFrame>
      )
    case 'bluenexus':
      return (
        <TerminalFrame title="bluenexus — attested MCP servers">
          <McpSession resetKey={id} />
        </TerminalFrame>
      )
    default:
      return null
  }
}

// ─── Frames ───────────────────────────────────────────────────────────

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative overflow-hidden bg-[#111]"
      style={{
        width: 280,
        height: 560,
        borderRadius: 36,
        border: '6px solid #111',
        boxShadow: '0 24px 70px rgba(0,0,0,0.42)',
      }}
    >
      <div
        className="absolute left-1/2 top-1.5 z-10 h-4 -translate-x-1/2 rounded-full bg-[#070908]"
        style={{ width: 70 }}
      />
      <div className="grid h-full grid-rows-[26px_46px_1fr_50px] overflow-hidden rounded-[2px]">
        {children}
      </div>
    </div>
  )
}

function TerminalFrame({
  title,
  children,
  width = 640,
  minHeight = 480,
}: {
  title: string
  children: React.ReactNode
  width?: number
  minHeight?: number
}) {
  return (
    <div
      className="flex w-full flex-col overflow-hidden rounded-[2px] border border-black/15 bg-[#2d3250] shadow-none"
      style={{ maxWidth: width, minHeight }}
    >
      <div className="flex items-center justify-between bg-[#d5dbf8] px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="font-mono text-[11px] text-[#5c6059]">{title}</span>
        <span style={{ width: 38 }} />
      </div>
      <div className="flex-1 p-4 font-mono text-[11px] leading-relaxed text-[#d5dbf8]">
        {children}
      </div>
    </div>
  )
}

function BrowserFrame({
  children,
  url = 'x.com/eliza-agent · attested CVM',
  width = 480,
  minHeight = 480,
}: {
  children: React.ReactNode
  url?: string
  width?: number
  minHeight?: number
}) {
  return (
    <div
      className="flex w-full flex-col overflow-hidden rounded-[2px] border border-black/15 bg-white shadow-none"
      style={{ maxWidth: width, minHeight }}
    >
      <div className="flex items-center gap-3 border-b border-black/10 bg-[#f7f8f3] px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex-1 truncate rounded-[4px] bg-white px-2 py-1 font-mono text-[10px] text-[#5c6059]">
          🔒 {url}
        </div>
      </div>
      <div className="flex-1">{children}</div>
    </div>
  )
}

// ─── Sequence helpers ─────────────────────────────────────────────────

type Msg = {
  mine: boolean
  text: string
  // optional rich pre-block (mono kicker like "tool call · gmail.search")
  kicker?: string
  // pre-typed extra rich rows shown above text (no animation)
  // use for sub-line metadata like "3 threads · 11 messages"
  extra?: string
}

const CHAT_CPS = 32
const TERMINAL_CPS = 18
const MSG_GAP = 0.55

// ─── Phone — Telegram (Clawdi) ────────────────────────────────────────

function TelegramChat({ resetKey }: { resetKey: string }) {
  const messages: Msg[] = [
    {
      mine: false,
      text: "Hey, can you triage today's inbox and summarise threads with Stanford?",
    },
    {
      mine: true,
      kicker: 'tool call · gmail.search',
      text: '3 threads · 11 messages with @stanford.edu',
    },
    { mine: true, text: 'Drafted a recap. sealed-token: gmail.compose ✓' },
    {
      mine: false,
      kicker: 'sign-rpc receipt',
      text: '0x9c1a…f7e2 · compose 0xa1b2…',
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
  const loopAfter = totalLen / CHAT_CPS + (messages.length - 1) * MSG_GAP + 4
  const now = useElapsed(resetKey, loopAfter)

  return (
    <>
      <div className="flex items-center justify-between bg-white px-3 pt-1 text-[10px] font-bold text-[#111]">
        <span>9:41</span>
        <span>▮▮ 5G ▰</span>
      </div>
      <div className="flex items-center gap-2 border-b border-[#d8d6cc] bg-white px-3 text-[#111]">
        <span className="text-[#8b9fe0] text-[18px]">‹</span>
        <span
          className="flex size-7 items-center justify-center overflow-hidden rounded-full"
          style={{ background: '#ffffff', border: '2px solid #dc2626' }}
        >
          <Image
            src="/confidential-ai-models/solution-assets/clawdi-agent/openclaw-logo.png"
            alt=""
            width={20}
            height={20}
            className="size-5 object-contain"
          />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-bold">OpenClaw</p>
          <p className="truncate text-[9px] text-[#8b8b84]">bot</p>
        </div>
        <span className="text-[#8b9fe0] text-[16px]">⌕</span>
      </div>
      <div
        className="flex flex-col gap-2 overflow-hidden p-3"
        style={{
          background:
            'radial-gradient(circle at 16px 16px, rgba(80,130,70,0.16) 2px, transparent 3px), #bfc8f0',
          backgroundSize: '40px 40px',
        }}
      >
        {messages.map((m, i) => {
          if (now < starts[i]) return null
          return (
            <ChatBubble key={i} mine={m.mine} platform="telegram">
              {m.kicker ? (
                <p className="font-mono text-[9px] uppercase tracking-wider text-[#7aaa00]">
                  {m.kicker}
                </p>
              ) : null}
              <p className={m.kicker ? 'mt-1' : ''}>
                <Typed
                  text={m.text}
                  cps={CHAT_CPS}
                  startAt={
                    starts[i] + (m.kicker ? m.kicker.length / CHAT_CPS : 0)
                  }
                  now={now}
                />
              </p>
            </ChatBubble>
          )
        })}
      </div>
      <ChatInput platform="telegram" placeholder="Write a message..." />
    </>
  )
}

// ─── Phone — WhatsApp (Hermes) ────────────────────────────────────────

function WhatsappChat({ resetKey }: { resetKey: string }) {
  const messages: Msg[] = [
    { mine: false, text: 'Find the launch positioning doc and summarise.' },
    {
      mine: true,
      kicker: 'tool · vault.search',
      text: 'found launch_positioning.md (sealed)',
    },
    {
      mine: true,
      text: 'Pulled 4 sections. Key claim: "permission as identity, scope as compose-hash".',
    },
    {
      mine: false,
      kicker: 'attested · ✓',
      text: 'sig 0x4ef3…7a2 · compose 0xa1b2…',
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
  const loopAfter = totalLen / CHAT_CPS + (messages.length - 1) * MSG_GAP + 4
  const now = useElapsed(resetKey, loopAfter)

  return (
    <>
      <div className="flex items-center justify-between bg-[#075e54] px-3 pt-1 text-[10px] font-bold text-white">
        <span>9:41</span>
        <span>▮▮ 5G ▰</span>
      </div>
      <div className="flex items-center gap-2 bg-[#075e54] px-3 text-white">
        <span className="text-[18px]">‹</span>
        <span
          className="flex size-7 items-center justify-center overflow-hidden rounded-full"
          style={{ background: '#d8d6cc' }}
        >
          <Image
            src="/confidential-ai-models/solution-assets/clawdi-agent/hermes-logo.png"
            alt=""
            width={24}
            height={24}
            className="size-7 object-cover"
          />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-bold">Hermes</p>
          <p className="truncate text-[9px] text-white/70">online</p>
        </div>
        <span className="text-[16px]">⌕</span>
      </div>
      <div
        className="flex flex-col gap-2 overflow-hidden p-3"
        style={{
          background:
            'linear-gradient(45deg, rgba(0,0,0,0.025) 25%, transparent 25%), linear-gradient(-45deg, rgba(0,0,0,0.025) 25%, transparent 25%), #f7f8f3',
          backgroundSize: '24px 24px',
        }}
      >
        {messages.map((m, i) => {
          if (now < starts[i]) return null
          return (
            <ChatBubble key={i} mine={m.mine} platform="whatsapp">
              {m.kicker ? (
                <p className="font-mono text-[9px] uppercase tracking-wider text-[#075e54]">
                  {m.kicker}
                </p>
              ) : null}
              <p className={m.kicker ? 'mt-1' : ''}>
                <Typed
                  text={m.text}
                  cps={CHAT_CPS}
                  startAt={
                    starts[i] + (m.kicker ? m.kicker.length / CHAT_CPS : 0)
                  }
                  now={now}
                />
              </p>
            </ChatBubble>
          )
        })}
      </div>
      <ChatInput platform="whatsapp" placeholder="Type a message" />
    </>
  )
}

function ChatBubble({
  children,
  mine,
  platform = 'telegram',
}: {
  children: React.ReactNode
  mine: boolean
  platform?: 'telegram' | 'whatsapp'
}) {
  const mineBg = platform === 'telegram' ? '#f4ffd8' : '#edffad'
  return (
    <div
      className={cn(
        'flex animate-[bubble-in_0.25s_ease-out]',
        mine ? 'justify-end' : 'justify-start',
      )}
    >
      <div
        className="max-w-[85%] px-2 py-1.5 text-[11px] leading-snug text-[#111] shadow-none"
        style={{
          background: mine ? mineBg : '#ffffff',
          borderRadius: 14,
          borderBottomRightRadius: mine ? 4 : 14,
          borderBottomLeftRadius: mine ? 14 : 4,
        }}
      >
        {children}
      </div>
      <style>{`@keyframes bubble-in { from { opacity: 0; transform: translateY(6px) } to { opacity: 1; transform: translateY(0) } }`}</style>
    </div>
  )
}

function ChatInput({
  platform,
  placeholder,
}: {
  platform: 'telegram' | 'whatsapp'
  placeholder: string
}) {
  const isTelegram = platform === 'telegram'
  return (
    <div
      className="flex items-center gap-2 px-2"
      style={{ background: isTelegram ? '#fff' : '#f0f2ff' }}
    >
      <span className="text-[18px] text-[#8b8b84]">＋</span>
      <div
        className="flex-1 rounded-full px-3 py-1.5 text-[10px] text-[#5c6059]"
        style={{
          background: '#fff',
          border: isTelegram ? 'none' : '1px solid rgba(0,0,0,0.05)',
        }}
      >
        {placeholder}
      </div>
      <span className="text-[16px] text-[#8b8b84]">◉</span>
    </div>
  )
}

// ─── Phone — Security (Ironclaw) ──────────────────────────────────────

function SecurityScopeView({ resetKey }: { resetKey: string }) {
  const lines = [
    { label: 'wallet.tx', allowed: true },
    { label: 'wallet.sign', allowed: true },
    { label: 'cex.withdraw', allowed: false },
    { label: 'export.privatekey', allowed: false },
  ]
  const composeHash = 'compose-hash 0xa1b2…d1f3'
  const starts = timeline(
    [
      { len: composeHash.length },
      ...lines.map((l) => ({ len: l.label.length + 8 })),
    ],
    34,
    0.35,
  )
  const loopAfter = starts[starts.length - 1] + 4
  const now = useElapsed(resetKey, loopAfter)

  return (
    <>
      <div className="flex items-center justify-between bg-black px-3 pt-1 text-[10px] font-bold text-white">
        <span>9:41</span>
        <span>▮▮ 5G ▰</span>
      </div>
      <div className="flex items-center gap-2 bg-black px-3 text-white">
        <span className="text-[18px]">‹</span>
        <span className="flex size-7 items-center justify-center rounded-full bg-white/10">
          <ShieldCheck className="size-4 text-emerald-400" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-bold">Ironclaw</p>
          <p className="truncate text-[9px] text-white/60">
            on NEAR · attested
          </p>
        </div>
      </div>
      <div className="overflow-hidden bg-[#0c0d09] p-3 text-white/85">
        <p className="font-mono text-[9px] uppercase tracking-wider text-emerald-400">
          agent scope · live
        </p>
        <p className="mt-1 text-[12px] font-medium">Trading agent · DCA</p>
        <p className="mt-0.5 font-mono text-[9px] text-white/55">
          <Typed
            text={composeHash}
            cps={34}
            startAt={starts[0]}
            now={now}
            cursor={false}
          />
        </p>

        <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3 font-mono text-[10px]">
          {lines.map((l, i) => {
            if (now < starts[i + 1]) return null
            return (
              <div key={l.label} className="flex items-center justify-between">
                <span className="text-white/85">{l.label}</span>
                {l.allowed ? (
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Check className="size-2.5" /> allowed
                  </span>
                ) : (
                  <span className="text-red-300">denied</span>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-3 border border-red-500/40 bg-red-500/10 px-2 py-1.5">
          <p className="font-mono text-[9px] uppercase tracking-wider text-red-300">
            revoke compose-hash
          </p>
          <p className="mt-0.5 text-[10px] text-white/80">
            One on-chain tx kills agent access globally.
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center bg-black px-3 text-white/40 text-[9px]">
        attested by dstack-kms
      </div>
    </>
  )
}

// ─── Split-screen layouts ─────────────────────────────────────────────

function SplitFrame({
  left,
  right,
}: {
  left: React.ReactNode
  right: React.ReactNode
}) {
  return (
    <div className="grid w-full max-w-[820px] grid-cols-[1.1fr_minmax(280px,300px)] items-center gap-4 px-3">
      <div>{left}</div>
      <div className="justify-self-center">{right}</div>
    </div>
  )
}

// ─── Financial split: terminal (human) + phone (agent wallet) ─────────

function SplitFinancial({ resetKey }: { resetKey: string }) {
  const userPrompt =
    'Pay the inference invoice from api.confidential-llm.ai — but cap at $50/day.'
  const agentReply =
    '✓ scope set · queued payment $24.00 USDC · awaiting your sign'
  const promptStart = 0
  const replyStart = userPrompt.length / TERMINAL_CPS + 0.6
  const walletReveal = replyStart + agentReply.length / TERMINAL_CPS + 0.4
  const loopAfter = walletReveal + 5
  const now = useElapsed(resetKey, loopAfter)

  return (
    <SplitFrame
      left={
        <TerminalFrame title="agent-wallet · prompt" minHeight={420}>
          <p className="text-white/65">$ agent ask wallet</p>
          <p className="mt-2 text-white/85">
            <span className="text-[#8b9fe0]">›</span>{' '}
            <Typed
              text={userPrompt}
              cps={TERMINAL_CPS}
              startAt={promptStart}
              now={now}
            />
          </p>
          <div
            className={cn(
              'mt-3 h-px bg-white/35',
              now < replyStart - 0.2 && 'invisible',
            )}
          />
          <p
            className={cn(
              'mt-2 text-emerald-400',
              now < replyStart - 0.2 && 'invisible',
            )}
          >
            <Typed
              text={agentReply}
              cps={TERMINAL_CPS}
              startAt={replyStart}
              now={now}
            />
          </p>
          <p
            className={cn(
              'mt-2 text-amber-300',
              now < replyStart + agentReply.length / TERMINAL_CPS + 0.1 &&
                'invisible',
            )}
          >
            → delegating to Agent Wallet (x402) …
          </p>
        </TerminalFrame>
      }
      right={
        <PhoneFrame>
          <WalletSigningView
            resetKey={resetKey}
            startAt={walletReveal - 0.3}
            now={now}
          />
        </PhoneFrame>
      }
    />
  )
}

function WalletSigningView({
  resetKey: _resetKey,
  startAt,
  now,
}: {
  resetKey: string
  startAt: number
  now: number
}) {
  const visible = now >= startAt
  return (
    <>
      <div className="flex items-center justify-between bg-[#6b80cc] px-3 pt-1 text-[10px] font-bold text-white">
        <span>9:41</span>
        <span>▮▮ 5G ▰</span>
      </div>
      <div className="flex items-center gap-2 bg-[#6b80cc] px-3 text-white">
        <span className="flex size-6 items-center justify-center overflow-hidden rounded-full bg-white">
          <Image
            src="/agents/coinbase.png"
            alt=""
            width={20}
            height={20}
            className="size-5 object-contain"
          />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-bold">Agent Wallet</p>
          <p className="truncate text-[9px] text-white/80">x402 · ERC-8004</p>
        </div>
        <Lock className="size-3.5 text-white/85" />
      </div>
      <div
        className="overflow-hidden bg-white p-3"
        style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.4s ease' }}
      >
        <p className="font-mono text-[9px] uppercase tracking-wider text-[#6b80cc]">
          payment request · x402
        </p>
        <p className="mt-1 text-[14px] font-bold text-[#111]">
          <Typed
            text="$24.00 USDC"
            cps={20}
            startAt={startAt + 0.2}
            now={now}
          />
        </p>
        <p className="text-[10px] text-[#5c6059]">
          to: api.confidential-llm.ai · 1 inference batch
        </p>

        <div className="mt-3 grid grid-cols-[max-content_1fr] gap-x-3 gap-y-1 border-t border-black/5 pt-2 font-mono text-[10px]">
          <span className="text-[#5c6059]">scope</span>
          <span className="text-[#111]">wallet.sign · ≤ $50/day</span>
          <span className="text-[#5c6059]">delegate</span>
          <span className="text-[#111]">compose-hash 0xa1b2…</span>
          <span className="text-[#5c6059]">multi-sig</span>
          <span className="text-emerald-700">2 / 2 ✓</span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-[4px] border border-black/10 bg-[#f7f8f3] px-2 py-1.5 text-center text-[10px] font-medium text-[#111]">
            Reject
          </div>
          <div className="rounded-[4px] bg-[#6b80cc] px-2 py-1.5 text-center text-[10px] font-medium text-white">
            Sign · attested
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center bg-[#f7f8f3] px-3 text-[9px] text-[#5c6059]">
        sealed receipt → DstackApp.sol
      </div>
    </>
  )
}

// ─── Social split: terminal (human) + browser (eliza posting) ─────────

function SplitSocial({ resetKey }: { resetKey: string }) {
  const userPrompt = 'Eliza, post a thread about why agent privacy matters.'
  const agentReply = '✓ persona sealed · drafting on-character reply…'
  const composeStart =
    userPrompt.length / TERMINAL_CPS +
    0.5 +
    agentReply.length / TERMINAL_CPS +
    0.4
  const post =
    '"Privacy isn\'t a feature — it\'s a property of the build. Every reply from this agent ships with a signed receipt chaining to TDX root. Zero drift between persona and prompt."'
  const loopAfter = composeStart + post.length / 32 + 5
  const now = useElapsed(resetKey, loopAfter)

  return (
    <SplitFrame
      left={
        <TerminalFrame title="eliza · prompt" minHeight={420}>
          <p className="text-white/65">$ agent ask eliza</p>
          <p className="mt-2 text-white/85">
            <span className="text-[#8b9fe0]">›</span>{' '}
            <Typed text={userPrompt} cps={TERMINAL_CPS} startAt={0} now={now} />
          </p>
          <div
            className={cn(
              'mt-3 h-px bg-white/35',
              now < userPrompt.length / TERMINAL_CPS + 0.4 && 'invisible',
            )}
          />
          <p
            className={cn(
              'mt-2 text-emerald-400',
              now < userPrompt.length / TERMINAL_CPS + 0.4 && 'invisible',
            )}
          >
            <Typed
              text={agentReply}
              cps={TERMINAL_CPS}
              startAt={userPrompt.length / TERMINAL_CPS + 0.5}
              now={now}
            />
          </p>
          <p
            className={cn(
              'mt-2 text-amber-300',
              now < composeStart - 0.2 && 'invisible',
            )}
          >
            → posting via x.com (sealed scope: x.compose) …
          </p>
        </TerminalFrame>
      }
      right={
        <BrowserFrame width={300} minHeight={420}>
          <ElizaCompose now={now} startAt={composeStart} post={post} />
        </BrowserFrame>
      }
    />
  )
}

function ElizaCompose({
  now,
  startAt,
  post,
}: {
  now: number
  startAt: number
  post: string
}) {
  const visible = now >= startAt - 0.4
  return (
    <div
      className="flex h-full flex-col bg-white"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.4s ease' }}
    >
      <div className="flex items-center gap-2 border-b border-black/10 px-3 py-2">
        <span className="flex size-6 items-center justify-center rounded-full bg-black text-[12px] font-bold text-white">
          𝕏
        </span>
        <p className="text-[11px] font-semibold text-[#2d3250]">Compose</p>
        <p className="ml-auto font-mono text-[9px] text-emerald-700">
          attested · 0xa1b2…
        </p>
      </div>
      <div className="flex flex-1 gap-2 p-3">
        <span
          className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full"
          style={{ background: '#ffffff', border: '1px solid rgba(0,0,0,0.1)' }}
        >
          <Image
            src="/partnerships/eliza-os.svg"
            alt=""
            width={28}
            height={28}
            className="size-7 object-contain"
          />
        </span>
        <div className="flex-1">
          <p className="text-[11px] font-medium text-[#2d3250]">@eliza_agent</p>
          <p className="mt-2 min-h-[80px] text-[12px] leading-snug text-[#2d3250]">
            <Typed text={post} cps={32} startAt={startAt} now={now} />
          </p>

          <div className="mt-3 grid grid-cols-[max-content_1fr] gap-x-2 gap-y-0.5 border-t border-black/5 pt-2 font-mono text-[9px] text-[#5c6059]">
            <span>persona</span>
            <span className="text-[#2d3250]">eliza.character.json</span>
            <span>memory</span>
            <span className="text-[#2d3250]">xtrace · 248 shards</span>
            <span>sig</span>
            <span className="text-emerald-700">0x4ef3…7a2 ✓</span>
          </div>

          <div className="mt-3 flex items-center justify-end">
            <span className="rounded-full bg-[#6b80cc] px-2.5 py-1 text-[10px] font-bold text-white">
              Post · sign
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Phone — Memory (Xtrace) ──────────────────────────────────────────

function MemoryToolView({ resetKey }: { resetKey: string }) {
  const toolCall = 'tool · xtrace.memory_search'
  const query = 'query: "Q3 product launch retro"'
  const results = [
    { f: 'launch_positioning.md', s: '14 KB · sealed' },
    { f: 'q3_retro_notes.md', s: '8 KB · sealed' },
    { f: 'team_decisions.md', s: '22 KB · sealed' },
  ]
  const starts = timeline(
    [
      { len: toolCall.length },
      { len: query.length },
      ...results.map((r) => ({ len: r.f.length + r.s.length })),
    ],
    30,
    0.35,
  )
  const loopAfter = starts[starts.length - 1] + 5
  const now = useElapsed(resetKey, loopAfter)

  return (
    <>
      <div className="flex items-center justify-between bg-[#111] px-3 pt-1 text-[10px] font-bold text-white">
        <span>9:41</span>
        <span>▮▮ 5G ▰</span>
      </div>
      <div className="flex items-center gap-2 bg-[#111] px-3 text-white">
        <span className="text-[18px]">‹</span>
        <span className="flex size-7 items-center justify-center overflow-hidden rounded-full bg-white">
          <Image
            src="/partnerships/xtrace.jpg"
            alt=""
            width={24}
            height={24}
            className="size-7 object-cover"
          />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-bold">Xtrace · memory</p>
          <p className="truncate text-[9px] text-white/60">
            sealed shards · 12.4k
          </p>
        </div>
      </div>
      <div className="overflow-hidden bg-[#0c0d09] p-3">
        <p className="font-mono text-[9px] uppercase tracking-wider text-cyan-400">
          <Typed
            text={toolCall}
            cps={30}
            startAt={starts[0]}
            now={now}
            cursor={false}
          />
        </p>
        <p className="mt-1 font-mono text-[10px] text-white/85">
          <Typed text={query} cps={30} startAt={starts[1]} now={now} />
        </p>
        <p className="font-mono text-[9px] text-white/55">
          app-id: claude-code · sealed
        </p>

        <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3 font-mono text-[10px]">
          {results.map((r, i) => {
            if (now < starts[i + 2]) return null
            return (
              <div
                key={r.f}
                className="flex items-center justify-between animate-[bubble-in_0.25s_ease-out]"
              >
                <span className="text-white/85">{r.f}</span>
                <span className="text-emerald-400">{r.s}</span>
              </div>
            )
          })}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[9px] text-white/60">
          <span>3 results · attested</span>
          <span className="text-amber-400">sig 0x9c1a…</span>
        </div>
      </div>
      <div className="flex items-center justify-center bg-[#111] px-3 text-[9px] text-white/40">
        revoke compose-hash → evict memory
      </div>
    </>
  )
}

// ─── Terminals — Claude Code / Codex / Vijil / MCP ────────────────────

function ClaudeCodeSession({ resetKey }: { resetKey: string }) {
  const cmd = 'refactor agents/use-cases.tsx into category + sub-tabs'
  const lines = [
    { c: 'text-[#aabbff]', t: '⏺ reading 12 files · sealed vault' },
    {
      c: 'text-emerald-400',
      t: '✓ tools: github.write, fs.read · scope-bound',
    },
    { c: 'text-white/65', t: '⏺ extracting tabs into shared component' },
    { c: 'text-white/65', t: '⏺ writing src/app/.../use-cases.tsx' },
    { c: 'text-emerald-400', t: '✓ Sign-RPC receipt: 0x9c1a…f7e2' },
  ]
  const starts = timeline(
    [
      { len: cmd.length, gap: 0.6 },
      ...lines.map((l) => ({ len: l.t.length, gap: 0.45 })),
    ],
    TERMINAL_CPS,
    0.45,
  )
  const loopAfter = starts[starts.length - 1] + 5
  const now = useElapsed(resetKey, loopAfter)

  return (
    <>
      <p className="text-white/65">
        Last login: Thu Apr 23 13:56:01 on ttys010
      </p>
      <p className="mt-1">[marvin@Mac ~/website-nextjs] % claude</p>
      <div className="mt-3 grid grid-cols-[64px_1fr] gap-3">
        <span className="whitespace-pre text-[#dc2626] text-[28px] leading-[0.85]">
          {'▄ ▄\n█ █\n▄ ▄'}
        </span>
        <div>
          <p className="text-[14px] font-bold text-white">
            Claude Code{' '}
            <span className="text-white/30 text-[11px] font-medium">
              v2.1.118
            </span>
          </p>
          <p className="mt-0.5 text-[10px] text-white/40">
            Opus 4.7 · sealed CVM · compose 0xa1b2…
          </p>
          <p className="text-[10px] text-white/40">
            /Users/marvin/website-nextjs
          </p>
        </div>
      </div>
      <p className="mt-3 font-bold text-[#aabbff]">
        Welcome to Opus 4.7 (sealed)
      </p>
      <div className="mt-2 h-px bg-white/35" />
      <div className="mt-2 flex items-center gap-2">
        <span className="text-[18px] text-white/85">›</span>
        <Typed text={cmd} cps={TERMINAL_CPS} startAt={starts[0]} now={now} />
      </div>
      <div className="mt-2 h-px bg-white/35" />
      <div className="mt-3 grid gap-1.5">
        {lines.map((l, i) => {
          return (
            <p
              key={i}
              className={cn(
                now >= starts[i + 1] && 'animate-[bubble-in_0.25s_ease-out]',
                now < starts[i + 1] && 'invisible',
                l.c,
              )}
            >
              <Typed
                text={l.t}
                cps={TERMINAL_CPS}
                startAt={starts[i + 1]}
                now={now}
                cursor={false}
              />
            </p>
          )
        })}
      </div>
    </>
  )
}

function CodexSession({ resetKey }: { resetKey: string }) {
  const cmd = 'add hero variant for landing'
  const lines = [
    { c: 'text-cyan-300', t: '▶ tool · fs.read packages/web/hero.tsx' },
    { c: 'text-white/65', t: '  reading 142 lines · sealed scope=repo' },
    { c: 'text-cyan-300', t: '▶ tool · fs.write packages/web/hero-2.tsx' },
    { c: 'text-emerald-400', t: '✓ diff sealed · sig chains TDX root' },
    { c: 'text-amber-300', t: '⚠ attestation envelope queued for review' },
  ]
  const starts = timeline(
    [
      { len: cmd.length, gap: 0.6 },
      ...lines.map((l) => ({ len: l.t.length, gap: 0.45 })),
    ],
    TERMINAL_CPS,
    0.45,
  )
  const loopAfter = starts[starts.length - 1] + 5
  const now = useElapsed(resetKey, loopAfter)

  return (
    <>
      <p className="text-white/65">
        codex 0.18.0 · sealed sandbox · compose 0xc3d4…
      </p>
      <p className="mt-1">~/clawdi/apps/web/src/components/marketing</p>
      <div className="mt-3 grid grid-cols-[44px_1fr] gap-3">
        <span className="text-[26px] leading-[0.85]">⌬</span>
        <div>
          <p className="text-[14px] font-bold text-white">Codex</p>
          <p className="mt-0.5 text-[10px] text-white/40">
            OpenAI · attested CVM
          </p>
        </div>
      </div>
      <div className="mt-3 h-px bg-white/35" />
      <div className="mt-2 flex items-center gap-2">
        <span className="text-[18px] text-white/85">▸</span>
        <Typed text={cmd} cps={TERMINAL_CPS} startAt={starts[0]} now={now} />
      </div>
      <div className="mt-2 h-px bg-white/35" />
      <div className="mt-3 grid gap-1.5">
        {lines.map((l, i) => {
          return (
            <p
              key={i}
              className={cn(
                now >= starts[i + 1] && 'animate-[bubble-in_0.25s_ease-out]',
                now < starts[i + 1] && 'invisible',
                l.c,
              )}
            >
              <Typed
                text={l.t}
                cps={TERMINAL_CPS}
                startAt={starts[i + 1]}
                now={now}
                cursor={false}
              />
            </p>
          )
        })}
      </div>
    </>
  )
}

function VijilSession({ resetKey }: { resetKey: string }) {
  const pr = 'PR #482 · "redesign agents page"'
  const lines = [
    { c: 'text-emerald-400', t: '+ src/app/.../agents/sections/use-cases.tsx' },
    { c: 'text-emerald-400', t: '+ src/components/agents/agents-orbital.tsx' },
    { c: 'text-red-300', t: '- src/app/.../agents/sections/agent-gallery' },
    { c: 'text-emerald-400', t: '✓ regulator-grade receipt attached' },
  ]
  const starts = timeline(
    [
      { len: pr.length, gap: 0.6 },
      ...lines.map((l) => ({ len: l.t.length, gap: 0.4 })),
    ],
    TERMINAL_CPS,
    0.4,
  )
  const loopAfter = starts[starts.length - 1] + 5
  const now = useElapsed(resetKey, loopAfter)

  return (
    <>
      <p className="text-white/65">
        vijil 1.4.2 · attested CI · scope=github.write
      </p>
      <p className="mt-1 text-white/65">repo: phala-network/website-nextjs</p>

      <div className="mt-3 h-px bg-white/35" />
      <p className="mt-2 text-emerald-400">
        ✓ <Typed text={pr} cps={TERMINAL_CPS} startAt={starts[0]} now={now} />
      </p>
      <div className="mt-2 grid grid-cols-[max-content_1fr] gap-x-3 gap-y-0.5 text-[10px]">
        <span className="text-white/45">build</span>
        <span className="text-white/85">compose-hash 0xa1b2…d1f3</span>
        <span className="text-white/45">prompt</span>
        <span className="text-white/85">sealed · sha256:0x73c2…be09</span>
        <span className="text-white/45">tool calls</span>
        <span className="text-white/85">14 (12 fs.write, 2 fs.read)</span>
        <span className="text-white/45">sign-rpc</span>
        <span className="text-amber-300">0x9c1a…f7e2 chains DstackApp.sol</span>
      </div>

      <div className="mt-3 h-px bg-white/35" />
      <div className="mt-2 grid gap-1">
        {lines.map((l, i) => {
          return (
            <p
              key={i}
              className={cn(
                now >= starts[i + 1] && 'animate-[bubble-in_0.25s_ease-out]',
                now < starts[i + 1] && 'invisible',
                l.c,
              )}
            >
              <Typed
                text={l.t}
                cps={TERMINAL_CPS}
                startAt={starts[i + 1]}
                now={now}
                cursor={false}
              />
            </p>
          )
        })}
      </div>
    </>
  )
}

function McpSession({ resetKey }: { resetKey: string }) {
  const cmd = 'bluenexus mcp connect'
  const lines = [
    {
      c: 'text-white/65',
      t: '→ requesting RA-TLS handshake with mcp.bluenexus.ai',
    },
    { c: 'text-cyan-300', t: '▸ verifying TDX quote · MRTD ✓' },
    { c: 'text-cyan-300', t: '▸ matching compose-hash on-chain · ✓' },
    { c: 'text-emerald-400', t: '✓ mutual RA-TLS bound' },
    { c: 'text-white/85', t: '• search.web (sealed scope)' },
    { c: 'text-white/85', t: '• calendar.list (sealed scope)' },
    { c: 'text-white/85', t: '• filesystem.read (sealed scope)' },
    { c: 'text-white/85', t: '• vault.unlock (multi-sig gated)' },
    {
      c: 'text-amber-300',
      t: '⚠ session sealed to compose 0xa1b2… · revoke on-chain to drop',
    },
  ]
  const starts = timeline(
    [
      { len: cmd.length, gap: 0.5 },
      ...lines.map((l) => ({ len: l.t.length, gap: 0.32 })),
    ],
    TERMINAL_CPS,
    0.32,
  )
  const loopAfter = starts[starts.length - 1] + 5
  const now = useElapsed(resetKey, loopAfter)

  return (
    <>
      <p className="text-white/65">
        $ <Typed text={cmd} cps={TERMINAL_CPS} startAt={starts[0]} now={now} />
      </p>
      <div className="mt-2 h-px bg-white/35" />
      <div className="mt-2 grid gap-0.5">
        {lines.map((l, i) => {
          return (
            <p
              key={i}
              className={cn(
                now >= starts[i + 1] && 'animate-[bubble-in_0.25s_ease-out]',
                now < starts[i + 1] && 'invisible',
                l.c,
              )}
            >
              <Typed
                text={l.t}
                cps={TERMINAL_CPS}
                startAt={starts[i + 1]}
                now={now}
                cursor={false}
              />
            </p>
          )
        })}
      </div>
    </>
  )
}
