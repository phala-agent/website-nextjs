import { gpuSkus } from './data'
import { ActionLink, ChipImage, cloudHref, GpuContainer, GpuSection } from './shared'

export function GpuMarketplaceHero() {
  return (
    <GpuSection className="pt-10 pb-16 md:pt-14 md:pb-24">
      <GpuContainer>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
          <div>
            <p className="gpu-label text-[#686b63]">GPU TEE Marketplace</p>
            <h1 className="gpu-hero-title mt-6 max-w-[720px] text-balance text-[38px] leading-[.98] text-[#202320] sm:text-[68px] lg:text-[76px]">
              TEE-ready GPUs for AI builders.
            </h1>
            <p className="mt-7 max-w-[620px] text-balance text-[23px] leading-[1.16] text-[#202320] sm:text-[28px]">
              H100, H200, and B300 capacity with CVMs, dual attestation, and TEE-aware operations.
            </p>
            <p className="mt-5 max-w-[620px] text-base leading-7 text-[#5c6059] md:text-lg">
              Trial a machine for 24 hours, reserve a slot, or quote dedicated clusters. Phala handles the hard part: confidential GPUs, Intel TDX runtime, NVIDIA attestation, and the DevOps required to keep it working.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ActionLink href={cloudHref} external>
                Trial now
              </ActionLink>
              <ActionLink href="#pricing" variant="outline">
                Quote price
              </ActionLink>
              <ActionLink href="/contact" variant="ghost">
                Talk to sales
              </ActionLink>
            </div>
          </div>

          <div className="border border-[#d8d6cc] bg-white shadow-[0_30px_90px_rgba(7,9,8,.08)]">
            <div className="gpu-grid relative min-h-[520px] overflow-hidden bg-[#f7f8f3] p-6">
              <div className="absolute inset-x-0 top-1/2 h-px bg-[#101310]/10" />
              <div className="absolute inset-y-0 left-1/2 w-px bg-[#101310]/10" />
              <div className="relative flex min-h-[468px] flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="gpu-label text-[#686b63]">Confidential GPU cloud</p>
                    <h2 className="mt-4 max-w-sm text-[26px] leading-[1.08] text-[#202320]">
                      Capacity first. Proof after the workload runs.
                    </h2>
                  </div>
                    <span className="bg-[#c5ff2e] px-3 py-2 font-mono text-[12px] text-[#070908]">H100 / H200 / B300</span>
                </div>

                <div className="relative mx-auto my-8 h-56 w-full max-w-[520px]">
                  {gpuSkus.map((sku, index) => (
                    <div
                      key={sku.id}
                      className="absolute"
                      style={{
                        left: `${18 + index * 26}%`,
                        top: `${index % 2 === 0 ? 18 : 38}%`,
                        zIndex: 3 - index,
                      }}
                    >
                      <ChipImage
                        src={sku.chip}
                        alt={`${sku.name} chip`}
                        className={`${index === 1 ? 'w-36' : 'w-32'} rotate-[-6deg]`}
                      />
                      <p className="mt-3 border border-[#d8d6cc] bg-white px-3 py-2 text-center font-mono text-[12px] text-[#101310]">
                        {sku.shortName}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid gap-px bg-[#d8d6cc] sm:grid-cols-3">
                  {[
                    ['Trial', '24h minimum'],
                    ['Reserve', 'slots and clusters'],
                    ['Verify', 'CVM + GPU evidence'],
                  ].map(([label, value]) => (
                    <div key={label} className="bg-white p-4">
                      <p className="font-mono text-[11px] text-[#686b63]">{label}</p>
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
