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

const features = [
  {
    label: 'Private',
    text: 'Prompts, memory, files, and tool output stay inside a protected inference runtime.',
  },
  {
    label: 'Verifiable',
    text: 'Attestation proves which hardware and software handled the model call.',
  },
  {
    label: 'API-first',
    text: 'Keep a normal SDK flow instead of moving the whole AI stack on-prem.',
  },
]

const graphModes = {
  thirdParty: {
    title: 'Third-party LLM',
    eyebrow: 'Policy boundary',
    badge: 'provider-visible',
    image: '/confidential-ai-models/privacy-switch/private-llm.svg',
    accent: 'bg-[#315cf6]',
    tint: 'bg-[#eef1ff]',
    line: 'bg-[#315cf6]',
    note: 'The app is easy to ship, but prompts, tools, keys, and memory cross into a third-party runtime boundary.',
    proof: ['App', 'Provider API', 'Opaque runtime'],
  },
  privateLlm: {
    title: 'Phala private LLM',
    eyebrow: 'TEE boundary',
    badge: 'hardware receipt',
    image: '/confidential-ai-models/privacy-switch/third-party.svg',
    accent: 'bg-primary',
    tint: 'bg-primary/15',
    line: 'bg-primary',
    note: 'The SDK path stays familiar, but inference runs inside a hardware-backed TEE and returns proof with the result.',
    proof: ['Same SDK', 'TEE endpoint', 'Model + proof'],
  },
} as const

type GraphMode = keyof typeof graphModes

function MethodGraph() {
  const [mode, setMode] = useState<GraphMode>('privateLlm')
  const active = graphModes[mode]

  return (
    <div className="ai-flat-panel relative min-h-[650px] overflow-hidden p-5 md:p-7">
      <div className="relative z-10 flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="font-mono text-xs text-muted-foreground">
            {active.eyebrow}
          </p>
          <h3 className="mt-2 text-3xl leading-none md:text-4xl">
            {active.title}
          </h3>
        </div>
        <div className="grid grid-cols-2 border border-black/15 bg-white p-1">
          {[
            ['thirdParty', 'Third-party API'],
            ['privateLlm', 'Private LLM'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMode(key as GraphMode)}
              className={`h-10 px-4 text-sm font-medium transition-all duration-500 ${
                mode === key
                  ? 'bg-black text-white shadow-sm'
                  : 'text-muted-foreground hover:bg-black/5 hover:text-foreground'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-8 min-h-[430px] overflow-hidden border border-black/10 bg-[#fbfcf8]">
        <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,rgba(17,20,18,.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.045)_1px,transparent_1px)] [background-size:34px_34px]" />
        <div
          className={`absolute top-7 right-7 z-20 px-3 py-2 font-mono text-xs transition-all duration-700 ${
            mode === 'privateLlm'
              ? 'bg-primary text-black'
              : 'bg-black text-white'
          }`}
        >
          {active.badge}
        </div>

        <div className="absolute top-8 left-8 z-20 grid max-w-[360px] gap-px border border-black/10 bg-black/10">
          {active.proof.map((item, index) => (
            <div
              key={item}
              className={`flex items-center gap-3 bg-white/95 px-4 py-3 text-sm transition-all duration-700 ${
                index === 1 ? active.tint : ''
              }`}
            >
              <span
                className={`size-2.5 shrink-0 rounded-full transition-colors duration-700 ${active.accent}`}
              />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="absolute inset-0">
          <img
            src={graphModes.thirdParty.image}
            alt=""
            className={`absolute inset-0 h-full w-full object-contain transition-all duration-700 ease-out ${
              mode === 'thirdParty'
                ? 'scale-100 opacity-100'
                : 'scale-[1.015] opacity-0'
            }`}
          />
          <img
            src={graphModes.privateLlm.image}
            alt=""
            className={`absolute inset-0 h-full w-full object-contain transition-all duration-700 ease-out ${
              mode === 'privateLlm'
                ? 'scale-100 opacity-100'
                : 'scale-[.985] opacity-0'
            }`}
          />
        </div>

        <div className="pointer-events-none absolute right-[17%] bottom-[18%] left-[18%] z-10 h-px overflow-hidden bg-black/15">
          <span
            className={`absolute inset-y-0 left-0 w-1/3 animate-[aiFlow_2.2s_linear_infinite] ${active.line}`}
          />
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-[1fr_260px] md:items-start">
        <p className="text-sm leading-6 text-muted-foreground md:text-base md:leading-7">
          {active.note}
        </p>
        <div className="grid grid-cols-3 gap-px border border-black/10 bg-black/10 text-center font-mono text-[11px]">
          {features.map((item) => (
            <div key={item.label} className="bg-white px-2 py-3">
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function FeatureRail() {
  return (
    <div className="grid gap-px border border-black/10 bg-black/10 md:grid-cols-3">
      {features.map((item, index) => (
        <div key={item.label} className="bg-[#fbfcf8] p-5">
          <p className="font-mono text-xs text-muted-foreground">
            {String(index + 1).padStart(2, '0')}
          </p>
          <h3 className="mt-4 text-2xl leading-none">{item.label}</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {item.text}
          </p>
        </div>
      ))}
    </div>
  )
}

function PrivacyMotion() {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
      <div className="grid gap-6">
        <MethodGraph />
        <FeatureRail />
      </div>

      <div className="xl:min-h-[650px]">
        <DnaManifestSnake compact showCards={false} tone="warm" />
      </div>
    </div>
  )
}

const Benefits = () => {
  return (
    <section className="overflow-hidden border-y border-black/10 py-20 md:py-24">
      <div className="container">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="mb-5 text-sm font-medium text-muted-foreground">
              Why AI needs private inference
            </p>
            <h2 className="font-display max-w-3xl text-4xl leading-[0.96] text-foreground md:text-5xl lg:text-6xl">
              LLM calls carry more than text.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end">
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
