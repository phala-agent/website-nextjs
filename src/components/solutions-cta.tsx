import {
  ArrowRight,
  Bot,
  Database,
  Dumbbell,
  FileCode2,
  ShieldCheck,
} from 'lucide-react'
import Link from 'next/link'
import type React from 'react'

interface Solution {
  title: string
  description: string
  href: string
  proof: string
  icon: React.ComponentType<{ className?: string }>
}

const solutions: Solution[] = [
  {
    title: 'Private AI Data',
    description:
      'Analyze and monetize sensitive datasets without exposing raw data.',
    href: '/solutions/private-ai-data',
    proof: 'datasets stay private',
    icon: Database,
  },
  {
    title: 'Private AI Inference',
    description:
      'Serve private prompts, outputs, and model IP through verifiable endpoints.',
    href: '/solutions/private-ai-inference',
    proof: 'prompts and outputs protected',
    icon: ShieldCheck,
  },
  {
    title: 'Fine-Tuned Models',
    description:
      'Fine-tune and deploy private models without leaking proprietary data.',
    href: '/solutions/fine-tuned-models',
    proof: 'weights and data protected',
    icon: FileCode2,
  },
  {
    title: 'Confidential Training',
    description:
      'Train on sensitive data with hardware-backed privacy and proof.',
    href: '/solutions/confidential-training',
    proof: 'training jobs attested',
    icon: Dumbbell,
  },
  {
    title: 'AI Agents',
    description:
      'Run agent memory, tools, and automation inside private runtimes.',
    href: '/solutions/ai-agents',
    proof: 'agent execution verifiable',
    icon: Bot,
  },
]

const SolutionsCTA = () => {
  return (
    <section className="py-24 md:py-32">
      <div className="container">
        <h2 className="font-display text-center text-3xl font-semibold leading-none sm:text-4xl lg:text-5xl">
          Build private AI systems
        </h2>
        <p className="font-display text-center text-muted-foreground leading-6 mt-4 max-w-2xl mx-auto">
          Start from a workload: data, inference, fine-tuning, training, or
          agents. Each path ends in private execution and verifiable results.
        </p>

        <div className="mx-auto mt-12 max-w-5xl rounded-lg border bg-background">
          {solutions.map((solution, index) => (
            <div
              key={solution.href}
              className={`${index !== solutions.length - 1 ? 'border-b' : ''}`}
            >
              <Link
                href={solution.href}
                className="flex flex-col p-6 md:flex-row md:items-center md:justify-between lg:p-8 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center flex-1">
                  <div className="bg-primary/10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full p-2 lg:h-14 lg:w-14">
                    <solution.icon className="text-primary h-6 w-6" />
                  </div>
                  <div className="ml-6">
                    <h3 className="font-display text-lg font-semibold leading-6 lg:text-xl">
                      {solution.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-5 mt-1 lg:text-base lg:leading-6">
                      {solution.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex shrink-0 items-center gap-2 rounded-md border bg-muted/40 px-3 py-2 text-sm md:mt-0 md:ml-6">
                  <span className="text-muted-foreground">
                    {solution.proof}
                  </span>
                  <ArrowRight className="size-4 text-primary" />
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SolutionsCTA
