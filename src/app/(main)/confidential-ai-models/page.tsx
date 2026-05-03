import type { Metadata } from 'next'
import type { CSSProperties } from 'react'

import FinalCTA from '@/components/final-cta'
import { fetchAiModels } from '@/lib/ai-models'
import { makeDescription, makeTitle, productSchema } from '@/lib/seo'
import Benefits from './benefits'
import Faq from './faq'
import ForEnterprises from './for-enterprises'
import Hero from './hero'
import Integrate from './integrate'
import ModelsList from './models-list'

export const revalidate = 7200

// Keywords from CSV row 6: confidential AI inferernce, private AI models, security LLM, on prem AI, compliance AI
export const metadata: Metadata = {
  title: makeTitle('Confidential AI Models - Private LLM Inference'),
  description: makeDescription(
    'Run private LLM inference with OpenAI-compatible APIs, hardware-backed privacy, runtime attestation, and a faster path than operating on-prem model infrastructure.',
  ),
  keywords: [
    'confidential AI inferernce',
    'private AI models',
    'security LLM',
    'on prem AI',
    'compliance AI',
  ],
}

const aiModelPageStyle = {
  '--ai-model-heading':
    '"ABCArizonaFlare", Georgia, "Times New Roman", Times, serif',
  '--ai-model-body':
    '"ABCDiatype", "Trebuchet MS", "Helvetica Neue", Arial, sans-serif',
  '--ai-model-mono':
    '"SuisseIntlMono", "SFMono-Regular", Consolas, "Liberation Mono", monospace',
} as CSSProperties

const PRIVATE_LLM_CURL =
  'curl https://api.redpill.ai/v1/chat/completions -H "Authorization: Bearer $REDPILL_API_KEY" -H "Content-Type: application/json" -d \'{"model":"phala/deepseek-chat-v3-0324","messages":[{"role":"user","content":"Say hello from a private LLM."}]}\''

function AiModelFontStyles() {
  return (
    <style>{`
      @font-face {
        font-family: 'ABCArizonaFlare';
        src: url('/fonts/exa/ABCArizonaFlare-Regular.woff2') format('woff2');
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }

      @font-face {
        font-family: 'ABCDiatype';
        src: url('/fonts/exa/ABCDiatype-Regular.woff2') format('woff2');
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }

      @font-face {
        font-family: 'SuisseIntlMono';
        src: url('/fonts/exa/SuisseIntlMono-Regular-WebTrial.woff2') format('woff2');
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }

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
        <div className="mx-auto max-w-(--breakpoint-2xl)">
          <Hero />
          <Benefits />
          <ModelsList models={models.slice(0, 12)} />
          <Integrate />
          <ForEnterprises />
          <Faq />
          <FinalCTA
            commandTitle="private-llm.ts"
            commands={PRIVATE_LLM_CURL}
            commandResult="One OpenAI-compatible call. Set REDPILL_API_KEY, copy, and run."
          />
        </div>
      </div>
    </>
  )
}
