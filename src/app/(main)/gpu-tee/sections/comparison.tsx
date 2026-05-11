'use client'

import { ShieldCheck } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'

import { CvmIcon } from '@/components/icons/cvm'
import { GpuTeeIcon } from '@/components/icons/gpu-tee'
import { useSourceT } from '@/i18n/client'
import { gpuSkus } from './data'
import { ChipImage, GpuContainer, GpuSection } from './shared'

// Icons for the marketplace mockup's verified-pills block — matches the
// proof-path concepts (CVM runtime / GPU CC / Dual attestation).
const VERIFIED_PILL_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  'CVM runtime': CvmIcon,
  'GPU CC mode': GpuTeeIcon,
  'Dual attestation': ShieldCheck,
}

type GpuSku = (typeof gpuSkus)[number]
type GpuSkuId = GpuSku['id']

const metricRows = [
  {
    label: 'LLM inference',
    caption: 'relative index',
    values: { h100: 1, h200: 1.9, b300: 3.2 },
    format: (value: number) => `${value}x`,
  },
  {
    label: 'GPU memory',
    caption: 'model + KV cache',
    values: { h100: 80, h200: 141, b300: 288 },
    format: (value: number) => `${value}GB`,
  },
  {
    label: 'Memory bandwidth',
    caption: 'feed batches',
    values: { h100: 3.35, h200: 4.8, b300: 8 },
    format: (value: number) => `${value}TB/s`,
  },
] as const

const skuColor: Record<GpuSkuId, string> = {
  h100: '#d5dbf8',
  h200: '#8b9fe0',
  b300: '#111510',
}

const comparisonCopy = {
  marketplace: {
    label: 'GPU comparison',
    title: 'H100 vs H200 vs B300',
    intro:
      'Compare the capacity shape before the quote. H100 is the fast trial path, H200 adds memory headroom, and B300 is the Blackwell Ultra path for frontier inference and dedicated clusters.',
    second:
      'Exact throughput depends on model, batch size, precision, and runtime. Phala quotes the GPU together with the confidential VM path, GPU CC readiness, and attestation operations.',
  },
  h100h200: {
    label: 'Performance comparison',
    title: 'NVIDIA H200 vs NVIDIA H100',
    intro:
      'H100 is the practical starting point for confidential GPU trials. H200 gives larger models and longer contexts more room before sharding.',
    second:
      'Use this comparison to decide whether the workload needs a short H100 validation window or reserved H200 high-memory capacity.',
  },
  h200b300: {
    label: 'Performance comparison',
    title: 'NVIDIA B300 vs NVIDIA H200',
    intro:
      'H200 is the high-memory Hopper path. B300 adds Blackwell Ultra capacity for larger batches, frontier inference, and enterprise clusters.',
    second:
      'Use this comparison when memory, bandwidth, and cluster planning matter as much as the hourly GPU quote.',
  },
} as const

export function GpuComparisonSection() {
  return (
    <GpuSection className="bg-white py-12 md:py-14">
      <GpuContainer>
        <ComparisonLayout
          skuIds={['h100', 'h200', 'b300']}
          copyKey="marketplace"
        />
        <MarketplaceGpuMockup />
      </GpuContainer>
    </GpuSection>
  )
}

export function SkuPerformanceComparisonSection({
  skuId,
}: {
  skuId: GpuSkuId
}) {
  const isB300 = skuId === 'b300'

  return (
    <GpuSection className="bg-white py-12 md:py-14">
      <GpuContainer>
        <ComparisonLayout
          skuIds={isB300 ? ['h200', 'b300'] : ['h100', 'h200']}
          copyKey={isB300 ? 'h200b300' : 'h100h200'}
        />
      </GpuContainer>
    </GpuSection>
  )
}

function ComparisonLayout({
  skuIds,
  copyKey,
}: {
  skuIds: GpuSkuId[]
  copyKey: keyof typeof comparisonCopy
}) {
  const copy = comparisonCopy[copyKey]
  const translateSource = useSourceT()

  return (
    <div className="grid items-center gap-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,.82fr)] lg:gap-14">
      <ComparisonChartCard skuIds={skuIds} />
      <div>
        <p className="gpu-label text-[#686b63]">
          {translateSource(copy.label)}
        </p>
        <h2 className="mt-4 max-w-[720px] text-balance font-display text-[36px] leading-[.98] text-[#2d3250] sm:text-[48px]">
          {translateSource(copy.title)}
        </h2>
        <p className="mt-6 max-w-[680px] text-[20px] leading-[1.25] text-[#2d3250]">
          {translateSource(copy.intro)}
        </p>
        <p className="mt-5 max-w-[680px] text-[18px] leading-[1.32] text-[#2d3250]">
          {translateSource(copy.second)}
        </p>
      </div>
    </div>
  )
}

function ComparisonChartCard({ skuIds }: { skuIds: GpuSkuId[] }) {
  const translateSource = useSourceT()
  const skus = skuIds
    .map((id) => gpuSkus.find((sku) => sku.id === id))
    .filter(Boolean) as GpuSku[]
  const cardRef = useRef<HTMLDivElement>(null)
  const [animationRun, setAnimationRun] = useState(0)

  useEffect(() => {
    const node = cardRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setAnimationRun((run) => run + 1)
        }
      },
      { threshold: 0.38 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={cardRef}
      className="border border-[#d5dbf8] bg-white p-6 shadow-none md:p-7"
    >
      <style>{`
        @keyframes gpuMetricGrow {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }
        .gpu-metric-bar {
          transform-origin: bottom;
        }
        .gpu-metric-bar[data-active="true"] {
          animation: gpuMetricGrow 980ms cubic-bezier(.18,.86,.28,1) both;
        }
      `}</style>
      <div className="flex items-start justify-between gap-6">
        <h3 className="gpu-display max-w-md text-[22px] leading-tight text-[#2d3250]">
          {translateSource('Performance metrics for private AI GPU planning')}
        </h3>
        <div className="hidden gap-3 sm:flex">
          {skus.map((sku) => (
            <div
              key={sku.id}
              className="flex items-center gap-2 font-mono text-[12px] text-[#5c6059]"
            >
              <span
                className="size-3"
                style={{ backgroundColor: skuColor[sku.id] }}
              />
              {sku.shortName}
            </div>
          ))}
        </div>
      </div>

      <div
        className="mt-6 grid min-h-[380px] gap-6 border-[#bfc8f0] border-y py-6"
        style={{
          gridTemplateColumns: `repeat(${metricRows.length}, minmax(0, 1fr))`,
        }}
      >
        {metricRows.map((metric) => {
          const max = Math.max(...skus.map((sku) => metric.values[sku.id]))

          return (
            <div
              key={metric.label}
              className="flex min-h-[305px] flex-col justify-between"
            >
              <div>
                <p className="text-center font-mono text-[12px] text-[#5c6059]">
                  {translateSource(metric.caption)}
                </p>
                <div
                  className="mt-4 grid h-[224px] items-end gap-2 border-[#bfc8f0] border-b"
                  style={{
                    gridTemplateColumns: `repeat(${skus.length}, minmax(0, 1fr))`,
                  }}
                >
                  {skus.map((sku, index) => {
                    const value = metric.values[sku.id]
                    const height = Math.max(48, (value / max) * 198)
                    const isB300 = sku.id === 'b300'

                    return (
                      <div
                        key={`${metric.label}-${sku.id}`}
                        className="flex h-full flex-col items-center justify-end"
                      >
                        <p className="mb-2 whitespace-nowrap font-mono text-[14px] text-[#2d3250]">
                          <AnimatedMetricValue
                            animationRun={animationRun}
                            value={value}
                            format={metric.format}
                            delay={index * 120}
                          />
                        </p>
                        <div
                          key={`${metric.label}-${sku.id}-${animationRun}`}
                          className={
                            isB300
                              ? 'gpu-metric-bar flex items-end justify-center border border-[#c5ff2e] pb-3'
                              : 'gpu-metric-bar flex items-end justify-center pb-3'
                          }
                          data-active={animationRun > 0}
                          style={
                            {
                              height,
                              width: '100%',
                              maxWidth: 78,
                              backgroundColor: skuColor[sku.id],
                              opacity: sku.id === 'h100' ? 0.88 : 1,
                              animationDelay: `${index * 90}ms`,
                            } as CSSProperties
                          }
                        >
                          <span
                            className={
                              sku.id === 'h100'
                                ? 'font-mono text-[12px] text-[#2d3250]'
                                : 'font-mono text-[12px] text-white'
                            }
                          >
                            {sku.shortName}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
              <p className="mt-3 text-center text-[15px] leading-tight text-[#5c6059]">
                {translateSource(metric.label)}
              </p>
            </div>
          )
        })}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {skus.map((sku) => (
          <div
            key={sku.id}
            className="flex items-center gap-3 border border-[#d5dbf8] bg-[#f7f8f3] p-3"
          >
            <ChipImage
              src={sku.chip}
              alt={`${sku.name} chip`}
              className="w-12"
            />
            <div>
              <p className="text-[16px] leading-tight text-[#2d3250]">
                {sku.name}
              </p>
              <p className="mt-1 font-mono text-[12px] text-[#5c6059]">
                {sku.memory}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MarketplaceGpuMockup() {
  const translateSource = useSourceT()

  return (
    <div className="mt-10 grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] lg:grid-cols-[.62fr_1.38fr]">
      <div className="bg-[#f7f8f3] p-6 md:p-8">
        <p className="gpu-label text-[#686b63]">
          {translateSource('GPU cloud mockup')}
        </p>
        <h3 className="gpu-section-title mt-4 max-w-lg text-[#202320]">
          {translateSource('Capacity lanes with proof state.')}
        </h3>
        <p className="mt-5 max-w-lg text-[17px] leading-7 text-[#5c6059]">
          {translateSource(
            'The marketplace view should make the buying motion obvious: trial, reserve, then scale into a dedicated cluster with TEE readiness attached.',
          )}
        </p>
      </div>

      <div className="gpu-grid bg-[#f0f2ff] p-5 md:p-6">
        <div className="grid gap-px border border-[#d8d6cc] bg-[#d8d6cc]">
          {gpuSkus.map((sku, index) => (
            <div
              key={sku.id}
              className="grid grid-cols-[72px_1fr_auto] items-center gap-4 bg-white p-4"
            >
              <ChipImage
                src={sku.chip}
                alt={`${sku.name} chip`}
                className="w-14"
              />
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="text-[22px] leading-tight text-[#202320]">
                    {sku.shortName}
                  </p>
                  <span className="font-mono text-[12px] text-[#686b63]">
                    {sku.memory}
                  </span>
                </div>
                <div className="mt-3 h-2 bg-[#d8d6cc]">
                  <div
                    className={
                      sku.id === 'b300'
                        ? 'h-full bg-[#070908]'
                        : 'h-full bg-primary'
                    }
                    style={{
                      width: `${index === 0 ? 42 : index === 1 ? 66 : 92}%`,
                    }}
                  />
                </div>
              </div>
              <div className="hidden min-w-28 border border-[#d8d6cc] bg-[#fbfcf8] p-3 text-right sm:block">
                <p className="font-mono text-[11px] text-[#686b63]">from</p>
                <p className="text-[18px] leading-tight text-[#202320]">
                  {sku.onDemand}/hr
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-px bg-[#d8d6cc] sm:grid-cols-3">
          {['CVM runtime', 'GPU CC mode', 'Dual attestation'].map((item) => {
            const Icon = VERIFIED_PILL_ICONS[item]
            return (
              <div key={item} className="bg-[#101310] p-4 text-white">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[12px] text-[#c5ff2e]">
                    {translateSource('verified')}
                  </p>
                  {Icon && <Icon className="size-5 text-white/55" />}
                </div>
                <p className="mt-2 text-[17px] leading-tight">
                  {translateSource(item)}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function AnimatedMetricValue({
  animationRun,
  value,
  format,
  delay = 0,
}: {
  animationRun: number
  value: number
  format: (value: number) => string
  delay?: number
}) {
  const [displayValue, setDisplayValue] = useState(value)

  useEffect(() => {
    if (animationRun === 0) {
      setDisplayValue(value)
      return
    }

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplayValue(value)
      return
    }

    let frame = 0
    let start: number | null = null
    const duration = 940
    const timeout = window.setTimeout(() => {
      const tick = (time: number) => {
        start ??= time
        const progress = Math.min((time - start) / duration, 1)
        const eased = 1 - (1 - progress) ** 3
        setDisplayValue(value * eased)

        if (progress < 1) {
          frame = window.requestAnimationFrame(tick)
        } else {
          setDisplayValue(value)
        }
      }

      frame = window.requestAnimationFrame(tick)
    }, delay)

    return () => {
      window.clearTimeout(timeout)
      window.cancelAnimationFrame(frame)
    }
  }, [animationRun, delay, value])

  const rounded =
    value % 1 === 0 ? Math.round(displayValue) : Number(displayValue.toFixed(2))

  return <>{format(rounded)}</>
}
