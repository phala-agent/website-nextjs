'use client'

/**
 * Unified Claude Code terminal mockup — matches the original confidential-vm
 * BuilderTerminalMockup design (main branch). Used at three sizes:
 *   • compact — AI agents 5/4 chip
 *   • default — Home "Built for private AI work"
 *   • split   — Confidential VM "Vibe-code a CVM" (terminal + side panel)
 *
 * Terminal palette (intentionally outside the marketing palette so it reads
 * as a real macOS Claude Code window, not a brand-tinted band):
 *   • Body:   #0d131b  (slate near-black)
 *   • Chrome: #293442  (slate blue, with the Claude Code header block)
 *   • Side panel: #0d131b (matches body)
 *
 * Animation: each line is a STRING for <TypingAnimation> so characters
 * stream in. <Terminal header={null}> sequences lines one after another.
 */

import type { ReactNode } from 'react'

import {
  Terminal,
  TypingAnimation,
} from '@/components/magicui/terminal'
import { cn } from '@/lib/utils'

export type TerminalLineKind =
  | 'cmd'
  | 'ok'
  | 'out'
  | 'user'
  | 'claude'
  | 'warn'

export type TerminalLine = {
  kind: TerminalLineKind
  text: string
}

type TerminalMockupProps = {
  agentLabel?: string
  agentLogo?: string | ReactNode
  agentMeta?: string
  badge?: string
  prompt?: string
  lines?: TerminalLine[]
  sidePanel?: ReactNode
  variant?: 'compact' | 'default' | 'split'
  animated?: boolean
  className?: string
}

const DEFAULT_LOGO = '/pixel-crab-vector.svg'
const BODY_BG = '#0d131b'
const CHROME_BG = '#293442'

const KIND_PREFIX: Record<TerminalLineKind, string> = {
  cmd: '$',
  ok: '✓',
  out: '·',
  user: '›',
  claude: '⏺',
  warn: '⏺',
}

const KIND_COLOR: Record<TerminalLineKind, string> = {
  cmd: 'text-primary',
  ok: 'text-primary',
  out: 'text-white/55',
  user: 'text-[#aabbff]',
  claude: 'text-[#aabbff]',
  warn: 'text-[#aabbff]',
}

function AgentLogo({
  src,
  size,
}: {
  src: string | ReactNode
  size: number
}) {
  if (typeof src !== 'string') {
    return <>{src}</>
  }
  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size * 0.5}
      className="shrink-0 object-contain object-left"
      style={{ height: size * 0.5, width: size }}
    />
  )
}

/** Identical chrome layout on every variant — matches main-branch CVM:
 *    [path]                                    ← top: marvin@Mac path
 *    [pixel-crab logo]   Claude Code           ← left: logo, right: name
 *                        meta · meta · meta    ← right: optional meta
 *  Only sizes (logo, label, padding) scale per variant.
 */
function ChromeBar({
  agentLabel = 'Claude Code',
  agentLogo = DEFAULT_LOGO,
  agentMeta,
  size = 'md',
}: {
  agentLabel?: string
  agentLogo?: string | ReactNode
  agentMeta?: string
  size?: 'sm' | 'md' | 'lg'
}) {
  const padX = size === 'sm' ? 'px-3' : size === 'lg' ? 'px-4 md:px-5' : 'px-4'
  const padY = size === 'sm' ? 'py-2' : 'py-3'
  const pathTextCls =
    size === 'sm'
      ? 'text-[10px]'
      : size === 'lg'
        ? 'text-xs sm:text-sm'
        : 'text-[11px]'
  const blockGap = size === 'sm' ? 'mt-2 gap-2' : 'mt-3 gap-4'
  const logoWidth = size === 'sm' ? 36 : size === 'lg' ? 80 : 56
  const labelTextCls =
    size === 'sm'
      ? 'text-[12px]'
      : size === 'lg'
        ? 'text-lg sm:text-xl'
        : 'text-base'
  const metaTextCls =
    size === 'sm'
      ? 'text-[9px]'
      : size === 'lg'
        ? 'text-xs'
        : 'text-[11px]'

  return (
    <div
      className={cn('border-b border-white/10', padX, padY)}
      style={{ background: CHROME_BG }}
    >
      <p
        className={cn(
          'truncate font-mono text-white/70',
          pathTextCls,
        )}
      >
        marvin@Mac ~/ai-agent % {agentLabel.toLowerCase()}
      </p>
      <div className={cn('flex items-center', blockGap)}>
        <AgentLogo src={agentLogo} size={logoWidth} />
        <div className="min-w-0">
          <p
            className={cn(
              'truncate font-mono leading-none',
              labelTextCls,
            )}
          >
            {agentLabel}
          </p>
          {agentMeta ? (
            <p
              className={cn(
                'mt-1 truncate font-mono text-white/40',
                metaTextCls,
              )}
            >
              {agentMeta}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

function TerminalBody({
  prompt,
  lines = [],
  animated = false,
  size = 'md',
}: {
  prompt?: string
  lines?: TerminalLine[]
  animated?: boolean
  size?: 'sm' | 'md'
}) {
  if (!prompt && !lines.length) return null

  const textCls =
    size === 'sm'
      ? 'font-mono text-[11px] leading-5'
      : 'font-mono text-[13px] leading-6 sm:text-[14px]'

  const lineToString = (line: TerminalLine) =>
    `${KIND_PREFIX[line.kind]} ${line.text}`

  if (!animated) {
    return (
      <div className="grid gap-1.5">
        {prompt ? (
          <p className={cn(textCls, 'text-white/85')}>{prompt}</p>
        ) : null}
        {lines.map((line, i) => (
          <p
            key={`${line.kind}-${i}-${line.text.slice(0, 12)}`}
            className={cn(textCls, KIND_COLOR[line.kind])}
          >
            {lineToString(line)}
          </p>
        ))}
      </div>
    )
  }

  return (
    <Terminal
      className="max-h-none max-w-none border-0 bg-transparent p-0 text-white"
      header={null}
      startOnView
    >
      {prompt ? (
        <TypingAnimation
          as="p"
          className={cn(textCls, 'text-white/85')}
          duration={16}
        >
          {prompt}
        </TypingAnimation>
      ) : null}
      {lines.map((line, i) => (
        <TypingAnimation
          key={`${line.kind}-${i}-${line.text.slice(0, 12)}`}
          as="p"
          className={cn(textCls, KIND_COLOR[line.kind])}
          duration={12}
        >
          {lineToString(line)}
        </TypingAnimation>
      ))}
    </Terminal>
  )
}

export function TerminalMockup({
  agentLabel,
  agentLogo,
  agentMeta,
  badge,
  prompt,
  lines,
  sidePanel,
  variant = 'default',
  animated = false,
  className,
}: TerminalMockupProps) {
  const shellCls =
    'overflow-hidden border border-white/10 text-white shadow-none'

  if (variant === 'compact') {
    return (
      <div
        className={cn('flex h-full flex-col', shellCls, className)}
        style={{ background: BODY_BG }}
      >
        <ChromeBar
          agentLabel={agentLabel}
          agentLogo={agentLogo}
          agentMeta={badge ?? agentMeta}
          size="sm"
        />
        <div className="flex-1 overflow-hidden p-3" style={{ background: BODY_BG }}>
          <TerminalBody
            prompt={prompt}
            lines={lines}
            animated={animated}
            size="sm"
          />
        </div>
      </div>
    )
  }

  if (variant === 'split') {
    return (
      <div
        className={cn(shellCls, className)}
        style={{ background: BODY_BG }}
      >
        <ChromeBar
          agentLabel={agentLabel}
          agentLogo={agentLogo}
          agentMeta={agentMeta}
          size="lg"
        />
        <div className="grid gap-px bg-white/10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="p-4 sm:p-5" style={{ background: BODY_BG }}>
            <TerminalBody
              prompt={prompt}
              lines={lines}
              animated={animated}
              size="md"
            />
          </div>
          <div className="p-4 sm:p-5" style={{ background: BODY_BG }}>
            {sidePanel}
          </div>
        </div>
      </div>
    )
  }

  // default
  return (
    <div
      className={cn(shellCls, className)}
      style={{ background: BODY_BG }}
    >
      <ChromeBar
        agentLabel={agentLabel}
        agentLogo={agentLogo}
        agentMeta={agentMeta}
        size="md"
      />
      <div className="p-4 sm:p-5" style={{ background: BODY_BG }}>
        <TerminalBody
          prompt={prompt}
          lines={lines}
          animated={animated}
          size="md"
        />
      </div>
    </div>
  )
}
