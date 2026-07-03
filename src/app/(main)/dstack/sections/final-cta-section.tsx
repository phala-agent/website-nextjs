import { ArrowRight, ExternalLink } from 'lucide-react'

import { InlineAgentPromptButton } from '@/components/product/marketing'
import { DSTACK_SELF_HOST_PROMPT } from '@/lib/skills'
import { DEEPWIKI, DOCS, DSTACK_GITHUB, ONBOARDING } from './data'
import { PageContainer, PrimaryLink, QuietLink, SecondaryLink } from './shared'

export function FinalCtaSection({ isStandalone }: { isStandalone?: boolean }) {
  return (
    <section className="bg-[#070908] py-16 text-white md:py-20">
      <PageContainer>
        <div className="grid gap-8 border border-white/10 p-6 md:p-10 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <p className="mb-4 text-[13px] text-white/55">Start building</p>
            <h2 className="dstack-section-title max-w-2xl">
              Build a confidential cloud you can inspect.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/62">
              Clone the OSS repo to self-host. Use Phala Cloud for one-click
              deployment. Keep GitHub, DeepWiki, and docs one click away.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PrimaryLink href={DSTACK_GITHUB}>
                GitHub <ExternalLink className="size-4" />
              </PrimaryLink>
              <InlineAgentPromptButton
                prompt={DSTACK_SELF_HOST_PROMPT}
                className="border-white/15 bg-white/[0.04] text-white hover:border-white/40 hover:bg-white/10"
              />
              <SecondaryLink href={DEEPWIKI} dark>
                DeepWiki
              </SecondaryLink>
              <SecondaryLink href={DOCS} dark>
                Docs
              </SecondaryLink>
              <SecondaryLink href={ONBOARDING} dark>
                Onboarding
              </SecondaryLink>
              {!isStandalone ? (
                <QuietLink href="https://cloud.phala.com" dark>
                  Try Phala Cloud
                </QuietLink>
              ) : null}
            </div>
          </div>
          <div className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
            <a
              className="group bg-white p-5 text-black"
              href={DSTACK_GITHUB}
              target="_blank"
              rel="noopener noreferrer"
            >
              <p className="font-mono text-[12px] text-muted-foreground">
                source
              </p>
              <p className="mt-5 text-[28px] leading-none">Dstack-TEE/dstack</p>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                Deploy Compose apps from the OSS repo and keep the runtime
                public.
              </p>
              <ArrowRight className="mt-8 size-5 transition group-hover:translate-x-1" />
            </a>
            <a
              className="group bg-primary p-5 text-primary-foreground"
              href={DOCS}
              target="_blank"
              rel="noopener noreferrer"
            >
              <p className="font-mono text-[12px] opacity-70">docs</p>
              <p className="mt-5 text-[28px] leading-none">Deployment docs</p>
              <p className="mt-4 text-sm leading-6 opacity-75">
                Use the docs for self-hosting, app deployment, attestation, and
                Trust Center setup.
              </p>
              <ArrowRight className="mt-8 size-5 transition group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
