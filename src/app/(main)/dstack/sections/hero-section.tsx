import { BookOpen, ExternalLink, Github } from 'lucide-react'

import { CommandPanel } from '@/components/product/marketing'
import { DEEPWIKI, DOCS, DSTACK_GITHUB, heroFlow, type DstackClientProps } from './data'
import { PageContainer, PrimaryLink, SecondaryLink } from './shared'

export function HeroSection({ starCount, isStandalone }: DstackClientProps) {
  const formattedStars = starCount > 0 ? new Intl.NumberFormat('en-US').format(starCount) : null

  return (
    <section className="border-border border-b bg-[#f7f8f3] pt-10 pb-16 md:pt-14 md:pb-24">
      <PageContainer>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.86fr)_minmax(520px,1fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="mb-5 text-[13px] text-muted-foreground">dstack</p>
            <h1 className="dstack-heading max-w-4xl text-[42px] leading-[.96] text-foreground sm:text-[68px] lg:text-[76px]">
              Own your confidential cloud.
            </h1>
            <p className="mt-7 max-w-2xl text-[22px] leading-[1.18] text-foreground sm:text-[28px]">
              Open-source TEE infrastructure for apps, agents, and private AI.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
              dstack makes TEE practical: Docker workloads, attestation, KMS, RA-HTTPS,
              and Trust Center proof without forcing every developer to become a
              cryptography engineer.
              {formattedStars ? ` ${formattedStars} GitHub stars.` : ''}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <PrimaryLink href={DSTACK_GITHUB} dark>
                <Github className="size-4" /> GitHub
              </PrimaryLink>
              <PrimaryLink href={DEEPWIKI}>
                <BookOpen className="size-4" /> DeepWiki
              </PrimaryLink>
              <SecondaryLink href={DOCS}>
                Docs <ExternalLink className="size-4" />
              </SecondaryLink>
              {!isStandalone ? (
                <SecondaryLink href="https://cloud.phala.com">Phala Cloud</SecondaryLink>
              ) : null}
            </div>
          </div>

          <DstackHeroMockup />
        </div>
      </PageContainer>
    </section>
  )
}

function DstackHeroMockup() {
  return (
    <div className="grid gap-4">
      <div className="relative overflow-hidden border border-border bg-[#070908] p-5 text-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.075)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.075)_1px,transparent_1px)] bg-[size:28px_28px] opacity-55" />
        <div className="relative grid gap-4">
          <div className="flex items-center justify-between border border-white/10 bg-white/5 px-3 py-3">
            <span className="font-mono text-[12px] text-primary">dstack-cloud</span>
            <span className="font-mono text-[12px] text-white/45">own the TEE path</span>
          </div>
          <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-4">
            {heroFlow.map(([label, value], index) => (
              <div
                key={label}
                className={`min-h-28 bg-[#070908] p-4 ${
                  index === 2 ? 'bg-primary text-primary-foreground' : ''
                }`}
              >
                <p className="font-mono text-[12px] opacity-65">{label}</p>
                <p className="mt-8 text-[22px] leading-none">{value}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
            {[
              ['KMS', 'release only after quote'],
              ['Gateway', 'RA-HTTPS endpoint'],
              ['Trust Center', 'public proof graph'],
            ].map(([title, copy]) => (
              <div key={title} className="bg-white p-4 text-black">
                <p className="font-mono text-[12px] text-muted-foreground">{title}</p>
                <p className="mt-3 text-[18px] leading-tight">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <CommandPanel
        title="start from source"
        command="git clone https://github.com/Dstack-TEE/dstack"
        result="Open-source stack for launching and proving confidential workloads."
      />
    </div>
  )
}
