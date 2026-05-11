import Link from 'next/link'

import {
  CommandPanel,
  InlineAgentPromptButton,
} from '@/components/product/marketing'
import { CLI_QUICKSTART_PROMPT } from '@/lib/skills'
import { getLandingI18n } from './i18n'

export async function FinalCTASection() {
  const { href, t: translate } = await getLandingI18n()

  return (
    <section className="bg-background py-12 md:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-6 border border-border bg-card p-5 md:p-7 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
          <div>
            <p className="mb-4 text-[13px] font-medium text-muted-foreground">
              {translate('finalCta.eyebrow', 'Start building')}
            </p>
            <h2 className="demo-heading demo-section-title max-w-xl">
              {translate('finalCta.title', 'Build AI you can prove.')}
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-7 text-muted-foreground">
              {translate(
                'finalCta.copy',
                'Deploy private workloads, verify execution, and scale from models to GPU jobs.',
              )}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="https://cloud.phala.com/register"
                className="inline-flex h-11 items-center rounded-[4px] bg-foreground px-4 text-[15px] font-medium text-background"
              >
                {translate('finalCta.startBuilding', 'Start building')}
              </a>
              <a
                href="https://cloud.phala.com"
                className="inline-flex h-11 items-center rounded-[4px] bg-primary px-4 text-[15px] font-medium text-primary-foreground"
              >
                {translate('finalCta.openDashboard', 'Open dashboard')}
              </a>
              <InlineAgentPromptButton prompt={CLI_QUICKSTART_PROMPT} />
              <Link
                href={href('/contact')}
                className="inline-flex h-11 items-center rounded-[4px] border border-border bg-background px-4 text-[15px] font-medium"
              >
                {translate('finalCta.talkToSales', 'Talk to sales')}
              </Link>
            </div>
          </div>

          <CommandPanel
            title="install"
            command="npm install -g phala"
            result={translate(
              'finalCta.commandResult',
              'Install the CLI, then deploy private workloads with verifiable runtime state.',
            )}
          />
        </div>
      </div>
    </section>
  )
}
