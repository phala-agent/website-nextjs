'use client'

import type { ComponentType, ReactNode } from 'react'
import { ExternalLink } from 'lucide-react'

import { BENEFITS, DSTACK_CLOUD_URL, HERO_DEPLOY_COMMAND } from './data'
import { CopyCommandButton } from './shared'

type IntegrationItem = { src?: string; text: string; mark?: string; className?: string }

const integrationsList1: IntegrationItem[] = [
  { text: 'GitHub', mark: 'GH' },
  { src: '/home/docker-mark-blue.svg', text: 'Docker' },
  { text: 'Supabase', mark: 'SB' },
  { src: '/home/openai.svg', text: 'OpenAI' },
  { src: '/confidential-ai-models/anthropic.svg', text: 'Anthropic' },
  { text: 'Jupyter', mark: 'JP' },
  { text: 'Databricks', mark: 'DB' },
]

const integrationsList2: IntegrationItem[] = [
  { text: 'TensorFlow', mark: 'TF' },
  { text: 'PyTorch', mark: 'PT' },
  { src: '/home/kubernetes.svg', text: 'Kubernetes' },
  { text: 'MongoDB', mark: 'MG' },
  { text: 'Ethereum', mark: 'ETH' },
  { text: 'Coinbase', mark: 'CB' },
  { text: 'Solana', mark: 'SOL' },
]

const integrationsList3: IntegrationItem[] = [
  { src: '/aws-emblem.png', text: 'AWS' },
  { src: '/confidential-ai-models/google.svg', text: 'Google Cloud' },
  { src: '/home/logo.svg', text: 'Phala Cloud' },
  { src: '/dstack-icon.svg', text: 'dstack' },
  { text: 'LangChain', mark: 'LC' },
  { text: 'Vercel', mark: '▲' },
  { text: 'Next.js', mark: 'N' },
]

const IntegrationList = ({ list }: { list: IntegrationItem[] }) => {
  return (
    <div className="flex gap-3 flex-wrap">
      {list.map((item, i) => (
        <div
          className="inline-flex h-11 shrink-0 items-center gap-2 border border-border bg-background px-3"
          key={`list-item-${i}`}
        >
          <span className="flex size-5 items-center justify-center overflow-hidden bg-white">
            {item.src ? (
              <img
                src={item.src}
                alt=""
                className="max-h-4 max-w-4 object-contain"
              />
            ) : (
              <span className="font-mono text-[9px] text-foreground">
                {item.mark ?? item.text.slice(0, 2)}
              </span>
            )}
          </span>
          <span className="font-mono text-primary text-xs">
            {String(i + 1).padStart(2, '0')}
          </span>
          <p className="text-sm">{item.text}</p>
        </div>
      ))}
    </div>
  )
}

export function BenefitsSection() {
  return (
    <section className="overflow-hidden py-16 md:py-24">
      <div className="container max-w-7xl">
        <div className="mb-8 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-start">
          <h2 className="cvm-section-title max-w-2xl text-foreground">
            What Phala handles for the CVM path.
          </h2>
          <p className="max-w-xl text-muted-foreground text-lg leading-7 lg:pt-8">
            The point is not to make teams assemble TEE primitives by hand.
            Phala turns private runtime, proof, deployment, and operations
            into one product surface.
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-stretch">
          <div className="flex min-h-full flex-col">
            <div className="grid flex-1 w-full grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2">
              {BENEFITS.map((item, idx) => (
                <BenefitCard
                  key={idx}
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                />
              ))}
            </div>
          </div>
          <div className="grid h-full gap-px border border-border bg-border lg:grid-rows-2">
            <CvmPathCard
              mode="Quick Win Confidential VM"
              title="Phala Cloud"
              description="Managed CVM capacity, deployment workflow, endpoints, logs, updates, and attestation surfaced through one cloud dashboard."
              dark={false}
              action={
                <>
                  <CopyCommandButton
                    command={HERO_DEPLOY_COMMAND}
                    label="$ phala deploy"
                    variant="outline"
                  />
                  <a
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] px-3 text-sm transition hover:bg-muted"
                    href="https://docs.phala.com/phala-cloud/phala-cloud-cli/start-from-cloud-cli"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Cloud CLI docs
                    <ExternalLink className="size-4" />
                  </a>
                </>
              }
            />
            <CvmPathCard
              mode="Control Plane"
              title="Self-hosted dstack-cloud"
              description="Run the control plane on AWS, GCP, or bring-your-own hardware when the boundary, rack, or region must stay under your operation."
              dark
              action={
                <>
                  <a
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-white/15 bg-white px-3 text-[#090b0a] text-sm transition hover:bg-white/90"
                    href={DSTACK_CLOUD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    self hosted
                    <ExternalLink className="size-4" />
                  </a>
                  <a
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] px-3 text-sm transition hover:bg-white/10"
                    href="https://cloud.phala.network"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    phala cloud
                    <ExternalLink className="size-4" />
                  </a>
                </>
              }
            />
          </div>
        </div>
        <div className="mt-10 space-y-3 border-border border-t pt-6">
          <IntegrationList list={integrationsList1} />
          <div className="sm:ml-8">
            <IntegrationList list={integrationsList2} />
          </div>
          <IntegrationList list={integrationsList3} />
        </div>
      </div>
    </section>
  )
}

function CvmPathCard({
  mode,
  title,
  description,
  dark,
  action,
}: {
  mode: string
  title: string
  description: string
  dark: boolean
  action: ReactNode
}) {
  return (
    <div
      className={`grid min-h-[330px] gap-5 p-5 md:grid-cols-[1fr_1.08fr] md:items-stretch ${
        dark ? 'bg-[#090b0a] text-white' : 'bg-[#f7f8f3] text-foreground'
      }`}
    >
      <div className="flex flex-col">
        <p className={`font-mono text-[11px] ${dark ? 'text-primary' : 'text-primary'}`}>
          {mode}
        </p>
        <h3 className="mt-5 text-4xl leading-[.98]">{title}</h3>
        <p className={`mt-5 text-sm leading-6 ${dark ? 'text-white/62' : 'text-muted-foreground'}`}>
          {description}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-7">{action}</div>
      </div>
      <div className="min-h-[220px]">
        <SecureRackSketch dark={dark} />
      </div>
    </div>
  )
}

function SecureRackSketch({ dark }: { dark: boolean }) {
  return (
    <div
      className={`relative h-full min-h-[220px] overflow-hidden border ${
        dark ? 'border-white/15 bg-black' : 'border-border bg-white'
      }`}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 420 260"
        preserveAspectRatio="xMidYMid meet"
      >
        <g
          fill="none"
          stroke={dark ? 'rgba(255,255,255,.72)' : 'rgba(9,11,10,.62)'}
          strokeWidth="1.2"
        >
          <path d="M84 86 248 50 348 104 184 150Z" />
          <path d="M84 86v84l100 56V150" />
          <path d="M348 104v82l-164 40" />
          <path d="M122 103 286 68" strokeDasharray="5 7" opacity=".55" />
          <path d="M150 121 314 86" opacity=".55" />
          <path d="M112 144 212 198 320 172" opacity=".72" />
          <path d="M112 170 212 224 320 198" opacity=".45" />
          <path d="M132 74 248 104 304 92" opacity=".4" />
        </g>
        <g fill={dark ? '#c5ff2e' : '#090b0a'}>
          <rect x="116" y="116" width="50" height="28" />
          <rect x="174" y="104" width="50" height="28" opacity=".78" />
          <rect x="232" y="92" width="50" height="28" opacity=".6" />
        </g>
        <g fill={dark ? '#5fd7ff' : '#c5ff2e'}>
          <circle cx="102" cy="146" r="8" />
          <circle cx="336" cy="126" r="8" />
        </g>
      </svg>
      <div className="absolute left-4 top-4 font-mono text-[11px]">
        {dark ? 'BYOH / AWS / GCP' : 'Phala managed'}
      </div>
      <div
        className={`absolute bottom-4 right-4 px-3 py-2 font-mono text-[11px] ${
          dark ? 'bg-white text-[#090b0a]' : 'bg-primary text-primary-foreground'
        }`}
      >
        CVM
      </div>
    </div>
  )
}

const BenefitCard = ({
  title,
  description,
  icon: Icon,
}: {
  title: string
  description: string
  icon: ComponentType<{ className?: string }>
}) => {
  return (
    <div className="flex h-full min-h-36 flex-col gap-3 bg-background p-4 transition hover:bg-muted/50">
      <Icon className="text-muted-foreground size-5 stroke-1" />
      <h3 className="text-foreground text-lg leading-6">
        {title}
      </h3>
      <p className="text-muted-foreground text-xs leading-5">
        {description}
      </p>
    </div>
  )
}

