'use client'

import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  LockKeyhole,
  Server,
} from 'lucide-react'
import Link from 'next/link'

const paths = [
  {
    title: 'Third-party LLM APIs',
    label: 'fastest start',
    text: 'Great for prototypes and low-risk workloads. Harder when prompts contain secrets, regulated records, agent memory, or tool output.',
  },
  {
    title: 'On-prem LLM',
    label: 'maximum control',
    text: 'Strong control, but you inherit GPU supply, model serving, upgrades, observability, and the quality gap versus frontier providers.',
  },
  {
    title: 'Phala private LLM',
    label: 'recommended path',
    text: 'API-like integration with private execution and attestation receipts, designed for production AI apps that cannot leak runtime state.',
  },
  {
    title: 'Dedicated private stack',
    label: 'custom enterprise',
    text: 'Bring custom models, dedicated GPUs, dstack deployments, and customer-facing Trust Center proof when shared inference is not enough.',
  },
]

const stackLayers = ['Developer tools', 'Agent runtime', 'Console', 'Models']

function DeploymentMapIllustration() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.45fr_0.75fr]">
      <div className="ai-flat-panel min-h-[360px] overflow-hidden bg-[#fbfcf8] p-6">
        <div className="relative h-full min-h-[310px]">
          <div className="absolute top-16 left-0 hidden w-48 md:block">
            <div className="w-fit border border-blue-500 bg-white px-3 py-2 font-mono text-sm">
              <span className="-mt-7 mb-1 block w-fit bg-blue-500 px-2 py-1 text-xs text-white">
                On-prem
              </span>
              Enterprise rack
            </div>
            <div className="mt-28 w-fit border border-red-500 bg-white px-3 py-2 font-mono text-sm">
              <span className="-mt-7 mb-1 block w-fit bg-red-500 px-2 py-1 text-xs text-white">
                Air-gapped
              </span>
              Tower
            </div>
          </div>

          <div className="absolute top-1/2 left-[17%] hidden h-px w-[20%] -translate-y-1/2 bg-blue-600 md:block" />
          <div className="absolute top-1/2 right-[22%] hidden h-px w-[18%] -translate-y-1/2 bg-blue-600 md:block" />

          <div className="mx-auto flex max-w-sm flex-col items-center">
            <div className="-mb-2 rotate-[-16deg] bg-blue-600 px-3 py-1 font-mono text-xs text-white">
              Customer boundary
            </div>
            <div className="relative border border-dashed border-blue-600 bg-blue-600/5 p-7">
              <div className="grid grid-cols-3 gap-2">
                {Array.from({ length: 9 }).map((_, index) => (
                  <div
                    key={index}
                    className="aspect-square border-2 border-blue-600 bg-blue-600/10"
                  />
                ))}
              </div>
              <div className="mt-4 grid gap-2">
                {stackLayers.map((layer) => (
                  <div
                    key={layer}
                    className="bg-blue-600 px-4 py-2 font-mono text-sm text-white"
                  >
                    {layer}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute top-1/2 right-0 hidden -translate-y-1/2 md:block">
            <div className="w-fit border border-emerald-700 bg-white px-3 py-2 font-mono text-sm">
              <span className="-mt-7 mb-1 block w-fit bg-emerald-700 px-2 py-1 text-xs text-white">
                Cloud
              </span>
              Cloud VPC
            </div>
          </div>
        </div>
      </div>

      <div className="ai-flat-panel flex min-h-[360px] flex-col items-center justify-center bg-[#fbfcf8] p-8 text-center">
        <div className="relative h-44 w-56">
          <Cloud className="absolute top-0 left-5 h-36 w-48 stroke-[1.1] text-black/35" />
          <LockKeyhole className="absolute top-16 left-16 h-28 w-28 fill-emerald-600/80 stroke-emerald-700 text-emerald-700" />
        </div>
        <h3 className="mt-4 text-2xl">Private inference boundary</h3>
        <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
          Run private LLMs near the app while keeping runtime proof available to
          users and auditors.
        </p>
      </div>
    </div>
  )
}

const ForEnterprises = () => {
  return (
    <section className="py-20 md:py-24">
      <div className="container">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-5 text-sm font-medium text-muted-foreground">
              Solution paths
            </p>
            <h2 className="font-display max-w-3xl text-4xl leading-[0.96] md:text-5xl lg:text-6xl">
              Private LLMs sit between SaaS speed and on-prem control.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            Teams usually compare three options: normal third-party LLM APIs,
            running models on-prem, or private inference that keeps the API
            experience while adding hardware-backed proof.
          </p>
        </div>

        <DeploymentMapIllustration />

        <div className="mt-8 grid gap-px border border-black/10 bg-black/10 md:grid-cols-2 xl:grid-cols-4">
          {paths.map((path) => (
            <div key={path.title} className="bg-[#fbfcf8] p-6">
              <div className="mb-8 flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-muted-foreground">
                  {path.label}
                </span>
                {path.label === 'recommended path' ? (
                  <CheckCircle2 className="size-5 text-primary" />
                ) : (
                  <Server className="size-5 text-black/35" />
                )}
              </div>
              <h3 className="text-xl font-semibold leading-tight">
                {path.title}
              </h3>
              <p className="mt-5 text-sm leading-6 text-muted-foreground">
                {path.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex h-11 items-center gap-2 border border-black bg-black px-5 text-sm font-medium text-white"
          >
            Plan a private LLM path <ArrowRight className="size-4" />
          </Link>
          <a
            href="https://docs.phala.com/phala-cloud/confidential-ai/confidential-model/confidential-ai-api"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 border border-black/15 bg-white px-5 text-sm font-medium"
          >
            Read API docs <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default ForEnterprises
