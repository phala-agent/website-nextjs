'use client'

import type { ComponentType, ReactNode } from 'react'
import { ExternalLink } from 'lucide-react'

import { BENEFITS, DSTACK_CLOUD_URL, HERO_DEPLOY_COMMAND } from './data'
import { CopyCommandButton } from './shared'
import { useSourceT } from '@/i18n/client'

type IntegrationItem = {
  src: string
  text: string
}

// All apps + infra Phala Cloud is compatible with. One flat list rendered in
// a tight grid below the 6-feature card block — reads as "works with the
// stack you already run" rather than a marketing logo wall. Brand logos come
// from Iconify (simple-icons set) where there's no local asset.
const COMPATIBLE_APPS: IntegrationItem[] = [
  { src: 'https://api.iconify.design/simple-icons:github.svg', text: 'GitHub' },
  { src: '/home/docker-mark-blue.svg', text: 'Docker' },
  { src: '/home/kubernetes.svg', text: 'Kubernetes' },
  { src: '/home/openai.svg', text: 'OpenAI' },
  { src: '/confidential-ai-models/anthropic.svg', text: 'Anthropic' },
  {
    src: 'https://api.iconify.design/simple-icons:huggingface.svg',
    text: 'Hugging Face',
  },
  {
    src: 'https://api.iconify.design/simple-icons:tensorflow.svg',
    text: 'TensorFlow',
  },
  {
    src: 'https://api.iconify.design/simple-icons:pytorch.svg',
    text: 'PyTorch',
  },
  {
    src: 'https://api.iconify.design/simple-icons:langchain.svg',
    text: 'LangChain',
  },
  {
    src: 'https://api.iconify.design/simple-icons:jupyter.svg',
    text: 'Jupyter',
  },
  {
    src: 'https://api.iconify.design/simple-icons:databricks.svg',
    text: 'Databricks',
  },
  {
    src: 'https://api.iconify.design/simple-icons:supabase.svg',
    text: 'Supabase',
  },
  {
    src: 'https://api.iconify.design/simple-icons:mongodb.svg',
    text: 'MongoDB',
  },
  { src: '/aws-emblem.png', text: 'AWS' },
  { src: '/confidential-ai-models/google.svg', text: 'GCP' },
  { src: '/home/nvidia.svg', text: 'NVIDIA' },
  { src: '/home/intel.svg', text: 'Intel' },
  {
    src: 'https://api.iconify.design/simple-icons:ethereum.svg',
    text: 'Ethereum',
  },
  {
    src: 'https://api.iconify.design/simple-icons:solana.svg',
    text: 'Solana',
  },
  { src: '/agents/coinbase.png', text: 'Coinbase' },
  {
    src: 'https://api.iconify.design/simple-icons:vercel.svg',
    text: 'Vercel',
  },
  {
    src: 'https://api.iconify.design/simple-icons:nextdotjs.svg',
    text: 'Next.js',
  },
  { src: '/home/logo.svg', text: 'Phala Cloud' },
  { src: '/dstack-icon.svg', text: 'dstack' },
]

function CompatibilityWall() {
  const translateSource = useSourceT()

  return (
    <div className="border border-border bg-background">
      <div className="flex items-baseline justify-between border-border border-b px-4 py-3">
        <p className="font-mono text-[11px] uppercase tracking-wider text-foreground">
          {translateSource('Works with the apps and infra you already run')}
        </p>
        <p className="font-mono text-[10px] text-muted-foreground">
          {COMPATIBLE_APPS.length} {translateSource('integrations')}
        </p>
      </div>
      <div className="grid gap-px bg-border grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {COMPATIBLE_APPS.map((item) => (
          <div
            key={item.text}
            className="flex h-14 items-center gap-2.5 bg-background px-3 transition hover:bg-muted/40"
          >
            <span className="flex size-5 shrink-0 items-center justify-center overflow-hidden">
              <img
                src={item.src}
                alt={item.text}
                loading="lazy"
                className="max-h-5 max-w-5 object-contain"
              />
            </span>
            <span className="text-[13px] leading-tight text-foreground">
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function BenefitsSection() {
  const translateSource = useSourceT()

  return (
    <section className="overflow-hidden py-12 md:py-16">
      <div className="container max-w-7xl">
        {/* Title row uses the SAME grid columns as the cards row below so the
            heading + description align with the cards' left/right gutters. */}
        <div className="mb-8 grid gap-8 border-border border-b pb-6 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
          <h2 className="cvm-section-title max-w-2xl text-foreground">
            {translateSource('What Phala handles for the CVM path.')}
          </h2>
          <p className="max-w-xl text-muted-foreground text-lg leading-7">
            {translateSource(
              'The point is not to make teams assemble TEE primitives by hand. Phala turns private runtime, proof, deployment, and operations into one product surface.',
            )}
          </p>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
          <div className="flex flex-col gap-6">
            <div className="grid w-full grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map((item, idx) => (
                <BenefitCard
                  key={idx}
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                />
              ))}
            </div>
            <CompatibilityWall />
          </div>
          <div className="grid w-full gap-px border border-border bg-border lg:grid-rows-2">
            <CvmPathCard
              mode={translateSource('Quick Win Confidential VM')}
              title="Phala Cloud"
              description={translateSource(
                'Managed CVM capacity, deployment workflow, endpoints, logs, updates, and attestation surfaced through one cloud dashboard.',
              )}
              dark={false}
              action={
                <>
                  <CopyCommandButton
                    command={HERO_DEPLOY_COMMAND}
                    label="$ phala deploy"
                  />
                  <a
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-border bg-card px-4 text-sm text-foreground transition hover:bg-muted"
                    href="https://docs.phala.com/phala-cloud/phala-cloud-cli/start-from-cloud-cli"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {translateSource('Cloud CLI docs')}
                    <ExternalLink className="size-4" />
                  </a>
                </>
              }
            />
            <CvmPathCard
              mode={translateSource('Control Plane')}
              title="Self-hosted dstack-cloud"
              description={translateSource(
                'Run the control plane on AWS, GCP, or bring-your-own hardware when the boundary, rack, or region must stay under your operation.',
              )}
              dark
              action={
                <>
                  <a
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-white/15 bg-white px-3 text-[#090b0a] text-sm transition hover:bg-white/90"
                    href={DSTACK_CLOUD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {translateSource('self hosted')}
                    <ExternalLink className="size-4" />
                  </a>
                  <a
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] px-3 text-sm transition hover:bg-white/10"
                    href="https://cloud.phala.network"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {translateSource('phala cloud')}
                    <ExternalLink className="size-4" />
                  </a>
                </>
              }
            />
          </div>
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
      className={`grid min-h-[240px] gap-4 p-4 md:grid-cols-[1fr_1.08fr] md:items-stretch md:p-5 ${
        dark ? 'bg-[#090b0a] text-white' : 'bg-[#f7f8f3] text-foreground'
      }`}
    >
      <div className="flex flex-col">
        <p
          className={`font-mono text-[11px] ${dark ? 'text-primary' : 'text-primary'}`}
        >
          {mode}
        </p>
        <h3 className="mt-3 text-2xl leading-[1.05] md:text-3xl">{title}</h3>
        <p
          className={`mt-3 text-sm leading-6 ${dark ? 'text-white/62' : 'text-muted-foreground'}`}
        >
          {description}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">{action}</div>
      </div>
      <div className="min-h-[160px]">
        <SecureRackSketch dark={dark} />
      </div>
    </div>
  )
}

function SecureRackSketch({ dark }: { dark: boolean }) {
  return (
    <div
      className={`relative h-full min-h-[160px] overflow-hidden border ${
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
        <g fill={dark ? '#aabbff' : '#c5ff2e'}>
          <circle cx="102" cy="146" r="8" />
          <circle cx="336" cy="126" r="8" />
        </g>
      </svg>
      <div className="absolute left-4 top-4 font-mono text-[11px]">
        {dark ? 'BYOH / AWS / GCP' : 'Phala managed'}
      </div>
      <div
        className={`absolute bottom-4 right-4 px-3 py-2 font-mono text-[11px] ${
          dark
            ? 'bg-white text-[#090b0a]'
            : 'bg-primary text-primary-foreground'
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
  const translateSource = useSourceT()

  return (
    <div className="group flex flex-col gap-3 bg-background p-4 transition-colors hover:bg-muted/50">
      <Icon className="size-5 stroke-1 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:text-primary-700 dark:group-hover:text-primary" />
      <h3 className="text-foreground text-base leading-5">
        {translateSource(title)}
      </h3>
      <p className="text-muted-foreground text-xs leading-5">
        {translateSource(description)}
      </p>
    </div>
  )
}
