'use client'

import {
  ArrowRight,
  BrainCircuit,
  Database,
  MessagesSquare,
  WandSparkles,
} from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const solutionRows = [
  {
    title: 'Private AI inference',
    href: '/solutions/private-ai-inference',
    icon: MessagesSquare,
    text: 'Serve LLM calls where prompts, outputs, and weights need encrypted-in-use protection.',
    tag: 'LLM API',
    mockup: 'models',
  },
  {
    title: 'Private AI agents',
    href: '/solutions/ai-agents',
    icon: BrainCircuit,
    text: 'Run agents with keys, tools, memory, and actions inside a verifiable runtime.',
    tag: 'Agents',
    mockup: 'agents',
  },
  {
    title: 'Private model training',
    href: '/solutions/fine-tuned-models',
    icon: WandSparkles,
    text: 'Train and adapt models on proprietary data while keeping datasets, gradients, and weights protected.',
    tag: 'Training',
    mockup: 'training',
  },
  {
    title: 'Private AI data',
    href: '/solutions/private-ai-data',
    icon: Database,
    text: 'Move models to sensitive data and return approved outputs without exposing raw records.',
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
  ]

  return (
    <div className="grid h-full gap-px bg-white/10 p-px sm:grid-cols-2">
      {models.map(([name, price, context, icon]) => (
        <div key={name} className="bg-[#101310] p-5 text-white">
          <div className="mb-8 flex items-start justify-between">
            <div className="flex size-10 items-center justify-center border border-white/15 bg-white p-2">
              <img src={icon} alt="" className="h-full w-full object-contain" />
            </div>
            <span className="bg-primary px-2 py-1 text-xs font-medium text-black">
              encrypted
            </span>
          </div>
          <h4 className="text-xl font-semibold leading-tight">{name}</h4>
          <p className="mt-4 text-sm text-white/55">{context}</p>
          <p className="mt-1 text-sm text-white/55">{price} input</p>
        </div>
      ))}
    </div>
  )
}

function AgentsMockup() {
  const [phase, setPhase] = useState(0)
  const timerRef = useRef<number | null>(null)
  const apps = ['github', 'notion', 'slack', 'openai', 'gmail', 'telegram']

  useEffect(() => {
    timerRef.current = window.setInterval(() => {
      setPhase((value) => (value + 1) % 4)
    }, 1800)
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [])

  return (
    <div className="relative h-full min-h-[360px] overflow-hidden bg-[#070908] text-white">
      <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.045)_1px,transparent_1px)] [background-size:34px_34px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(197,255,46,.18),transparent_32%)]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`relative flex size-40 items-center justify-center rounded-full border border-white/15 bg-white text-black transition-transform duration-700 ${
            phase === 3 ? 'scale-0' : 'scale-100'
          }`}
        >
          <img
            src="/confidential-ai-models/solution-assets/clawdi-agent/claudecode-logo.png"
            alt=""
            className="size-24 object-contain"
          />
          {apps.map((app, index) => {
            const angle = (index / apps.length) * Math.PI * 2 + phase * 0.55
            const radius = phase === 2 ? 14 : 128
            return (
              <div
                key={app}
                className={`absolute flex size-12 items-center justify-center rounded-full border border-white/15 bg-white shadow-lg transition-all duration-700 ${
                  phase === 0 ? 'scale-75 opacity-0' : 'scale-100 opacity-100'
                }`}
                style={{
                  transform: `translate(${Math.cos(angle) * radius}px, ${Math.sin(angle) * radius}px)`,
                }}
              >
                <img
                  src={`/confidential-ai-models/solution-assets/clawdi-agent/logos/${app}.png`}
                  alt=""
                  className="size-8 object-contain"
                />
              </div>
            )
          })}
        </div>
      </div>

      <div
        className={`absolute inset-0 flex items-center justify-center transition-transform duration-700 ${
          phase === 3 ? 'scale-100' : 'scale-0'
        }`}
      >
        <img
          src="/confidential-ai-models/solution-assets/clawdi-agent/cloud2.png"
          alt=""
          className="h-72 w-72 object-contain"
        />
      </div>

      <div className="absolute right-5 bottom-5 left-5 border border-white/12 bg-black/55 p-4 font-mono text-xs">
        <p className="text-white/45">agent runtime</p>
        <p className="mt-2">
          <span className="text-primary">$</span>{' '}
          {phase < 2
            ? 'connect tools'
            : phase === 2
              ? 'seal memory + keys'
              : 'return attestation'}
        </p>
      </div>
    </div>
  )
}

function TrainingMockup() {
  return (
    <div className="relative h-full min-h-[360px] overflow-hidden bg-[#070908] p-6 text-white">
      <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.045)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="relative z-10 grid h-full grid-cols-[1fr_180px] gap-4">
        <div className="self-end border border-white/12 bg-[#101310] p-5">
          <p className="font-mono text-xs text-white/45">private fine-tune</p>
          <h4 className="mt-4 text-3xl leading-none">
            Observe without exposing.
          </h4>
          <div className="mt-8 grid gap-3 font-mono text-xs">
            {['dataset sealed', 'gradients private', 'checkpoint verified'].map(
              (item, index) => (
                <div key={item} className="grid grid-cols-[120px_1fr] gap-3">
                  <span className="text-white/55">{item}</span>
                  <span className="h-2 self-center bg-white/10">
                    <span
                      className="block h-full bg-primary"
                      style={{ width: `${72 + index * 8}%` }}
                    />
                  </span>
                </div>
              ),
            )}
          </div>
        </div>
        <div className="grid content-end gap-3">
          {[52, 84, 68, 92, 76].map((height, index) => (
            <div key={index} className="border border-white/12 bg-[#101310] p-3">
              <div className="flex h-20 items-end bg-white/5">
                <div
                  className="block w-full bg-[#df842a]"
                  style={{ height: `${height}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function DataMockup() {
  return (
    <div className="relative h-full min-h-[360px] overflow-hidden bg-[#070908] p-6 text-white">
      <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(255,255,255,.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.045)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="relative z-10 flex h-full items-center justify-between gap-5">
        <div className="grid gap-3">
          {['EHR data', 'Customer records', 'Internal docs'].map((item) => (
            <div key={item} className="border border-white/12 bg-[#101310] px-4 py-3 font-mono text-xs">
              {item}
            </div>
          ))}
        </div>
        <div className="relative flex size-48 items-center justify-center border border-primary/70 bg-primary/15">
          <div className="absolute inset-4 border border-primary/40" />
          <div className="text-center">
            <p className="font-mono text-xs text-primary">TEE clean room</p>
            <p className="mt-3 text-sm text-white/65">encrypted in use</p>
          </div>
        </div>
        <div className="border border-white/12 bg-white px-4 py-3 text-black">
          <p className="font-mono text-xs">approved output</p>
          <p className="mt-2 text-sm text-black/55">aggregate only</p>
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
            The model endpoint is one entry point. The same privacy primitive
            extends to agents, data workflows, and training when the AI system
            needs stronger boundaries.
          </p>
        </div>

        <div className="grid gap-8">
          {solutionRows.map((solution, index) => {
            const Icon = solution.icon
            const reverse = index % 2 === 1

            return (
              <div
                key={solution.href}
                className={`grid overflow-hidden border border-black/10 ${
                  reverse
                    ? 'bg-[#070908] text-white'
                    : 'bg-[#eceee7] text-[#111412]'
                } ${
                  reverse
                    ? 'lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)]'
                    : 'lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.42fr)]'
                }`}
              >
                <div
                  className={`min-h-[360px] p-4 ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="h-full overflow-hidden border border-white/12 bg-[#070908]">
                    <SolutionMockup type={solution.mockup} />
                  </div>
                </div>
                <div className="flex min-h-[360px] flex-col justify-between p-8 lg:p-10">
                  <div>
                    <div className="mb-12 flex items-start justify-between gap-4">
                      <div
                        className={`flex size-12 items-center justify-center border ${
                          reverse
                            ? 'border-white/15 bg-white/5'
                            : 'border-black/10 bg-white'
                        }`}
                      >
                        <Icon className="size-5 text-primary" />
                      </div>
                      <span
                        className={`font-mono text-xs ${
                          reverse ? 'text-white/45' : 'text-muted-foreground'
                        }`}
                      >
                        {solution.tag}
                      </span>
                    </div>
                    <h3 className="text-4xl leading-none">{solution.title}</h3>
                    <p
                      className={`mt-5 max-w-md text-base leading-7 ${
                        reverse ? 'text-white/60' : 'text-muted-foreground'
                      }`}
                    >
                      {solution.text}
                    </p>
                  </div>
                  <Link
                    href={solution.href}
                    className="mt-10 inline-flex w-fit items-center gap-2 text-sm font-semibold"
                  >
                    Open solution
                    <ArrowRight className="size-4" />
                  </Link>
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
