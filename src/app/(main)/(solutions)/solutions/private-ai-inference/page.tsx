import type { Metadata } from 'next'

import ForEnterprises from '@/app/(main)/confidential-ai-models/for-enterprises'
import ModelsList from '@/app/(main)/confidential-ai-models/models-list'
import { ExaSurface } from '@/components/product/exa-typography'
import { FinalCta } from '@/components/product/solution-blocks'
import { GPU_VLLM_PROMPT } from '@/lib/skills'
import PrivateInferenceCard from '@/components/solutions/confidential-flow/private-inference-card'
import { HowItWorksSection } from '@/components/solutions/confidential-flow/how-it-works-section'
import { fetchAiModels } from '@/lib/ai-models'
import { makeMetadata } from '@/lib/metadata'
import { InferenceDeployModes } from './sections/deploy-modes'
import { InferenceHero } from './sections/hero'
import { InferencePrivateByDesign } from './sections/private-by-design'
import { InferenceProof } from './sections/proof'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('solutionsPrivateAiInference', {
    title: 'Private AI Inference — Confidential LLM Serving',
    description:
      'Two-hop RA-TLS into attested model CVMs. OpenAI-compatible API on TDX + H100/H200/B300 GPU TEE with signed receipts and on-chain no-log compose-hash.',
    keywords: [
      'private AI inference',
      'confidential LLM API',
      'private LLM serving',
      'OpenAI compatible private',
      'attested LLM',
      'secure AI predictions',
      'encrypted inference',
      'zero trust AI',
      'no-log AI inference',
      'signed AI receipt',
    ],
  })
}

export const revalidate = 3600

export default async function PrivateAIInferencePage() {
  const models = await fetchAiModels(100)

  return (
    <ExaSurface>
      {/* 1. Hero */}
      <InferenceHero />

      {/* 2. Use cases — frontier model marketplace */}
      <ModelsList models={models} />

      {/* 3. Private-by-Design Architecture — 3 primitives with lottie tabs */}
      <InferencePrivateByDesign />

      {/* 4. How it works — interactive React Flow card */}
      <HowItWorksSection
        title="Step through a single request, end to end."
        subtitle="Toggle dstack off to see exactly which guarantee disappears."
      >
        <PrivateInferenceCard />
      </HowItWorksSection>

      {/* 5. Feature list — 4 SDK modes + 2 major features */}
      <InferenceDeployModes />

      {/* 6. Case study + compliance */}
      <InferenceProof />

      {/* 7. Other AI solutions cross-link */}
      <ForEnterprises compact excludeHref="/solutions/private-ai-inference" />

      {/* 8. Developer CTA */}
      <FinalCta
        eyebrow="Deploy private inference"
        title="OpenAI-compatible. Attested. Receipt-backed."
        description="Drop in with the OpenAI SDK you already use. Point at inference.phala.com and capture x-receipt-id for per-response proof."
        command={`curl https://inference.phala.com/v1/chat/completions \\\n  -H "Authorization: Bearer $PHALA_API_KEY" \\\n  -d '{"model":"openai/gpt-oss-20b","messages":[{"role":"user","content":"…"}]}'`}
        commandLabel="Deploy recipe"
        agentPrompt={GPU_VLLM_PROMPT}
        agentPromptLabel="Vibe coding · self-host"
        docsLabel="View docs"
        contactLabel="Talk to sales"
        bullets={[
          'OpenAI-compatible base URL',
          'TDX + H100 / H200 / Blackwell',
          'x-receipt-id per response',
          'Gateway attestation + attested sessions',
          '5–15% TEE overhead vs bare-metal',
        ]}
      />
    </ExaSurface>
  )
}
