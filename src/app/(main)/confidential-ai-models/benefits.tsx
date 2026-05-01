'use client'

import { useState } from 'react'

import { DnaManifestSnake } from '@/components/product/dna-manifest-snake'

const traditionalAI = [
  'Prompts, tools, keys, and memory can become provider-visible state',
  'Security depends on policy, contracts, and audit logs after the fact',
  'The model result cannot carry a hardware-backed runtime receipt',
]

const confidentialAI = [
  'Inference runs inside TEE-backed infrastructure',
  'The runtime can be verified before the result is trusted',
  'Customers can inspect proof without operating on-prem GPUs',
]

const graphModes = {
  thirdParty: {
    title: 'Third-party LLM',
    eyebrow: 'Provider boundary',
    image: '/confidential-ai-models/privacy-switch-v2/third-party.svg',
    note: 'Fast to integrate, but prompts, tools, keys, and memory become provider-visible runtime state.',
    proof: ['same SDK', 'external runtime', 'policy trust'],
  },
  privateLlm: {
    title: 'Phala private LLM',
    eyebrow: 'TEE boundary',
    image: '/confidential-ai-models/privacy-switch-v2/private-llm.svg',
    note: 'Keep the same API shape, move inference into a verified TEE path, and return proof with the answer.',
    proof: ['same SDK', 'TEE endpoint', 'hardware receipt'],
  },
} as const

type GraphMode = keyof typeof graphModes

function MethodGraph() {
  const [mode, setMode] = useState<GraphMode>('privateLlm')
  const active = graphModes[mode]

  return (
    <div className="relative overflow-hidden border border-white/12 bg-[#f7f8f3] p-4 text-[#111412] md:p-5">
      <div className="relative z-10 grid gap-5 lg:grid-cols-[190px_minmax(0,1fr)] lg:items-start">
        <div className="flex flex-col gap-4">
          <div>
            <p className="font-mono text-[11px] text-[#6e6d66]">
            {active.eyebrow}
            </p>
            <h3 className="mt-2 font-display text-3xl leading-none">
              {active.title}
            </h3>
            <p className="mt-4 text-sm leading-6 text-[#54544e]">
              {active.note}
            </p>
          </div>

          <div className="grid gap-px border border-black/10 bg-black/10">
            {active.proof.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 bg-white px-3 py-2.5 font-mono text-[11px]"
              >
                <span className="size-2 rounded-full bg-primary" />
                {item}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-1 border border-black/15 bg-white p-1">
            {[
              ['thirdParty', 'Third-party API'],
              ['privateLlm', 'Private LLM'],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key as GraphMode)}
                className={`h-9 px-3 text-left text-sm font-medium transition-all duration-500 ${
                  mode === key
                    ? 'bg-black text-white'
                    : 'text-[#54544e] hover:bg-black/5 hover:text-black'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative min-h-[430px] overflow-hidden border border-black/10 bg-white">
          <img
            src={graphModes.thirdParty.image}
            alt=""
            className={`absolute inset-0 h-full w-full object-contain transition-all duration-700 ease-out ${
              mode === 'thirdParty'
                ? 'translate-y-0 scale-[1.03] opacity-100'
                : 'translate-x-4 scale-[1.03] opacity-0'
            }`}
          />
          <img
            src={graphModes.privateLlm.image}
            alt=""
            className={`absolute inset-0 h-full w-full object-contain transition-all duration-700 ease-out ${
              mode === 'privateLlm'
                ? 'translate-y-0 scale-[1.03] opacity-100'
                : '-translate-x-4 scale-[1.03] opacity-0'
            }`}
          />
        </div>
      </div>
    </div>
  )
}

function PrivacyMotion() {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
      <MethodGraph />

      <div className="xl:min-h-[560px]">
        <DnaManifestSnake compact showCards={false} tone="dark" />
      </div>
    </div>
  )
}

const Benefits = () => {
  return (
    <section className="overflow-hidden bg-[#070908] py-20 text-white md:py-24">
      <div className="container">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="mb-5 text-sm font-medium text-white/55">
              Why AI needs private inference
            </p>
            <h2 className="font-display max-w-3xl text-4xl leading-[0.96] text-white md:text-5xl lg:text-6xl">
              LLM calls carry more than text.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-white/60 lg:justify-self-end">
            Modern agents send prompts, secrets, tool outputs, customer records,
            and memory into inference. The question is whether that runtime can
            be trusted without moving everything on-prem.
          </p>
        </div>

        <PrivacyMotion />

        <div className="hidden">
          <h3>Traditional AI</h3>
          <ul>
            {traditionalAI.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h3>Confidential AI</h3>
          <ul>
            {confidentialAI.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Benefits
