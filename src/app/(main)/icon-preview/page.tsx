import type { Metadata } from 'next'

import { CvmCubeAnime } from '@/components/ascii-anime/cvm-cube'
import { DualAttestationAnime } from '@/components/ascii-anime/dual-attestation'
import { GpuCcAnime } from '@/components/ascii-anime/gpu-cc'
import { RaTlsPulseAnime } from '@/components/ascii-anime/ra-tls-pulse'
import { ComposeHashIcon } from '@/components/icons/compose-hash'
import { CvmIcon } from '@/components/icons/cvm'
import { GpuTeeIcon } from '@/components/icons/gpu-tee'
import { RaTlsIcon } from '@/components/icons/ra-tls'

export const metadata: Metadata = {
  title: 'Icon preview',
  robots: { index: false, follow: false },
}

const ICONS = [
  { name: 'CVM', desc: 'server + lock badge', Icon: CvmIcon },
  { name: 'GPU TEE', desc: 'microchip + lock badge', Icon: GpuTeeIcon },
  { name: 'Compose hash', desc: 'fingerprint in registry frame', Icon: ComposeHashIcon },
  { name: 'RA-TLS handshake', desc: 'handshake + lock badge', Icon: RaTlsIcon },
] as const

const SIZES = [
  { label: 'sm · 16', size: 16 as const },
  { label: 'md · 20', size: 20 as const },
  { label: 'lg · 24', size: 24 as const },
  { label: 'xl · 32', size: 32 as const },
  { label: '2xl · 48', size: 48 as const },
]

export default function IconPreviewPage() {
  return (
    <main className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-(--breakpoint-2xl) px-4 sm:px-6">
        <header className="mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Internal preview
          </p>
          <h1 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">
            Icon system preview
          </h1>
          <p className="mt-3 max-w-prose text-[15px] text-muted-foreground">
            Two groups: lucide-based small icons (Group A) and ASCII anime
            illustrations (Group B). Restyled to v3 — square caps, miter
            joins, 1.5px stroke, sharp corners, currentColor.
          </p>
        </header>

        {/* GROUP A — Lucide icons */}
        <section className="mb-20">
          <header className="mb-6 flex items-baseline justify-between border-border border-b pb-3">
            <h2 className="font-display text-2xl">Group A — Lucide compositions</h2>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              4 of ~50
            </span>
          </header>

          <div className="grid gap-px bg-border lg:grid-cols-2">
            {ICONS.map(({ name, desc, Icon }) => (
              <div key={name} className="bg-card p-6">
                <div className="mb-4 flex items-baseline justify-between">
                  <div>
                    <h3 className="font-mono text-[13px] font-semibold uppercase tracking-wider">
                      {name}
                    </h3>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                </div>

                <div className="grid grid-cols-5 items-end gap-4 border-border border-y py-6">
                  {SIZES.map(({ label, size }) => (
                    <div key={size} className="flex flex-col items-center gap-2">
                      <Icon size={size} className="text-foreground" />
                      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* color application: foreground / muted / primary / inverted */}
                <div className="mt-4 grid grid-cols-4 gap-2">
                  <div className="flex flex-col items-center gap-1.5 border border-border p-3">
                    <Icon size={32} className="text-foreground" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      fg
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 border border-border p-3">
                    <Icon size={32} className="text-muted-foreground" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      muted
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 border border-border p-3">
                    <Icon size={32} className="text-primary-700 dark:text-primary" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      primary
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 border border-border bg-foreground p-3">
                    <Icon size={32} className="text-background" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-background/70">
                      inverted
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GROUP B — ASCII anime */}
        <section>
          <header className="mb-6 flex items-baseline justify-between border-border border-b pb-3">
            <h2 className="font-display text-2xl">Group B — ASCII anime</h2>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              4 of ~12
            </span>
          </header>

          <p className="mb-6 max-w-prose text-[13px] text-muted-foreground">
            Video-like ASCII rendered programmatically per frame at 24fps,
            mapping per-cell brightness through the ascii-studio terminal
            density ramp (` .:-=+*#%@`). Frame size is 80×24, monochrome via
            currentColor — drops onto any surface.
          </p>

          <p className="mb-6 max-w-prose text-[13px] text-muted-foreground">
            Three of the four below map to the GPU TEE page&rsquo;s CVM path
            features: <strong>CVM runtime</strong>,{' '}
            <strong>GPU CC mode</strong>, <strong>dual attestation</strong>.
            The fourth (RA-TLS pulse) lives on the inference page.
          </p>

          <div className="grid gap-6 lg:grid-cols-2">
            <article>
              <h3 className="mb-2 font-mono text-[13px] font-semibold uppercase tracking-wider">
                CVM runtime — rotating sealed cube
              </h3>
              <p className="mb-4 max-w-prose text-xs text-muted-foreground">
                Per-pixel raycaster against a rotating axis-aligned box with
                Lambertian shading and rim-light. Concept: a confidential VM
                runtime sealed by Intel TDX.
              </p>
              <CvmCubeAnime />
            </article>

            <article>
              <h3 className="mb-2 font-mono text-[13px] font-semibold uppercase tracking-wider">
                GPU CC mode — memory matrix scan-seal
              </h3>
              <p className="mb-4 max-w-prose text-xs text-muted-foreground">
                A scan line sweeps top-to-bottom across the chip&rsquo;s memory
                grid, sealing each row. Concept: NVIDIA Confidential Computing
                keeps model data protected in GPU memory.
              </p>
              <GpuCcAnime />
            </article>

            <article>
              <h3 className="mb-2 font-mono text-[13px] font-semibold uppercase tracking-wider">
                Dual attestation — TDX + NVIDIA → verifier
              </h3>
              <p className="mb-4 max-w-prose text-xs text-muted-foreground">
                Two source blocks (Intel TDX and NVIDIA evidence) emit pulses
                that converge on a verifier. Concept: the proof path collects
                CPU and GPU quotes together.
              </p>
              <DualAttestationAnime />
            </article>

            <article>
              <h3 className="mb-2 font-mono text-[13px] font-semibold uppercase tracking-wider">
                Sealed channel — RA-TLS pulse
              </h3>
              <p className="mb-4 max-w-prose text-xs text-muted-foreground">
                Two endpoint blocks with bidirectional pulses. Concept: two-hop
                RA-TLS handshake / mutually attested session. Lives on the
                inference page.
              </p>
              <RaTlsPulseAnime />
            </article>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <article>
              <h3 className="mb-2 font-mono text-[13px] font-semibold uppercase tracking-wider">
                On dark surface — phala green
              </h3>
              <p className="mb-3 text-xs text-muted-foreground">
                Dark surface in any theme → swap to <code>text-primary</code>{' '}
                (phala lime).
              </p>
              <div className="bg-foreground p-6">
                <CvmCubeAnime className="border-foreground/40 bg-foreground text-primary dark:text-primary" />
              </div>
            </article>
            <article>
              <h3 className="mb-2 font-mono text-[13px] font-semibold uppercase tracking-wider">
                On light surface — exa blue
              </h3>
              <p className="mb-3 text-xs text-muted-foreground">
                Default behavior on <code>bg-card</code> — phala-blue-500 in
                light theme, phala lime in dark theme.
              </p>
              <DualAttestationAnime />
            </article>
          </div>
        </section>
      </div>
    </main>
  )
}
