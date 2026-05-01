'use client'

import {
  ArrowRight,
  BrainCircuit,
  Database,
  MessagesSquare,
  WandSparkles,
} from 'lucide-react'
import Link from 'next/link'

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
    <div className="grid h-full gap-px bg-black/10 p-px sm:grid-cols-2">
      {models.map(([name, price, context, icon]) => (
        <div key={name} className="bg-[#fbfcf8] p-5">
          <div className="mb-8 flex items-start justify-between">
            <div className="flex size-10 items-center justify-center border border-black/10 bg-white p-2">
              <img src={icon} alt="" className="h-full w-full object-contain" />
            </div>
            <span className="bg-primary px-2 py-1 text-xs font-medium">
              encrypted
            </span>
          </div>
          <h4 className="text-xl font-semibold leading-tight">{name}</h4>
          <p className="mt-4 text-sm text-muted-foreground">{context}</p>
          <p className="mt-1 text-sm text-muted-foreground">{price} input</p>
        </div>
      ))}
    </div>
  )
}

function AgentsMockup() {
  return (
    <div className="relative h-full min-h-[360px] overflow-hidden bg-[#fbfcf8]">
      <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(17,20,18,.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.045)_1px,transparent_1px)] [background-size:34px_34px]" />
      <div className="absolute inset-x-10 top-8 border border-black bg-[#070908] p-5 text-white">
        <div className="flex items-center gap-4">
          <img
            src="/confidential-ai-models/solution-assets/claudecode-logo.png"
            alt=""
            className="size-12"
          />
          <div>
            <p className="font-mono text-sm text-white/50">claude code</p>
            <h4 className="text-2xl">Agent runtime sealed</h4>
          </div>
        </div>
        <div className="mt-6 grid gap-3 font-mono text-sm">
          <p>
            <span className="text-primary">$</span> read .env, tools, memory
          </p>
          <p>
            <span className="text-primary">$</span> execute inside TEE sandbox
          </p>
          <p className="text-white/55">receipt: agent-run.attestation.json</p>
        </div>
      </div>
      <div className="absolute right-10 bottom-8 left-28 grid grid-cols-3 gap-px border border-black/10 bg-black/10">
        {['tools', 'keys', 'memory'].map((item) => (
          <div key={item} className="bg-white p-3 text-center font-mono text-xs">
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

function TrainingMockup() {
  return (
    <div className="relative h-full min-h-[360px] overflow-hidden bg-[#fbfcf8]">
      <img
        src="/confidential-ai-models/solution-assets/training-observe.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#fbfcf8] via-[#fbfcf8]/72 to-transparent" />
      <div className="absolute bottom-8 left-8 max-w-xs border border-black/10 bg-white p-5">
        <p className="font-mono text-xs text-muted-foreground">
          private fine-tune
        </p>
        <h4 className="mt-3 text-2xl leading-tight">Observe without exposing.</h4>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Training telemetry can be inspected while proprietary data and weights
          stay inside the protected path.
        </p>
      </div>
    </div>
  )
}

function DataMockup() {
  return (
    <div className="relative h-full min-h-[360px] overflow-hidden bg-[#fbfcf8]">
      <img
        src="/confidential-ai-models/solution-assets/data-clean-room.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-[.88]"
      />
      <div className="absolute inset-x-8 top-8 flex items-center justify-between border border-black/10 bg-white p-4">
        <span className="font-mono text-xs text-muted-foreground">
          clean-room-process
        </span>
        <span className="bg-primary px-2 py-1 text-xs font-medium">
          approved output
        </span>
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
    <section className="py-20 md:py-24">
      <div className="container">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div>
            <p className="mb-5 text-sm font-medium text-muted-foreground">
              AI solution paths
            </p>
            <h2 className="font-display max-w-3xl text-4xl leading-[0.96] md:text-5xl lg:text-6xl">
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
                className="grid overflow-hidden border border-black/10 bg-black/10 lg:grid-cols-2"
              >
                <div
                  className={`min-h-[380px] bg-white ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <SolutionMockup type={solution.mockup} />
                </div>
                <div className="flex min-h-[380px] flex-col justify-between bg-[#fbfcf8] p-8 lg:p-10">
                  <div>
                    <div className="mb-12 flex items-start justify-between gap-4">
                      <div className="flex size-12 items-center justify-center border border-black/10 bg-white">
                        <Icon className="size-5 text-primary" />
                      </div>
                      <span className="font-mono text-xs text-muted-foreground">
                        {solution.tag}
                      </span>
                    </div>
                    <h3 className="text-4xl leading-none">{solution.title}</h3>
                    <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">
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
