'use client'

// Private AI Agents hero. Right side reuses the orbital agent animation from
// the confidential-ai-models page (Claude / OpenClaw / Hermes / Codex centre
// agents with their integrated apps orbiting). The claim leans into why
// agents in particular need privacy: they hold keys, tools, memory, and money.

import { ExternalLink } from 'lucide-react'

import { AgentsOrbital } from '@/components/agents/agents-orbital'
import { InlineAgentPromptButton } from '@/components/product/marketing'
import { useLocalizedHref, useSourceT } from '@/i18n/client'
import { AGENT_DEPLOY_PROMPT } from '@/lib/skills'

export function AgentsHero() {
  const translateSource = useSourceT()
  const localizedHref = useLocalizedHref()

  return (
    <section className="overflow-hidden border-border border-b bg-[#f7f8f3] pt-8 pb-10 md:pt-10 md:pb-14">
      <div className="container max-w-[1440px]">
        <div className="mx-auto flex max-w-[1180px] flex-col items-stretch gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
          <div className="min-w-0">
            <p className="exa-kicker mb-4">
              {translateSource('Private AI Agents')}
            </p>
            <h1 className="font-display max-w-2xl text-balance leading-[1.05] tracking-tight text-foreground text-[34px] sm:text-[44px] lg:text-[52px]">
              {translateSource('AI agents need privacy the most.')}
            </h1>
            <p className="mt-4 max-w-lg text-balance text-[16px] leading-[1.4] text-muted-foreground sm:text-[18px]">
              {translateSource(
                'Agents hold your keys, your tokens, your inbox, and your wallet — and act on your behalf. Run them inside an attested CVM where the compose-hash is the scope and every action is signed.',
              )}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <InlineAgentPromptButton prompt={AGENT_DEPLOY_PROMPT} />
              <a
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-border bg-card px-4 text-[15px] text-foreground transition hover:bg-muted"
                href="https://docs.phala.com/phala-cloud/confidential-ai/overview"
              target="_blank"
              rel="noopener noreferrer"
            >
                {translateSource('Read agent docs')}
                <ExternalLink className="size-4" />
              </a>
              <a
                className="inline-flex h-11 items-center justify-center rounded-[4px] px-3 text-[15px] text-foreground transition hover:bg-muted"
                href={localizedHref('/contact')}
              >
                {translateSource('Talk to experts')}
              </a>
            </div>
          </div>
          <div className="relative w-full max-w-[480px] shrink-0 aspect-square overflow-hidden border border-border bg-[#fbfcf8] shadow-none">
            <AgentsOrbital />
          </div>
        </div>
      </div>
    </section>
  )
}
