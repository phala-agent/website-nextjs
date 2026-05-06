import { BookOpen, Github } from 'lucide-react'

import { DEEPWIKI, DSTACK_GITHUB, type DstackClientProps } from './data'
import { PhalaCloudProfessionalMockup } from './mockups'
import { PageContainer, PrimaryLink } from './shared'

export function HeroSection(_: DstackClientProps) {
  return (
    <section className="border-border border-b bg-[#f7f8f3] pt-6 pb-14 md:pt-8 md:pb-20">
      <PageContainer>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.58fr)_minmax(720px,1.18fr)] lg:gap-10">
          <div className="min-w-0">
            <p className="mb-4 text-[13px] text-muted-foreground">dstack</p>
            <h1 className="dstack-heading max-w-3xl text-[38px] leading-[.98] text-foreground sm:text-[54px] lg:text-[58px]">
              Own your confidential cloud.
            </h1>
            <p className="mt-6 max-w-lg text-[20px] leading-[1.18] text-foreground sm:text-[23px]">
              Open-source TEE infrastructure for apps, agents, and private AI
              without cryptography overhead.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-5">
              <LogoTile label="Linux Foundation" />
              <LogoTile label="dstack" src="/dstack/logo.svg" wide />
              <LogoTile label="Phala" src="/home/logo.svg" wide />
              <LogoTile
                label="Google"
                src="/confidential-ai-models/google.svg"
              />
              <LogoTile label="AWS" src="/aws-emblem.png" />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryLink href={DEEPWIKI}>
                <BookOpen className="size-4" /> DeepWiki
              </PrimaryLink>
              <PrimaryLink href={DSTACK_GITHUB} dark>
                <Github className="size-4" /> GitHub
              </PrimaryLink>
            </div>
          </div>

          <div className="bg-[#070908] p-3 lg:p-4">
            <PhalaCloudProfessionalMockup />
          </div>
        </div>
      </PageContainer>
    </section>
  )
}

function LogoTile({
  label,
  src,
  wide = false,
}: {
  label: string
  src?: string
  wide?: boolean
}) {
  return (
    <div className="flex min-h-20 items-center justify-center bg-white p-2">
      {src ? (
        <img
          src={src}
          alt={label}
          className={`${wide ? 'max-h-8 max-w-[112px]' : 'max-h-9 max-w-[88px]'} object-contain`}
        />
      ) : (
        <LinuxFoundationMark />
      )}
    </div>
  )
}

function LinuxFoundationMark() {
  return (
    <div className="flex items-center gap-1">
      <span className="grid size-5 shrink-0 grid-cols-2 grid-rows-2 gap-px bg-[#070908] p-1">
        <span className="bg-white" />
        <span className="bg-white" />
        <span className="bg-white" />
        <span className="bg-primary" />
      </span>
      <span className="whitespace-nowrap text-left font-mono text-[6px] leading-[1.05] tracking-[.01em]">
        LINUX
        <br />
        FOUNDATION
      </span>
    </div>
  )
}
