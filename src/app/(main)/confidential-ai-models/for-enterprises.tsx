'use client'

import { ArrowRight, BrainCircuit, Database, MessagesSquare, WandSparkles } from 'lucide-react'
import Link from 'next/link'

const solutions = [
  {
    title: 'Private AI inference',
    href: '/solutions/private-ai-inference',
    icon: MessagesSquare,
    text: 'Serve LLM calls where prompts, outputs, and weights need encrypted-in-use protection.',
    tag: 'LLM API',
  },
  {
    title: 'Private AI agents',
    href: '/solutions/ai-agents',
    icon: BrainCircuit,
    text: 'Run agents with keys, tools, memory, and actions inside a verifiable runtime.',
    tag: 'Agents',
  },
  {
    title: 'Private AI data',
    href: '/solutions/private-ai-data',
    icon: Database,
    text: 'Move models to sensitive data and return approved outputs without exposing raw records.',
    tag: 'Data',
  },
  {
    title: 'Fine-tuned models',
    href: '/solutions/fine-tuned-models',
    icon: WandSparkles,
    text: 'Tune models on proprietary datasets while keeping data, gradients, and weights protected.',
    tag: 'Training',
  },
]

function SolutionMotionGraph() {
  return (
    <div className="ai-flat-panel relative min-h-[420px] overflow-hidden bg-[#fbfcf8]">
      <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(17,20,18,.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.045)_1px,transparent_1px)] [background-size:38px_38px]" />
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M19 22 C 36 24, 42 40, 50 50 C 58 61, 66 75, 82 76"
          fill="none"
          stroke="rgba(17,20,18,.28)"
          strokeDasharray="4 4"
          strokeWidth="0.6"
          style={{ animation: 'aiPulseLine 2.8s linear infinite' }}
        />
        <path
          d="M18 77 C 36 72, 41 59, 50 50 C 61 39, 67 25, 82 24"
          fill="none"
          stroke="rgba(197,255,46,.92)"
          strokeWidth="0.65"
          style={{ animation: 'aiPulseLine 2.1s linear infinite' }}
        />
      </svg>

      <div className="relative z-10 grid min-h-[420px] place-items-center p-8">
        <div className="relative flex size-48 items-center justify-center border border-black bg-black text-center text-white">
          <div>
            <p className="font-mono text-xs text-primary">Phala</p>
            <h3 className="mt-3 text-3xl leading-none">Private AI runtime</h3>
          </div>
          {solutions.map((solution, index) => {
            const positions = [
              'top-4 left-6',
              'top-4 right-6',
              'bottom-4 left-6',
              'right-6 bottom-4',
            ]
            const Icon = solution.icon
            return (
              <Link
                key={solution.href}
                href={solution.href}
                className={`absolute ${positions[index]} flex w-44 items-center gap-3 border border-black/10 bg-white p-3 text-left shadow-[0_8px_25px_rgba(17,20,18,.08)] transition-transform hover:-translate-y-1`}
                style={{
                  animation: `aiNodeFloat ${3.2 + index * 0.28}s ease-in-out infinite`,
                }}
              >
                <Icon className="size-5 shrink-0 text-primary" />
                <span className="text-sm font-semibold text-foreground">
                  {solution.tag}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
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
            extends to agents, data workflows, and fine-tuning when the AI
            system needs stronger boundaries.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <SolutionMotionGraph />

          <div className="grid gap-px border border-black/10 bg-black/10 md:grid-cols-2">
            {solutions.map((solution) => {
              const Icon = solution.icon
              return (
                <Link
                  key={solution.href}
                  href={solution.href}
                  className="group bg-[#fbfcf8] p-6 transition-colors hover:bg-primary/12"
                >
                  <div className="mb-10 flex items-start justify-between gap-4">
                    <div className="flex size-11 items-center justify-center border border-black/10 bg-white">
                      <Icon className="size-5 text-primary" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {solution.tag}
                    </span>
                  </div>
                  <h3 className="text-2xl leading-tight">{solution.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    {solution.text}
                  </p>
                  <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                    Open solution
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ForEnterprises
