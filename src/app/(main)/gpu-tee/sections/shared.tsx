import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'

import { cn } from '@/lib/utils'

export const cloudHref = 'https://cloud.phala.com/dashboard/gpu-tee'

const gpuTypeVars = {
  fontFamily: 'var(--gpu-body)',
  '--gpu-heading': '"ABCArizonaFlare", Georgia, serif',
  '--gpu-body': '"ABCDiatype", "Trebuchet MS", sans-serif',
  '--gpu-ui': '"ABCDiatype", "Trebuchet MS", sans-serif',
  '--gpu-mono': '"SuisseIntlMono", "SFMono-Regular", Consolas, monospace',
} as CSSProperties

export function GpuPageShell({ children }: { children: ReactNode }) {
  return (
    <div className="gpu-v3 min-h-screen bg-[#f7f8f3] text-[#101310]" style={gpuTypeVars}>
      <GpuStyles />
      {children}
    </div>
  )
}

export function GpuContainer({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16', className)}>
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
    <div className="grid gap-6 lg:grid-cols-[0.76fr_1fr] lg:items-end">
      <div>
        <p className={cn('gpu-label', invert ? 'text-white/55' : 'text-[#686b63]')}>{label}</p>
        <h2 className={cn('gpu-section-title mt-4', invert ? 'text-white' : 'text-[#202320]')}>{title}</h2>
      </div>
      <p className={cn('max-w-2xl text-base leading-7 lg:justify-self-end', invert ? 'text-white/68' : 'text-[#585c56]')}>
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
        'inline-flex h-11 items-center justify-center gap-2 border px-4 text-[15px] leading-none transition',
        variant === 'primary' && 'border-[#b6f61e] bg-[#c5ff2e] text-[#070908] hover:bg-[#b6f61e]',
        variant === 'dark' && 'border-[#070908] bg-[#070908] text-white hover:border-[#c5ff2e]',
        variant === 'outline' && 'border-[#d8d6cc] bg-white text-[#101310] hover:border-[#070908]',
        variant === 'ghost' && 'border-transparent bg-transparent text-current hover:border-[#d8d6cc]',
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
      className={cn('h-auto w-24 drop-shadow-[0_18px_28px_rgba(7,9,8,.18)]', className)}
    />
  )
}

function GpuStyles() {
  return (
    <style>{`
      @font-face {
        font-family: 'ABCArizonaFlare';
        src: url('/fonts/exa/ABCArizonaFlare-Regular.woff2') format('woff2');
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }

      @font-face {
        font-family: 'ABCDiatype';
        src: url('/fonts/exa/ABCDiatype-Regular.woff2') format('woff2');
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }

      @font-face {
        font-family: 'SuisseIntlMono';
        src: url('/fonts/exa/SuisseIntlMono-Regular-WebTrial.woff2') format('woff2');
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }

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
    `}</style>
  )
}
