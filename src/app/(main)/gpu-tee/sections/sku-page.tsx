import {
  Cloud,
  Gauge,
  type LucideIcon,
  Maximize2,
  MemoryStick,
  ShieldCheck,
  Waves,
  Workflow,
  Zap,
} from 'lucide-react'
import Link from 'next/link'

import { InlineAgentPromptButton } from '@/components/product/marketing'
import { getRequestLocale, getSourceT } from '@/i18n/server'
import { GPU_VLLM_PROMPT } from '@/lib/skills'
import { SkuPerformanceComparisonSection } from './comparison'
import { gpuSkus, instanceTypes, skuBuyerRows, skuProfiles } from './data'
import { PROOF_PATH_FEATURES } from './proof-path'

// Maps the static labels from data.ts onto lucide glyphs so the benefit cards
// in SkuDetailSection (dark) and SkuTechnicalSection (light) carry an icon
// without changing the card layout. New labels in data.ts default to no icon.
const ROW_ICONS: Record<string, LucideIcon> = {
  Capacity: Gauge,
  'Cloud path': Cloud,
  'TEE readiness': ShieldCheck,
  'Buying motion': Workflow,
  Memory: MemoryStick,
  Performance: Zap,
  Bandwidth: Waves,
  Scale: Maximize2,
  'TEE layer': ShieldCheck,
}
import {
  ActionLink,
  ChipImage,
  cloudHref,
  GpuChipProofRail,
  GpuContainer,
  GpuPageShell,
  GpuSection,
  SectionHeading,
} from './shared'

type GpuSku = (typeof gpuSkus)[number]

const skuCopy: Record<
  GpuSku['id'],
  { title: string; subtitle: string; seoLine: string }
> = {
  h100: {
    title: 'H100 trial machines for private AI.',
    subtitle:
      'Proven H100 capacity for confidential inference, fine-tuning, and GPU tools inside a CVM.',
    seoLine:
      'H100 TEE capacity with 80GB HBM3 memory, Intel TDX runtime, NVIDIA confidential computing, and dual attestation.',
  },
  h200: {
    title: 'H200 slots for private models.',
    subtitle:
      'High-memory H200 capacity for larger LLM serving, tuning, and protected batch jobs.',
    seoLine:
      'H200 TEE capacity with 141GB HBM3e memory, confidential GPU mode, CVM runtime, and TEE operations.',
  },
  b300: {
    title: 'B300 for confidential AI.',
    subtitle:
      'Blackwell Ultra capacity for frontier inference and enterprise GPU clusters that need proof.',
    seoLine:
      'B300 TEE capacity with 288GB HBM3e memory, Blackwell Ultra performance, protected GPU memory, and attestable execution.',
  },
}

export async function GpuSkuPage({ skuId }: { skuId: GpuSku['id'] }) {
  const sku = gpuSkus.find((item) => item.id === skuId)

  if (!sku) {
    return null
  }

  const copy = skuCopy[sku.id]
  const locale = await getRequestLocale()
  const translateSource = getSourceT(locale)
  const otherSkus = gpuSkus.filter((item) => item.id !== sku.id)

  return (
    <GpuPageShell>
      <SkuHero
        sku={sku}
        title={translateSource(copy.title)}
        subtitle={translateSource(copy.subtitle)}
        seoLine={translateSource(copy.seoLine)}
        translateSource={translateSource}
      />
      <SkuDetailSection sku={sku} translateSource={translateSource} />
      <SkuTechnicalSection sku={sku} translateSource={translateSource} />
      <SkuPerformanceComparisonSection skuId={sku.id} />
      <SkuInstanceSection sku={sku} translateSource={translateSource} />
      <SkuProofSection sku={sku} translateSource={translateSource} />
      <RelatedSkuSection skus={otherSkus} translateSource={translateSource} />
    </GpuPageShell>
  )
}

function SkuHero({
  sku,
  title,
  subtitle,
  seoLine,
  translateSource,
}: {
  sku: GpuSku
  title: string
  subtitle: string
  seoLine: string
  translateSource: (fallback: string) => string
}) {
  return (
    <GpuSection className="pt-8 pb-12 md:pt-10 md:pb-16">
      <GpuContainer>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-10">
          <div>
            <p className="gpu-label text-[#686b63]">
              NVIDIA {sku.shortName} GPU TEE
            </p>
            <h1 className="gpu-hero-title mt-5 max-w-[680px] text-balance text-[36px] leading-[1] text-[#202320] sm:text-[56px] lg:text-[62px]">
              {title}
            </h1>
            <p className="mt-5 max-w-[600px] text-balance text-[20px] leading-[1.18] text-[#202320] sm:text-[23px]">
              {subtitle}
            </p>
            <p className="mt-4 max-w-[600px] text-base leading-6 text-[#5c6059]">
              {seoLine}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ActionLink href={cloudHref} external>
                {translateSource('Trial now')}
              </ActionLink>
              <InlineAgentPromptButton prompt={GPU_VLLM_PROMPT} />
              <ActionLink href="/contact" variant="outline">
                {translateSource('Quote price')}
              </ActionLink>
            </div>
          </div>

          <div className="border border-[#d8d6cc] bg-white shadow-none">
            <div className="gpu-grid flex min-h-[460px] flex-col justify-between bg-[#f7f8f3] p-5">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="gpu-label text-[#686b63]">
                    {translateSource('Capacity cell')}
                  </p>
                  <span className="bg-primary px-3 py-2 font-mono text-[12px] text-[#070908]">
                    {translateSource(sku.availability)}
                  </span>
                </div>
                <GpuChipProofRail
                  className="mt-5"
                  chips={[
                    sku.shortName,
                    sku.memory,
                    'TEE proof',
                  ].map((label, index) => ({
                    id: `${sku.id}-${index}`,
                    src: sku.chip,
                    alt: `${sku.name} chip`,
                    label: translateSource(label),
                  }))}
                  copy={translateSource(
                    'This GPU moves through the same verifiable GPU proof path.',
                  )}
                />
              </div>
              <div className="grid gap-px bg-[#d8d6cc] sm:grid-cols-4">
                <SpecCell
                  label={translateSource('Memory')}
                  value={translateSource(sku.memory)}
                />
                <SpecCell
                  label={translateSource('Bandwidth')}
                  value={translateSource(sku.bandwidth)}
                />
                <SpecCell
                  label={translateSource('Region')}
                  value={translateSource(sku.region)}
                />
                <SpecCell
                  label={translateSource('Scale')}
                  value={translateSource(sku.cluster)}
                />
              </div>
            </div>
          </div>
        </div>
      </GpuContainer>
    </GpuSection>
  )
}

function SkuDetailSection({
  sku,
  translateSource,
}: {
  sku: GpuSku
  translateSource: (fallback: string) => string
}) {
  return (
    <GpuSection className="bg-[#f7f8f3]">
      <GpuContainer>
        <SectionHeading
          label={translateSource('GPU buyer details')}
          title={translateSource('More than a GPU quote.')}
          copy={translateSource(
            'GPU sellers usually stop at price and availability. This page makes the extra TEE requirements visible: runtime boundary, confidential GPU mode, attestation, and operations.',
          )}
        />

        <div className="mt-10 grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)]">
          <div className="bg-white p-6">
            <p className="gpu-label text-[#686b63]">
              {translateSource('Best fit')}
            </p>
            <h3 className="mt-6 text-[26px] leading-[1.08] text-[#202320]">
              {translateSource('GPU workload shape')}
            </h3>
            <div className="mt-8 grid gap-px bg-[#d8d6cc]">
              {sku.bestFor.map((item, index) => (
                <div
                  key={item}
                  className="grid grid-cols-[44px_1fr] items-center gap-4 bg-[#fbfcf8] p-4"
                >
                  <span className="font-mono text-[12px] text-[#686b63]">
                    0{index + 1}
                  </span>
                  <span className="text-[18px] text-[#101310]">
                    {translateSource(item)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-px bg-[#d8d6cc] sm:grid-cols-3">
              <SpecCell
                label={translateSource('Access')}
                value={translateSource(sku.access)}
              />
              <SpecCell
                label={translateSource('Commitment')}
                value={translateSource(sku.commitment)}
              />
              <SpecCell
                label={translateSource('Enterprise')}
                value={translateSource(sku.enterprise)}
              />
            </div>
          </div>

          <div className="bg-[#070908] p-6 text-white">
            <p className="gpu-label text-white/45">
              {translateSource('TEE readiness checklist')}
            </p>
            <div className="mt-8 grid gap-px bg-white/15 md:grid-cols-2">
              {skuBuyerRows.map(([title, copy], index) => {
                const Icon = ROW_ICONS[title]
                return (
                  <div
                    key={title}
                    className="flex min-h-[170px] flex-col bg-[#101310] p-5"
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[12px] text-white/42">
                        0{index + 1}
                      </p>
                      {Icon && <Icon className="size-5 text-white/55" />}
                    </div>
                    <p className="mt-5 text-[20px] leading-tight text-white">
                      {translateSource(title)}
                    </p>
                    <p className="mt-auto pt-6 text-[15px] leading-6 text-white/62">
                      {translateSource(copy)}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </GpuContainer>
    </GpuSection>
  )
}

function SkuTechnicalSection({
  sku,
  translateSource,
}: {
  sku: GpuSku
  translateSource: (fallback: string) => string
}) {
  const profile = skuProfiles[sku.id]

  return (
    <GpuSection className="bg-[#f7f8f3]">
      <GpuContainer>
        <div className="grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)]">
          <div className="bg-[#d5dbf8] p-6 md:p-8">
            <p className="gpu-label text-[#686b63]">
              {translateSource('GPU technical profile')}
            </p>
            <h2 className="gpu-section-title mt-5 max-w-xl text-[#202320]">
              {translateSource(profile.headline)}
            </h2>
            <p className="mt-6 max-w-xl text-[18px] leading-7 text-[#5c6059]">
              {translateSource(profile.copy)}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ActionLink href="#pricing" variant="dark">
                {translateSource('See buying paths')}
              </ActionLink>
              <ActionLink href="/contact" variant="outline">
                {translateSource('Ask for cluster fit')}
              </ActionLink>
            </div>
          </div>

          <div className="grid gap-px bg-[#d8d6cc] md:grid-cols-2">
            {profile.rows.map(([label, value]) => {
              const Icon = ROW_ICONS[label]
              return (
                <div key={label} className="min-h-48 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <p className="gpu-label text-[#686b63]">
                      {translateSource(label)}
                    </p>
                    {Icon && (
                      <Icon className="size-5 text-[#686b63]" />
                    )}
                  </div>
                  <p className="mt-8 text-[22px] leading-[1.14] text-[#202320]">
                    {translateSource(value)}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </GpuContainer>
    </GpuSection>
  )
}

function SkuInstanceSection({
  sku,
  translateSource,
}: {
  sku: GpuSku
  translateSource: (fallback: string) => string
}) {
  return (
    <GpuSection id="pricing" className="bg-[#f7f8f3]">
      <GpuContainer>
        <SectionHeading
          label={translateSource('GPU buying paths')}
          title={translateSource('Pick the buying path for the job.')}
          copy={translateSource(
            'Trial a single machine, quote a reserved slot, or move into a dedicated cluster when the workload becomes production infrastructure.',
          )}
        />
        <div className="mt-10 grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] lg:grid-cols-3">
          {instanceTypes.map((item, index) => (
            <div
              key={item.label}
              className="flex min-h-[300px] flex-col bg-white p-6"
            >
              <p className="font-mono text-[12px] text-[#686b63]">
                0{index + 1} / {translateSource(item.label)}
              </p>
              <h3 className="gpu-display mt-7 text-[26px] leading-[1.08] text-[#202320]">
                {item.label === 'On-demand'
                  ? translateSource('Trial a confidential GPU in 24 hours.')
                  : translateSource(item.title)}
              </h3>
              <p className="mt-5 text-[16px] leading-6 text-[#5c6059]">
                {translateSource(item.copy)}
              </p>
              <div className="mt-auto pt-8">
                <ActionLink
                  href={item.label === 'Enterprise' ? '/contact' : cloudHref}
                  external={item.label !== 'Enterprise'}
                  variant={index === 1 ? 'dark' : 'primary'}
                >
                  {translateSource(item.cta)}
                </ActionLink>
              </div>
            </div>
          ))}
        </div>
      </GpuContainer>
    </GpuSection>
  )
}

function SkuProofSection({
  sku,
  translateSource,
}: {
  sku: GpuSku
  translateSource: (fallback: string) => string
}) {
  return (
    <GpuSection dark>
      <GpuContainer>
        <SectionHeading
          label={translateSource('Proof path')}
          title={translateSource(
            'This GPU is useful because it is verifiable.',
          )}
          copy={translateSource(
            'The GPU is not sold as raw hardware. It is delivered through a confidential VM path with GPU confidential computing and dual attestation built in.',
          )}
          invert
        />

        <div className="mt-12 grid gap-12 md:gap-14">
          {PROOF_PATH_FEATURES.map(({ label, title, body, Anime }, index) => {
            const reverse = index % 2 === 1
            return (
              <div
                key={title}
                className="grid items-center gap-8 lg:gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
              >
                <div className={reverse ? 'lg:order-2' : ''}>
                  <Anime className="border-white/15 bg-[#101310] text-primary" />
                </div>
                <div className={reverse ? 'lg:order-1' : ''}>
                  <p className="gpu-label text-white/45">{label}</p>
                  <h3 className="mt-5 text-[28px] font-medium leading-[1.1] text-white md:text-[34px]">
                    {translateSource(title)}
                  </h3>
                  <p className="mt-5 text-[16px] leading-7 text-white/65">
                    {translateSource(body)}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </GpuContainer>
    </GpuSection>
  )
}

function RelatedSkuSection({
  skus,
  translateSource,
}: {
  skus: GpuSku[]
  translateSource: (fallback: string) => string
}) {
  return (
    <GpuSection>
      <GpuContainer>
        <SectionHeading
          label={translateSource('Other confidential GPUs')}
          title={translateSource('Compare the next capacity path.')}
          copy={translateSource(
            'Use the same marketplace model across H100, H200, and B300: capacity, price, region, and proof state stay visible.',
          )}
        />
        <div className="mt-10 grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] md:grid-cols-2">
          {skus.map((sku) => (
            <Link
              key={sku.id}
              href={sku.href}
              className="group bg-white p-6 transition hover:bg-[#f4ffd8]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="gpu-label text-[#686b63]">
                    {translateSource(sku.availability)}
                  </p>
                  <h3 className="gpu-display mt-5 text-[26px] leading-[1.08] text-[#202320]">
                    {sku.name}
                  </h3>
                </div>
                <ChipImage
                  src={sku.chip}
                  alt={`${sku.name} chip`}
                  className="w-24 transition group-hover:-translate-y-1"
                />
              </div>
              <p className="mt-6 text-[16px] leading-6 text-[#5c6059]">
                {translateSource(sku.note)}
              </p>
              <div className="mt-6 flex items-center justify-between border-[#d8d6cc] border-t pt-5">
                <span className="text-[18px]">{sku.onDemand}/GPU/hr</span>
                <span className="font-mono text-[12px] text-[#7aaa00]">
                  {translateSource('view details')}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </GpuContainer>
    </GpuSection>
  )
}

function SpecCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white p-4">
      <p className="font-mono text-[11px] text-[#686b63]">{label}</p>
      <p className="mt-2 text-[16px] leading-tight text-[#101310]">{value}</p>
    </div>
  )
}
