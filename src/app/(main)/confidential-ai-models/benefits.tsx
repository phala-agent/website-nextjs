'use client'

import Image from 'next/image'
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
    badge: 'policy trust',
    image: '/confidential-ai-models/before.png',
    alt: 'Traditional AI call',
    nodes: ['App', 'Provider API', 'Model'],
    note: 'Easy to integrate, but sensitive runtime state crosses into a provider boundary.',
    risk: ['provider logs', 'opaque runtime', 'policy audit'],
  },
  privateLlm: {
    title: 'Phala private LLM',
    badge: 'runtime proof',
    image: '/confidential-ai-models/after.png',
    alt: 'Confidential AI call',
    nodes: ['App', 'TEE endpoint', 'Model + proof'],
    note: 'The API path stays familiar while the model call runs inside a verifiable hardware boundary.',
    risk: ['encrypted prompt', 'TEE runtime', 'proof receipt'],
  },
} as const

type GraphMode = keyof typeof graphModes

function MethodGraph() {
  const [mode, setMode] = useState<GraphMode>('privateLlm')
  const active = graphModes[mode]

  return (
    <div className="ai-flat-panel flex min-h-[620px] flex-col p-5 md:p-6">
      <div className="flex flex-wrap gap-2">
        {[
          ['thirdParty', 'Third-party API'],
          ['privateLlm', 'Private LLM'],
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setMode(key as GraphMode)}
            className={`h-10 border px-4 text-sm font-semibold transition-colors ${
              mode === key
                ? 'border-black bg-black text-white'
                : 'border-black/15 bg-white text-foreground hover:bg-black/5'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-px border border-black/10 bg-black/10">
        <div className="flex items-center justify-between gap-4 bg-white px-4 py-3">
          <h3 className="text-xl">{active.title}</h3>
          <span
            className={
              mode === 'privateLlm'
                ? 'bg-primary px-2 py-1 font-mono text-[11px] text-black'
                : 'bg-black px-2 py-1 font-mono text-[11px] text-white'
            }
          >
            {active.badge}
          </span>
        </div>

        <div className="relative overflow-hidden bg-[#fbfcf8] p-5">
          <div className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,rgba(17,20,18,.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.04)_1px,transparent_1px)] [background-size:30px_30px]" />
          <div className="relative flex items-center gap-3">
            {active.nodes.map((node, index) => (
              <div key={node} className="flex min-w-0 flex-1 items-center gap-3">
                <div
                  className={`flex min-h-20 flex-1 items-center justify-center border p-3 text-center text-sm font-semibold ${
                    mode === 'privateLlm' && index === 1
                      ? 'border-primary bg-primary/20'
                      : 'border-black/15 bg-white'
                  }`}
                >
                  {node}
                </div>
                {index < active.nodes.length - 1 ? (
                  <div className="relative h-px w-8 shrink-0 overflow-hidden bg-black/20">
                    <span
                      className={`absolute inset-y-0 left-0 w-1/2 animate-[aiFlow_1.8s_linear_infinite] ${
                        mode === 'privateLlm' ? 'bg-primary' : 'bg-black'
                      }`}
                    />
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <div className="relative mt-5 border border-black/10 bg-white p-4">
            <Image
              src={active.image}
              alt={active.alt}
              width={630}
              height={887}
              className="mx-auto max-h-[300px] w-auto object-contain"
            />
          </div>

          <div className="relative mt-4 grid grid-cols-3 gap-px border border-black/10 bg-black/10">
            {active.risk.map((item) => (
              <div
                key={item}
                className={
                  mode === 'privateLlm'
                    ? 'bg-primary/15 p-3 text-center font-mono text-[11px]'
                    : 'bg-white p-3 text-center font-mono text-[11px] text-muted-foreground'
                }
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-auto border-black/10 border-t pt-5 text-sm leading-6 text-muted-foreground">
        {active.note}
      </p>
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

        <div className="grid gap-6 xl:grid-cols-[0.58fr_1.12fr_1fr]">
          <div className="grid gap-px border border-black/10 bg-black/10 xl:min-h-[620px]">
            {features.map((item, index) => (
              <div key={item.label} className="bg-[#fbfcf8] p-6">
                <p className="font-mono text-xs text-muted-foreground">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-5 text-3xl">{item.label}</h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <DnaManifestSnake compact showCards={false} tone="warm" />

          <MethodGraph />
        </div>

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
