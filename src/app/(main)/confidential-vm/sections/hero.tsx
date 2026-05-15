'use client'

import Lottie from 'lottie-react'
import { ExternalLink } from 'lucide-react'

import { InlineAgentPromptButton } from '@/components/product/marketing'
import { useSourceT } from '@/i18n/client'
import { CLI_QUICKSTART_PROMPT } from '@/lib/skills'
import cvmHeroAnimation from '../cvm-hero-animation.json'
import { DSTACK_CLOUD_URL } from './data'

function PlatformStrip() {
  return (
    <div className="grid w-full grid-cols-1 border border-border bg-background sm:grid-cols-[0.8fr_1.2fr]">
      {[
        {
          name: 'Phala Cloud',
          src: '/home/logo.svg',
          note: 'managed network',
          iconOnly: true,
          href: 'https://cloud.phala.com',
        },
        {
          name: 'dstack-cloud',
          src: '/dstack-icon.svg',
          note: 'deploy on AWS, GCP, or BYOH',
          href: DSTACK_CLOUD_URL,
          providers: [
            { name: 'AWS', src: '/aws-emblem.png' },
            { name: 'Google Cloud', src: '/confidential-ai-models/google.svg' },
            { name: 'BYOH', text: 'BYOH' },
          ],
        },
      ].map((item) => (
        <a
          key={item.name}
          href={item.href}
          target={item.href ? '_blank' : undefined}
          rel={item.href ? 'noopener noreferrer' : undefined}
          className="flex min-h-24 flex-col justify-between border-border border-b p-4 transition hover:bg-muted/50 last:border-b-0 sm:border-r sm:border-b-0 sm:last:border-r-0"
        >
          {item.src ? (
            item.iconOnly ? (
              <span className="block size-8 overflow-hidden">
                <img
                  src={item.src}
                  alt={item.name}
                  className="h-8 w-[92px] max-w-none object-left"
                />
              </span>
            ) : (
              <img
                src={item.src}
                alt={item.name}
                className="h-7 w-fit max-w-[120px] object-contain object-left"
              />
            )
          ) : (
            <span className="font-mono text-[13px] leading-tight">
              Nitro
              <br />
              TEE
            </span>
          )}
          <div className="mt-4">
            <p className="text-[13px] leading-tight">{item.name}</p>
            <p className="mt-1 text-muted-foreground text-xs">{item.note}</p>
            {item.providers ? (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {item.providers.map((provider) => (
                  <span
                    key={provider.name}
                    className="inline-flex h-7 items-center gap-1.5 border border-border bg-card px-2"
                  >
                    {provider.src ? (
                      <img
                        src={provider.src}
                        alt={provider.name}
                        className="max-h-4 max-w-8 object-contain"
                      />
                    ) : (
                      <span className="font-mono text-[10px]">
                        {provider.text}
                      </span>
                    )}
                    <span className="text-[11px] text-muted-foreground">
                      {provider.name === 'Google Cloud' ? 'GCP' : provider.name}
                    </span>
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </a>
      ))}
    </div>
  )
}

function HeroVisual() {
  return (
    <div className="relative isolate min-h-[220px] overflow-hidden bg-[#f7f8f3] md:min-h-[280px]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,12,8,.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,12,8,.06)_1px,transparent_1px)] bg-[size:34px_34px] opacity-35 md:bg-[size:40px_40px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(197,255,46,.22),rgba(247,248,243,.52)_46%,rgba(247,248,243,0)_72%)]" />
      <Lottie
        animationData={cvmHeroAnimation}
        loop={true}
        className="relative block h-full w-full"
      />
    </div>
  )
}

export function HeroSection() {
  const translateSource = useSourceT()

  return (
    <section className="overflow-hidden border-border border-b bg-[#f7f8f3] pt-6 pb-10 md:pt-8 md:pb-12">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-stretch lg:gap-12">
          {/* LEFT — copy on top, PlatformStrip pushed to bottom on lg */}
          <div className="flex min-w-0 flex-col">
            <p className="cvm-kicker mb-5">Confidential VM</p>
            <h1 className="max-w-4xl text-balance text-[38px] leading-[.98] text-foreground sm:text-[58px] lg:text-[64px]">
              {translateSource('Better Security.')}
              <br />
              {translateSource('Less complexity.')}
            </h1>
            <p className="mt-5 max-w-2xl text-balance text-[20px] leading-[1.18] text-foreground sm:text-[24px]">
              {translateSource('Run Docker in a confidential VM.')}
            </p>
            <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-muted-foreground md:text-lg">
              {translateSource(
                'Deploy existing containers into hardware-backed TEEs. Keep AI secrets private, and prove what ran.',
              )}
            </p>
            <div className="mt-7 lg:mt-auto lg:pt-8">
              <PlatformStrip />
            </div>
          </div>
          {/* RIGHT — Lottie on top, CTAs pushed to bottom-right on lg */}
          <div className="flex min-w-0 flex-col">
            <HeroVisual />
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center lg:mt-auto lg:pt-6">
              <InlineAgentPromptButton prompt={CLI_QUICKSTART_PROMPT} />
              <a
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-border bg-card px-4 text-[15px] text-foreground transition hover:bg-muted"
                href="https://docs.phala.com/phala-cloud/phala-cloud-cli/start-from-cloud-cli"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read CVM docs
                <ExternalLink className="size-4" />
              </a>
              <a
                className="inline-flex h-11 items-center justify-center rounded-[4px] px-3 text-[15px] text-foreground transition hover:bg-muted"
                href="/contact"
              >
                Contact sales
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
