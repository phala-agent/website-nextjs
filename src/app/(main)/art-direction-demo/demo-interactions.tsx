'use client'

import { useEffect, useState } from 'react'

import { TypingAnimation } from '@/components/magicui/terminal'
import { InlineCommandButton } from '@/components/product/marketing'

const tabs = [
  {
    title: 'AI Agents',
    eyebrow: 'private tools + memory',
    copy: 'Run autonomous agents with sealed credentials and verifiable runtime state.',
    artifact: 'phala deploy -c agent-compose.yml',
    cta: 'Deploy agent',
    href: '/confidential-vm',
  },
  {
    title: 'Private AI Data',
    eyebrow: 'compute to data',
    copy: 'Let models work on sensitive datasets without exposing raw records.',
    artifact: 'policy: data never leaves enclave',
    cta: 'Design data workflow',
    href: '/contact',
  },
  {
    title: 'Private Inference',
    eyebrow: 'OpenAI compatible',
    copy: 'Route prompts to private LLM endpoints with proof attached.',
    artifact: 'base_url=https://api.redpill.ai/v1',
    cta: 'Call private model',
    href: '/confidential-ai-models',
  },
]

export function CopyInstallButton() {
  const [copied, setCopied] = useState(false)

  return (
    <button
      type="button"
      className="demo-mono inline-flex h-11 items-center rounded-[4px] bg-primary px-4 text-[14px] font-medium text-primary-foreground transition hover:opacity-90"
      onClick={async () => {
        await navigator.clipboard.writeText('npm install -g phala')
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1400)
      }}
    >
      {copied ? 'copied' : 'npm install -g phala'}
    </button>
  )
}

export function CopyCliButton({
  command,
  className = '',
  displayText,
  prefix = '$',
}: {
  command: string
  className?: string
  displayText?: string
  prefix?: string
}) {
  return (
    <InlineCommandButton
      className={className}
      command={command}
      label={displayText}
      prefix={prefix}
    />
  )
}

export function SolutionTabsClient() {
  const [active, setActive] = useState(0)
  const tab = tabs[active]

  return (
    <div className="grid border border-border bg-background lg:grid-cols-[320px_1fr]">
      <div className="border-border lg:border-r">
        {tabs.map((item, index) => (
          <button
            className={
              index === active
                ? 'block w-full border-border border-b bg-primary p-4 text-left text-primary-foreground'
                : 'block w-full border-border border-b p-4 text-left transition hover:bg-muted last:border-b-0'
            }
            key={item.title}
            onClick={() => setActive(index)}
            type="button"
          >
            <p className="text-[20px] font-medium">{item.title}</p>
            <p className="mt-1 text-[13px] opacity-70">{item.eyebrow}</p>
          </button>
        ))}
      </div>

      <div className="grid gap-4 p-4 md:grid-cols-[1fr_0.86fr]">
        <div className="min-h-[320px] border border-border bg-card p-5">
          <p className="mb-16 text-[13px] text-muted-foreground">
            ACTIVE SOLUTION
          </p>
          <h3 className="text-[32px] font-medium leading-[1.05]">{tab.copy}</h3>
          <div className="demo-mono mt-8 border border-border bg-foreground p-3 text-[12px] leading-5 text-background">
            <span className="text-primary">$ </span>
            {tab.artifact}
          </div>
          <a
            className="mt-4 inline-flex h-10 items-center rounded-[4px] bg-primary px-3 text-[14px] font-medium text-primary-foreground"
            href={tab.href}
          >
            {tab.cta}
          </a>
        </div>

        <div className="relative min-h-[320px] overflow-hidden border border-border bg-base-1000 text-base-50">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_34%_32%,rgba(190,246,49,.22),transparent_26%),linear-gradient(to_right,rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.12)_1px,transparent_1px)] bg-[size:auto,42px_42px,42px_42px] opacity-70" />
          <div className="absolute top-8 right-8 left-8 border border-base-50/15 bg-base-950/86 p-4">
            <p className="text-[13px] text-muted-foreground">{tab.eyebrow}</p>
            <div className="mt-8 grid grid-cols-4 gap-2">
              {Array.from({ length: 24 }).map((_, index) => (
                <span
                  className={
                    index % (active + 4) === 0
                      ? 'square-in h-3 bg-primary'
                      : 'square-in h-3 bg-base-50/18'
                  }
                  key={index}
                  style={{ '--i': index } as React.CSSProperties}
                />
              ))}
            </div>
          </div>
          <div className="absolute right-8 bottom-8 left-8 grid grid-cols-[1fr_auto] items-center gap-3 bg-primary px-3 py-2 text-[13px] font-medium text-primary-foreground">
            <span>secrets sealed · proof attached</span>
            <span className="bg-base-1000 px-2 py-1 text-base-50">
              {active === 1
                ? 'policy valid'
                : active === 2
                  ? 'model verified'
                  : 'agent live'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function PlatformFeatureSwitch({
  cards,
}: {
  cards: Array<{ title: string; subtitle: string; copy: string }>
}) {
  const [active, setActive] = useState(0)
  const card = cards[active]

  return (
    <div className="grid min-h-[460px] overflow-hidden border border-border bg-background lg:grid-cols-[0.4fr_0.6fr]">
      <div className="bg-base-1000 p-6 text-base-50 lg:p-8">
        <p className="text-[13px] uppercase tracking-[.18em] text-base-400">
          Platform
        </p>
        <h3 className="demo-heading mt-6 max-w-md text-[36px] leading-[1.02] md:text-[52px]">
          Built for private AI work
        </h3>
        <p className="mt-4 max-w-md text-[15px] leading-6 text-base-300">
          {card.copy}
        </p>

        <div className="mt-10 grid gap-4">
          {cards.map((item, index) => (
            <button
              className={
                active === index
                  ? 'h-[74px] border-l-2 border-base-50 pl-5 text-left text-base-50'
                  : 'h-[74px] border-l-2 border-base-700 pl-5 text-left text-base-500 transition hover:text-base-200'
              }
              key={item.title}
              onClick={() => setActive(index)}
              type="button"
            >
              <p className="text-[20px] font-medium">{item.title}</p>
              <p className="mt-1 text-[13px] leading-5">{item.subtitle}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="relative min-h-[460px] bg-[#f5f4f1] p-5 md:p-7">
        <div className="absolute inset-y-10 left-12 right-8 grid grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <span className="border-l border-base-1000/10" key={index} />
          ))}
        </div>
        <div className="relative z-10 flex h-full min-h-[406px] items-center">
          {active === 0 && <EasyMockup />}
          {active === 1 && <OpenMockup />}
          {active === 2 && <PrivateMockup />}
        </div>
      </div>
    </div>
  )
}

function EasyMockup() {
  const typeDuration = 14
  const lineGap = 160
  const prompt = 'deploy this agent privately on Phala and prove what ran'
  const terminalLines = [
    ['cmd', 'phala deploy -c docker-compose.yml -n ai-agent'],
    ['ok', 'CVM created · encrypted env loaded · app booting'],
    ['cmd', 'phala cvms get ai-agent --json'],
    [
      'out',
      'public_urls[0].app → https://ai-agent-7bd8.dstack-prod.phala.network',
    ],
    ['cmd', 'phala cvms attestation <cvm-id>'],
    ['ok', 'Attestation valid. Image digest matches. Safe to use.'],
  ]
  const terminalTextLines = terminalLines.map(([, line]) => line)
  const terminalStart = prompt.length * typeDuration + 320
  const terminalDelay = (index: number) =>
    terminalStart +
    terminalTextLines
      .slice(0, index)
      .reduce(
        (delay, line) => delay + line.length * typeDuration + lineGap,
        0,
      )

  return (
    <div className="flex h-[360px] w-full max-w-[820px] items-stretch">
      <div className="overflow-hidden border border-base-1000 bg-[#2b3340] text-base-50 shadow-none">
        <div className="flex h-10 items-center justify-between border-b border-base-50/10 bg-base-1000 px-4">
          <div className="flex gap-2">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>
          <p className="text-[13px] text-base-400">
            marvin - Claude Code - bun ‹ claude
          </p>
        </div>
        <div className="demo-mono h-[316px] overflow-hidden p-5 text-[13px] leading-5">
          <p className="text-base-200/90">
            [marvin@Mac ~/phala-ai-agent] % claude
          </p>

          <div className="mt-4 flex items-center gap-3 border-y border-base-50/35 py-3">
            <span className="text-[20px]">›</span>
            <TypingAnimation
              as="span"
              className="demo-mono text-[13px] leading-5 text-base-50"
              duration={typeDuration}
            >
              {prompt}
            </TypingAnimation>
            <span className="h-5 w-2 bg-base-50 vibe-cursor" />
          </div>

          <div className="mt-4 grid gap-2">
            {terminalLines.map(([kind, line], index) => (
              <p
                className="grid grid-cols-[28px_1fr] gap-3"
                key={line}
              >
                <span
                  className={
                    kind === 'cmd'
                      ? 'text-primary'
                      : kind === 'ok'
                        ? 'text-[#7ddf9a]'
                        : kind === 'user'
                          ? 'text-[#91b7ff]'
                          : 'text-base-400'
                  }
                >
                  {kind === 'cmd' ? '$' : kind}
                </span>
                <span
                  className={kind === 'cmd' ? 'text-base-50' : 'text-base-300'}
                >
                  <TypingAnimation
                    as="span"
                    className={
                      kind === 'cmd'
                        ? 'demo-mono text-[13px] leading-5 text-base-50'
                        : 'demo-mono text-[13px] leading-5 text-base-300'
                    }
                    delay={terminalDelay(index)}
                    duration={typeDuration}
                  >
                    {line}
                  </TypingAnimation>
                </span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function OpenMockup() {
  const dimensions = [
    ['Code provenance', 92],
    ['Verified execution', 88],
    ['Hardware isolation', 95],
    ['Network trust', 56],
    ['Upgrade safety', 48],
  ] as const

  return (
    <div className="h-[360px] w-full max-w-[900px] border border-base-1000/12 bg-white p-4 shadow-none">
      <div className="grid h-full gap-4 lg:grid-cols-[260px_1fr]">
        <div className="flex min-h-0 flex-col bg-[#f4f7f0] p-4">
          <p className="text-[13px] text-base-500">App</p>
          <p className="mt-1 text-[22px] font-medium leading-tight text-base-1000">
            Sovereign AI Life
          </p>
          <div className="mt-5 grid gap-2 border-base-1000/10 border-t pt-4">
            {[
              ['app id', '0x530f...7bd8'],
              ['creator', '0x10f2...adcf'],
              ['report', 'attestation.json'],
            ].map(([label, value]) => (
              <div
                className="grid grid-cols-[70px_1fr] gap-3 text-[12px]"
                key={label}
              >
                <span className="text-base-500">{label}</span>
                <span className="demo-mono truncate text-base-1000">
                  {value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-auto">
            <div className="mb-3 flex items-end justify-between gap-4">
              <span className="text-[13px] text-base-500">Sovereign level</span>
              <span className="demo-heading text-[38px] leading-none text-base-1000">
                76
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1">
              {[true, true, true, true, false].map((complete, index) => (
                <span
                  className={
                    complete ? 'h-3 bg-primary' : 'h-3 bg-base-1000/12'
                  }
                  key={index}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-col overflow-hidden bg-[#eefdf9] p-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[13px] font-medium text-base-700">
              Verification dimensions
            </p>
            <p className="demo-mono text-[11px] text-base-500">
              attestation.json
            </p>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[12px]">
            {[
              ['3/5', 'complete'],
              ['76', 'sovereign level'],
              ['2', 'pending controls'],
            ].map(([value, label]) => (
              <div className="flex h-[70px] flex-col items-center justify-center bg-white/78 px-3 shadow-none" key={label}>
                <p className="demo-heading text-[24px] leading-none text-base-1000">
                  {value}
                </p>
                <p className="mt-1 text-base-500">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid min-h-0 flex-1 content-start gap-2">
            {dimensions.map(([label, value]) => (
              <div
                className="grid h-[34px] grid-cols-[118px_1fr_34px] items-center gap-3 bg-white/75 px-3 text-[11px]"
                key={label}
              >
                <span className="leading-tight text-base-700">
                  {label
                    .replace('Code provenance', 'Code proof')
                    .replace('Verified execution', 'Verified run')
                    .replace('Hardware isolation', 'Hardware lock')
                    .replace('Network trust', 'Network trust')
                    .replace('Upgrade safety', 'Upgrade delay')}
                </span>
                <span className="h-2 bg-base-1000/10">
                  <span
                    className="block h-full bg-primary"
                    style={{ width: `${value}%` }}
                  />
                </span>
                <span
                  className={
                    value >= 80
                      ? 'demo-mono text-right text-[#088660]'
                      : 'demo-mono text-right text-base-500'
                  }
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function PrivateMockup() {
  return (
    <div className="flex h-[360px] w-full max-w-[820px] flex-col justify-center">
      <div className="mb-6 flex justify-end gap-6 text-[14px] font-medium">
        <span className="text-[#083fd1]">Phala TEE</span>
        <span>Native GPU</span>
        <span className="text-base-500">Plain cloud</span>
      </div>
      <div className="grid gap-6">
        {[
          ['Native GPU', 100, 'bg-base-300', '%'],
          ['GPU TEE', 95, 'bg-[#083fd1]', '%'],
          ['Proof coverage', 100, 'bg-primary', '%'],
        ].map(([label, value, color, note], index) => (
          <div
            className="grid grid-cols-[112px_1fr] items-center gap-5"
            key={label}
          >
            <div className="text-right text-[15px] font-medium">
              <span>{label}</span>
            </div>
            <div className="grid grid-cols-[1fr_74px] items-center gap-3">
              <div className="h-14">
                <div
                  className={`graph-rise h-14 ${color}`}
                  style={
                    { width: `${value}%`, '--i': index } as React.CSSProperties
                  }
                />
              </div>
              <span className="text-[16px] font-medium">
                <JumpNumber value={Number(value)} suffix={String(note)} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function JumpNumber({
  value,
  prefix = '',
  suffix = '',
}: {
  value: number
  prefix?: string
  suffix?: string
}) {
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    let frame = 0
    const totalFrames = 42
    let timer: number | undefined

    const start = () => {
      frame = 0
      setDisplay(0)
      timer = window.setInterval(() => {
        frame += 1
        const progress = Math.min(frame / totalFrames, 1)
        setDisplay(Math.round(value * (1 - (1 - progress) ** 3)))
        if (frame >= totalFrames && timer) window.clearInterval(timer)
      }, 24)
    }

    start()
    const loop = window.setInterval(start, 6400)

    return () => {
      if (timer) window.clearInterval(timer)
      window.clearInterval(loop)
    }
  }, [value])

  return (
    <span className="inline-block tabular-nums">
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  )
}
