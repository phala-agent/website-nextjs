'use client'

import Image from 'next/image'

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

const Benefits = () => {
  return (
    <section className="overflow-hidden border-y border-black/10 py-20 md:py-24">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-stretch">
          <div className="ai-black-panel relative min-h-[560px] overflow-hidden p-4 md:p-6">
            <DnaManifestSnake compact showCards={false} />
          </div>

          <div className="ai-flat-panel flex min-h-[560px] flex-col p-6 md:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div>
                <p className="mb-5 text-sm font-medium text-muted-foreground">
                  Why AI needs private inference
                </p>
                <h2 className="font-display max-w-xl text-4xl leading-[0.96] text-foreground md:text-5xl lg:text-6xl">
                  LLM calls carry more than text.
                </h2>
                <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground">
                  Modern agents send prompts, secrets, tool outputs, customer
                  records, and memory into inference. The question is no longer
                  just model quality. It is whether the runtime can be trusted
                  without moving everything on-prem.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="border border-black/10 bg-white p-4">
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <h3 className="text-base font-semibold">
                      Third-party LLM
                    </h3>
                    <span className="bg-black px-2 py-1 font-mono text-[11px] text-white">
                      policy trust
                    </span>
                  </div>
                  <Image
                    src="/confidential-ai-models/before.png"
                    alt="Traditional AI call"
                    width={630}
                    height={887}
                    className="mx-auto max-h-[250px] w-auto object-contain"
                  />
                </div>

                <div className="border border-primary/50 bg-primary/10 p-4">
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <h3 className="text-base font-semibold">
                      Phala private LLM
                    </h3>
                    <span className="bg-primary px-2 py-1 font-mono text-[11px] text-primary-foreground">
                      runtime proof
                    </span>
                  </div>
                  <Image
                    src="/confidential-ai-models/after.png"
                    alt="Confidential AI call"
                    width={630}
                    height={887}
                    className="mx-auto max-h-[250px] w-auto object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="mt-auto grid gap-px border border-black/10 bg-black/10 md:grid-cols-3">
              {[
                {
                  label: 'Private',
                  text: 'Prompts and responses stay inside a protected runtime.',
                },
                {
                  label: 'Verifiable',
                  text: 'Attestation proves which hardware and software handled the call.',
                },
                {
                  label: 'API-first',
                  text: 'Keep the SDK flow instead of building a full on-prem stack.',
                },
              ].map((item) => (
                <div key={item.label} className="bg-[#fbfcf8] p-5">
                  <p className="font-mono text-xs text-muted-foreground">
                    {item.label}
                  </p>
                  <p className="mt-3 text-sm leading-6">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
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
