import { CvmCubeAnime } from '@/components/ascii-anime/cvm-cube'
import { DualAttestationAnime } from '@/components/ascii-anime/dual-attestation'
import { GpuCcAnime } from '@/components/ascii-anime/gpu-cc'
import { getRequestLocale, getSourceT } from '@/i18n/server'

import { GpuContainer, GpuSection } from './shared'

export const PROOF_PATH_FEATURES = [
  {
    label: '01',
    title: 'CVM runtime',
    body: 'Docker workloads run inside an Intel TDX confidential VM with GPU passthrough. The runtime is sealed against the operator and measured by firmware before the workload starts.',
    Anime: CvmCubeAnime,
  },
  {
    label: '02',
    title: 'GPU CC mode',
    body: 'NVIDIA Confidential Computing seals model weights, activations, and KV cache inside protected GPU memory. The GPU enforces compute isolation alongside the CPU TEE.',
    Anime: GpuCcAnime,
  },
  {
    label: '03',
    title: 'Dual attestation',
    body: 'Intel TDX and NVIDIA each emit a signed quote. Phala collects both and exposes them through one verifier so the CVM and the GPU prove themselves together.',
    Anime: DualAttestationAnime,
  },
] as const

export async function GpuProofPathSection() {
  const translateSource = getSourceT(await getRequestLocale())

  return (
    <GpuSection dark className="py-16 md:py-20">
      <GpuContainer>
        <div className="mb-14 max-w-3xl">
          <p className="gpu-label text-white/45">
            {translateSource('GPU TEE proof path')}
          </p>
          <h2 className="gpu-section-title mt-5 text-balance text-white">
            {translateSource('What Phala handles for the CVM path.')}
          </h2>
          <p className="mt-6 max-w-2xl text-[17px] leading-7 text-white/60">
            {translateSource(
              'GPU isolation is only useful when the entire path — runtime, GPU mode, and evidence collection — is verifiable end-to-end. Phala delivers all three together.',
            )}
          </p>
        </div>

        <div className="grid gap-12 md:gap-14">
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
