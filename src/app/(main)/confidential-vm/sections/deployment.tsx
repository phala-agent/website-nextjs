'use client'

import type { CSSProperties, SVGProps } from 'react'
import { useId } from 'react'
import { ExternalLink } from 'lucide-react'

import { DEPLOYMENT_STEPS } from './data'

interface PlusSignsProps extends SVGProps<SVGSVGElement> {
  className?: string
}

function PlusSigns({ className, ...props }: PlusSignsProps) {
  const GAP = 16
  const STROKE_WIDTH = 1
  const PLUS_SIZE = 6
  const id = useId()
  const patternId = `plus-pattern-${id}`

  return (
    <svg width={GAP * 2} height={GAP * 2} className={className} {...props}>
      <defs>
        <pattern
          id={patternId}
          x="0"
          y="0"
          width={GAP}
          height={GAP}
          patternUnits="userSpaceOnUse"
        >
          <line
            x1={GAP / 2}
            y1={(GAP - PLUS_SIZE) / 2}
            x2={GAP / 2}
            y2={(GAP + PLUS_SIZE) / 2}
            stroke="currentColor"
            strokeWidth={STROKE_WIDTH}
          />
          <line
            x1={(GAP - PLUS_SIZE) / 2}
            y1={GAP / 2}
            x2={(GAP + PLUS_SIZE) / 2}
            y2={GAP / 2}
            stroke="currentColor"
            strokeWidth={STROKE_WIDTH}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  )
}

function BuilderTerminalMockup() {
  const transcript = [
    ['user', 'Deploy this agent as a confidential VM. Keep OPENAI_API_KEY private and return proof.'],
    ['claude', 'I found docker-compose.yml, added encrypted env handling, and will deploy with Phala CLI.'],
    ['tool', '$ phala deploy -c docker-compose.yml -n ai-agent'],
    ['out', '✓ sealed OPENAI_API_KEY locally'],
    ['out', '✓ CVM scheduled on Intel TDX node ams-tdx-02'],
    ['out', '✓ service endpoint ready: https://ai-agent.dstack.phala.network'],
    ['tool', '$ phala cvms attestation ai-agent --json'],
    ['out', '✓ quote verified · compose hash matches · runtime measurement ready'],
    ['claude', 'The VM is live. I attached attestation.json so users can verify what ran.'],
  ]

  return (
    <div className="overflow-hidden border border-white/10 bg-[#0d131b] text-white shadow-[0_30px_90px_rgba(0,0,0,.18)]">
      <div className="border-white/10 border-b bg-[#293442] px-4 py-4 md:px-5">
        <p className="truncate font-mono text-white/70 text-xs sm:text-sm">
          marvin@Mac ~/ai-agent % claude
        </p>
        <div className="mt-4 flex items-center gap-4">
          <img
            src="/pixel-crab-vector.svg"
            alt=""
            className="h-12 w-24 shrink-0 object-contain object-left"
          />
          <div>
            <p className="font-mono text-xl leading-none sm:text-2xl">
              Claude Code
            </p>
            <p className="mt-2 font-mono text-white/35 text-xs sm:text-sm">
              Opus 4.7 · xhigh effort · Phala CLI installed
            </p>
          </div>
        </div>
      </div>
      <div className="grid gap-px bg-white/10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-3 bg-[#0d131b] p-4 font-mono text-[15px] leading-7 sm:p-6 sm:text-[16px]">
          {transcript.map(([role, text], index) => (
            <p
              key={`${role}-${index}`}
              className={`terminal-line ${
                role === 'out'
                  ? 'text-white/58'
                  : role === 'tool'
                    ? 'text-white'
                    : role === 'claude'
                      ? 'text-white/78'
                  : 'text-white/86'
              }`}
              style={{ '--line': index } as CSSProperties}
            >
              <span className="text-primary">
                {role === 'tool' ? '$' : role}
              </span>{' '}
              <span className="terminal-text">
                {role === 'tool' ? text.replace('$ ', '') : text}
              </span>
            </p>
          ))}
        </div>
        <div className="bg-[#121a22] p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-mono text-white/48 text-xs">docker-compose.yml</p>
            <span className="bg-primary px-2 py-1 font-mono text-[#090b0a] text-[11px]">
              generated
            </span>
          </div>
          <pre className="overflow-x-auto font-mono text-[15px] leading-7 text-white/78">
            <code>{`services:
  agent:
    image: ghcr.io/team/agent:latest
    ports:
      - "8080:8080"
    environment:
      - OPENAI_API_KEY=\${OPENAI_API_KEY}
      - DATABASE_URL=\${DATABASE_URL}`}</code>
          </pre>
        </div>
      </div>
    </div>
  )
}

export function DeploymentSection() {
  return (
    <section className="overflow-hidden border-border border-y bg-card py-16 md:py-24">
      <div className="container max-w-7xl">
        <div className="relative overflow-hidden border border-border bg-background p-5 md:p-8">
          <div className="absolute inset-0 z-0 opacity-60">
            <PlusSigns className="h-full w-full text-foreground/[0.04]" />
          </div>
          <div className="relative z-10 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-start">
            <div className="max-w-2xl">
              <p className="cvm-kicker mb-5">
                Easy to use
              </p>
              <h2 className="cvm-section-title text-foreground">
                Vibe-code a CVM
              </h2>
            </div>
            <p className="max-w-xl text-muted-foreground text-lg leading-7 lg:pt-8">
              A developer or coding agent can generate a compose file, deploy it
              to a CVM, seal secrets, and fetch attestation without learning TEE
              provisioning.
            </p>
          </div>
          <div className="relative z-10 mt-10">
            <BuilderTerminalMockup />
          </div>
          <div className="relative z-10 mt-8 grid gap-px border border-border bg-border md:grid-cols-3">
            {DEPLOYMENT_STEPS.map((step, index) => (
              <a
                key={step.id}
                href={step.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-background p-5 transition hover:bg-[#f7f8f3]"
              >
                <p className="font-mono text-primary text-xs">0{index + 1}</p>
                <h3 className="mt-8 text-2xl leading-[1.12]">{step.title}</h3>
                <p className="mt-4 text-muted-foreground text-sm leading-6">
                  {step.description}
                </p>
                <p className="mt-6 inline-flex items-center gap-2 text-sm">
                  Read docs
                  <ExternalLink className="size-3 transition group-hover:translate-x-0.5" />
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
