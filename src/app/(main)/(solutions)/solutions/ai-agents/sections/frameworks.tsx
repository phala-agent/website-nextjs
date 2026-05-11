// Agent frameworks section — 4-feature outside-text grid that mirrors the
// inference page's "Same SDK · Confidential by default" layout. Each row is
// [text-left | mockup chip | mockup chip | text-right]. The four features
// describe the four agent surfaces Phala wraps:
//   • Coding agents (Claude Code / Codex / Vijil terminals)
//   • Computer-use agents (OpenClaw / Hermes / Pi phones)
//   • Tool & memory agents (MCP / Xtrace tool panels)
//   • Wallet & on-chain agents (Agent Wallet / Ironclaw)

import { BrainCog, Code2, type LucideIcon, MousePointer2, Wallet } from 'lucide-react'
import Image from 'next/image'

import { TerminalMockup } from '@/components/product/terminal-mockup'
import { getRequestLocale, getSourceT } from '@/i18n/server'

export async function AgentsFrameworks() {
  const locale = await getRequestLocale()
  const translateSource = getSourceT(locale)

  return (
    <section className="overflow-hidden border-border border-b bg-background py-12 md:py-16">
      <div className="container max-w-7xl">
        <h2 className="exa-section-title mb-10 max-w-3xl text-foreground">
          {translateSource('Run any agent framework. Sealed by construction.')}
        </h2>

        <div className="grid items-center gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(240px,300px)_minmax(240px,300px)_minmax(0,0.85fr)]">
          {/* Row 1 — Coding + Computer-use */}
          <FeatureBlurb
            title="Coding agents"
            Icon={Code2}
            body="Claude Code, Codex, and verifiable CI agents like Vijil run in a CVM where the repo, secrets, and tool tokens stay sealed against the registered compose-hash. Every diff signed before merge."
            align="right"
            translateSource={translateSource}
          />
          <ModeChip tag="CODING" Icon={Code2} mockup={<CodingChip />} />
          <ModeChip
            tag="COMPUTER-USE"
            Icon={MousePointer2}
            mockup={<ComputerUseChip />}
          />
          <FeatureBlurb
            title="Computer-use agents"
            Icon={MousePointer2}
            body="OpenClaw, Hermes, and Pi take over the browser, GUI, and OS — bounded by an attested compose-hash and KMS-gated credentials. Sessions, calendars, inbox stay sealed in the CVM."
            align="left"
            translateSource={translateSource}
          />

          {/* Row 2 — Tool/Memory + Wallet/On-chain */}
          <FeatureBlurb
            title="Tool & memory agents"
            Icon={BrainCog}
            body="MCP servers (BlueNexus) attest to clients before they accept a connection — mutual RA-TLS. Long-term memory backends (Xtrace) seal shards per app-id; revoking the build evicts memory cleanly."
            align="right"
            translateSource={translateSource}
          />
          <ModeChip tag="MCP · MEMORY" Icon={BrainCog} mockup={<ToolChip />} />
          <ModeChip
            tag="WALLET · SECURITY"
            Icon={Wallet}
            mockup={<WalletChip />}
          />
          <FeatureBlurb
            title="Wallet & on-chain agents"
            Icon={Wallet}
            body="Agent Wallet (ERC-8004 + Coinbase x402) and Ironclaw (NEAR security) bind spending scope to the compose-hash. Multi-sig DstackApp gates every signing key; revoke compose-hash → kill access."
            align="left"
            translateSource={translateSource}
          />
        </div>
      </div>
    </section>
  )
}

function FeatureBlurb({
  title,
  Icon,
  body,
  align,
  translateSource,
}: {
  title: string
  Icon: LucideIcon
  body: string
  align: 'left' | 'right'
  translateSource: (fallback: string) => string
}) {
  return (
    <div
      className={
        align === 'right' ? 'lg:ml-auto lg:text-right max-w-md' : 'max-w-md'
      }
    >
      <Icon
        className={`mb-3 size-6 text-foreground/65 ${align === 'right' ? 'lg:ml-auto' : ''}`}
      />
      <p className="font-display text-[20px] font-medium leading-tight text-foreground md:text-[22px]">
        {translateSource(title)}
      </p>
      <p className="mt-2 text-[14px] leading-7 text-muted-foreground">
        {translateSource(body)}
      </p>
    </div>
  )
}

function ModeChip({
  tag,
  Icon,
  mockup,
}: {
  tag: string
  Icon: LucideIcon
  mockup: React.ReactNode
}) {
  return (
    <div className="border border-border bg-card p-4 shadow-none">
      <div className="mb-3 flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          <Icon className="size-3.5" />
          {tag}
        </span>
        <span className="size-1.5 rounded-full bg-emerald-500 animate-[exa-status-blink_1.4s_ease-in-out_infinite]" />
      </div>
      <div className="aspect-[5/4] overflow-hidden border border-border">
        {mockup}
      </div>
    </div>
  )
}

// ─── Tiny mockup chips (static, no full sequence — just identity cues) ─

function CodingChip() {
  return (
    <TerminalMockup
      variant="compact"
      agentLabel="Claude Code"
      agentLogo="/pixel-crab-vector.svg"
      badge="sealed CVM"
      lines={[
        { kind: 'out', text: '[marvin@Mac] % claude' },
        { kind: 'ok', text: 'scope: github.write' },
        { kind: 'user', text: 'refactor agents/...' },
        { kind: 'warn', text: 'sealed-token: github.pat ✓' },
        { kind: 'ok', text: 'Sign-RPC 0x9c1a…' },
      ]}
    />
  )
}

function ComputerUseChip() {
  return (
    <div className="flex h-full flex-col gap-1.5 bg-[#bfc8f0] p-3 text-[10px]">
      <div className="flex items-center gap-1.5 rounded bg-white px-2 py-1">
        <span
          className="flex size-4 items-center justify-center overflow-hidden rounded-full"
          style={{ background: '#fff', border: '1.5px solid #dc2626' }}
        >
          <Image
            src="/confidential-ai-models/solution-assets/clawdi-agent/openclaw-logo.png"
            alt=""
            width={12}
            height={12}
            className="size-3 object-contain"
          />
        </span>
        <span className="text-[#111] text-[10px] font-bold">OpenClaw</span>
        <span className="ml-auto text-[#8b9fe0] text-[9px]">bot</span>
      </div>
      <div className="rounded-[2px] rounded-bl-[2px] bg-white px-2 py-1 text-[#111]">
        Triage today&apos;s inbox — Stanford threads.
      </div>
      <div className="self-end rounded-[2px] rounded-br-[2px] bg-[#f4ffd8] px-2 py-1 text-[#111]">
        <p className="font-mono text-[8px] uppercase tracking-wider text-[#7aaa00]">
          tool · gmail.search
        </p>
        <p>3 threads · 11 messages</p>
      </div>
      <div className="self-end rounded-[2px] rounded-br-[2px] bg-[#f4ffd8] px-2 py-1 text-[#111]">
        sealed-token gmail.compose ✓
      </div>
    </div>
  )
}

function ToolChip() {
  return (
    <div className="flex h-full flex-col gap-1.5 bg-[#0c0d09] p-3 font-mono text-[10px] leading-relaxed text-[#d5dbf8]">
      <div className="flex items-center gap-1.5">
        <Image
          src="/agents/bluenexus.png"
          alt=""
          width={14}
          height={14}
          className="size-3.5 object-contain"
        />
        <span className="text-white/85 text-[11px] font-bold">
          BlueNexus MCP
        </span>
      </div>
      <span className="text-white/60">$ mcp connect mcp.bluenexus.ai</span>
      <span className="text-cyan-300">▸ verifying TDX quote</span>
      <span className="text-emerald-400">✓ mutual RA-TLS bound</span>
      <span className="text-white/65 pl-2">• search.web (sealed)</span>
      <span className="text-white/65 pl-2">• vault.unlock (multi-sig)</span>
    </div>
  )
}

function WalletChip() {
  return (
    <div className="flex h-full flex-col gap-1.5 bg-white p-3 text-[10px]">
      <div className="flex items-center gap-1.5">
        <span className="flex size-4 items-center justify-center overflow-hidden rounded bg-[#6b80cc]">
          <Image
            src="/agents/coinbase.png"
            alt=""
            width={12}
            height={12}
            className="size-3 object-contain"
          />
        </span>
        <span className="text-[#111] text-[11px] font-bold">Agent Wallet</span>
        <span className="ml-auto font-mono text-[8px] uppercase text-[#6b80cc]">
          x402
        </span>
      </div>
      <p className="font-mono text-[9px] uppercase tracking-wider text-[#6b80cc]">
        payment request
      </p>
      <p className="text-[14px] font-bold text-[#111] -mt-0.5">$24.00 USDC</p>
      <p className="text-[9px] text-[#5c6059] -mt-1">api.confidential-llm.ai</p>
      <div className="mt-1 grid grid-cols-[max-content_1fr] gap-x-2 gap-y-0.5 border-t border-black/5 pt-1.5 font-mono text-[9px]">
        <span className="text-[#5c6059]">scope</span>
        <span className="text-[#111]">≤ $50/day</span>
        <span className="text-[#5c6059]">multi-sig</span>
        <span className="text-emerald-700">2/2 ✓</span>
      </div>
    </div>
  )
}
