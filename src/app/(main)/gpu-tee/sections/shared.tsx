import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'

import { cn } from '@/lib/utils'

export const cloudHref = 'https://cloud.phala.com/dashboard/gpu-tee'

const gpuTypeVars = {
  fontFamily: 'var(--gpu-body)',
  '--gpu-heading': 'var(--v3-heading)',
  '--gpu-body': 'var(--v3-body)',
  '--gpu-ui': 'var(--v3-ui)',
  '--gpu-mono': 'var(--v3-mono)',
} as CSSProperties

export function GpuPageShell({ children }: { children: ReactNode }) {
  return (
    <div
      className="gpu-v3 min-h-screen bg-[#f7f8f3] text-[#101310]"
      style={gpuTypeVars}
    >
      <GpuStyles />
      {children}
    </div>
  )
}

export function GpuContainer({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function GpuSection({
  children,
  className,
  dark = false,
  id,
}: {
  children: ReactNode
  className?: string
  dark?: boolean
  id?: string
}) {
  return (
    <section
      id={id}
      className={cn(
        'border-[#d8d6cc] border-b py-16 md:py-20',
        dark ? 'bg-[#070908] text-white' : 'bg-[#f7f8f3]',
        className,
      )}
    >
      {children}
    </section>
  )
}

export function SectionHeading({
  label,
  title,
  copy,
  invert = false,
}: {
  label: string
  title: string
  copy: string
  invert?: boolean
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.76fr_1fr] lg:items-center">
      <div>
        <p
          className={cn(
            'gpu-label',
            invert ? 'text-white/55' : 'text-[#686b63]',
          )}
        >
          {label}
        </p>
        <h2
          className={cn(
            'gpu-section-title mt-4',
            invert ? 'text-white' : 'text-[#202320]',
          )}
        >
          {title}
        </h2>
      </div>
      <p
        className={cn(
          'max-w-2xl text-base leading-7 lg:justify-self-end',
          invert ? 'text-white/68' : 'text-[#5c6059]',
        )}
      >
        {copy}
      </p>
    </div>
  )
}

export function ActionLink({
  href,
  children,
  variant = 'primary',
  external,
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'dark' | 'outline' | 'ghost'
  external?: boolean
}) {
  return (
    <Link
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(
        'inline-flex h-11 w-full items-center justify-center gap-2 border px-4 text-[15px] leading-none transition sm:w-auto',
        variant === 'primary' &&
          'border-[#c5ff2e] bg-primary text-[#070908] hover:bg-primary',
        variant === 'dark' &&
          'border-[#070908] bg-[#070908] text-white hover:border-[#c5ff2e]',
        variant === 'outline' &&
          'border-[#d8d6cc] bg-white text-[#101310] hover:border-[#070908]',
        variant === 'ghost' &&
          'border-transparent bg-transparent text-current hover:border-[#d8d6cc]',
      )}
    >
      {children}
      <ArrowRight className="size-4" />
    </Link>
  )
}

export function ChipImage({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={180}
      height={180}
      className={cn(
        'mx-auto block h-auto w-24 self-center justify-self-center object-contain drop-shadow-none',
        className,
      )}
    />
  )
}

export function GpuChipProofRail({
  chips,
  className,
  title = 'hardware proof rail',
  copy = 'CPU, GPU, and runtime state stay on one verifiable path.',
}: {
  chips: Array<{ id: string; src: string; alt: string; label: string }>
  className?: string
  title?: string
  copy?: string
}) {
  return (
    <div
      className={cn(
        'gpu-proof-rail relative overflow-hidden border border-[#d8d6cc] bg-[#090b0a] p-4 text-white',
        className,
      )}
    >
      <div className="relative h-[118px] overflow-hidden border border-white/10 bg-[#070908]">
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 620 150"
          preserveAspectRatio="none"
        >
          <path
            d="M 18 76 C 112 24, 198 128, 310 76 S 508 24, 602 78"
            fill="none"
            stroke="rgba(197,255,46,.82)"
            strokeLinecap="round"
            strokeWidth="4"
          />
        </svg>
        {chips.map((chip, index) => (
          <img
            key={`${chip.id}-${index}`}
            src={chip.src}
            alt={chip.alt}
            className="gpu-chip-chain-node absolute left-0 top-0 h-auto w-[72px] object-contain drop-shadow-none"
            style={
              {
                '--i': index,
                '--d': `${8 + index * (74 / Math.max(chips.length - 1, 1))}%`,
                '--r': `${[-8, 7, -4, 6, -6, 5][index % 6]}deg`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative z-10 mt-4">
        <p className="font-mono text-[12px] text-[#c5ff2e]">{title}</p>
        <h3 className="mt-2 max-w-[520px] text-[22px] leading-[1.05] text-white md:text-[24px]">
          {copy}
        </h3>
        <div className="mt-4 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
          {chips.slice(0, 3).map((chip, index) => (
            <div key={`${chip.id}-label-${index}`} className="bg-[#090b0a] p-3">
              <p className="truncate font-mono text-[11px] text-white/45">
                GPU TEE
              </p>
              <p className="mt-1 text-[15px] text-white">{chip.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function GpuStyles() {
  return (
    <style>{`
      .gpu-v3 {
        font-family: var(--gpu-body);
        font-weight: 400;
        line-height: 1.4;
        overflow-x: hidden;
      }

      .gpu-v3 * {
        min-width: 0;
      }

      .gpu-v3 .gpu-display {
        font-family: var(--gpu-ui);
        font-weight: 400;
        letter-spacing: 0;
      }
      .gpu-v3 .gpu-hero-title {
        font-family: var(--gpu-heading);
        font-weight: 400;
        letter-spacing: 0;
      }
      .gpu-v3 h1,
      .gpu-v3 h2,
      .gpu-v3 .font-display {
        font-family: var(--gpu-heading);
        font-weight: 400;
        letter-spacing: 0;
      }
      .gpu-v3 h3,
      .gpu-v3 p,
      .gpu-v3 a,
      .gpu-v3 button,
      .gpu-v3 span {
        font-family: var(--gpu-ui);
        font-weight: 400;
        overflow-wrap: break-word;
      }
      .gpu-v3 a,
      .gpu-v3 button {
        font-weight: 500;
        border-radius: 4px;
      }
      .gpu-v3 .gpu-section-title {
        font-family: var(--gpu-heading);
        font-size: clamp(30px, 2.8vw, 46px);
        line-height: 1.08;
        font-weight: 400;
        letter-spacing: 0;
      }
      .gpu-v3 .gpu-label {
        font-family: var(--gpu-mono);
        font-size: 13px;
        line-height: 1.2;
        letter-spacing: 0;
      }
      .gpu-v3 .font-mono,
      .gpu-v3 code,
      .gpu-v3 pre {
        font-family: var(--gpu-mono);
        font-weight: 400;
      }
      .gpu-v3 .gpu-grid {
        background-image:
          linear-gradient(to right, rgba(16,19,16,.07) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(16,19,16,.07) 1px, transparent 1px);
        background-size: 34px 34px;
      }
      .gpu-v3 .gpu-proof-rail .gpu-chip-chain-node {
        offset-path: path("M 18 76 C 112 24, 198 128, 310 76 S 508 24, 602 78");
        offset-rotate: 0deg;
        animation: gpu-chip-chain-flow 10.5s ease-in-out infinite;
        animation-delay: calc(var(--i) * -880ms);
        transform-origin: center;
      }
      @keyframes gpu-chip-chain-flow {
        0%, 100% {
          offset-distance: var(--d);
          transform: translate(-50%, -50%) rotate(var(--r));
        }
        50% {
          offset-distance: calc(var(--d) + 7%);
          transform: translate(-50%, -50%) rotate(calc(var(--r) + 3deg));
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .gpu-v3 .gpu-proof-rail .gpu-chip-chain-node {
          animation: none;
        }
      }
      @media (max-width: 639px) {
        .gpu-v3 .gpu-proof-rail {
          padding: 12px;
        }
        .gpu-v3 .gpu-proof-rail .gpu-chip-chain-node {
          width: 56px;
        }
        .gpu-v3 .gpu-proof-rail h3 {
          font-size: 18px;
          line-height: 1.1;
        }
      }
    `}</style>
  )
}
