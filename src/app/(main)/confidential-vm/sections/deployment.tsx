'use client'

import type { SVGProps } from 'react'
import { useId } from 'react'
import { BadgeCheck, ExternalLink, Rocket } from 'lucide-react'

import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from '@/components/magicui/terminal'
import { CvmIcon } from '@/components/icons/cvm'
import { InlineAgentPromptButton } from '@/components/product/marketing'
import { CLI_QUICKSTART_PROMPT } from '@/lib/skills'
import { DEPLOYMENT_STEPS } from './data'

// Per-step icon by index — matches DEPLOYMENT_STEPS order in data.ts.
// 01 Bring compose → Rocket  ·  02 Seal secrets → CvmIcon  ·  03 Return proof → BadgeCheck
const STEP_ICONS = [Rocket, CvmIcon, BadgeCheck] as const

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
  return (
    <div className="overflow-hidden border border-white/10 bg-[#0d131b] text-white shadow-none">
      <div className="border-white/10 border-b bg-[#293442] px-4 py-3 md:px-5">
        <p className="truncate font-mono text-white/70 text-xs sm:text-sm">
          marvin@Mac ~/ai-agent % claude
        </p>
        <div className="mt-3 flex items-center gap-4">
          <img
            src="/pixel-crab-vector.svg"
            alt=""
            className="h-10 w-20 shrink-0 object-contain object-left"
          />
          <div>
            <p className="font-mono text-lg leading-none sm:text-xl">
              Claude Code
            </p>
            <p className="mt-1.5 font-mono text-white/35 text-xs">
              Opus 4.7 · xhigh effort · Phala CLI installed
            </p>
          </div>
        </div>
      </div>
      <div className="grid gap-px bg-white/10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="bg-[#0d131b] p-4 font-mono text-[13px] leading-6 sm:p-5 sm:text-[14px]">
          <Terminal
            className="max-h-none max-w-none border-0 bg-transparent text-white"
            startOnView
          >
            <TypingAnimation className="text-white/86">
              user Deploy this agent as a confidential VM. Keep OPENAI_API_KEY private and return proof.
            </TypingAnimation>
            <AnimatedSpan className="text-white/78">
              claude I found docker-compose.yml, added encrypted env handling, and will deploy with Phala CLI.
            </AnimatedSpan>
            <AnimatedSpan className="text-white">
              $ phala deploy -c docker-compose.yml -n ai-agent
            </AnimatedSpan>
            <AnimatedSpan className="text-white/58">
              ✓ sealed OPENAI_API_KEY locally
            </AnimatedSpan>
            <AnimatedSpan className="text-white/58">
              ✓ CVM scheduled on Intel TDX node ams-tdx-02
            </AnimatedSpan>
            <AnimatedSpan className="text-white/58">
              ✓ service endpoint ready: https://ai-agent.dstack.phala.network
            </AnimatedSpan>
            <AnimatedSpan className="text-white">
              $ phala cvms attestation ai-agent --json
            </AnimatedSpan>
            <AnimatedSpan className="text-white/58">
              ✓ quote verified · compose hash matches · runtime measurement ready
            </AnimatedSpan>
            <AnimatedSpan className="text-white/78">
              claude The VM is live. I attached attestation.json so users can verify what ran.
            </AnimatedSpan>
          </Terminal>
        </div>
        <div className="bg-[#121a22] p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-mono text-white/48 text-xs">
              docker-compose.yml
            </p>
            <span className="bg-primary px-2 py-1 font-mono text-[#090b0a] text-[11px]">
              generated
            </span>
          </div>
          <pre className="overflow-x-auto font-mono text-[13px] leading-6 text-white/78 sm:text-[14px]">
            <TypingAnimation
              as="code"
              className="font-mono text-[13px] leading-6 text-white/78 sm:text-[14px]"
              duration={8}
            >{`services:
  agent:
    image: ghcr.io/team/agent:latest
    ports:
      - "8080:8080"
    environment:
      - OPENAI_API_KEY=\${OPENAI_API_KEY}
      - DATABASE_URL=\${DATABASE_URL}`}</TypingAnimation>
          </pre>
        </div>
      </div>
    </div>
  )
}

export function DeploymentSection() {
  return (
    <section className="overflow-hidden border-border border-y bg-card py-10 md:py-14">
      <div className="container max-w-7xl">
        <div className="relative overflow-hidden border border-border bg-background p-5 md:p-6">
          <div className="absolute inset-0 z-0 opacity-60">
            <PlusSigns className="h-full w-full text-foreground/[0.04]" />
          </div>
          <div className="relative z-10 grid gap-6 border-border border-b pb-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-start">
            <div className="max-w-2xl">
              <p className="cvm-kicker mb-5">Easy to use</p>
              <h2 className="cvm-section-title text-foreground">
                Vibe-code a CVM
              </h2>
            </div>
            <div className="max-w-xl lg:pt-8">
              <p className="text-muted-foreground text-lg leading-7">
                A developer or coding agent can generate a compose file, deploy
                it to a CVM, seal secrets, and fetch attestation without
                learning TEE provisioning.
              </p>
              <div className="mt-5">
                <InlineAgentPromptButton prompt={CLI_QUICKSTART_PROMPT} />
              </div>
            </div>
          </div>
          <div className="relative z-10 mt-6">
            <BuilderTerminalMockup />
          </div>
          <div className="relative z-10 mt-6 grid gap-px border border-border bg-border md:grid-cols-3">
            {DEPLOYMENT_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index]
              return (
                <a
                  key={step.id}
                  href={step.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-background p-4 transition hover:bg-[#f7f8f3] md:p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-primary text-xs">
                      0{index + 1}
                    </p>
                    {Icon && <Icon className="size-5 text-foreground/55" />}
                  </div>
                  <h3 className="mt-6 text-xl leading-[1.12] md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground text-sm leading-6">
                    {step.description}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-2 text-sm">
                    Read docs
                    <ExternalLink className="size-3 transition group-hover:translate-x-0.5" />
                  </p>
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
