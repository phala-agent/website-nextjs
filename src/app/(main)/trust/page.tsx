import type { Metadata } from 'next'
import { Suspense } from 'react'

import { ExaSurface } from '@/components/product/exa-typography'
import { InlineAgentPromptButton } from '@/components/product/marketing'
import { makeMetadata } from '@/lib/metadata'
import { VERIFY_ATTESTATION_PROMPT } from '@/lib/skills'
import TrustTabs from './trust-tabs'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('trust', {
    title: 'Trust Center — SOC 2 + HIPAA Confidential AI',
    description:
      "Phala's security compliance, controls, and subprocessors. Download HIPAA + SOC 2 Type I reports. Review data processing practices for confidential AI.",
    keywords: [
      'security compliance',
      'HIPAA compliance',
      'SOC 2 Type I',
      'data protection',
      'security controls',
      'subprocessors',
      'trust center',
      'confidential computing security',
    ],
    extra: {
      openGraph: {
        title: 'Trust Center | Phala',
        description:
          'Transparency is at the core of our security commitment. Explore our compliance certifications, security controls, and data processing practices.',
        type: 'website',
      },
    },
  })
}

export default function TrustPage() {
  return (
    <ExaSurface className="min-h-screen bg-background text-foreground">
      <main>
        <section className="border-border border-b bg-[#f7f8f3] pt-12 pb-14 md:pt-16 md:pb-20">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
              <div>
                <p className="exa-kicker font-mono">Trust Center</p>
                <h1 className="exa-hero-claim mt-6 max-w-[340px] text-balance sm:max-w-[760px]">
                  Security, compliance, and proof in one place.
                </h1>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <InlineAgentPromptButton
                    prompt={VERIFY_ATTESTATION_PROMPT}
                    label="Vibe coding · verify"
                  />
                  <a
                    className="inline-flex h-11 items-center gap-2 rounded-[4px] border border-border bg-card px-4 text-[15px] text-foreground transition hover:bg-muted"
                    href="https://docs.phala.com/phala-cloud/attestation/overview"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read attestation docs
                  </a>
                </div>
              </div>
              <div className="border border-border bg-card p-5">
                <p className="font-mono text-[12px] text-muted-foreground">
                  Trust artifacts
                </p>
                <div className="mt-4 grid gap-px border border-border bg-border">
                  {[
                    'SOC 2 Type I report',
                    'HIPAA controls',
                    'Subprocessor register',
                  ].map((item) => (
                    <div key={item} className="bg-[#f7f8f3] px-4 py-3">
                      <p className="font-mono text-[13px] text-foreground">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-border border-b py-12 md:py-16">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
            <Suspense fallback={null}>
              <TrustTabs />
            </Suspense>
          </div>
        </section>
      </main>
    </ExaSurface>
  )
}
