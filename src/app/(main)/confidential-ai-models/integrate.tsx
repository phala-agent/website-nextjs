'use client'

import { ExternalLink, ShieldCheck } from 'lucide-react'
import Lottie from 'lottie-react'

import traditionalAiAnimation from './traditional-ai-animation.json'

const evidenceNodes = [
  {
    title: 'App TEE Hardware',
    proof: 'UpToDate',
    detail: 'Intel TDX and GPU attestation identify the secure hardware.',
    x: 8,
    y: 22,
  },
  {
    title: 'App Source Code',
    proof: 'compose_hash',
    detail: 'Docker compose and image measurements bind the deployed app.',
    x: 48,
    y: 10,
  },
  {
    title: 'App OS',
    proof: 'rtmr0-3',
    detail: 'dstack OS, kernel, command line, and rootfs are measured.',
    x: 44,
    y: 52,
  },
  {
    title: 'Runtime Event Log',
    proof: 'event_log_3',
    detail: 'Boot, KMS, OS image hash, and app IDs connect the chain.',
    x: 66,
    y: 34,
  },
]

function TrustEvidenceGraph() {
  return (
    <div className="ai-flat-panel relative min-h-[620px] overflow-hidden bg-[#fbfcf8]">
      <div className="absolute inset-0 [background-image:radial-gradient(rgba(17,20,18,.22)_1px,transparent_1px)] [background-size:22px_22px]" />
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M18 34 C 34 22, 38 20, 48 22 C 58 27, 54 46, 46 58 C 62 50, 70 42, 79 42"
          fill="none"
          stroke="rgba(17,20,18,.32)"
          strokeDasharray="3 3"
          strokeWidth="0.7"
          style={{ animation: 'aiPulseLine 2.8s linear infinite' }}
        />
        <path
          d="M53 29 C 64 34, 72 35, 80 41"
          fill="none"
          stroke="rgba(197,255,46,.95)"
          strokeWidth="0.55"
          style={{ animation: 'aiPulseLine 2.2s linear infinite' }}
        />
      </svg>

      <div className="relative z-10 grid h-full min-h-[620px] grid-cols-[0.72fr_1fr]">
        <div className="border-black/10 border-r bg-white/85 p-6 backdrop-blur">
          <p className="text-sm text-muted-foreground">Audit trail</p>
          <h3 className="mt-2 text-3xl leading-tight">
            Easy to inspect. Hard to fake.
          </h3>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">
            Trust Center turns attestation evidence into a graph: hardware,
            source, OS, event logs, and runtime measurements connect into one
            proof path.
          </p>

          <div className="mt-8 space-y-4 border-black/10 border-t pt-6 font-mono text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">report</span>
              <span>attestation.json</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">app id</span>
              <span>0x530f...7bd8</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">status</span>
              <span className="text-emerald-700">verified</span>
            </div>
          </div>
        </div>

        <div className="relative">
          {evidenceNodes.map((node, index) => (
            <div
              key={node.title}
              className="absolute w-[200px] border border-primary/70 bg-white/92 p-4 shadow-[0_8px_30px_rgba(17,20,18,.08)] backdrop-blur"
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                animation: `aiNodeFloat ${3.2 + index * 0.4}s ease-in-out infinite`,
              }}
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <h4 className="text-lg font-semibold leading-tight">
                  {node.title}
                </h4>
                <span className="mt-1 size-2 rounded-full bg-primary" />
              </div>
              <p className="border-black/10 border-t pt-3 font-mono text-xs">
                {node.proof}
              </p>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">
                {node.detail}
              </p>
            </div>
          ))}
        </div>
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
              Same SDK. Change endpoint.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            Keep your OpenAI-compatible client. Point it at the private
            endpoint, choose a Phala model slug, and read the proof when the
            output needs an audit trail.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div className="ai-flat-panel relative min-h-[620px] overflow-hidden bg-[#fbfcf8] p-0">
            <div className="absolute inset-0 flex items-center justify-center opacity-90">
              <div className="h-[560px] w-full">
                <Lottie
                  animationData={traditionalAiAnimation}
                  loop={true}
                  rendererSettings={{ preserveAspectRatio: 'xMidYMid meet' }}
                  style={{
                    height: '100%',
                    width: '100%',
                    transform: 'scale(1.12)',
                  }}
                />
              </div>
            </div>

            <div className="absolute inset-x-6 bottom-6 overflow-hidden border border-white/10 bg-[#070908] text-white shadow-[0_22px_55px_rgba(17,20,18,.24)]">
              <div className="border-white/10 border-b px-5 py-4 font-mono text-sm text-white/55">
                private-llm.ts
              </div>
              <div className="space-y-3 p-5 font-mono text-sm leading-6">
                <p>
                  <span className="text-primary">$</span> export
                  OPENAI_BASE_URL=https://api.redpill.ai/v1
                </p>
                <p>
                  <span className="text-primary">$</span> export
                  OPENAI_API_KEY=&lt;redpill-key&gt;
                </p>
                <p>
                  <span className="text-primary">$</span> model
                  phala/deepseek-chat-v3-0324
                </p>
                <p className="text-white/55">
                  Same SDK shape. Private endpoint. Verifiable response path.
                </p>
              </div>
            </div>
          </div>

          <div>
            <TrustEvidenceGraph />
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
