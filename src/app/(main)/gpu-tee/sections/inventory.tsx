import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Globe,
  type LucideIcon,
  Maximize2,
  MemoryStick,
  Waves,
  Zap,
} from 'lucide-react'
import Link from 'next/link'

import { gpuSkus } from './data'
import {
  ActionLink,
  ChipImage,
  cloudHref,
  GpuContainer,
  GpuSection,
  SectionHeading,
} from './shared'

const SPEC_ICONS: Record<string, LucideIcon> = {
  Memory: MemoryStick,
  Bandwidth: Waves,
  Region: Globe,
  Scale: Maximize2,
  'On-demand': Zap,
  Slot: Calendar,
}

export function GpuInventorySection() {
  return (
    <GpuSection id="pricing" className="bg-[#f7f8f3] py-12 md:py-14">
      <GpuContainer>
        <SectionHeading
          label="Marketplace inventory"
          title="Capacity with proof built in."
          copy="Pick a GPU for a 24-hour trial, reserve a slot for sustained jobs, or quote a dedicated cluster. Every path starts from TEE-ready infrastructure instead of a raw GPU box."
        />

        <div className="mt-8 grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] lg:grid-cols-3">
          {gpuSkus.map((sku) => (
            <article key={sku.id} className="bg-[#fbfcf8] p-4 md:p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="gpu-label text-[#686b63]">{sku.availability}</p>
                  <h3 className="gpu-display mt-3 text-[24px] leading-[1.08] text-[#202320]">
                    {sku.name}
                  </h3>
                </div>
                <ChipImage
                  src={sku.chip}
                  alt={`${sku.name} chip`}
                  className="w-20"
                />
              </div>

              <p className="mt-4 min-h-10 text-[15px] leading-6 text-[#5c6059]">
                {sku.note}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-px bg-[#d8d6cc] text-[14px]">
                <Spec label="Memory" value={sku.memory} />
                <Spec label="Bandwidth" value={sku.bandwidth} />
                <Spec label="Region" value={sku.region} />
                <Spec label="Scale" value={sku.cluster} />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-px bg-[#d8d6cc]">
                <Price
                  label={sku.entryLabel}
                  value={sku.onDemand}
                  sub={sku.entrySub}
                />
                <Price label="Slot" value={sku.reserved} sub="reserved" />
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <ActionLink href={cloudHref} external>
                  Trial now
                </ActionLink>
                <Link
                  href={sku.href}
                  className="inline-flex h-11 items-center justify-center gap-2 border border-[#d8d6cc] bg-white px-4 text-[15px] hover:border-[#070908]"
                >
                  Details
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 border border-[#d8d6cc] bg-white p-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="size-5 text-[#7aaa00]" />
            <p className="text-[15px] text-[#5c6059]">
              Prices include Intel TDX + NVIDIA confidential computing
              readiness. Volume and enterprise pricing are quoted by workload.
            </p>
          </div>
          <ActionLink href="/contact" variant="dark">
            Quote price
          </ActionLink>
        </div>
      </GpuContainer>
    </GpuSection>
  )
}

function Spec({ label, value }: { label: string; value: string }) {
  const Icon = SPEC_ICONS[label]
  return (
    <div className="bg-white p-3">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] text-[#686b63]">{label}</p>
        {Icon && <Icon className="size-4 text-[#686b63]" />}
      </div>
      <p className="mt-1.5 text-[16px] leading-tight text-[#101310]">{value}</p>
    </div>
  )
}

function Price({
  label,
  value,
  sub,
}: {
  label: string
  value: string
  sub: string
}) {
  const Icon = SPEC_ICONS[label]
  return (
    <div className="bg-[#070908] p-3.5 text-white">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[11px] text-white/45">{label}</p>
        {Icon && <Icon className="size-4 text-white/45" />}
      </div>
      <p className="mt-2.5 text-[28px] leading-none">
        {value}
        <span className="text-[12px] text-white/55">/GPU/hr</span>
      </p>
      <p className="mt-2 text-[13px] text-[#c5ff2e]">{sub}</p>
    </div>
  )
}
