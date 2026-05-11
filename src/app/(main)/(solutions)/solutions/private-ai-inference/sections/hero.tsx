'use client'

// Inference hero. Right side is the "Your Thoughts Stay Yours" lottie, cropped
// to its native 4:3 aspect with the browser-chrome idiom from
// confidential-ai-models hero (top bar with traffic lights). No model fleet
// here — fleet lives further down the page.

import { ExternalLink } from 'lucide-react'

import { InlineAgentPromptButton } from '@/components/product/marketing'
import { LazyLottie } from '@/components/product/lazy-lottie'
import { useLocalizedHref, useSourceT } from '@/i18n/client'
import { INFERENCE_CALL_PROMPT } from '@/lib/skills'
import personalAnimation from '@/animations/home-persona-personal-1.json'

function HeroVisual() {
  const translateSource = useSourceT()

  return (
    <div className="relative w-full max-w-[600px] shrink-0 overflow-hidden border border-border bg-[#fbfcf8] shadow-none">
      {/* Browser chrome — fixed-height bar above a 4:3 lottie pane so the
          card's aspect matches the lottie itself, not chrome+lottie. */}
      <div className="flex h-9 items-center justify-between border-black/10 border-b bg-white/70 px-4">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-red-400" />
          <span className="size-2 rounded-full bg-yellow-300" />
          <span className="size-2 rounded-full bg-green-400" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {translateSource('your thoughts stay yours')}
        </span>
      </div>
      <div className="aspect-[4/3] w-full bg-[linear-gradient(to_right,rgba(17,20,18,.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.04)_1px,transparent_1px)] bg-[size:22px_22px]">
        <LazyLottie
          animationData={personalAnimation}
          className="size-full object-contain"
        />
      </div>
    </div>
  )
}

export function InferenceHero() {
  const translateSource = useSourceT()
  const localizedHref = useLocalizedHref()

  return (
    <section className="overflow-hidden border-border border-b bg-[#f7f8f3] pt-8 pb-10 md:pt-10 md:pb-14">
      <div className="container max-w-[1440px]">
        <div className="mx-auto flex max-w-[1180px] flex-col items-stretch gap-8 md:flex-row md:items-center md:justify-between md:gap-12">
          <div className="min-w-0">
            <p className="exa-kicker mb-4">
              {translateSource('Private Inference')}
            </p>
            <h1 className="font-display max-w-2xl text-balance leading-[1.05] tracking-tight text-foreground text-[34px] sm:text-[44px] lg:text-[52px]">
              {translateSource('Inference without exposing the prompt.')}
            </h1>
            <p className="mt-4 max-w-lg text-balance text-[16px] leading-[1.4] text-muted-foreground sm:text-[18px]">
              {translateSource(
                'OpenAI-compatible. Signed receipts. By construction, no logs.',
              )}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <InlineAgentPromptButton prompt={INFERENCE_CALL_PROMPT} />
              <a
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-border bg-card px-4 text-[15px] text-foreground transition hover:bg-muted"
                href="https://docs.phala.com/phala-cloud/confidential-ai/overview"
                target="_blank"
                rel="noopener noreferrer"
              >
                {translateSource('Read inference docs')}
                <ExternalLink className="size-4" />
              </a>
              <a
                className="inline-flex h-11 items-center justify-center rounded-[4px] px-3 text-[15px] text-foreground transition hover:bg-muted"
                href={localizedHref('/contact')}
              >
                {translateSource('Talk to experts')}
              </a>
            </div>
          </div>
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
