'use client'

import { CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react'
import Lottie from 'lottie-react'

import { iconMap } from '@/lib/ai-models'

import traditionalAiAnimation from './traditional-ai-animation.json'

const verificationRows = [
  {
    title: 'TEE hardware verified',
    detail: 'Intel TDX, SGX, and GPU attestations prove the runtime boundary.',
  },
  {
    title: 'Source code verified',
    detail: 'The report links execution to measured images and build inputs.',
  },
  {
    title: 'Runtime measurements',
    detail: 'Startup and runtime state are compared before trust is granted.',
  },
  {
    title: 'Network encrypted',
    detail: 'Traffic can bind back to the same verified enclave path.',
  },
]

const modelRows = [
  { provider: 'deepseek', name: 'DeepSeek V3.1', price: '$0.27 / $1.10' },
  { provider: 'qwen', name: 'Qwen3 Coder 480B', price: '$0.90 / $1.50' },
  { provider: 'openai', name: 'GPT OSS 120B', price: '$0.14 / $0.49' },
] as const

function TrustCenterMockup() {
  return (
    <div className="ai-flat-panel overflow-hidden bg-[#fbfcf8]">
      <div className="grid gap-px bg-black/10 md:grid-cols-[0.82fr_1.18fr]">
        <div className="bg-[#f3f5ef] p-6">
          <p className="text-sm text-muted-foreground">App</p>
          <h3 className="mt-2 text-3xl leading-tight">Private LLM Call</h3>
          <div className="mt-8 space-y-4 border-black/10 border-t pt-6 font-mono text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">app id</span>
              <span>0x530f...7bd8</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">creator</span>
              <span>0x10f2...adcf</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">report</span>
              <span>attestation.json</span>
            </div>
          </div>
          <div className="mt-12 flex items-end justify-between gap-6">
            <div>
              <p className="text-muted-foreground">Sovereign level</p>
              <div className="mt-4 grid grid-cols-5 gap-2">
                {[0, 1, 2, 3, 4].map((item) => (
                  <span
                    key={item}
                    className={
                      item < 4 ? 'h-3 bg-primary' : 'h-3 bg-black/10'
                    }
                  />
                ))}
              </div>
            </div>
            <div className="text-7xl leading-none">76</div>
          </div>
        </div>

        <div className="grid gap-px bg-black/10 sm:grid-cols-2">
          {verificationRows.map((row) => (
            <div key={row.title} className="bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <h4 className="text-lg font-semibold leading-tight">
                  {row.title}
                </h4>
                <CheckCircle2 className="mt-1 size-5 shrink-0 text-emerald-700" />
              </div>
              <p className="mt-8 text-sm leading-6 text-muted-foreground">
                {row.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 bg-black px-5 py-4 text-white">
        <span>Every result can carry inspectable runtime state.</span>
        <span className="bg-primary px-3 py-1 font-mono text-sm text-black">
          report.json
        </span>
      </div>
    </div>
  )
}

const Integrate = () => {
  return (
    <section className="border-y border-black/10 py-20 md:py-24">
      <div className="container">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-5 text-sm font-medium text-muted-foreground">
              Integrate in minutes
            </p>
            <h2 className="font-display max-w-3xl text-4xl leading-[0.96] md:text-5xl lg:text-6xl">
              Change the endpoint. Keep the SDK.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            Phala private LLMs are built for developers who already use
            OpenAI-compatible clients. Swap the base URL, select a private
            model, then verify the runtime receipt when trust matters.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="grid gap-8">
            <div className="ai-flat-panel p-6">
              <div className="h-[260px]">
                <Lottie animationData={traditionalAiAnimation} loop={true} />
              </div>
            </div>

            <div className="ai-black-panel overflow-hidden">
              <div className="border-white/10 border-b px-5 py-4 font-mono text-sm text-white/55">
                private-llm.ts
              </div>
              <div className="space-y-3 p-5 font-mono text-sm leading-6">
                <p>
                  <span className="text-primary">$</span> export
                  OPENAI_BASE_URL=https://api.redpill.ai/v1
                </p>
                <p>
                  <span className="text-primary">$</span> model:
                  phala/deepseek-chat-v3-0324
                </p>
                <p className="text-white/55">
                  response.proof verifies hardware, image, and runtime state.
                </p>
              </div>
            </div>

            <div className="grid gap-px border border-black/10 bg-black/10">
              {modelRows.map((model) => (
                <div
                  key={model.name}
                  className="flex items-center gap-4 bg-[#fbfcf8] px-4 py-3"
                >
                  {/* biome-ignore lint/performance/noImgElement: provider SVGs */}
                  <img
                    src={iconMap.get(model.provider)}
                    alt=""
                    className="size-7"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {model.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      private endpoint
                    </p>
                  </div>
                  <p className="font-mono text-xs text-muted-foreground">
                    {model.price}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <TrustCenterMockup />
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://trust.phala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border border-black bg-black px-5 text-sm font-medium text-white"
              >
                View Trust Center <ExternalLink className="size-4" />
              </a>
              <a
                href="https://docs.phala.com/phala-cloud/confidential-ai/confidential-model/confidential-ai-api"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border border-black/15 bg-white px-5 text-sm font-medium"
              >
                Read model docs <ShieldCheck className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Integrate
