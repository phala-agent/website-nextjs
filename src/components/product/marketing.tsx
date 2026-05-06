'use client'

import {
  ArrowRight,
  CheckCircle2,
  Copy,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { useState } from 'react'

import { TypingAnimation } from '@/components/magicui/terminal'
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
    <section className={cn('py-14 md:py-20', className)}>
      <div className="container">
        <div
          className={cn(
            'grid items-center gap-8 lg:gap-10',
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
              <p className="mb-4 text-[13px] font-medium tracking-normal text-muted-foreground">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="max-w-4xl text-balance font-display text-4xl font-semibold leading-none text-foreground md:text-5xl lg:text-6xl">
              {title}
            </h1>
            {subtitle ? (
              <div className="mt-5 max-w-2xl text-balance font-display text-xl font-medium leading-7 text-foreground md:text-2xl md:leading-8">
                {subtitle}
              </div>
            ) : null}
            <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-muted-foreground md:text-lg">
              {description}
            </p>
            <CTAGroup
              className={cn('mt-7', centered && 'justify-center')}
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
  const [copied, setCopied] = useState(false)
  const copyText = Array.isArray(command) ? command.join('\n') : command
  const commandLines = Array.isArray(command) ? command : [command]
  const typeDuration = 14
  const lineGap = 140
  const lineDelay = (index: number) =>
    commandLines
      .slice(0, index)
      .reduce(
        (delay, line) => delay + line.length * typeDuration + lineGap,
        0,
      )
  const resultDelay = lineDelay(commandLines.length)

  async function copyCommand() {
    await navigator.clipboard.writeText(copyText)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <button
      type="button"
      onClick={copyCommand}
      className={cn(
        'group block w-full overflow-hidden rounded-none border border-border bg-[#070908] text-left font-mono text-white shadow-none transition hover:border-primary/70',
        className,
      )}
    >
      <div className="flex items-center justify-between border-white/10 border-b px-4 py-3">
        <div className="flex items-center gap-2 text-white/62 text-xs">
          <Terminal className="size-4 text-primary" />
          <span>{title}</span>
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-[12px] text-white/45 group-hover:text-primary">
          {copied ? 'copied' : 'copy'}
          <Copy className="size-4" />
        </span>
      </div>
      <div className="space-y-4 p-5 font-mono text-sm leading-6">
        {Array.isArray(command) ? (
          <div className="space-y-2">
            {commandLines.map((line, index) => (
              <p key={line}>
                <span className="text-primary">$</span>{' '}
                <TypingAnimation
                  as="span"
                  className="break-words font-mono text-sm text-white"
                  delay={lineDelay(index)}
                  duration={typeDuration}
                >
                  {line}
                </TypingAnimation>
              </p>
            ))}
          </div>
        ) : (
          <p>
            <span className="text-primary">$</span>{' '}
            <TypingAnimation
              as="span"
              className="break-words font-mono text-sm text-white"
              duration={typeDuration}
            >
              {command}
            </TypingAnimation>
          </p>
        )}
        {result ? (
          <TypingAnimation
            as="p"
            className="font-mono text-sm text-white/55"
            delay={resultDelay}
            duration={typeDuration}
          >
            {result}
          </TypingAnimation>
        ) : null}
      </div>
    </button>
  )
}

type InlineCommandButtonProps = {
  command: string
  label?: string
  prefix?: string
  variant?: 'solid' | 'outline'
  className?: string
}

export function InlineCommandButton({
  command,
  label,
  prefix = '$',
  variant = 'solid',
  className,
}: InlineCommandButtonProps) {
  const [copied, setCopied] = useState(false)

  async function copyCommand() {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }

  return (
    <button
      type="button"
      onClick={copyCommand}
      className={cn(
        'inline-flex h-11 max-w-full items-center justify-center gap-2 overflow-hidden !rounded-none border px-4 font-mono text-[14px] leading-none tracking-normal transition',
        variant === 'outline'
          ? 'border-border bg-background text-foreground hover:border-foreground'
          : 'border-[#070908] bg-[#070908] text-white hover:border-primary/70',
        className,
      )}
    >
      <Copy className="size-4 shrink-0 text-primary" />
      {prefix ? <span className="shrink-0 text-primary">{prefix}</span> : null}
      <span className="min-w-0 truncate">
        {copied ? 'copied' : (label ?? command)}
      </span>
    </button>
  )
}

type InlineAgentPromptButtonProps = {
  /** The full natural-language prompt the user pastes into Claude / Cursor / Codex.
   *  Typically a 2-3 line "Set up X. Fetch <skill-url>. Confirm with <command>." */
  prompt: string
  /** Visible button label. Defaults to "Vibe coding". */
  label?: string
  variant?: 'solid' | 'outline'
  className?: string
}

/** Companion to InlineCommandButton — copies a paste-into-AI-agent prompt
 *  instead of a single-line shell command. Shares the same solid-dark
 *  "terminal CTA" shell as InlineCommandButton so they feel like a family.
 *  The full prompt is shown as a tooltip via `title`. */
export function InlineAgentPromptButton({
  prompt,
  label = 'Vibe coding',
  variant = 'solid',
  className,
}: InlineAgentPromptButtonProps) {
  const [copied, setCopied] = useState(false)

  async function copyPrompt() {
    await navigator.clipboard.writeText(prompt)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <button
      type="button"
      onClick={copyPrompt}
      title={prompt}
      className={cn(
        'inline-flex h-11 max-w-full items-center justify-center gap-2 overflow-hidden !rounded-none border px-4 text-[14px] leading-none tracking-normal transition',
        variant === 'solid'
          ? 'border-[#070908] bg-[#070908] text-white hover:border-primary/70'
          : 'border-border bg-background text-foreground hover:border-foreground',
        className,
      )}
    >
      <Copy className="size-4 shrink-0 text-primary" />
      <span className="min-w-0 truncate">
        {copied ? 'copied' : label}
      </span>
    </button>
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
    <div className={cn('border border-border bg-background p-5', className)}>
      <div className="mb-4 flex items-center gap-2">
        <div className="flex size-8 items-center justify-center bg-primary/10 text-primary">
          <ShieldCheck className="size-4" />
        </div>
        <h3 className="font-display text-base font-semibold">{title}</h3>
      </div>
      <div className="grid gap-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-4 bg-muted/60 px-3 py-2"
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
    <div
      className={cn('rounded-none border bg-muted/30 p-3 md:p-4', className)}
    >
      <div className="grid gap-3">{children}</div>
    </div>
  )
}
