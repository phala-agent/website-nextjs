import type { CSSProperties } from 'react'
import Link from 'next/link'

import { TypingAnimation } from '@/components/magicui/terminal'
import { CopyCliButton } from '../../art-direction-demo/demo-interactions'
import { featureShowcases } from './data'
import { getLandingI18n } from './i18n'

const TERMINAL_TYPE_DURATION = 14
const TERMINAL_LINE_GAP = 140

function typedLineDelay(lines: string[], index: number) {
  return lines
    .slice(0, index)
    .reduce(
      (delay, line) =>
        delay + line.length * TERMINAL_TYPE_DURATION + TERMINAL_LINE_GAP,
      0,
    )
}

export async function FeatureShowcases() {
  const { href, t: translate } = await getLandingI18n()

  return (
    <section className="bg-background">
      {featureShowcases.map((feature, index) => (
        <div
          className="border-border border-b bg-background py-14 text-foreground md:py-20"
          key={feature.title}
        >
          <div className="mx-auto grid max-w-[1440px] gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_0.96fr] lg:items-center lg:px-12 xl:px-16">
            <FeatureVisual type={feature.visual} dark={feature.dark} />

            <div>
              <p className="mb-4 text-[13px] font-medium text-muted-foreground">
                {translate(`featureShowcases.${index}.eyebrow`, feature.eyebrow)}
              </p>
              <h2 className="demo-heading demo-section-title max-w-2xl">
                {translate(`featureShowcases.${index}.title`, feature.title)}
              </h2>
              <p className="mt-4 max-w-2xl text-[16px] leading-7 text-muted-foreground">
                {translate(
                  `featureShowcases.${index}.description`,
                  feature.description,
                )}
              </p>
              <FeatureCtaPanel
                command={feature.cta}
                dark={feature.dark}
                secondaryHref={href(feature.secondaryHref)}
                secondaryLabel={translate(
                  `featureShowcases.${index}.secondaryCta`,
                  feature.secondaryCta,
                )}
              />
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}

function FeatureCtaPanel({
  command,
  secondaryHref,
  secondaryLabel,
}: {
  command: string
  dark?: boolean
  secondaryHref: string
  secondaryLabel: string
}) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-2">
      <CopyCliButton
        className="demo-mono inline-flex min-h-11 max-w-full items-center overflow-x-auto rounded-[4px] bg-base-1000 px-4 text-left text-[13px] leading-5 text-base-50 transition hover:bg-base-900"
        command={command}
      />
      <Link
        className="inline-flex h-11 items-center justify-center rounded-[4px] bg-primary px-4 text-[14px] font-medium text-primary-foreground transition hover:opacity-90"
        href={secondaryHref}
      >
        {secondaryLabel}
      </Link>
    </div>
  )
}

function FeatureVisual({ type, dark }: { type: string; dark?: boolean }) {
  return (
    <div
      className={
        dark
          ? 'relative min-h-[300px] overflow-hidden bg-base-1000 md:min-h-[460px]'
          : 'relative min-h-[300px] overflow-hidden bg-primary/80 md:min-h-[460px]'
      }
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.14)_1px,transparent_1px)] bg-[size:64px_64px] opacity-35" />

      {type === 'fleet' && <FleetVisual />}
      {type === 'proof' && <ProofVisual />}
      {type === 'cvm' && <CvmVisual />}
      {type === 'attestation' && <AttestationTerminalVisual />}
    </div>
  )
}

function CvmVisual() {
  const lines = [
    '$ phala deploy -c docker-compose.yml -n myapp',
    'building compose plan',
    'selecting CPU TEE: Intel TDX',
    'selecting GPU TEE: NVIDIA CC',
    'injecting encrypted env',
    'cvm ready: https://myapp.phala.network',
  ]

  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_24%,rgba(190,246,49,.2),transparent_28%)]" />
      <div className="absolute left-8 top-8 right-8 border border-base-50/15 bg-base-950 p-4">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="size-2.5 rounded-full bg-primary" />
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 items-center bg-base-50 px-2">
              <img alt="Phala" className="h-4 w-auto" src="/home/logo.svg" />
            </span>
            <span className="flex h-7 items-center bg-base-50 px-2">
              <img
                alt="Google"
                className="h-4 w-auto"
                src="/confidential-ai-models/google.svg"
              />
            </span>
            <span className="flex h-7 items-center bg-base-50 px-2 text-[12px] font-medium text-base-1000">
              AWS
            </span>
          </div>
        </div>
        <div className="demo-mono grid gap-3 text-[13px] leading-5 text-base-50">
          {lines.map((line, index) => (
            <TypingAnimation
              as="p"
              className="demo-mono text-[13px] leading-5 text-base-50"
              delay={typedLineDelay(lines, index)}
              duration={TERMINAL_TYPE_DURATION}
              key={line}
            >
              {line}
            </TypingAnimation>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-8 right-8 grid grid-cols-2 gap-3">
        <div className="flex min-h-40 flex-col justify-between border border-base-50/15 bg-base-900 p-4">
          <div className="grid grid-cols-6 gap-1.5">
            {Array.from({ length: 24 }).map((_, node) => (
              <span
                className={
                  node % 7 === 0
                    ? 'square-in h-3 bg-primary'
                    : 'square-in h-3 bg-base-50/12'
                }
                key={node}
                style={{ '--i': node } as CSSProperties}
              />
            ))}
          </div>
          <p className="mt-5 text-[13px] text-base-300">CPU machine</p>
        </div>
        <div className="flex min-h-40 flex-col justify-between border border-base-50/15 bg-base-900 p-4">
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, node) => (
              <span
                className={
                  node % 4 === 0
                    ? 'square-in h-8 bg-primary'
                    : 'square-in h-8 bg-base-50/12'
                }
                key={node}
                style={{ '--i': node } as CSSProperties}
              />
            ))}
          </div>
          <p className="mt-5 text-[13px] text-base-300">GPU machine</p>
        </div>
      </div>
    </>
  )
}

function AttestationTerminalVisual() {
  const fields = [
    ['quote', 'AgABAL8LAAAMAAsA...'],
    ['mrenclave', 'a7f2c8d9e1b4...'],
    ['tcb_level', 'UpToDate'],
    ['signature', 'Intel/NVIDIA signed'],
  ]
  const command = '$ curl https://api.phala.network/attest/<cvm-id>'
  const fieldLines = fields.map(([key, value]) => `"${key}": "${value}",`)
  const fieldsStart =
    command.length * TERMINAL_TYPE_DURATION + TERMINAL_LINE_GAP
  const finalDelay =
    fieldsStart +
    fieldLines.reduce(
      (delay, line) =>
        delay + line.length * TERMINAL_TYPE_DURATION + TERMINAL_LINE_GAP,
      0,
    )

  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_28%,rgba(190,246,49,.28),transparent_26%)]" />
      <div className="absolute left-8 right-8 top-8 grid grid-cols-3 gap-3">
        {['hardware quote', 'runtime measurement', 'verifier report'].map(
          (label, index) => (
            <div
              className="relative overflow-hidden border border-border bg-card px-3 py-2 text-[12px] font-medium text-muted-foreground"
              key={label}
            >
              <span>{label}</span>
              <span
                className="proof-rail-pulse absolute bottom-0 left-0 h-[3px] w-16 bg-primary shadow-none"
                style={{ '--i': index } as CSSProperties}
              />
            </div>
          ),
        )}
      </div>
      <div className="absolute bottom-10 left-10 right-10 top-28 border border-border bg-base-1000 text-base-50">
        <div className="border-base-50/10 border-b px-4 py-3 text-[13px] text-base-300">
          terminal · attestation.json
        </div>
        <div className="demo-mono p-5 text-[13px] leading-6">
          <TypingAnimation
            as="p"
            className="demo-mono text-[13px] leading-6 text-primary"
            duration={TERMINAL_TYPE_DURATION}
          >
            {command}
          </TypingAnimation>
          <p className="mt-4">{'{'}</p>
          {fields.map(([key, value], index) => (
            <TypingAnimation
              as="p"
              className="demo-mono pl-4 text-[13px] leading-6 text-base-50"
              delay={fieldsStart + typedLineDelay(fieldLines, index)}
              duration={TERMINAL_TYPE_DURATION}
              key={key}
            >
              {`"${key}": "${value}",`}
            </TypingAnimation>
          ))}
          <p>{'}'}</p>
          <TypingAnimation
            as="p"
            className="demo-mono mt-5 text-[13px] leading-6 text-primary"
            delay={finalDelay}
            duration={TERMINAL_TYPE_DURATION}
          >
            ✓ TEE signature valid · code integrity verified
          </TypingAnimation>
        </div>
      </div>
    </>
  )
}

function FleetVisual() {
  return (
    <>
      <div className="absolute inset-12 grid grid-cols-5 gap-4">
        {Array.from({ length: 25 }).map((_, index) => (
          <span
            className={
              index % 6 === 0
                ? 'trust-machine border border-primary bg-primary/40'
                : 'trust-machine border border-base-50/15 bg-base-900'
            }
            key={index}
            style={{ '--i': index } as CSSProperties}
          />
        ))}
      </div>
      <div className="absolute top-20 left-12 right-12 h-px bg-base-50/25">
        {Array.from({ length: 8 }).map((_, index) => (
          <span
            className="workload-lane absolute -top-1.5 left-0 size-3 bg-primary"
            key={index}
            style={{ '--i': index } as CSSProperties}
          />
        ))}
      </div>
      <div className="absolute right-10 bottom-10 left-10 border border-base-50/15 bg-base-950/90 p-4">
        <p className="demo-mono text-[13px] leading-6 text-base-50">
          phala deploy -c docker-compose.yml -n ai-workers
          <br />
          sealed: 48 workloads · proofs streaming
        </p>
      </div>
    </>
  )
}

function ProofVisual() {
  return (
    <>
      <div className="pane-shift absolute left-12 top-20 h-72 w-60 bg-white/22" />
      <div className="pane-shift absolute bottom-16 left-40 h-72 w-60 bg-white/28 [animation-delay:600ms]" />
      <div className="absolute top-24 right-12 left-16 border border-border bg-card p-5 shadow-none">
        <p className="mb-7 flex items-center gap-2 text-[13px] font-medium text-muted-foreground">
          <span className="size-3 bg-primary" />
          Attestation report
        </p>
        {[
          'measurement: 0x8f2a...',
          'runtime: expected',
          'secrets: sealed',
          'result: signed',
        ].map((line, index) => (
          <div className="mb-4" key={line}>
            <p className="demo-mono mb-2 text-[13px] text-foreground">{line}</p>
            <div
              className="line-reveal h-2 bg-primary"
              style={{ '--i': index } as CSSProperties}
            />
          </div>
        ))}
      </div>
      <div className="absolute bottom-10 left-10 bg-foreground px-4 py-3 text-[13px] font-medium text-background">
        Verify on
      </div>
    </>
  )
}
