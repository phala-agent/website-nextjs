import type { Metadata } from 'next'
import type { CSSProperties } from 'react'

import FinalCTA from '@/components/final-cta'
import { fetchAiModels } from '@/lib/ai-models'
import { makeMetadata } from '@/lib/metadata'
import { productSchema } from '@/lib/seo'
import { INFERENCE_CALL_PROMPT } from '@/lib/skills'
import Benefits from './benefits'
import Faq from './faq'
import ForEnterprises from './for-enterprises'
import Hero from './hero'
import Integrate from './integrate'
import ModelsList from './models-list'

export const revalidate = 7200

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('confidentialAiModels', {
    title: 'Confidential AI Models — Private LLM API on TEE',
    description:
      'OpenAI-compatible API with hardware-backed privacy. Run private LLM inference on TEE GPUs with runtime attestation — faster than operating on-prem AI models.',
    keywords: [
      'confidential AI inference',
      'private AI models',
      'private LLM API',
      'OpenAI compatible private',
      'attested AI models',
      'on-prem AI alternative',
      'compliance AI',
      'confidential LLM inference',
      'enterprise private LLM',
    ],
  })
}

const aiModelPageStyle = {
  '--ai-model-heading': 'var(--v3-heading)',
  '--ai-model-body': 'var(--v3-body)',
  '--ai-model-mono': 'var(--v3-mono)',
} as CSSProperties

const PRIVATE_LLM_CURL =
  'curl -D headers.txt https://inference.phala.com/v1/chat/completions -H "Authorization: Bearer $PHALA_API_KEY" -H "Content-Type: application/json" -d \'{"model":"openai/gpt-oss-20b","messages":[{"role":"user","content":"Say hello from a private LLM."}],"provider":{"aci_verified":true}}\''

function AiModelFontStyles() {
  return (
    <style>{`
      .ai-models-v3 {
        background: #f7f8f3;
        color: #111412;
        font-family: var(--ai-model-body);
        font-weight: 400;
      }

      .ai-models-v3 .font-display,
      .ai-models-v3 h1,
      .ai-models-v3 h2,
      .ai-models-v3 h3 {
        font-family: var(--ai-model-heading);
        letter-spacing: 0;
        font-weight: 400;
      }

      .ai-models-v3 h3,
      .ai-models-v3 p,
      .ai-models-v3 a,
      .ai-models-v3 button {
        font-family: var(--ai-model-body);
        font-weight: 400;
      }

      .ai-models-v3 .font-mono,
      .ai-models-v3 code,
      .ai-models-v3 pre {
        font-family: var(--ai-model-mono);
      }

      .ai-models-v3 h2 {
        font-size: clamp(30px, 2.8vw, 46px);
        line-height: 1.08;
      }

      .ai-models-v3 .ai-flat-panel {
        border: 1px solid rgba(17, 20, 18, 0.12);
        border-radius: 0;
        background: #fbfcf8;
        box-shadow: none;
      }

      .ai-models-v3 .ai-black-panel {
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 0;
        background: #070908;
        color: #f7f8f3;
      }

      @keyframes aiFlow {
        from { transform: translateX(-100%); }
        to { transform: translateX(220%); }
      }

      @keyframes aiPulseLine {
        0%, 100% { stroke-dashoffset: 0; opacity: .38; }
        50% { stroke-dashoffset: -18; opacity: .78; }
      }

      @keyframes aiNodeFloat {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-8px); }
      }
    `}</style>
  )
}

export default async function ConfidentialAiModelsPage() {
  const models = await fetchAiModels(100, 0)

  // SEO: JSON-LD Product Schema
  const productJsonLd = productSchema(
    'Confidential AI Models',
    'Access frontier AI models with proven privacy. Hardware-secured LLM inference with TEE protection, remote attestation, and compliance guarantees for enterprise deployments.',
    'https://phala.com/confidential-ai-models',
  )

  return (
    <>
      <AiModelFontStyles />
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <div className="ai-models-v3 w-full" style={aiModelPageStyle}>
        <div className="mx-auto max-w-[1440px]">
          <Hero />
          <Benefits />
          <ModelsList models={models.slice(0, 12)} />
          <Integrate />
          <ForEnterprises />
          <Faq />
          <FinalCTA
            commandTitle="private-llm.ts"
            commands={PRIVATE_LLM_CURL}
            commandResult="One OpenAI-compatible call. Set PHALA_API_KEY, copy, and run."
            agentPrompt={INFERENCE_CALL_PROMPT}
          />
        </div>
      </div>
    </>
  )
}
