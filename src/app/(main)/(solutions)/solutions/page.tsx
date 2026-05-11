import {
  ArrowUpRight,
  Bot,
  Database,
  Dna,
  MessageSquareCode,
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { ExaSurface } from '@/components/product/exa-typography'
import { makeMetadata } from '@/lib/metadata'

const solutions = [
  {
    href: '/solutions/private-ai-inference',
    label: 'Private AI inference',
    title: 'Serve prompts without exposing context.',
    body: 'OpenAI-compatible model calls, GPU TEE runtime, and signed receipts per response.',
    icon: MessageSquareCode,
    proof: 'prompt privacy',
  },
  {
    href: '/solutions/ai-agents',
    label: 'Private AI agents',
    title: 'Run agents with sealed tools and signed actions.',
    body: 'Compose-hash scope, sealed credentials, mutual RA-TLS, and action logs.',
    icon: Bot,
    proof: 'tool scope',
  },
  {
    href: '/solutions/private-ai-data',
    label: 'Private AI data',
    title: 'Move compute to data, not data to compute.',
    body: 'Owner-side sealing, multi-sig approval, aggregate outputs, and public proof.',
    icon: Database,
    proof: 'data stays',
  },
  {
    href: '/solutions/private-training',
    label: 'Private training',
    title: 'Train on sealed data with a regulator-readable manifest.',
    body: 'Fine-tune or co-train across silos with signed manifests and revocation.',
    icon: Dna,
    proof: 'sealed training',
  },
]

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('solutions', {
    title: 'Confidential AI Solutions — TEE-Powered Private AI',
    description:
      'Phala confidential AI solutions: private inference, sealed AI agents, compute-to-data, and private training on TEE-protected GPUs with on-chain attestation.',
    keywords: [
      'confidential AI solutions',
      'TEE solutions',
      'private AI solutions',
      'AI agent platform',
      'private model training',
      'compute to data',
      'sealed AI agents',
      'TEE-powered AI',
    ],
  })
}

export default function SolutionsPage() {
  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <section className="border-border border-b px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-[1180px]">
          <div className="grid gap-px border border-border bg-border lg:grid-cols-[minmax(0,1fr)_360px]">
            <div className="bg-background p-6 sm:p-8 lg:p-10">
              <div className="mb-6 font-mono text-sm font-bold uppercase tracking-[.08em] text-muted-foreground">
                Solutions
              </div>
              <h1 className="max-w-4xl text-balance font-display text-[38px] leading-[.98] tracking-normal sm:text-6xl lg:text-7xl">
                Private AI patterns for real workloads.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Pick the trust boundary first: prompts, agents, datasets, or
                training runs. Each path maps to an attested runtime and proof
                users can inspect.
              </p>
            </div>
            <div className="grid bg-[#070908] text-white sm:grid-cols-2 lg:grid-cols-1">
              {[
                ['04', 'solution paths'],
                ['TEE', 'runtime boundary'],
                ['Proof', 'verifiable output'],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="border-white/14 border-b p-6 last:border-b-0 sm:border-r sm:last:border-r-0 lg:border-r-0"
                >
                  <div className="font-mono text-xs font-bold uppercase tracking-[.08em] text-[#c5ff2e]">
                    {label}
                  </div>
                  <div className="mt-4 font-display text-5xl leading-none">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-6 flex items-end justify-between gap-6">
            <h2 className="font-mono text-sm font-bold uppercase tracking-[.08em] text-muted-foreground">
              Choose a path
            </h2>
            <div className="hidden h-px flex-1 bg-border sm:block" />
          </div>
          <div className="grid gap-px border border-border bg-border md:grid-cols-2">
            {solutions.map((solution) => {
              const Icon = solution.icon
              return (
                <Link
                  key={solution.href}
                  href={solution.href}
                  className="group grid min-h-[300px] bg-background p-6 transition hover:bg-primary sm:p-7"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="font-mono text-xs font-bold uppercase tracking-[.08em] text-muted-foreground group-hover:text-[#070908]/62">
                        {solution.label}
                      </div>
                      <div className="mt-4 inline-flex items-center gap-2 border border-border bg-[#f7f8f3] px-3 py-1.5 font-mono text-xs uppercase tracking-[.08em] group-hover:border-[#070908]/24 group-hover:bg-[#070908] group-hover:text-white">
                        <Icon className="size-3.5" />
                        {solution.proof}
                      </div>
                    </div>
                    <ArrowUpRight className="size-5 shrink-0 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                  <div className="mt-auto">
                    <h3 className="max-w-xl text-balance text-3xl font-semibold leading-tight">
                      {solution.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground group-hover:text-[#070908]/72">
                      {solution.body}
                    </p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </ExaSurface>
  )
}
