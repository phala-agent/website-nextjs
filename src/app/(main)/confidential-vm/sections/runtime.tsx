'use client'

import type { CSSProperties } from 'react'
import { Cpu, ExternalLink } from 'lucide-react'

import { InlineAgentPromptButton } from '@/components/product/marketing'
import { PhalaCloudMockup } from '@/components/product/phala-cloud-mockup'
import { useSourceT } from '@/i18n/client'
import { VERIFY_ATTESTATION_PROMPT } from '@/lib/skills'
import cvmArchitectureAnimation from '../cvm-architecture-animation.json'
import { CHAIN_CHIPS } from './data'
import { FastLottie } from './shared'

function ChipTrustChain({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 700 340"
        preserveAspectRatio="none"
      >
        <path
          d="M 8 170 C 120 40, 210 310, 334 168 S 560 34, 684 172"
          fill="none"
          stroke="rgba(197,255,46,.92)"
          strokeLinecap="round"
          strokeWidth="5"
        />
        <path
          d="M 8 206 C 120 76, 210 346, 334 204 S 560 70, 684 208"
          fill="none"
          stroke="rgba(9,11,10,.22)"
          strokeLinecap="round"
          strokeWidth="2"
        />
      </svg>
      {CHAIN_CHIPS.map((src, index) => (
        <img
          key={src}
          src={src}
          alt=""
          className="chip-chain-node absolute left-0 top-0 w-28 drop-shadow-none"
          style={
            {
              '--i': index,
              '--r': `${[-12, 8, -4, 10, -9, 6][index]}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}

function ArchitectureTrustVisual() {
  return (
    <div className="relative overflow-hidden border border-border bg-[#f7f8f3] p-3 md:p-4">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,12,8,.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,12,8,.05)_1px,transparent_1px)] bg-[size:42px_42px]" />
      <div className="absolute inset-x-6 top-12 h-px bg-primary/70 shadow-none" />
      <div className="relative z-10 aspect-[1.8/1] min-h-[240px] overflow-hidden bg-[#edffad] md:min-h-0">
        <FastLottie
          animationData={cvmArchitectureAnimation}
          speed={2.5}
          className="absolute inset-0 h-full w-full"
        />
      </div>
    </div>
  )
}

function HardwareProofRailBlock() {
  const translateSource = useSourceT()

  return (
    <div className="relative min-h-[380px] overflow-hidden border border-border bg-[#090b0a] p-4 text-white md:min-h-[460px] md:p-5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(197,255,46,.18),transparent_34%)]" />
      <ChipTrustChain className="absolute inset-x-4 top-5 h-44 opacity-95 md:h-52" />
      <div className="relative z-10 flex h-full flex-col justify-end">
        <p className="font-mono text-primary text-xs">
          {translateSource('hardware proof rail')}
        </p>
        <h3 className="mt-4 max-w-md text-[30px] leading-[1.04] text-white md:text-4xl">
          {translateSource(
            'CPU, GPU, and runtime state stay on one verifiable path.',
          )}
        </h3>
        <div className="mt-6 grid gap-px border border-white/10 bg-white/10">
          {[
            {
              name: 'Intel TDX',
              body: 'Confidential VM memory and CPU execution.',
              logo: '/intel-logo.png',
            },
            {
              name: 'NVIDIA GPU TEE',
              body: 'Private inference and GPU memory isolation.',
              logo: '/nvidia-logo.png',
            },
            {
              name: 'Phala attestation',
              body: 'Proof binds hardware, image, compose, and result.',
              logo: '/home/logo.svg',
            },
          ].map((item) => (
            <div
              key={item.name}
              className="grid grid-cols-[44px_1fr] gap-3 bg-[#090b0a] p-4"
            >
              <span className="flex size-11 items-center justify-center overflow-hidden bg-white">
                <img
                  src={item.logo}
                  alt=""
                  className={
                    item.logo === '/home/logo.svg'
                      ? 'h-7 w-[78px] max-w-none object-left'
                      : 'max-h-6 max-w-8 object-contain'
                  }
                />
              </span>
              <span>
                <span className="block text-sm text-white">
                  {translateSource(item.name)}
                </span>
                <span className="mt-1 block text-white/58 text-xs leading-5">
                  {translateSource(item.body)}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function MultiTEESection() {
  const translateSource = useSourceT()

  return (
    <section className="overflow-hidden bg-background py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.18fr)_minmax(360px,0.72fr)] lg:items-stretch">
          <ArchitectureTrustVisual />

          <div className="flex min-h-full flex-col justify-between border border-border bg-[#f7f8f3] p-5 md:p-6">
            <div>
              <p className="cvm-kicker mb-5 flex items-center gap-2">
                <Cpu className="size-4" />
                {translateSource('Secure hardware paths')}
              </p>
              <h2 className="cvm-section-title max-w-xl text-foreground">
                {translateSource('One runtime for CPU and GPU TEEs.')}
              </h2>
              <p className="mt-4 max-w-xl text-muted-foreground text-base leading-7">
                {translateSource(
                  'Use the same Docker deployment path for agent services, private APIs, inference workers, and GPU jobs. Phala handles the secure hardware layer and exposes proof for verification.',
                )}
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <InlineAgentPromptButton
                prompt={VERIFY_ATTESTATION_PROMPT}
                label={translateSource('Vibe coding · verify')}
              />
              <a
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-border bg-card px-4 text-[15px] text-foreground transition hover:bg-muted"
                href="https://docs.phala.com/phala-cloud/attestation/overview"
                target="_blank"
                rel="noopener noreferrer"
              >
                {translateSource('Read attestation docs')}
                <ExternalLink className="size-4" />
              </a>
              <a
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-border bg-card px-4 text-[15px] text-foreground transition hover:bg-muted"
                href="https://trust.phala.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                {translateSource('View Trust Center')}
                <ExternalLink className="size-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <HardwareProofRailBlock />
          <PhalaCloudMockup view="cvm" className="min-h-[380px] md:min-h-[460px]" />
        </div>
      </div>
    </section>
  )
}
