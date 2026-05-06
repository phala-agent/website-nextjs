import {
  CommandPanel,
  CTAGroup,
  InlineAgentPromptButton,
} from '@/components/product/marketing'

type FinalCTAProps = {
  commandTitle?: string
  commands?: string | string[]
  commandResult?: string
  /** Optional vibe-code prompt — renders an InlineAgentPromptButton beside CTAs. */
  agentPrompt?: string
  agentPromptLabel?: string
}

export default function FinalCTA({
  commandTitle = 'Useful next commands',
  commands = [
    'phala apps --status running',
    'phala logs --cvm-id my-app',
    'phala cvms get my-app',
  ],
  commandResult = 'Operate the workload from CLI after the first deploy.',
  agentPrompt,
  agentPromptLabel,
}: FinalCTAProps) {
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="grid items-center gap-10 border border-border bg-background p-6 md:p-10 lg:grid-cols-[0.9fr_1fr] lg:p-12">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-normal text-muted-foreground">
              Start building
            </p>
            <h2 className="max-w-xl text-balance font-display text-3xl font-semibold leading-tight text-foreground md:text-4xl">
              Build AI you can prove.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground md:text-lg">
              Deploy private workloads, verify execution, and scale from models
              to GPU jobs.
            </p>
            <CTAGroup
              className="mt-8"
              primary={{
                label: 'Start building',
                href: 'https://cloud.phala.com/register',
                external: true,
              }}
              secondary={{
                label: 'Open dashboard',
                href: 'https://cloud.phala.com',
                external: true,
              }}
              tertiary={{ label: 'Talk to sales', href: '/contact' }}
            />
            {agentPrompt ? (
              <div className="mt-4">
                <InlineAgentPromptButton
                  prompt={agentPrompt}
                  label={agentPromptLabel}
                />
              </div>
            ) : null}
          </div>
          <CommandPanel
            title={commandTitle}
            command={commands}
            result={commandResult}
          />
        </div>
      </div>
    </section>
  )
}
