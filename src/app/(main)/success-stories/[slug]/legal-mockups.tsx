'use client'

import { useEffect, useRef, useState } from 'react'
import { FileSearch, Gavel, LockKeyhole, ShieldCheck } from 'lucide-react'

import { LazyLottie } from '@/components/product/lazy-lottie'
import contractDraftingAnimation from '@/animations/contract-drafting.json'
import evidenceAnalyticsAnimation from '@/animations/evidence-analytics.json'
import legalResearchAnimation from '@/animations/legal-research.json'

const CHAT_CPS = 36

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

function Typed({
  text,
  startAt,
  now,
}: {
  text: string
  startAt: number
  now: number
}) {
  const visibleChars = Math.max(
    0,
    Math.min(text.length, Math.floor((now - startAt) * CHAT_CPS)),
  )
  return <>{text.slice(0, visibleChars)}</>
}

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
      <div className="grid h-full grid-rows-[26px_46px_1fr_50px] overflow-hidden rounded-[2px] bg-white">
        {children}
      </div>
    </div>
  )
}

function LegalChatPhone({ resetKey }: { resetKey: string }) {
  const messages = [
    {
      mine: false,
      text: 'Review this merger clause and flag privilege or disclosure risk.',
    },
    {
      mine: true,
      kicker: 'legal AI · sealed matter',
      text: 'Risk: broad disclosure carve-out. Suggest limiting disclosure to counsel, auditors, and required regulators.',
    },
    {
      mine: false,
      text: 'Can I keep this analysis in the matter file?',
    },
    {
      mine: true,
      kicker: 'receipt · encrypted audit',
      text: 'Yes. The answer includes proof that source text stayed inside the approved legal CVM.',
    },
  ]

  const starts: number[] = []
  let cursor = 0.4
  for (const message of messages) {
    starts.push(cursor)
    cursor += message.text.length / CHAT_CPS + 0.75
  }
  const now = useElapsed(resetKey, cursor + 2.8)

  return (
    <PhoneFrame>
      <div className="flex items-center justify-between bg-[#2d3250] px-3 pt-1 text-[10px] font-bold text-white">
        <span>9:41</span>
        <span>▮▮ 5G ▰</span>
      </div>
      <div className="flex items-center gap-2 bg-[#2d3250] px-3 text-white">
        <span className="grid size-7 place-items-center rounded-full bg-white text-[#2d3250]">
          <Gavel className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-bold">Legal AI</p>
          <p className="truncate text-[9px] text-white/80">
            privilege · no-log CVM
          </p>
        </div>
      </div>
      <div className="space-y-2 overflow-hidden bg-[#f7f8f3] p-3">
        {messages.map((message, index) => {
          if (now < starts[index]) return null
          return (
            <div
              key={`${message.text}-${index}`}
              className={`max-w-[88%] rounded-[14px] px-3 py-2 ${
                message.mine
                  ? 'ml-auto bg-[#2d3250] text-white'
                  : 'bg-white text-[#101310]'
              }`}
            >
              {'kicker' in message && message.kicker ? (
                <p
                  className={`mb-1 font-mono text-[8px] uppercase tracking-[.08em] ${
                    message.mine ? 'text-white/62' : 'text-[#6b80cc]'
                  }`}
                >
                  {message.kicker}
                </p>
              ) : null}
              <p className="text-[11px] leading-5">
                <Typed text={message.text} startAt={starts[index]} now={now} />
              </p>
            </div>
          )
        })}
      </div>
      <div className="flex items-center gap-2 bg-white px-3">
        <div className="flex-1 rounded-full bg-[#f7f8f3] px-3 py-2 text-[10px] text-[#5c6059]">
          Ask about this matter...
        </div>
        <div className="grid size-8 place-items-center rounded-full bg-[#2d3250] text-white">
          ↑
        </div>
      </div>
    </PhoneFrame>
  )
}

const FEATURES = [
  {
    title: 'Privilege preserved',
    body: 'Matter text stays inside the measured runtime, so the AI provider and host never receive the client record.',
    icon: LockKeyhole,
    animation: legalResearchAnimation,
  },
  {
    title: 'Drafting with boundaries',
    body: 'Contract edits, deposition summaries, and memo drafts are scoped to the approved matter workspace.',
    icon: FileSearch,
    animation: contractDraftingAnimation,
  },
  {
    title: 'Encrypted audit trail',
    body: 'Every query can carry evidence of model, runtime, policy, and no-log execution without revealing privileged content.',
    icon: ShieldCheck,
    animation: evidenceAnalyticsAnimation,
  },
]

export function LegalAiMockups() {
  const [activeFeature, setActiveFeature] = useState(0)
  const feature = FEATURES[activeFeature]
  const Icon = feature.icon

  return (
    <div className="grid gap-px border border-border bg-border lg:grid-cols-[360px_1fr]">
      <div className="grid min-h-[640px] place-items-center bg-[#f7f8f3] p-6">
        <LegalChatPhone resetKey="legal-lawyer-ai-chat" />
      </div>
      <div className="bg-background p-5 md:p-6">
        <div className="grid h-full min-h-[560px] border border-border bg-card">
          <div className="grid min-h-0 grid-rows-[auto_1fr] bg-background">
            <div className="grid gap-px border-border border-b bg-border sm:grid-cols-3">
              {FEATURES.map((item, index) => {
                const TabIcon = item.icon
                const selected = activeFeature === index
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveFeature(index)}
                    className={`flex items-center gap-3 bg-background p-4 text-left transition ${
                      selected
                        ? 'bg-primary text-[#070908]'
                        : 'hover:bg-muted/45'
                    }`}
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[.08em] opacity-70">
                      0{index + 1}
                    </span>
                    <TabIcon className="size-4 shrink-0 opacity-75" />
                    <span className="text-[14px] leading-tight">
                      {item.title}
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="grid min-h-[480px] grid-rows-[minmax(310px,1fr)_auto] bg-background">
              <div className="grid place-items-center overflow-hidden bg-[#f7f8f3] p-3">
                <LazyLottie
                  key={feature.title}
                  animationData={feature.animation}
                  className="h-full min-h-[320px] w-full scale-125 object-cover"
                />
              </div>
              <div className="border-border border-t p-5">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <p className="font-mono text-[11px] uppercase tracking-[.08em] text-[#6b80cc]">
                    legal control · 0{activeFeature + 1}
                  </p>
                  <Icon className="size-5 text-muted-foreground" />
                </div>
                <h4 className="text-[28px] leading-tight">{feature.title}</h4>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                  {feature.body}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
