'use client'

import { useEffect, useRef, useState } from 'react'
import { Stethoscope } from 'lucide-react'

import { LazyLottie } from '@/components/product/lazy-lottie'
import nologsAnimation from '@/animations/privacy-nologs.json'

const CHAT_CPS = 34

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

export function HealthcareDoctorChatMockup() {
  return (
    <div className="grid gap-px border border-border bg-border lg:grid-cols-[360px_1fr]">
      <div className="grid min-h-[640px] place-items-center bg-[#f7f8f3] p-6">
        <DoctorChatPhone resetKey="healthcare-doctor-ai-chat" />
      </div>
      <div className="bg-background p-5 md:p-6">
        <div className="grid h-full min-h-[640px] grid-rows-[auto_1fr_auto] border border-border bg-card">
          <div className="border-border border-b p-5">
            <p className="font-mono text-xs uppercase tracking-[.1em] text-muted-foreground">
              private inference
            </p>
            <h3 className="mt-3 font-display text-[34px] leading-[1.02]">
              No-log by construction for clinical prompts.
            </h3>
          </div>
          <div className="grid place-items-center overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 p-5">
            <LazyLottie
              animationData={nologsAnimation}
              className="h-full max-h-[420px] w-full object-contain"
            />
          </div>
          <div className="grid gap-px border-border border-t bg-border sm:grid-cols-3">
            {['PHI sealed', 'TEE runtime', 'signed receipt'].map((item) => (
              <div key={item} className="bg-background p-4">
                <p className="font-mono text-[11px] uppercase tracking-[.08em] text-[#6b80cc]">
                  verified
                </p>
                <p className="mt-2 text-[17px] leading-tight">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function DoctorChatPhone({ resetKey }: { resetKey: string }) {
  const messages = [
    {
      mine: false,
      text: 'Review this chest CT summary and flag urgent follow-up risk.',
    },
    {
      mine: true,
      kicker: 'clinical AI · sealed PHI',
      text: 'Possible pulmonary embolism indicators. Recommend radiology review and D-dimer correlation.',
    },
    {
      mine: false,
      text: 'Can I share this answer with the care team?',
    },
    {
      mine: true,
      kicker: 'receipt · no logs',
      text: 'Yes. Response includes proof that the prompt ran in the approved no-log clinical CVM.',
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
      <div className="flex items-center justify-between bg-[#6b80cc] px-3 pt-1 text-[10px] font-bold text-white">
        <span>9:41</span>
        <span>▮▮ 5G ▰</span>
      </div>
      <div className="flex items-center gap-2 bg-[#6b80cc] px-3 text-white">
        <span className="grid size-7 place-items-center rounded-full bg-white text-[#6b80cc]">
          <Stethoscope className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12px] font-bold">Clinical AI</p>
          <p className="truncate text-[9px] text-white/80">
            HIPAA · no-log CVM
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
                  ? 'ml-auto bg-[#6b80cc] text-white'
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
          Ask about this patient...
        </div>
        <div className="grid size-8 place-items-center rounded-full bg-[#6b80cc] text-white">
          ↑
        </div>
      </div>
    </PhoneFrame>
  )
}
