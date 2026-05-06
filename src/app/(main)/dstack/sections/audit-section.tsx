import { Github, ShieldCheck } from 'lucide-react'

import { DSTACK_GITHUB } from './data'
import { PageContainer, PrimaryLink, SecondaryLink } from './shared'

export function AuditSection() {
  return (
    <section className="border-border border-b bg-background py-16 md:py-20">
      <PageContainer>
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
          <div>
            <p className="mb-4 text-[13px] text-muted-foreground">
              Open source trust
            </p>
            <h2 className="dstack-section-title max-w-3xl">
              Audited, open, and built for the Linux Foundation ecosystem.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
              dstack should feel like infrastructure developers can bet on:
              public repo, public design docs, independent audit PDF, and a
              foundation path instead of a closed vendor box.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryLink href="/dstack/dstack-audit.pdf">
                <ShieldCheck className="size-4" /> Audit PDF
              </PrimaryLink>
              <SecondaryLink href={DSTACK_GITHUB}>
                <Github className="size-4" /> Source
              </SecondaryLink>
            </div>
          </div>
          <div className="grid gap-px border border-border bg-border md:grid-cols-3">
            {[
              [
                'audited',
                'zkSecurity PDF included in the original page assets',
              ],
              ['open source', 'Dstack-TEE/dstack and SDKs are public'],
              [
                'foundation path',
                'positioned as an open TEE stack builders can extend',
              ],
            ].map(([title, copy]) => (
              <div key={title} className="min-h-44 bg-[#fbfcf8] p-5">
                <p className="font-mono text-[12px] text-muted-foreground">
                  {title}
                </p>
                <p className="mt-8 text-[22px] leading-tight">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
