'use client'

// Private-by-Design Architecture — three privacy primitives, one tabbed
// panel: end-to-end encryption / TEE / no-logs. Each tab swaps in its own
// lottie. Reused from redpill-web's Feature51 idiom and rewired into the
// inference page so the privacy story lives next to the API surface.

import { useState } from 'react'
import { EyeOff, Lock, Server } from 'lucide-react'

import { LazyLottie } from '@/components/product/lazy-lottie'
import { cn } from '@/lib/utils'
import encryptionAnimation from '@/animations/privacy-encryption.json'
import nologsAnimation from '@/animations/privacy-nologs.json'
import teeAnimation from '@/animations/privacy-tee.json'

type FeatureId = 'e2ee' | 'tee' | 'no-logs'

type Feature = {
  id: FeatureId
  icon: React.ReactNode
  heading: string
  description: string
  bullets: string[]
  lottie: object
}

const FEATURES: Feature[] = [
  {
    id: 'e2ee',
    icon: <Lock className="size-4" />,
    heading: 'End-to-End Encryption',
    description:
      'Prompts and completions are encrypted before they leave the client and travel encrypted to the model CVM. Even mid-RAG retrieval stays encrypted.',
    bullets: [
      'AES-GCM ciphertext on the wire, both hops',
      'RA-TLS terminates inside the CVM, not at a load balancer',
      'No plaintext intermediary on the host',
    ],
    lottie: encryptionAnimation,
  },
  {
    id: 'tee',
    icon: <Server className="size-4" />,
    heading: 'Confidential Computing (TEE)',
    description:
      'Inference runs inside a Trusted Execution Environment. Combined CPU + GPU TEE attestation: TDX-encrypted CPU memory + NVIDIA-Confidential GPU memory.',
    bullets: [
      'TDX-isolated vLLM process — host operator cannot read memory',
      'GPU runs in Confidential mode — measured in the quote',
      'Compose-hash registered on-chain via DstackApp.sol',
    ],
    lottie: teeAnimation,
  },
  {
    id: 'no-logs',
    icon: <EyeOff className="size-4" />,
    heading: 'No-Log by Construction',
    description:
      'No-log isn’t a policy — it’s a property of the registered build. The compose has no log volumes, no telemetry. Revoke the build on-chain to kill access globally.',
    bullets: [
      'Compose-hash IS the no-log guarantee',
      'Receipts let you verify offline what build ran',
      'Any signer can revoke the build on-chain — instantly',
    ],
    lottie: nologsAnimation,
  },
]

export function InferencePrivateByDesign() {
  const [active, setActive] = useState<FeatureId>('e2ee')
  const current = FEATURES.find((f) => f.id === active) ?? FEATURES[0]

  return (
    <section className="overflow-hidden border-border border-b bg-background py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="mb-8 grid gap-6 border-border border-b pb-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-start">
          <h2 className="exa-section-title max-w-2xl text-foreground">
            Private inference, by construction.
          </h2>
          <p className="max-w-xl text-muted-foreground text-[15px] leading-7 lg:pt-1">
            What you say to the model stays between your client and an attested
            CVM. Three primitives — encryption, TEE, no-logs — make that a
            property of the build, not a promise.
          </p>
        </div>

        {/* Left tab rail · right lottie + detail */}
        <div className="grid gap-5 lg:grid-cols-[minmax(260px,320px)_minmax(0,1fr)]">
          {/* Vertical tab rail */}
          <div className="flex flex-col gap-2">
            {FEATURES.map((f, i) => {
              const isActive = f.id === active
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActive(f.id)}
                  className={cn(
                    'group flex flex-col items-start gap-2 border p-4 text-left transition',
                    isActive
                      ? 'border-foreground bg-card shadow-[0_8px_20px_-12px_rgba(0,0,0,0.18)]'
                      : 'border-border bg-card/60 hover:bg-card',
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        'flex size-9 items-center justify-center rounded-full transition',
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground',
                      )}
                    >
                      {f.icon}
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        primitive 0{i + 1}
                      </p>
                      <p className="font-display text-[18px] font-medium text-foreground md:text-[20px]">
                        {f.heading}
                      </p>
                    </div>
                  </div>
                  <p className="text-[13px] leading-6 text-muted-foreground">
                    {f.description}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Lottie panel + bullet list (tighter — lottie + heading + bullets stack) */}
          <div className="grid gap-4 border border-border bg-card p-4 md:p-5">
            <div className="aspect-[16/9] w-full overflow-hidden border border-border bg-gradient-to-br from-slate-50 to-slate-100">
              <LazyLottie
                animationData={current.lottie}
                className="size-full object-contain"
              />
            </div>
            <div>
              <h3 className="font-display text-[20px] font-medium leading-tight text-foreground md:text-[22px]">
                {current.heading}
              </h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                {current.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex gap-2 text-[13px] leading-6 text-muted-foreground"
                  >
                    <span className="mt-2 inline-block size-1.5 shrink-0 bg-primary" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
