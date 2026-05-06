import Link from 'next/link'

import {
  CommandPanel,
  InlineAgentPromptButton,
} from '@/components/product/marketing'
import { CLI_QUICKSTART_PROMPT } from '@/lib/skills'

export function FinalCTASection() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-8 border border-border bg-card p-5 md:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
          <div>
            <p className="mb-4 text-[13px] font-medium text-muted-foreground">
              Start building
            </p>
            <h2 className="demo-heading demo-section-title max-w-xl">
              Build AI you can prove.
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-7 text-muted-foreground">
              Deploy private workloads, verify execution, and scale from models
              to GPU jobs.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              <a
                href="https://cloud.phala.com/register"
                className="inline-flex h-11 items-center rounded-[4px] bg-foreground px-4 text-[15px] font-medium text-background"
              >
                Start building
              </a>
              <a
                href="https://cloud.phala.com"
                className="inline-flex h-11 items-center rounded-[4px] bg-primary px-4 text-[15px] font-medium text-primary-foreground"
              >
                Open dashboard
              </a>
              <InlineAgentPromptButton prompt={CLI_QUICKSTART_PROMPT} />
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-[4px] border border-border bg-background px-4 text-[15px] font-medium"
              >
                Talk to sales
              </Link>
            </div>
          </div>

          <CommandPanel
            title="install"
            command="npm install -g phala"
            result="Install the CLI, then deploy private workloads with verifiable runtime state."
          />
        </div>
      </div>
    </section>
  )
}
