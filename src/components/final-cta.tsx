import {
  CommandPanel,
  CTAGroup,
  InlineAgentPromptButton,
} from '@/components/product/marketing'
import { getRequestLocale, getSourceT } from '@/i18n/server'

type FinalCTAProps = {
  commandTitle?: string
  commands?: string | string[]
  commandResult?: string
  /** Optional vibe-code prompt — renders an InlineAgentPromptButton beside CTAs. */
  agentPrompt?: string
  agentPromptLabel?: string
}

export default async function FinalCTA({
  commandTitle,
  commands = [
    'phala apps --status running',
    'phala logs --cvm-id my-app',
    'phala cvms get my-app',
  ],
  commandResult,
  agentPrompt,
  agentPromptLabel,
}: FinalCTAProps) {
  const locale = await getRequestLocale()
  const translateSource = getSourceT(locale)
  const resolvedCommandTitle =
    commandTitle ?? translateSource('Useful next commands')
  const resolvedCommandResult =
    commandResult ??
    translateSource('Operate the workload from CLI after the first deploy.')

  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <div className="grid items-center gap-6 border border-border bg-background p-5 md:p-7 lg:grid-cols-[0.9fr_1fr] lg:p-8">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-normal text-muted-foreground">
              {translateSource('Start building')}
            </p>
            <h2 className="max-w-xl text-balance font-display text-3xl font-semibold leading-tight text-foreground md:text-4xl">
              {translateSource('Build AI you can prove.')}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              {translateSource(
                'Deploy private workloads, verify execution, and scale from models to GPU jobs.',
              )}
            </p>
            <CTAGroup
              className="mt-6"
              primary={{
                label: translateSource('Start building'),
                href: 'https://cloud.phala.com/register',
                external: true,
              }}
              secondary={{
                label: translateSource('Open dashboard'),
                href: 'https://cloud.phala.com',
                external: true,
              }}
              tertiary={{
                label: translateSource('Talk to sales'),
                href: '/contact',
              }}
            />
            {agentPrompt ? (
              <div className="mt-4">
                <InlineAgentPromptButton
                  prompt={agentPrompt}
                  label={
                    agentPromptLabel
                      ? translateSource(agentPromptLabel)
                      : undefined
                  }
                />
              </div>
            ) : null}
          </div>
          <CommandPanel
            title={
              commandTitle ? translateSource(commandTitle) : resolvedCommandTitle
            }
            command={commands}
            result={
              commandResult
                ? translateSource(commandResult)
                : resolvedCommandResult
            }
          />
        </div>
      </div>
    </section>
  )
}
