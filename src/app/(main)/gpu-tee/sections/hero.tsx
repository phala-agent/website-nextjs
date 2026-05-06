import { InlineAgentPromptButton } from '@/components/product/marketing'
import { GPU_VLLM_PROMPT } from '@/lib/skills'
import { gpuSkus } from './data'
import {
  ActionLink,
  cloudHref,
  GpuChipProofRail,
  GpuContainer,
  GpuSection,
} from './shared'

export function GpuMarketplaceHero() {
  return (
    <GpuSection className="pt-8 pb-12 md:pt-10 md:pb-16">
      <GpuContainer>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-10">
          <div>
            <p className="gpu-label text-[#686b63]">GPU TEE Marketplace</p>
            <h1 className="gpu-hero-title mt-5 max-w-[680px] text-balance text-[36px] leading-[1] text-[#202320] sm:text-[56px] lg:text-[62px]">
              TEE-ready GPUs for AI builders.
            </h1>
            <p className="mt-5 max-w-[600px] text-balance text-[18px] leading-[1.22] text-[#202320] sm:text-[23px]">
              H100, H200, and B300 capacity with CVMs, dual attestation, and
              TEE-aware operations.
            </p>
            <p className="mt-4 max-w-[600px] text-[15px] leading-6 text-[#5c6059] sm:text-base">
              Trial a machine for 24 hours, reserve a slot, or quote dedicated
              clusters. Phala handles the hard part: confidential GPUs, Intel
              TDX runtime, NVIDIA attestation, and the DevOps required to keep
              it working.
            </p>
            <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
              <ActionLink href={cloudHref} external>
                Trial now
              </ActionLink>
              <InlineAgentPromptButton
                className="w-full sm:w-auto"
                prompt={GPU_VLLM_PROMPT}
              />
              <ActionLink href="/contact" variant="outline">
                Quote price
              </ActionLink>
            </div>
          </div>

          <div className="border border-[#d8d6cc] bg-white shadow-none">
            <div className="gpu-grid relative min-h-[380px] overflow-hidden bg-[#f7f8f3] p-4 sm:min-h-[460px] sm:p-5">
              <div className="absolute inset-x-0 top-1/2 h-px bg-[#101310]/10" />
              <div className="absolute inset-y-0 left-1/2 w-px bg-[#101310]/10" />
              <div className="relative flex min-h-[380px] flex-col justify-between sm:min-h-[380px]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="gpu-label text-[#686b63]">
                      Confidential GPU cloud
                    </p>
                    <h2 className="mt-3 max-w-sm text-[21px] leading-[1.08] text-[#202320] sm:text-[24px]">
                      Capacity first. Proof after the workload runs.
                    </h2>
                  </div>
                  <span className="hidden bg-primary px-3 py-2 font-mono text-[12px] text-[#070908] sm:inline-flex">
                    H100 / H200 / B300
                  </span>
                </div>

                <GpuChipProofRail
                  className="mx-auto my-5 w-full max-w-[560px]"
                  chips={gpuSkus.map((sku) => ({
                    id: sku.id,
                    src: sku.chip,
                    alt: `${sku.name} chip`,
                    label: sku.shortName,
                  }))}
                  copy="H100, H200, and B300 move through one verifiable GPU path."
                />

                <div className="grid gap-px bg-[#d8d6cc] sm:grid-cols-3">
                  {[
                    ['Trial', '24h minimum'],
                    ['Reserve', 'slots and clusters'],
                    ['Verify', 'CVM + GPU evidence'],
                  ].map(([label, value]) => (
                    <div key={label} className="bg-white p-4">
                      <p className="font-mono text-[11px] text-[#686b63]">
                        {label}
                      </p>
                      <p className="mt-2 text-[16px] text-[#101310]">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </GpuContainer>
    </GpuSection>
  )
}
