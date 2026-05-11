import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  CircleMinus,
  Cpu,
  ExternalLink,
  LockKeyhole,
  Network,
  ShieldCheck,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'

import FinalCTA from '@/components/final-cta'
import { getRequestLocale, getSourceT } from '@/i18n/server'
import { CLOUD_MIGRATION_PROMPT } from '@/lib/skills'
import type { ComparisonData, ComparisonStatus } from '@/data/comparisons'
import { cn } from '@/lib/utils'
import DotMatrixLogoMorph from './dot-matrix-logo-morph'

type ComparisonFeature = ComparisonData['features'][number]
type CompetitorLogoKey = 'aws' | 'gcp' | 'tinfoil'

const compareTypeVars = {
  fontFamily: 'var(--compare-body)',
  '--compare-heading': 'var(--v3-heading)',
  '--compare-body': 'var(--v3-body)',
  '--compare-ui': 'var(--v3-ui)',
  '--compare-mono': 'var(--v3-mono)',
} as CSSProperties

const allComparisons = [
  {
    slug: 'phala-vs-aws-nitro',
    heading: 'Phala vs AWS Nitro',
    label: 'Enclave isolation',
    logoKey: 'aws',
    description:
      'Compare dstack and Phala Cloud against AWS Nitro Enclaves for confidential computing and AI infrastructure.',
    image: '/compare/compare-aws.png',
    url: '/compare/phala-vs-aws-nitro',
  },
  {
    slug: 'phala-vs-gcp',
    heading: 'Phala vs Google Cloud',
    label: 'Confidential VMs',
    logoKey: 'gcp',
    description:
      'Compare public verification, GPU confidential computing, and cloud portability against Google Cloud Confidential VM.',
    image: '/compare/compare-gcp.png',
    url: '/compare/phala-vs-gcp',
  },
  {
    slug: 'phala-vs-tinfoil',
    heading: 'Phala vs Tinfoil',
    label: 'Confidential AI',
    logoKey: 'tinfoil',
    description:
      'Compare managed confidential AI with Phala infrastructure control, open-source proofs, and private agent support.',
    image: '/compare/compare-tinfoil.png',
    url: '/compare/phala-vs-tinfoil',
  },
]

interface CompareProps {
  data: ComparisonData
  currentSlug?: string
}

export default async function Compare({ data, currentSlug }: CompareProps) {
  const locale = await getRequestLocale()
  const translateSource = getSourceT(locale)
  const otherComparisons = allComparisons.filter(
    (comparison) => comparison.slug !== currentSlug,
  )

  return (
    <div
      className="compare-v3 min-h-screen bg-[#f7f8f3] text-[#101310]"
      style={compareTypeVars}
    >
      <CompareStyles />
      <HeroSection data={data} translateSource={translateSource} />
      <VerdictSection data={data} translateSource={translateSource} />
      <SignalBoardSection data={data} translateSource={translateSource} />
      <MatrixSection data={data} translateSource={translateSource} />
      <SourcesSection data={data} translateSource={translateSource} />
      <MoreComparisons
        comparisons={otherComparisons}
        translateSource={translateSource}
      />
      <FinalCTA
        agentPrompt={CLOUD_MIGRATION_PROMPT}
        agentPromptLabel="Vibe coding · migrate"
      />
    </div>
  )
}

function HeroSection({
  data,
  translateSource,
}: {
  data: ComparisonData
  translateSource: (fallback: string) => string
}) {
  return (
    <section className="border-[#d8d6cc] border-b pt-12 pb-16 md:pt-16 md:pb-20">
      <CompareContainer>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(420px,.86fr)] lg:gap-16">
          <div>
            <p className="compare-label text-[#686b63]">
              {translateSource('Platform comparison')}
            </p>
            <h1 className="compare-hero-title mt-6 max-w-[680px] text-balance text-[34px] leading-[1.05] text-[#202320] sm:text-[44px] lg:text-[52px]">
              {translateSource(data.hero.title)}
            </h1>
            <p className="mt-7 max-w-[640px] text-balance text-[23px] leading-[1.16] text-[#202320] sm:text-[28px]">
              {data.hero.alternativeText
                ? translateSource(data.hero.alternativeText)
                : translateSource(
                    'A practical comparison for teams choosing between Phala Cloud and a confidential computing provider.',
                  )}
            </p>
            {data.hero.subtitle ? (
              <p className="mt-5 max-w-[640px] text-base leading-7 text-[#5c6059] md:text-lg">
                {translateSource(data.hero.subtitle)}
              </p>
            ) : null}
            <div className="mt-9 flex flex-wrap gap-3">
              <ActionLink href={data.cta.href} external>
                {translateSource(data.cta.text)}
              </ActionLink>
              <ActionLink href="#comparison" variant="outline">
                {translateSource('Compare details')}
              </ActionLink>
              <ActionLink href="/contact" variant="ghost">
                {translateSource('Talk to sales')}
              </ActionLink>
            </div>
          </div>

          <HeroMedia data={data} />
        </div>
      </CompareContainer>
    </section>
  )
}

function HeroMedia({ data }: { data: ComparisonData }) {
  const competitorKey = getCompetitorLogoKey(data.competitor.name)

  return (
    <div className="relative w-full max-w-[calc(100vw-40px)] overflow-hidden border border-[#d8d6cc] bg-white p-4 shadow-none sm:max-w-full">
      <div className="relative w-full overflow-hidden border border-[#d8d6cc] bg-[#f7f8f3]">
        <div className="compare-grid absolute inset-0 opacity-80" />
        <div className="relative p-4 sm:p-5">
          <div className="relative aspect-[16/10] overflow-hidden border border-[#d8d6cc] bg-white/50">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(197,255,46,.18),transparent_58%)]" />
            <DotMatrixLogoMorph competitorKey={competitorKey} />
          </div>
        </div>
      </div>
    </div>
  )
}

function getCompetitorLogoKey(name: string): CompetitorLogoKey {
  const normalized = name.toLowerCase()
  if (normalized.includes('gcp') || normalized.includes('google')) return 'gcp'
  if (normalized.includes('tinfoil')) return 'tinfoil'
  return 'aws'
}

function VerdictSection({
  data,
  translateSource,
}: {
  data: ComparisonData
  translateSource: (fallback: string) => string
}) {
  const proofPoints = data.proofPoints ?? []
  const score = { bad: 0, partial: 1, good: 2 } satisfies Record<
    ComparisonStatus,
    number
  >
  const phalaWins = data.features.filter(
    (feature) => score[feature.phala] > score[feature.competitor],
  )
  const competitorWins = data.features.filter(
    (feature) => score[feature.competitor] > score[feature.phala],
  )
  const phalaHighlights = phalaWins.slice(0, 3)
  const competitorHighlights = competitorWins.slice(0, 3)
  const decisionPoints = proofPoints.length
    ? proofPoints
    : [
        { label: 'Trust primitive', value: 'public verification' },
        { label: 'Runtime', value: 'portable deployment' },
        { label: 'AI shape', value: 'confidential capacity' },
      ]

  return (
    <CompareSection className="py-8 md:py-10">
      <CompareContainer>
        <div className="grid overflow-hidden border border-[#d8d6cc] bg-[#101310] text-white lg:grid-cols-[360px_1fr] xl:grid-cols-[420px_1fr]">
          <div className="flex flex-col border-white/10 border-b p-5 md:p-6 lg:border-r lg:border-b-0 lg:p-7">
            <p className="compare-label text-white/45">
              {translateSource('Decision map')}
            </p>
            <h2 className="mt-3 max-w-[380px] text-balance text-[28px] leading-[1.04] text-white md:text-[36px]">
              {translateSource('Own the proof, not just the account.')}
            </h2>
            <p className="mt-4 max-w-[390px] text-[14px] leading-6 text-white/66">
              {translateSource(
                'The provider keeps trust close to its cloud control plane. Phala turns the workload, attestation, and AI runtime into portable evidence you can verify outside a single account.',
              )}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-px bg-white/12">
              <div className="bg-[#101310] p-3">
                <p className="font-mono text-[11px] uppercase text-white/44">
                  Phala
                </p>
                <p className="mt-2 text-[30px] leading-none text-[#c5ff2e]">
                  {phalaWins.length}
                </p>
              </div>
              <div className="bg-[#101310] p-3">
                <p className="font-mono text-[11px] uppercase text-white/44">
                  {translateSource('Other')}
                </p>
                <p className="mt-2 text-[30px] leading-none text-white">
                  {competitorWins.length}
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-px bg-white/12">
              {phalaHighlights.map((feature) => (
                <div key={feature.feature} className="bg-[#101310] p-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#c5ff2e]" />
                    <p className="font-mono text-[11px] uppercase text-white/44">
                      {translateSource('Phala edge')}
                    </p>
                  </div>
                  <p className="mt-2 text-[15px] leading-tight text-white">
                    {translateSource(feature.feature)}
                  </p>
                  <p className="mt-1 text-[13px] leading-tight text-white/58">
                    {translateSource(feature.phalaText)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden bg-[#f7f8f3] p-4 text-[#101310] md:p-5">
            <div className="absolute inset-y-0 left-1/2 hidden w-px bg-[#d8d6cc] lg:block" />
            <div className="grid h-full gap-4 lg:grid-cols-2">
              <div className="relative flex h-full flex-col border border-[#d8d6cc] bg-white p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="compare-label text-[#686b63]">
                      {data.competitor.name}
                    </p>
                    <h3 className="mt-2 text-[21px] leading-tight text-[#202320]">
                      {translateSource('Cloud-bound control')}
                    </h3>
                  </div>
                  <LockKeyhole className="mt-1 h-5 w-5 text-[#5c6059]" />
                </div>
                <DecisionFlow
                  tone="neutral"
                  steps={[
                    translateSource('workload'),
                    translateSource('provider TEE'),
                    translateSource('cloud API'),
                    translateSource('audit trail'),
                  ]}
                />
                <div className="mt-4 grid flex-1 content-start gap-2">
                  {(competitorHighlights.length
                    ? competitorHighlights
                    : data.features.slice(0, 3)
                  ).map((feature) => (
                    <div
                      key={feature.feature}
                      className="border border-[#d8d6cc] bg-[#f7f8f3] p-3"
                    >
                      <p className="font-mono text-[11px] uppercase text-[#686b63]">
                        {translateSource(feature.feature)}
                      </p>
                      <p className="mt-1 text-[14px] leading-tight text-[#202320]">
                        {translateSource(feature.competitorText)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative flex h-full flex-col border border-[#c5ff2e] bg-primary p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="compare-label text-[#7aaa00]">Phala</p>
                    <h3 className="mt-2 text-[21px] leading-tight text-[#101310]">
                      {translateSource('Public proof path')}
                    </h3>
                  </div>
                  <ShieldCheck className="mt-1 h-5 w-5 text-[#101310]" />
                </div>
                <DecisionFlow
                  tone="phala"
                  steps={[
                    translateSource('workload'),
                    translateSource('dstack proof'),
                    translateSource('public verify'),
                    translateSource('portable AI'),
                  ]}
                />
                <div className="mt-4 grid flex-1 content-start gap-2">
                  {decisionPoints.map((point) => (
                    <div
                      key={point.label}
                      className="border border-[#101310]/12 bg-[#edffad] p-3"
                    >
                      <p className="font-mono text-[11px] uppercase text-[#7aaa00]">
                        {translateSource(point.label)}
                      </p>
                      <p className="mt-1 text-[14px] leading-tight text-[#101310]">
                        {translateSource(point.value)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </CompareContainer>
    </CompareSection>
  )
}

function DecisionFlow({
  steps,
  tone,
}: {
  steps: string[]
  tone: 'phala' | 'neutral'
}) {
  return (
    <div className="mt-4 grid gap-2">
      {steps.map((step, index) => (
        <div key={step} className="flex items-center gap-2">
          <div
            className={cn(
              'flex h-8 w-8 shrink-0 items-center justify-center border font-mono text-[12px]',
              tone === 'phala'
                ? 'border-[#101310]/18 bg-[#101310] text-[#c5ff2e]'
                : 'border-[#d8d6cc] bg-white text-[#5c6059]',
            )}
          >
            {index + 1}
          </div>
          <div
            className={cn(
              'flex min-h-8 flex-1 items-center border px-3 font-mono text-[12px]',
              tone === 'phala'
                ? 'border-[#101310]/14 bg-[#edffad] text-[#101310]'
                : 'border-[#d8d6cc] bg-[#f7f8f3] text-[#5c6059]',
            )}
          >
            {step}
          </div>
          {index < steps.length - 1 ? (
            <ArrowRight
              className={cn(
                'hidden h-4 w-4 sm:block',
                tone === 'phala' ? 'text-[#101310]' : 'text-[#8b8b84]',
              )}
            />
          ) : null}
        </div>
      ))}
    </div>
  )
}
function ProofMapSection({ data }: { data: ComparisonData }) {
  return (
    <CompareSection className="bg-white">
      <CompareContainer>
        <div className="grid gap-8 lg:grid-cols-[.44fr_1fr] lg:items-center">
          <div>
            <p className="compare-label text-[#686b63]">Trust path</p>
            <h2 className="compare-section-title mt-4 text-[#202320]">
              Less reading. Follow the proof.
            </h2>
          </div>

          <div className="grid gap-px border border-[#d8d6cc] bg-[#d8d6cc]">
            <ProofLane
              title="Phala"
              tone="phala"
              steps={[
                'workload',
                'dstack proof',
                'public verify',
                'portable AI',
              ]}
            />
            <ProofLane
              title={data.competitor.name}
              steps={['workload', 'provider TEE', 'cloud API', 'account trust']}
            />
          </div>
        </div>
      </CompareContainer>
    </CompareSection>
  )
}

function ProofLane({
  title,
  steps,
  tone = 'neutral',
}: {
  title: string
  steps: string[]
  tone?: 'phala' | 'neutral'
}) {
  return (
    <div
      className={cn(
        'bg-[#f7f8f3] p-5 md:p-7',
        tone === 'phala' && 'bg-[#f7f8f3]',
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-[28px] leading-tight text-[#202320]">{title}</h3>
        <span
          className={cn(
            'px-3 py-2 font-mono text-[12px]',
            tone === 'phala'
              ? 'bg-primary text-[#070908]'
              : 'border border-[#d8d6cc] bg-white text-[#686b63]',
          )}
        >
          {tone === 'phala' ? 'verifiable' : 'provider-native'}
        </span>
      </div>
      <div className="mt-6 grid gap-3 md:grid-cols-4 md:gap-0">
        {steps.map((step, index) => (
          <div key={step} className="relative">
            {index > 0 ? (
              <div className="absolute left-[-50%] top-6 hidden h-px w-full bg-[#d8d6cc] md:block" />
            ) : null}
            <div className="relative z-10 flex items-center gap-3 md:flex-col md:items-start">
              <div
                className={cn(
                  'grid size-12 place-items-center border font-mono text-[13px]',
                  tone === 'phala'
                    ? 'border-[#7aaa00] bg-primary text-[#070908]'
                    : 'border-[#d8d6cc] bg-white text-[#686b63]',
                )}
              >
                {String(index + 1).padStart(2, '0')}
              </div>
              <p className="font-mono text-[13px] leading-tight text-[#5c6059]">
                {step}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SignalBoardSection({
  data,
  translateSource,
}: {
  data: ComparisonData
  translateSource: (fallback: string) => string
}) {
  const signals = selectSignalFeatures(data.features)

  return (
    <CompareSection id="comparison" className="py-12 md:py-16">
      <CompareContainer>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="compare-label text-[#686b63]">
              {translateSource('Signal board')}
            </p>
            <h2 className="compare-section-title mt-4 text-[#202320]">
              {translateSource('Four things to scan.')}
            </h2>
          </div>
          <Link
            href="#sources"
            className="inline-flex items-center gap-2 font-mono text-[13px] text-[#686b63] hover:text-[#101310]"
          >
            {translateSource('official sources')}
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="mt-9 grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] md:grid-cols-2 xl:grid-cols-4">
          {signals.map((feature) => (
            <SignalCard
              key={feature.feature}
              feature={feature}
              competitorName={data.competitor.name}
              translateSource={translateSource}
            />
          ))}
        </div>
      </CompareContainer>
    </CompareSection>
  )
}

function SignalCard({
  feature,
  competitorName,
  translateSource,
}: {
  feature: ComparisonFeature
  competitorName: string
  translateSource: (fallback: string) => string
}) {
  return (
    <div className="bg-white p-5">
      <p className="compare-label text-[#686b63]">
        {translateSource(feature.feature)}
      </p>
      <div className="mt-6 space-y-5">
        <SignalMeter
          label="Phala"
          status={feature.phala}
          value={shortenSignal(translateSource(feature.phalaText))}
        />
        <SignalMeter
          label={competitorName}
          status={feature.competitor}
          value={shortenSignal(translateSource(feature.competitorText))}
        />
      </div>
    </div>
  )
}

function SignalMeter({
  label,
  status,
  value,
}: {
  label: string
  status: ComparisonStatus
  value: string
}) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <span className="truncate text-[15px] text-[#202320]">{label}</span>
        <StatusIcon status={status} />
      </div>
      <div className="mt-2 h-2 bg-[#f7f8f3]">
        <div
          className={cn(
            'h-full',
            status === 'good' && 'bg-primary',
            status === 'partial' && 'bg-[#aabbff]',
            status === 'bad' && 'bg-[#dc2626]',
          )}
          style={{ width: `${statusWidth(status)}%` }}
        />
      </div>
      <p className="mt-2 text-[13px] leading-5 text-[#686b63]">{value}</p>
    </div>
  )
}

function PositioningSection({ data }: { data: ComparisonData }) {
  return (
    <CompareSection>
      <CompareContainer>
        <div className="grid gap-10 lg:grid-cols-[.52fr_1fr] lg:items-start">
          <div>
            <p className="compare-label text-[#686b63]">Plain English</p>
            <h2 className="compare-section-title mt-4 text-[#202320]">
              Two products with different centers of gravity.
            </h2>
          </div>
          <div className="grid gap-px border border-[#d8d6cc] bg-[#d8d6cc]">
            <ExplainerPanel
              icon={<Cpu className="size-5" />}
              label="Phala"
              title={data.sections.whatIsPhala.title}
              copy={data.sections.whatIsPhala.content}
            />
            <ExplainerPanel
              icon={<Network className="size-5" />}
              label="Alternative"
              title={data.sections.whatIsCompetitor.title}
              copy={data.sections.whatIsCompetitor.content}
            />
          </div>
        </div>
      </CompareContainer>
    </CompareSection>
  )
}

function MatrixSection({
  data,
  translateSource,
}: {
  data: ComparisonData
  translateSource: (fallback: string) => string
}) {
  return (
    <CompareSection id="comparison" className="bg-white">
      <CompareContainer>
        <SectionHeading
          label={translateSource('Feature matrix')}
          title={translateSource('Where each platform is strong.')}
          copy={translateSource(
            "This matrix keeps the comparison concrete: Phala's open proof model and AI deployment path versus the provider's native cloud posture.",
          )}
        />

        <div className="mt-10 grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] md:hidden">
          {data.features.map((feature) => (
            <MobileFeatureCard
              key={feature.feature}
              feature={feature}
              competitorName={data.competitor.name}
              translateSource={translateSource}
            />
          ))}
        </div>

        <div className="mt-10 hidden overflow-x-auto border border-[#d8d6cc] md:block">
          <div style={{ minWidth: 860 }}>
            <div className="grid grid-cols-[1.08fr_1fr_1fr] bg-[#101310] text-white">
              <HeaderCell>{translateSource('Capability')}</HeaderCell>
              <HeaderCell
                icon={<ShieldCheck className="size-5 text-[#c5ff2e]" />}
              >
                Phala Cloud
              </HeaderCell>
              <HeaderCell>{translateSource(data.competitor.name)}</HeaderCell>
            </div>
            {data.features.map((feature) => (
              <FeatureRow
                key={feature.feature}
                feature={feature}
                translateSource={translateSource}
              />
            ))}
          </div>
        </div>
      </CompareContainer>
    </CompareSection>
  )
}

function MobileFeatureCard({
  feature,
  competitorName,
  translateSource,
}: {
  feature: ComparisonFeature
  competitorName: string
  translateSource: (fallback: string) => string
}) {
  return (
    <div className="bg-white p-5">
      <h3 className="text-[22px] leading-tight text-[#202320]">
        {translateSource(feature.feature)}
      </h3>
      <div className="mt-5 grid gap-4">
        <MobileStatusLine
          label="Phala Cloud"
          status={feature.phala}
          value={translateSource(feature.phalaText)}
        />
        <MobileStatusLine
          label={translateSource(competitorName)}
          status={feature.competitor}
          value={translateSource(feature.competitorText)}
        />
      </div>
    </div>
  )
}

function MobileStatusLine({
  label,
  status,
  value,
}: {
  label: string
  status: ComparisonStatus
  value: string
}) {
  return (
    <div className="grid grid-cols-[112px_1fr] gap-4 border border-[#d8d6cc] p-4">
      <div>
        <p className="compare-label text-[#686b63]">{label}</p>
      </div>
      <div className="flex items-start gap-3">
        <StatusIcon status={status} />
        <p className="text-[15px] leading-6 text-[#5c6059]">{value}</p>
      </div>
    </div>
  )
}

function FeatureRow({
  feature,
  translateSource,
}: {
  feature: ComparisonFeature
  translateSource: (fallback: string) => string
}) {
  return (
    <div className="grid grid-cols-[1.08fr_1fr_1fr] border-[#d8d6cc] border-t bg-[#d8d6cc]">
      <div className="bg-white p-5">
        <p className="text-[18px] leading-tight text-[#202320]">
          {translateSource(feature.feature)}
        </p>
      </div>
      <StatusCell status={feature.phala}>
        {translateSource(feature.phalaText)}
      </StatusCell>
      <StatusCell status={feature.competitor}>
        {translateSource(feature.competitorText)}
      </StatusCell>
    </div>
  )
}

function HeaderCell({
  children,
  icon,
}: {
  children: ReactNode
  icon?: ReactNode
}) {
  return (
    <div className="flex min-h-20 items-end gap-3 border-white/10 border-r p-5 last:border-r-0">
      {icon}
      <p className="text-[18px] leading-tight">{children}</p>
    </div>
  )
}

function StatusCell({
  status,
  children,
}: {
  status: ComparisonStatus
  children: ReactNode
}) {
  return (
    <div className="flex items-start gap-3 border-[#d8d6cc] border-l bg-white p-5">
      <StatusIcon status={status} />
      <p className="text-[15px] leading-6 text-[#5c6059]">{children}</p>
    </div>
  )
}

function StatusIcon({ status }: { status: ComparisonStatus }) {
  if (status === 'good') {
    return <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#7aaa00]" />
  }
  if (status === 'partial') {
    return <AlertCircle className="mt-0.5 size-5 shrink-0 text-[#7aaa00]" />
  }
  return <CircleMinus className="mt-0.5 size-5 shrink-0 text-[#dc2626]" />
}

function ExplainerPanel({
  icon,
  label,
  title,
  copy,
}: {
  icon: ReactNode
  label: string
  title: string
  copy: string
}) {
  return (
    <div className="bg-white p-6 md:p-8">
      <div className="flex items-center gap-3 text-[#686b63]">
        {icon}
        <p className="compare-label">{label}</p>
      </div>
      <h2 className="compare-section-title mt-5 max-w-2xl text-[#202320]">
        {title}
      </h2>
      <p className="mt-6 max-w-2xl text-[17px] leading-7 text-[#5c6059]">
        {copy}
      </p>
    </div>
  )
}

function DifferentiatorsSection({ data }: { data: ComparisonData }) {
  const [lead, ...rest] = data.sections.differentiators.content

  return (
    <CompareSection className="bg-[#101310] text-white">
      <CompareContainer>
        <SectionHeading
          label="Differentiators"
          title={data.sections.differentiators.title}
          copy="The biggest differences are not only feature checkboxes. They are the trust model, audit surface, and how much operational control the buyer keeps."
          invert
        />
        <div className="mt-10 grid gap-px border border-white/14 bg-white/14 lg:grid-cols-[1.15fr_.85fr]">
          {lead ? (
            <div className="relative overflow-hidden bg-[#101310] p-7 md:p-10">
              <div className="absolute inset-x-0 top-0 h-1 bg-primary" />
              <p className="compare-label text-[#c5ff2e]">Most important</p>
              <h3 className="mt-6 max-w-2xl text-balance text-[42px] leading-[1] text-white md:text-[58px]">
                {lead.title}
              </h3>
              <p className="mt-7 max-w-2xl text-[18px] leading-8 text-white/68">
                {lead.description}
              </p>
            </div>
          ) : null}
          <div className="grid gap-px bg-white/14">
            {rest.map((item, index) => (
              <div key={item.title} className="bg-[#101310] p-6 md:p-8">
                <p className="compare-label text-white/45">
                  {String(index + 2).padStart(2, '0')}
                </p>
                <h3 className="mt-4 text-[26px] leading-[1.05] text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-[16px] leading-7 text-white/66">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </CompareContainer>
    </CompareSection>
  )
}

function DecisionSection({ data }: { data: ComparisonData }) {
  return (
    <CompareSection>
      <CompareContainer>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(360px,.75fr)]">
          <div>
            <p className="compare-label text-[#686b63]">Decision guide</p>
            <h2 className="compare-section-title mt-4 text-[#202320]">
              {data.sections.howToChoose.title}
            </h2>
            <div className="mt-8 grid gap-px border border-[#d8d6cc] bg-[#d8d6cc]">
              {data.sections.howToChoose.content.map((item, index) => (
                <div
                  key={item}
                  className="grid gap-4 bg-white p-5 sm:grid-cols-[56px_1fr]"
                >
                  <span className="font-mono text-[18px] text-[#7aaa00]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="text-[17px] leading-7 text-[#5c6059]">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#d8d6cc] bg-white p-6 md:p-7">
            <div className="flex items-center gap-3 text-[#686b63]">
              <LockKeyhole className="size-5" />
              <p className="compare-label">Pricing posture</p>
            </div>
            <h3 className="mt-5 text-[30px] leading-[1.05] text-[#202320]">
              {data.sections.pricing.title}
            </h3>
            <div className="mt-7 space-y-6">
              <PriceBlock title="Phala Cloud" highlight>
                {data.sections.pricing.phalaContent}
              </PriceBlock>
              <PriceBlock title={data.competitor.name}>
                {data.sections.pricing.competitorContent}
              </PriceBlock>
            </div>
            {data.sections.whyChoose ? (
              <div className="mt-8 border-[#d8d6cc] border-t pt-6">
                <p className="compare-label text-[#686b63]">
                  {data.sections.whyChoose.title}
                </p>
                <div className="mt-4 space-y-3">
                  {data.sections.whyChoose.content.map((item) => (
                    <div key={item} className="flex gap-3">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#7aaa00]" />
                      <p className="text-[15px] leading-6 text-[#5c6059]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </CompareContainer>
    </CompareSection>
  )
}

function PriceBlock({
  title,
  children,
  highlight = false,
}: {
  title: string
  children: ReactNode
  highlight?: boolean
}) {
  return (
    <div
      className={cn(
        'border p-4',
        highlight ? 'border-[#c5ff2e] bg-[#f7f8f3]' : 'border-[#d8d6cc]',
      )}
    >
      <p className="text-[20px] leading-tight text-[#202320]">{title}</p>
      <p className="mt-3 text-[15px] leading-6 text-[#5c6059]">{children}</p>
    </div>
  )
}

function SourcesSection({
  data,
  translateSource,
}: {
  data: ComparisonData
  translateSource: (fallback: string) => string
}) {
  const sourceNotes = data.sections.sourceNotes

  if (!sourceNotes?.length) {
    return null
  }

  return (
    <CompareSection id="sources" className="bg-white py-10 md:py-12">
      <CompareContainer>
        <div className="grid gap-6 lg:grid-cols-[.5fr_1fr]">
          <div>
            <p className="compare-label text-[#686b63]">
              {translateSource('Source notes')}
            </p>
            <h2 className="mt-3 text-[28px] leading-[1.05] text-[#202320]">
              {translateSource('Official docs only.')}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {sourceNotes.map((source) => (
              <a
                key={source.href}
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                title={translateSource(source.description)}
                className="group inline-flex items-center gap-2 border border-[#d8d6cc] bg-[#f7f8f3] px-3 py-2 font-mono text-[12px] text-[#5c6059] transition hover:border-[#101310]"
              >
                {translateSource(source.title)}
                <ExternalLink className="size-3.5 text-[#686b63] transition group-hover:text-[#7aaa00]" />
              </a>
            ))}
          </div>
        </div>
      </CompareContainer>
    </CompareSection>
  )
}

function MoreComparisons({
  comparisons,
  translateSource,
}: {
  comparisons: typeof allComparisons
  translateSource: (fallback: string) => string
}) {
  if (!comparisons.length) {
    return null
  }

  return (
    <CompareSection className="py-8 md:py-10">
      <CompareContainer>
        <div className="grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] md:grid-cols-2">
          {comparisons.map((comparison) => (
            <Link
              key={comparison.slug}
              href={comparison.url}
              className="group grid min-h-[180px] bg-white transition hover:bg-[#f7f8f3] sm:grid-cols-[180px_1fr]"
            >
              <div className="relative min-h-[160px] overflow-hidden border-[#d8d6cc] border-b bg-[#f7f8f3] sm:border-r sm:border-b-0">
                <div className="compare-grid absolute inset-0 opacity-80" />
                <DotMatrixLogoMorph
                  competitorKey={comparison.logoKey as CompetitorLogoKey}
                  compact
                />
              </div>
              <div className="flex min-w-0 flex-col justify-center p-5">
                <p className="compare-label text-[#686b63]">
                  {translateSource(comparison.label)}
                </p>
                <h3 className="mt-2 flex items-center justify-between gap-4 text-[22px] leading-[1.08] text-[#202320]">
                  {translateCompareHeading(comparison.heading, translateSource)}
                  <ArrowRight className="size-5 shrink-0 transition group-hover:translate-x-1" />
                </h3>
                <p className="mt-3 line-clamp-2 text-[14px] leading-6 text-[#5c6059]">
                  {translateSource(comparison.description)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </CompareContainer>
    </CompareSection>
  )
}

function translateCompareHeading(
  heading: string,
  translateSource: (fallback: string) => string,
) {
  const translated = translateSource(heading)
  if (translated !== heading) {
    return translated
  }

  if (heading.startsWith('Phala vs ')) {
    const withoutBrand = heading.replace(/^Phala /, '')
    const translatedRemainder = translateSource(withoutBrand)
    if (translatedRemainder !== withoutBrand) {
      return `Phala ${translatedRemainder}`
    }
  }

  return heading
}

function CompareSection({
  children,
  className,
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <section
      id={id}
      className={cn('border-[#d8d6cc] border-b py-16 md:py-20', className)}
    >
      {children}
    </section>
  )
}

function CompareContainer({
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

function SectionHeading({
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
            'compare-label',
            invert ? 'text-white/55' : 'text-[#686b63]',
          )}
        >
          {label}
        </p>
        <h2
          className={cn(
            'compare-section-title mt-4',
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

function ActionLink({
  href,
  children,
  variant = 'primary',
  external,
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'outline' | 'ghost'
  external?: boolean
}) {
  return (
    <Link
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(
        'inline-flex h-11 items-center justify-center gap-2 border px-4 text-[15px] leading-none transition',
        variant === 'primary' &&
          'border-[#c5ff2e] bg-primary text-[#070908] hover:bg-primary',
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

function possessiveName(name: string) {
  return name.endsWith('s') ? `${name}'` : `${name}'s`
}

function selectSignalFeatures(features: ComparisonFeature[]) {
  const preferred = [
    ['Open Source'],
    ['GPU TEE Support'],
    ['Decentralized Trust', 'Decentralized Governance'],
    ['Multi-Cloud Support', 'Public Verifiability', 'Public Auditability'],
  ]

  return preferred
    .map((names) => features.find((feature) => names.includes(feature.feature)))
    .filter((feature): feature is ComparisonFeature => Boolean(feature))
}

function statusWidth(status: ComparisonStatus) {
  if (status === 'good') return 100
  if (status === 'partial') return 58
  return 18
}

function shortenSignal(value: string) {
  return value.length > 34 ? `${value.slice(0, 31)}...` : value
}

function summarizeChoice(value: string) {
  return value
    .replace(/^Choose Phala Cloud if you /, 'Use Phala when you ')
    .replace(/^Choose .* if you're /, "Use it when you're ")
    .replace(/^Choose .* if you /, 'Use it when you ')
}

function CompareStyles() {
  return (
    <style>{`
      .compare-v3 {
        font-family: var(--compare-body);
        font-weight: 400;
        line-height: 1.4;
        overflow-x: hidden;
      }

      .compare-v3 * {
        min-width: 0;
      }

      .compare-v3 h1,
      .compare-v3 h2,
      .compare-v3 .font-display {
        font-family: var(--compare-heading);
        font-weight: 400;
        letter-spacing: 0;
      }

      .compare-v3 h3,
      .compare-v3 p,
      .compare-v3 a,
      .compare-v3 button,
      .compare-v3 span {
        font-family: var(--compare-ui);
        font-weight: 400;
        overflow-wrap: break-word;
      }

      .compare-v3 a,
      .compare-v3 button {
        font-weight: 500;
        border-radius: 4px;
      }

      .compare-v3 .compare-hero-title,
      .compare-v3 .compare-section-title {
        font-family: var(--compare-heading);
        font-weight: 400;
        letter-spacing: 0;
      }

      .compare-v3 .compare-section-title {
        font-size: clamp(30px, 2.8vw, 46px);
        line-height: 1.08;
      }

      .compare-v3 .compare-label {
        font-family: var(--compare-mono);
        font-size: 13px;
        line-height: 1.2;
        letter-spacing: 0;
      }

      .compare-v3 .font-mono,
      .compare-v3 code,
      .compare-v3 pre {
        font-family: var(--compare-mono);
        font-weight: 400;
      }

      .compare-v3 .compare-grid {
        background-image:
          linear-gradient(rgba(16, 19, 16, .08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(16, 19, 16, .08) 1px, transparent 1px);
        background-size: 28px 28px;
        background-color: #f7f8f3;
      }

      @media (max-width: 639px) {
        .compare-v3 .compare-hero-title {
          font-size: 34px;
        }

        .compare-v3 .compare-section-title {
          font-size: 30px;
          line-height: 1.08;
        }
      }
    `}</style>
  )
}
