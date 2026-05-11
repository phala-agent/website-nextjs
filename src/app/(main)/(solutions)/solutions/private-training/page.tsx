import type { Metadata } from 'next'

import ForEnterprises from '@/app/(main)/confidential-ai-models/for-enterprises'
import { ExaSurface } from '@/components/product/exa-typography'
import { FinalCta } from '@/components/product/solution-blocks'
import { TRAINING_RUN_PROMPT } from '@/lib/skills'
import PrivateTrainingCard from '@/components/solutions/confidential-flow/private-training-card'
import { HowItWorksSection } from '@/components/solutions/confidential-flow/how-it-works-section'
import { makeMetadata } from '@/lib/metadata'
import { PrivateTrainingDeployModes } from './sections/deploy-modes'
import { PrivateTrainingHero } from './sections/hero'
import { PrivateTrainingProof } from './sections/proof'
import { PrivateTrainingUseCases } from './sections/use-cases'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('solutionsPrivateTraining', {
    title: 'Private Training — Fine-Tune on Sealed Data',
    description:
      'Fine-tune on private data or co-train across silos. Sealed datasets per-owner HKDF, multi-sig gate, signed manifest binding code · data · model on TDX GPU TEE.',
    keywords: [
      'private training',
      'private fine tune',
      'confidential training',
      'multi-party training',
      'sealed model weights',
      'cross-silo AI',
      'federated TEE training',
      'GDPR AI training',
      'HIPAA AI training',
    ],
  })
}

export default function PrivateTrainingPage() {
  return (
    <ExaSurface>
      {/* 1. Hero */}
      <PrivateTrainingHero />

      {/* 2. Use cases — recipes (single-customer) + consortia (multi-party) */}
      <PrivateTrainingUseCases />

      {/* 3. How it works — interactive React Flow card */}
      <HowItWorksSection
        title="Walk a sealed training run end to end."
        subtitle="Toggle dstack off to see exactly which guarantee disappears at each step."
      >
        <PrivateTrainingCard />
      </HowItWorksSection>

      {/* 4. Feature list — 4 modes + 2 major features */}
      <PrivateTrainingDeployModes />

      {/* 5. Case study + compliance */}
      <PrivateTrainingProof />

      {/* 6. Other AI solutions cross-link */}
      <ForEnterprises compact excludeHref="/solutions/private-training" />

      {/* 7. Developer CTA */}
      <FinalCta
        eyebrow="Deploy private training"
        title="Train on sealed data. Hand a regulator the manifest."
        description="Fine-tune for one customer or co-train across silos. Per-owner HKDF, multi-sig DstackApp gate, signed manifest binding code, datasets, and model. TDX + H100/H200."
        command="phala deploy -c docker-compose.yml -n training-run --kms phala"
        agentPrompt={TRAINING_RUN_PROMPT}
        commandLabel="Deploy recipe"
        docsLabel="View docs"
        contactLabel="Talk to sales"
        bullets={[
          'LoRA / QLoRA via Unsloth',
          'Owner-side HKDF dataset sealing',
          'Multi-sig DstackApp co-approval',
          'Sign-RPC training manifest',
          'On-chain compose-hash revocation',
          'Combined CPU + GPU TEE attestation',
        ]}
      />
    </ExaSurface>
  )
}
