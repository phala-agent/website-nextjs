import { BookOpen, Github, Star } from 'lucide-react'

import { DEEPWIKI, DSTACK_GITHUB, type DstackClientProps } from './data'
import { PageContainer, PrimaryLink } from './shared'

const supportRows = [
  ['bare metal', 'Intel TDX', 'AMD SEV-SNP'],
  ['cloud', 'GCP TDX + TPM', 'AWS Nitro NSM'],
  ['accelerators', 'NVIDIA Hopper / Blackwell CC'],
] as const

const proofRows = [
  ['compose', 'normalized hash', '8df2...ad91'],
  ['platform', 'TDX / SNP / TPM / NSM', 'verified'],
  ['kms', 'policy-gated key release', 'allowed'],
  ['gateway', 'RA-TLS endpoint proof', 'bound'],
] as const

export function HeroSection({ starCount }: DstackClientProps) {
  return (
    <section className="overflow-hidden border-border border-b bg-[#f7f8f3] pt-6 pb-14 md:pt-8 md:pb-20">
      <PageContainer>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.62fr)_minmax(560px,0.98fr)] lg:gap-12">
          <div className="min-w-0">
            <p className="mb-4 text-[13px] text-muted-foreground">dstack</p>
            <h1 className="dstack-heading max-w-[340px] text-[42px] leading-[.96] text-foreground sm:max-w-3xl sm:text-[58px] lg:text-[64px]">
              Own your confidential cloud.
            </h1>
            <p className="mt-6 max-w-[340px] text-[20px] leading-[1.18] text-foreground sm:max-w-lg sm:text-[23px]">
              Run Confidential AI and private inference in confidential VMs.
              dstack verifies the machine before it releases keys, so users can
              check what code is running.
            </p>
            <div
              className="mt-7 max-w-full border border-border bg-white"
              style={{ width: 'calc(100vw - 40px)' }}
            >
              {supportRows.map(([label, ...items]) => (
                <div
                  key={label}
                  className="grid gap-2 border-border border-b px-4 py-3 last:border-b-0 sm:grid-cols-[116px_1fr]"
                >
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {label}
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {items.map((item) => (
                      <p key={item} className="text-[14px] leading-tight">
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryLink href={DEEPWIKI}>
                <BookOpen className="size-4" /> DeepWiki
              </PrimaryLink>
              <GitHubStarLink starCount={starCount} />
            </div>
          </div>

          <HeroProofPanel />
        </div>
      </PageContainer>
    </section>
  )
}

function GitHubStarLink({ starCount }: { starCount: number }) {
  return (
    <a
      className="inline-flex h-11 overflow-hidden rounded-[4px] border border-[#070908] bg-[#070908] text-[15px] leading-none text-white transition hover:border-primary"
      href={DSTACK_GITHUB}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Star Dstack-TEE/dstack on GitHub, ${formatStarCount(starCount)} stars`}
    >
      <span className="inline-flex items-center justify-center gap-2 px-4">
        <Github className="size-4" />
        <Star className="size-4" />
        Star
      </span>
      <span className="inline-flex min-w-16 items-center justify-center border-white/15 border-l bg-white/[0.08] px-3 font-mono text-[12px] text-white/82">
        {formatStarCount(starCount)}
      </span>
    </a>
  )
}

function formatStarCount(starCount: number) {
  if (starCount <= 0) {
    return '500+'
  }

  return new Intl.NumberFormat('en-US').format(starCount)
}

function HeroProofPanel() {
  return (
    <div
      className="min-w-0 max-w-full overflow-hidden border border-[#111412] bg-[#111412] p-3 text-white lg:p-4"
      style={{ width: 'calc(100vw - 40px)' }}
    >
      <div className="min-w-0 border border-[#d8d6cc] bg-[#fbfcf8] text-[#111412]">
        <div className="flex items-center justify-between border-[#d8d6cc] border-b bg-[#f7f8f3] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="size-2.5 rounded-full bg-[#28ca42]" />
          </div>
          <p className="max-w-[180px] truncate border border-[#d8d6cc] bg-white px-4 py-1 font-mono text-[10px] text-[#5c6059]">
            attestation.dstack
          </p>
        </div>

        <div className="grid gap-px bg-[#d8d6cc] md:grid-cols-[0.86fr_1.14fr]">
          <div className="bg-white p-5">
            <p className="font-mono text-[11px] uppercase text-[#5c6059]">
              Runtime proof
            </p>
            <h2 className="dstack-heading mt-5 text-[34px] leading-[.98]">
              Verify before key release.
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-6 text-[#5c6059]">
              dstack binds the compose file, OS image, hardware report, and KMS
              policy to one app identity.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-px border border-[#d8d6cc] bg-[#d8d6cc]">
              {[
                ['image', 'pinned'],
                ['quote', 'fresh'],
                ['tcb', 'policy'],
                ['key', 'sealed'],
              ].map(([label, value]) => (
                <div key={label} className="bg-[#fbfcf8] p-3">
                  <p className="font-mono text-[10px] text-[#686b63]">
                    {label}
                  </p>
                  <p className="mt-2 text-[16px] leading-none">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#070908] p-4 text-white">
            <div className="grid gap-2">
              {proofRows.map(([label, detail, status], index) => (
                <div
                  key={label}
                  className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 border border-white/10 bg-white/[0.04] p-3"
                >
                  <div className="flex flex-col items-center gap-2">
                    <span className="grid size-7 place-items-center bg-primary font-mono text-[11px] text-[#111412]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {index < proofRows.length - 1 ? (
                      <span className="h-8 w-px bg-primary/45" />
                    ) : null}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-[16px] leading-tight">{label}</p>
                      <p className="shrink-0 font-mono text-[10px] text-primary">
                        {status}
                      </p>
                    </div>
                    <p className="mt-2 font-mono text-[11px] leading-5 text-white/58">
                      {detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 border border-primary bg-primary px-3 py-2 text-[#111412]">
              <p className="font-mono text-[11px]">
                accepted: TDX / SEV-SNP / TPM / NSM / NVIDIA CC
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
