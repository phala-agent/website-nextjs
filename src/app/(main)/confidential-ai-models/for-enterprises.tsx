'use client'

import {
  ArrowRight,
  BrainCircuit,
  Database,
  MessagesSquare,
  WandSparkles,
} from 'lucide-react'
import Link from 'next/link'
import { type CSSProperties, useEffect, useState } from 'react'

const solutionRows = [
  {
    title: 'Private AI inference',
    href: '/solutions/private-ai-inference',
    icon: MessagesSquare,
    text: 'Serve OpenAI-compatible model calls where prompts, outputs, and customer context need encrypted-in-use protection.',
    tag: 'LLM API',
    mockup: 'models',
  },
  {
    title: 'Private AI agents',
    href: '/solutions/ai-agents',
    icon: BrainCircuit,
    text: 'Run agents with keys, tools, memory, and actions inside a verified runtime instead of a visible automation cloud.',
    tag: 'Agents',
    mockup: 'agents',
  },
  {
    title: 'Private model training',
    href: '/solutions/fine-tuned-models',
    icon: WandSparkles,
    text: 'Adapt models on proprietary data while keeping datasets, gradients, checkpoints, and evaluation traces inside the boundary.',
    tag: 'Training',
    mockup: 'training',
  },
  {
    title: 'Private AI data',
    href: '/solutions/private-ai-data',
    icon: Database,
    text: 'Move models to sensitive records and return approved outputs without exposing raw data to the model operator.',
    tag: 'Data',
    mockup: 'data',
  },
] as const

function ModelsMockup() {
  const models = [
    ['DeepSeek V3.1', '$0.27/M', '128K', '/confidential-ai-models/deepseek.svg'],
    ['Qwen3 Coder', '$0.40/M', '256K', '/confidential-ai-models/qwen.svg'],
    ['Llama 3.3 70B', '$0.15/M', '128K', '/confidential-ai-models/meta.svg'],
    ['GPT OSS 120B', '$0.10/M', '128K', '/confidential-ai-models/openai.svg'],
    ['Claude Sonnet 4.5', '$3.00/M', '200K', '/confidential-ai-models/claude.svg'],
    ['Gemini 2.5 Pro', '$1.25/M', '1M', '/confidential-ai-models/google.svg'],
  ]

  return (
    <div className="grid h-full gap-px border border-black/10 bg-black/10 sm:grid-cols-3">
      {models.map(([name, price, context, icon]) => (
        <div
          key={name}
          className="group flex min-h-[160px] flex-col bg-[#fbfcf8] p-4 transition-colors duration-300 hover:bg-primary"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex size-9 items-center justify-center border border-black/10 bg-white p-2">
              <img src={icon} alt="" className="h-full w-full object-contain" />
            </div>
            <span className="bg-[#e7efd8] px-2 py-1 text-[11px] font-medium text-[#111412] group-hover:bg-white/70">
              encrypted
            </span>
          </div>
          <h4 className="mt-auto text-[18px] font-semibold leading-tight text-[#111412]">
            {name}
          </h4>
          <p className="mt-3 text-sm leading-5 text-[#5b5d58]">{context}</p>
          <p className="text-sm leading-5 text-[#5b5d58]">{price} input</p>
        </div>
      ))}
    </div>
  )
}

function AgentsMockup() {
  const [agentIndex, setAgentIndex] = useState(0)
  const agents = [
    {
      src: 'claude-logo.png',
      bg: '#000000',
      apps: ['google', 'gmail', 'telegram', 'whatsapp', 'linkedin'],
    },
    {
      src: 'openclaw-logo.png',
      bg: '#ffffff',
      border: '#e53935',
      apps: ['github', 'notion', 'slack', 'uniswap', 'outlook'],
    },
    {
      src: 'hermes-logo.png',
      bg: '#b4b4b4',
      apps: ['google', 'telegram', 'linkedin', 'github', 'salesforce'],
    },
    {
      src: 'codex-new.png',
      bg: '#fff5e2',
      apps: ['gmail', 'whatsapp', 'x_twitter', 'outlook', 'hackernews'],
    },
  ]

  const agent = agents[agentIndex]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setAgentIndex((value) => (value + 1) % agents.length)
    }, 3600)
    return () => window.clearInterval(timer)
  }, [agents.length])

  return (
    <div className="relative h-full overflow-hidden border border-black/10 bg-white">
      <style>{`
        @keyframes clawdiOrbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .agent-app-orbit {
          left: 50%;
          top: 50%;
          transform: translate(calc(-50% + var(--app-x)), calc(-50% + var(--app-y)));
        }
      `}</style>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(17,20,18,.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.045)_1px,transparent_1px)] bg-[size:32px_32px]" />
      <div className="absolute top-5 left-5 border border-black/10 bg-[#fbfcf8] px-3 py-2 font-mono text-[11px] text-[#5b5d58]">
        agent runtime
      </div>

      <div className="absolute inset-0 grid place-items-center">
        <div className="relative size-[320px]">
          <div
            className="absolute inset-0"
            style={{ animation: 'clawdiOrbit 18s linear infinite' }}
          >
            {agent.apps.map((app, index) => {
              const angle = (index / agent.apps.length) * Math.PI * 2
              const radius = 148

              return (
                <div
                  key={app}
                  className="agent-app-orbit absolute flex size-16 items-center justify-center rounded-full border border-black/10 bg-white shadow-[0_8px_24px_rgba(0,0,0,.12)] transition-all duration-500"
                  style={
                    {
                      '--app-x': `${(Math.cos(angle) * radius).toFixed(3)}px`,
                      '--app-y': `${(Math.sin(angle) * radius).toFixed(3)}px`,
                    } as CSSProperties
                  }
                >
                  <img
                    src={`/confidential-ai-models/solution-assets/clawdi-agent/logos/${app}.png`}
                    alt=""
                    className="size-10 object-contain"
                  />
                </div>
              )
            })}
          </div>

          <div
            className="absolute top-1/2 left-1/2 z-20 flex size-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-white shadow-[0_18px_60px_rgba(0,0,0,.18)] transition-all duration-500"
            style={{
              backgroundColor: agent.bg,
              borderColor: agent.border ?? 'rgba(0,0,0,.12)',
              borderWidth: agent.border ? 4 : 1,
            }}
          >
            <img
              src={`/confidential-ai-models/solution-assets/clawdi-agent/${agent.src}`}
              alt=""
              className="size-[72%] rounded-full object-contain"
            />
          </div>

          <div
            className="absolute top-[58%] left-[58%] z-10 flex size-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center opacity-20 transition-all duration-700"
          >
            <img
              src="/confidential-ai-models/solution-assets/clawdi-agent/cloud2.png"
              alt=""
              className="size-full object-contain"
            />
          </div>
        </div>
      </div>

      <div className="absolute right-5 bottom-5 left-5 grid grid-cols-[1fr_auto] items-center border border-black/10 bg-[#fbfcf8] p-4 font-mono text-xs">
        <span className="text-[#5b5d58]">
          connect tools, memory, and keys inside a verified runtime
        </span>
        <span className="bg-primary px-2 py-1 text-black">verified</span>
      </div>
    </div>
  )
}

function TrainingMockup() {
  const stages = [
    ['dataset', 'sealed'],
    ['fine-tune', 'running'],
    ['eval', 'private'],
    ['checkpoint', 'verified'],
  ]

  return (
    <div className="relative h-full overflow-hidden border border-black/10 bg-[#fbfcf8] p-5">
      <style>{`
        @keyframes trainFlow {
          0% { transform: translateX(-8%); opacity: .2; }
          45% { opacity: 1; }
          100% { transform: translateX(108%); opacity: .2; }
        }
        @keyframes trainGrow {
          0%, 100% { transform: scaleY(.42); }
          50% { transform: scaleY(1); }
        }
      `}</style>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(17,20,18,.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.035)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <div className="relative z-10 grid h-full grid-rows-[auto_1fr_auto] gap-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[#6b6d67]">private training run</p>
            <h4 className="mt-2 text-3xl leading-none text-[#111412]">
              Observe without exposing weights.
            </h4>
          </div>
          <span className="bg-primary px-3 py-2 font-mono text-xs text-black">
            H100 CC
          </span>
        </div>

        <div className="relative grid items-center gap-3 md:grid-cols-4">
          <div className="absolute top-1/2 right-8 left-8 hidden h-px bg-black/15 md:block">
            <span
              className="absolute top-1/2 h-1 w-16 -translate-y-1/2 bg-primary"
              style={{ animation: 'trainFlow 3.2s ease-in-out infinite' }}
            />
          </div>
          {stages.map(([title, state], index) => (
            <div
              key={title}
              className="relative z-10 border border-black/10 bg-white p-4 shadow-[0_12px_34px_rgba(0,0,0,.07)]"
            >
              <p className="font-mono text-[11px] text-[#6b6d67]">
                0{index + 1}
              </p>
              <h5 className="mt-8 text-xl leading-tight text-[#111412]">
                {title}
              </h5>
              <p className="mt-2 font-mono text-xs text-emerald-700">{state}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-3 md:grid-cols-[1.15fr_.85fr]">
          <div className="border border-black/10 bg-white p-4">
            <p className="font-mono text-xs text-[#6b6d67]">loss curve</p>
            <div className="mt-4 flex h-24 items-end gap-2">
              {[42, 58, 72, 54, 84, 76, 92, 66, 88].map((height, index) => (
                <span
                  key={index}
                  className="block flex-1 origin-bottom bg-[#6f73ff]"
                  style={{
                    height: `${height}%`,
                    animation: `trainGrow ${1.9 + index * 0.12}s ease-in-out infinite`,
                  }}
                />
              ))}
            </div>
          </div>
          <div className="grid content-between border border-black/10 bg-[#111412] p-4 text-white">
            <p className="font-mono text-xs text-white/55">proof attached</p>
            <p className="font-mono text-xl text-primary">attestation.json</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function DataMockup() {
  return (
    <div className="relative h-full overflow-hidden border border-black/10 bg-[#fbfcf8] p-5">
      <style>{`
        @keyframes dataPacket {
          0% { offset-distance: 0%; opacity: 0; }
          12% { opacity: 1; }
          88% { opacity: 1; }
          100% { offset-distance: 100%; opacity: 0; }
        }
        @keyframes dataPulse {
          0%, 100% { transform: scale(.96); opacity: .75; }
          50% { transform: scale(1.04); opacity: 1; }
        }
      `}</style>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(17,20,18,.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.035)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 720 430" aria-hidden="true">
        <path
          id="data-flow-path"
          d="M120 118 C245 92 265 190 358 208 C470 230 496 142 610 164"
          fill="none"
          stroke="#111412"
          strokeDasharray="6 7"
          strokeWidth="1.5"
          opacity=".32"
        />
        <path
          d="M120 292 C250 322 282 238 360 220 C472 194 495 284 610 264"
          fill="none"
          stroke="#111412"
          strokeDasharray="6 7"
          strokeWidth="1.5"
          opacity=".32"
        />
      </svg>
      <span
        className="absolute size-3 rounded-full bg-primary"
        style={{
          offsetPath:
            'path("M120 118 C245 92 265 190 358 208 C470 230 496 142 610 164")',
          animation: 'dataPacket 3.4s linear infinite',
        }}
      />
      <span
        className="absolute size-3 rounded-full bg-[#6f73ff]"
        style={{
          offsetPath:
            'path("M120 292 C250 322 282 238 360 220 C472 194 495 284 610 264")',
          animation: 'dataPacket 3.8s linear infinite .6s',
        }}
      />

      <div className="relative z-10 grid h-full grid-cols-[1fr_1.15fr_1fr] items-center gap-4">
        <div className="grid gap-3">
          {['EHR data', 'Customer records', 'Internal docs'].map((item) => (
            <div key={item} className="border border-black/10 bg-white px-4 py-3">
              <p className="font-mono text-xs text-[#6b6d67]">source</p>
              <p className="mt-1 text-lg leading-tight">{item}</p>
            </div>
          ))}
        </div>
        <div
          className="relative grid aspect-square place-items-center border border-primary/70 bg-primary/20"
          style={{ animation: 'dataPulse 2.6s ease-in-out infinite' }}
        >
          <div className="absolute inset-5 border border-primary/60" />
          <div className="text-center">
            <p className="font-mono text-xs text-[#4d6f00]">TEE clean room</p>
            <h4 className="mt-3 text-3xl leading-none">query without raw access</h4>
          </div>
        </div>
        <div className="border border-black/10 bg-white p-4">
          <p className="font-mono text-xs text-[#6b6d67]">approved output</p>
          <h5 className="mt-8 text-2xl leading-none">aggregate only</h5>
          <div className="mt-5 grid gap-2 font-mono text-xs">
            <span className="bg-[#eef0ea] px-2 py-1">no row export</span>
            <span className="bg-[#eef0ea] px-2 py-1">proof linked</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function SolutionMockup({
  type,
}: {
  type: (typeof solutionRows)[number]['mockup']
}) {
  if (type === 'models') return <ModelsMockup />
  if (type === 'agents') return <AgentsMockup />
  if (type === 'training') return <TrainingMockup />
  return <DataMockup />
}

const ForEnterprises = () => {
  return (
    <section className="bg-[#f7f8f3] py-16 md:py-20">
      <div className="container">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <p className="mb-5 text-sm font-medium text-muted-foreground">
              AI solution paths
            </p>
            <h2 className="font-display max-w-3xl text-4xl leading-[0.96] md:text-5xl lg:text-[58px]">
              Use private models where AI touches secrets.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            The private model endpoint is the first entry point. The same
            privacy primitive extends to agents, data workflows, and training.
          </p>
        </div>

        <div className="grid gap-8">
          {solutionRows.map((solution, index) => {
            const Icon = solution.icon
            const reverse = index % 2 === 1

            return (
              <div
                key={solution.href}
                className={`grid min-h-[520px] overflow-hidden border border-black/10 bg-[#eceee7] ${
                  reverse
                    ? 'lg:grid-cols-[minmax(0,0.62fr)_minmax(0,0.38fr)]'
                    : 'lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)]'
                }`}
              >
                <div
                  className={`flex flex-col justify-between p-8 lg:p-10 ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <div>
                    <div className="mb-16 flex items-start justify-between gap-4">
                      <div className="flex size-12 items-center justify-center border border-black/10 bg-white">
                        <Icon className="size-5 text-primary" />
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {solution.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-5xl leading-[0.94]">
                      {solution.title}
                    </h3>
                    <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">
                      {solution.text}
                    </p>
                  </div>
                  <Link
                    href={solution.href}
                    className="mt-10 inline-flex w-fit items-center gap-2 border border-black bg-black px-5 py-3 text-sm font-semibold text-white"
                  >
                    Open solution
                    <ArrowRight className="size-4" />
                  </Link>
                </div>

                <div className="bg-[#070908] p-5 lg:p-7">
                  <div className="h-full min-h-[420px] overflow-hidden">
                    <SolutionMockup type={solution.mockup} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ForEnterprises
