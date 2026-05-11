import type { Metadata } from 'next'

import ForEnterprises from '@/app/(main)/confidential-ai-models/for-enterprises'
import { ExaSurface } from '@/components/product/exa-typography'
import { FinalCta } from '@/components/product/solution-blocks'
import { AGENT_DEPLOY_PROMPT } from '@/lib/skills'
import AIAgentsCard from '@/components/solutions/confidential-flow/ai-agents-card'
import { HowItWorksSection } from '@/components/solutions/confidential-flow/how-it-works-section'
import { makeMetadata } from '@/lib/metadata'
import { AgentsActionLog } from './sections/action-log'
import { AgentsArchitecture } from './sections/architecture'
import { AgentsFleet } from './sections/metrics'
import { AgentsFrameworks } from './sections/frameworks'
import { AgentsHero } from './sections/hero'
import { AgentsUseCases } from './sections/use-cases'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('solutionsAiAgents', {
    title: 'Private AI Agents — Sealed Autonomous AI on TEE',
    description:
      'Sealed AI agents on TDX + GPU TEE: mutual RA-TLS between CVMs, compose-hash-bounded scope, signed action logs. Deploy autonomous agents you can verify.',
    keywords: [
      'private AI agents',
      'sealed AI agents',
      'autonomous agents',
      'TEE agents',
      'agent CVM',
      'compose-hash agents',
      'verifiable AI agents',
      'payment AI agents',
      'private LangChain',
      'attested AI agent',
    ],
  })
}

export default function AIAgentsPage() {
  return (
    <ExaSurface>
      {/* 1. Hero */}
      <AgentsHero />

      {/* 2. Use cases — live agent partners (left rail + tabbed mockups) */}
      <AgentsUseCases />

      {/* 3. Agents fleet · live on Phala Cloud */}
      <AgentsFleet />

      {/* 4. Agent frameworks — 4-feature outside-text grid */}
      <AgentsFrameworks />

      {/* 5. Architecture: permission is identity, scope is compose-hash */}
      <AgentsArchitecture />
      <HowItWorksSection
        title="Step through a multi-agent pipeline."
        subtitle="Toggle dstack off to see credentials and tool scope drift loose."
      >
        <AIAgentsCard />
      </HowItWorksSection>

      {/* 6. Live action log */}
      <AgentsActionLog />

      {/* 7. Other AI solutions cross-link */}
      <ForEnterprises compact excludeHref="/solutions/ai-agents" />

      {/* 8. Developer CTA */}
      <FinalCta
        eyebrow="Deploy a confidential agent"
        title="Permission as identity. Scope as compose-hash."
        description="Ship the agent as a docker-compose. Register the compose-hash. Seal the OAuth tokens. Every cross-agent call re-verifies the peer over RA-TLS."
        command="phala deploy -c docker-compose.yml -n my-agent --kms phala"
        agentPrompt={AGENT_DEPLOY_PROMPT}
        commandLabel="Deploy recipe"
        docsLabel="View docs"
        contactLabel="Talk to sales"
        bullets={[
          'Mutual RA-TLS between agent CVMs',
          'Sealed OAuth tokens, KMS-gated',
          'Compose-hash IS the scope',
          'Outbound tools bounded by attested code',
          'Sign-RPC action log',
        ]}
      />
    </ExaSurface>
  )
}
