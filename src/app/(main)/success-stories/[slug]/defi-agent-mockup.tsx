'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Check, Lock, ShieldCheck, Zap } from 'lucide-react'

import { cn } from '@/lib/utils'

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
  const visibleChars = Math.max(0, Math.min(text.length, Math.floor((now - startAt) * cps)))
  const done = visibleChars >= text.length

  return (
    <>
      {text.slice(0, visibleChars)}
      {cursor && !done ? <span className="animate-pulse">|</span> : null}
    </>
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

function SplitFrame({
  left,
  right,
}: {
  left: React.ReactNode
  right: React.ReactNode
}) {
  return (
    <div className="grid w-full max-w-[820px] grid-cols-1 items-center gap-4 px-3 lg:grid-cols-[1.1fr_minmax(260px,300px)]">
      <div>{left}</div>
      <div className="justify-self-center">{right}</div>
    </div>
  )
}

const TERMINAL_CPS = 32

export function DefiAgentMockup() {
  return (
    <div className="grid min-h-[680px] place-items-center overflow-hidden border border-border bg-[#f7f8f3] py-10">
      <SplitFinancial resetKey="decentralized-ai-agent-wallet" />
    </div>
  )
}

function SplitFinancial({ resetKey }: { resetKey: string }) {
  const userPrompt =
    'Pay the inference invoice from api.confidential-llm.ai - but cap at $50/day.'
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
        <TerminalFrame title="agent-wallet · prompt" minHeight={500}>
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
            cps={34}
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

export function MinerGpuMarketplaceMockup() {
  const miners: Array<{
    name: string
    gpu: string
    memory: string
    region: string
    status: string
    chip: string
    fill: number
  }> = [
    {
      name: 'miner-west-07',
      gpu: '8x H100',
      memory: '80GB HBM3',
      region: 'US-WEST',
      status: 'verified',
      chip: '/dna-chips/nvidia-h100.png',
      fill: 86,
    },
    {
      name: 'miner-delhi-02',
      gpu: '8x H200',
      memory: '141GB HBM3e',
      region: 'IN-DL',
      status: 'available',
      chip: '/dna-chips/nvidia-h200.png',
      fill: 72,
    },
    {
      name: 'miner-east-14',
      gpu: '4x H100',
      memory: '80GB HBM3',
      region: 'US-EAST',
      status: 'training',
      chip: '/dna-chips/nvidia-h100.png',
      fill: 58,
    },
    {
      name: 'miner-ams-11',
      gpu: '4x B300',
      memory: '288GB HBM3e',
      region: 'EU-WEST',
      status: 'reserved',
      chip: '/dna-chips/nvidia-b300.png',
      fill: 44,
    },
    {
      name: 'miner-sfo-22',
      gpu: '2x H200',
      memory: '141GB HBM3e',
      region: 'US-WEST',
      status: 'inference',
      chip: '/dna-chips/nvidia-h200.png',
      fill: 64,
    },
    {
      name: 'miner-paris-03',
      gpu: '1x B300',
      memory: '288GB HBM3e',
      region: 'FR-PARIS',
      status: 'quote',
      chip: '/dna-chips/nvidia-b300.png',
      fill: 38,
    },
  ]

  return (
    <div className="mt-8 grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] lg:grid-cols-[.58fr_1.42fr]">
      <div className="bg-[#f7f8f3] p-6 md:p-8">
        <p className="font-mono text-[12px] uppercase tracking-[.08em] text-[#686b63]">
          GPU marketplace
        </p>
        <h3 className="mt-4 font-display text-[34px] leading-[1.02] text-[#202320]">
          Miner-provided GPUs become useful only when proof ships with capacity.
        </h3>
        <p className="mt-5 text-[16px] leading-7 text-[#5c6059]">
          A decentralized AI network can incentivize idle GPU supply, but buyers
          still need to see hardware, region, TEE readiness, and runtime proof
          before training or inference starts.
        </p>
      </div>

      <div className="bg-[#f0f2ff] p-5 md:p-6">
        <div className="mb-4 flex flex-wrap gap-2">
          {['training', 'inference', 'TEE ready', 'miner supply'].map(
            (filter, index) => (
              <span
                key={filter}
                className={`border border-[#d8d6cc] px-3 py-2 text-[13px] ${
                  index === 3 ? 'bg-primary text-[#070908]' : 'bg-white'
                }`}
              >
                {filter}
              </span>
            ),
          )}
        </div>
        <div className="grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] md:grid-cols-2">
          {miners.map((miner, index) => (
            <div key={miner.name} className="bg-white p-4">
              <div className="flex items-start gap-4">
                <div className="grid size-20 shrink-0 place-items-center border border-[#d8d6cc] bg-[#f7f8f3] p-1">
                  <Image
                    src={miner.chip}
                    alt={`${miner.gpu} chip`}
                    width={96}
                    height={96}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[13px] leading-tight text-[#202320]">
                        {miner.name}
                      </p>
                      <p className="mt-1 text-[20px] leading-tight text-[#202320]">
                        {miner.gpu}
                      </p>
                    </div>
                    <span className="bg-primary/25 px-2 py-1 font-mono text-[10px] uppercase tracking-[.04em] text-[#202320]">
                      {miner.status}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px]">
                    <span className="text-[#686b63]">memory</span>
                    <span className="truncate text-[#202320]">
                      {miner.memory}
                    </span>
                    <span className="text-[#686b63]">region</span>
                    <span className="text-[#202320]">{miner.region}</span>
                  </div>
                  <div className="mt-3 h-2 bg-[#d8d6cc]">
                    <div
                      className={
                        index % 3 === 2
                          ? 'h-full bg-[#070908]'
                          : 'h-full bg-primary'
                      }
                      style={{ width: `${miner.fill}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-px bg-[#d8d6cc] sm:grid-cols-3">
          {[
            ['miner quote', Zap],
            ['TEE runtime', ShieldCheck],
            ['proof paid', Check],
          ].map(([item, Icon]) => {
            const TypedIcon = Icon as typeof Check
            return (
              <div key={item as string} className="bg-[#101310] p-4 text-white">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[12px] text-[#c5ff2e]">
                    verified
                  </p>
                  <TypedIcon className="size-5 text-white/55" />
                </div>
                <p className="mt-2 text-[17px] leading-tight">
                  {item as string}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
