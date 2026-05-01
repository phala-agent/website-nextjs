import {
  ArrowRight,
  CheckCircle2,
  Copy,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import type { ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type CTA = {
  label: string
  href: string
  external?: boolean
}

type ProductHeroProps = {
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  description: ReactNode
  primaryCta?: CTA
  secondaryCta?: CTA
  tertiaryCta?: CTA
  visual?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export function ProductHero({
  eyebrow,
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
  tertiaryCta,
  visual,
  align = 'left',
  className,
}: ProductHeroProps) {
  const centered = align === 'center'

  return (
    <section className={cn('py-20 md:py-28', className)}>
      <div className="container">
        <div
          className={cn(
            'grid items-center gap-12',
            visual ? 'lg:grid-cols-[minmax(0,0.92fr)_minmax(420px,1fr)]' : '',
            centered && 'mx-auto max-w-3xl text-center',
          )}
        >
          <div
            className={cn(
              'flex flex-col',
              centered ? 'items-center' : 'items-start',
            )}
          >
            {eyebrow ? (
              <p className="mb-5 text-[13px] font-medium tracking-normal text-muted-foreground">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="max-w-4xl text-balance font-display text-4xl font-semibold leading-none text-foreground md:text-5xl lg:text-6xl">
              {title}
            </h1>
            {subtitle ? (
              <div className="mt-7 max-w-2xl text-balance font-display text-xl font-medium leading-7 text-foreground md:text-2xl md:leading-8">
                {subtitle}
              </div>
            ) : null}
            <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-muted-foreground md:text-lg">
              {description}
            </p>
            <CTAGroup
              className={cn('mt-10', centered && 'justify-center')}
              primary={primaryCta}
              secondary={secondaryCta}
              tertiary={tertiaryCta}
            />
          </div>
          {visual ? <div className="min-w-0">{visual}</div> : null}
        </div>
      </div>
    </section>
  )
}

type CTAGroupProps = {
  primary?: CTA
  secondary?: CTA
  tertiary?: CTA
  className?: string
}

export function CTAGroup({
  primary,
  secondary,
  tertiary,
  className,
}: CTAGroupProps) {
  if (!primary && !secondary && !tertiary) {
    return null
  }

  return (
    <div
      className={cn(
        'flex flex-col gap-3 sm:flex-row sm:items-center',
        className,
      )}
    >
      {primary ? (
        <Button size="lg" className="h-11 px-5 text-sm md:text-base" asChild>
          <a
            href={primary.href}
            target={primary.external ? '_blank' : undefined}
            rel={primary.external ? 'noopener noreferrer' : undefined}
          >
            <Terminal className="size-4" />
            {primary.label}
          </a>
        </Button>
      ) : null}
      {secondary ? (
        <Button
          size="lg"
          variant="outline"
          className="h-11 px-5 text-sm md:text-base"
          asChild
        >
          <a
            href={secondary.href}
            target={secondary.external ? '_blank' : undefined}
            rel={secondary.external ? 'noopener noreferrer' : undefined}
          >
            {secondary.label}
            <ArrowRight className="size-4" />
          </a>
        </Button>
      ) : null}
      {tertiary ? (
        <Button
          size="lg"
          variant="ghost"
          className="h-11 px-3 text-sm md:text-base"
          asChild
        >
          <a
            href={tertiary.href}
            target={tertiary.external ? '_blank' : undefined}
            rel={tertiary.external ? 'noopener noreferrer' : undefined}
          >
            {tertiary.label}
          </a>
        </Button>
      ) : null}
    </div>
  )
}

type CommandPanelProps = {
  title?: string
  command: string | string[]
  result?: string
  className?: string
}

export function CommandPanel({
  title = 'CLI',
  command,
  result = 'private workload deployed, attestation ready',
  className,
}: CommandPanelProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-lg border bg-[#0c0f0e] text-white shadow-sm',
        className,
      )}
    >
      <div className="flex items-center justify-between border-white/10 border-b px-4 py-3">
        <div className="flex items-center gap-2 text-white/70 text-xs">
          <span className="size-2 rounded-full bg-red-400" />
          <span className="size-2 rounded-full bg-yellow-300" />
          <span className="size-2 rounded-full bg-green-400" />
          <span className="ml-2">{title}</span>
        </div>
        <Copy className="size-4 text-white/45" />
      </div>
      <div className="space-y-4 p-5 font-mono text-sm leading-6">
        {Array.isArray(command) ? (
          <div className="space-y-2">
            {command.map((line) => (
              <p key={line}>
                <span className="text-green-300">$</span>{' '}
                <span className="text-white">{line}</span>
              </p>
            ))}
          </div>
        ) : (
          <p>
            <span className="text-green-300">$</span>{' '}
            <span className="text-white">{command}</span>
          </p>
        )}
        <p className="text-white/55">{result}</p>
      </div>
    </div>
  )
}

type ProofPanelProps = {
  title?: string
  items?: Array<{ label: string; value: string }>
  className?: string
}

export function ProofPanel({
  title = 'Verification',
  items = [
    { label: 'execution', value: 'private' },
    { label: 'measurement', value: 'verified' },
    { label: 'report', value: 'signed' },
  ],
  className,
}: ProofPanelProps) {
  return (
    <div
      className={cn('rounded-lg border bg-background p-5 shadow-sm', className)}
    >
      <div className="mb-4 flex items-center gap-2">
        <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
          <ShieldCheck className="size-4" />
        </div>
        <h3 className="font-display text-base font-semibold">{title}</h3>
      </div>
      <div className="grid gap-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-4 rounded-md bg-muted/60 px-3 py-2"
          >
            <span className="text-muted-foreground text-xs">{item.label}</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium">
              <CheckCircle2 className="size-3.5 text-primary" />
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

type ProductVisualStackProps = {
  children: ReactNode
  className?: string
}

export function ProductVisualStack({
  children,
  className,
}: ProductVisualStackProps) {
  return (
    <div className={cn('rounded-xl border bg-muted/30 p-3 md:p-4', className)}>
      <div className="grid gap-3">{children}</div>
    </div>
  )
}
