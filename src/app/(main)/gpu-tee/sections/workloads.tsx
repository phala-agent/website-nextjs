import {
  Bot,
  Database,
  Dna,
  MessageSquareCode,
  type LucideIcon,
} from 'lucide-react'
import Link from 'next/link'

import { getRequestLocale, getSourceT } from '@/i18n/server'
import { GpuContainer, GpuSection } from './shared'

const workloadRows: Array<{
  title: string
  href: string
  icon: LucideIcon
  text: string
  tag: string
}> = [
  {
    title: 'Private AI inference',
    href: '/solutions/private-ai-inference',
    icon: MessageSquareCode,
    text: 'Serve OpenAI-compatible model calls where prompts, outputs, and customer context need encrypted-in-use protection.',
    tag: 'LLM API',
  },
  {
    title: 'Private AI agents',
    href: '/solutions/ai-agents',
    icon: Bot,
    text: 'Run agents with keys, tools, memory, and actions inside a verified runtime instead of a visible automation cloud.',
    tag: 'Agents',
  },
  {
    title: 'Private model training',
    href: '/solutions/private-training',
    icon: Dna,
    text: 'Adapt models on proprietary data while keeping datasets, gradients, checkpoints, and evaluation traces inside the boundary.',
    tag: 'Training',
  },
  {
    title: 'Private AI data',
    href: '/solutions/private-ai-data',
    icon: Database,
    text: 'Move models to sensitive records and return approved outputs without exposing raw data to the model operator.',
    tag: 'Data',
  },
]

export async function WorkloadsSection() {
  const translateSource = getSourceT(await getRequestLocale())

  return (
    <GpuSection className="py-10 md:py-12">
      <GpuContainer>
        <div className="mb-8 grid gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <div>
            <p className="gpu-label text-[#686b63]">
              {translateSource('AI solution paths')}
            </p>
            <h2 className="gpu-section-title mt-4 max-w-3xl">
              {translateSource('Use GPU TEE where AI touches secrets.')}
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-[#5c6059] lg:justify-self-end">
            {translateSource(
              'GPU capacity is one part of the privacy boundary. The same confidential compute path supports private inference, agents, training, and data workflows.',
            )}
          </p>
        </div>

        <div className="grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] md:grid-cols-2 xl:grid-cols-4">
          {workloadRows.map((workload, index) => {
            const Icon = workload.icon

            return (
              <Link
                key={workload.href}
                href={workload.href}
                className="group flex min-h-[260px] flex-col bg-white p-5 transition hover:bg-[#fbfcf8]"
              >
                <div className="flex items-start justify-between gap-4">
                  <Icon className="size-9 shrink-0 text-[#7aaa00]" />
                  <span className="font-mono text-[12px] text-[#686b63]">
                    {translateSource(workload.tag)}
                  </span>
                </div>
                <div className="mt-auto">
                  <p className="font-mono text-[12px] text-[#686b63]">
                    0{index + 1}
                  </p>
                  <h3 className="mt-4 text-[24px] leading-[1.05] text-[#202320]">
                    {translateSource(workload.title)}
                  </h3>
                  <p className="mt-4 text-[15px] leading-6 text-[#5c6059]">
                    {translateSource(workload.text)}
                  </p>
                  <span className="mt-6 inline-flex text-[14px] font-medium text-[#101310] underline decoration-[#c5ff2e] decoration-2 underline-offset-4 group-hover:text-[#7aaa00]">
                    {translateSource('Open solution')}
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </GpuContainer>
    </GpuSection>
  )
}
