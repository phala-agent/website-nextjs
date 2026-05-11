import Link from 'next/link'

import { CopyInstallButton } from '../../art-direction-demo/demo-interactions'
import { ComputeGenomeHeroLoader } from './compute-genome-hero-loader'
import { getLandingI18n } from './i18n'
import { cn } from '@/lib/utils'

export async function HeroSection() {
  const { href, locale, t: translate } = await getLandingI18n()
  const isGerman = locale === 'de'

  return (
    <section className="relative min-h-[720px] overflow-hidden border-border border-b bg-[#f7f8f3]">
      <ComputeGenomeHeroLoader backgroundColor="#f7f8f3" />
      <div className="pointer-events-none absolute left-[-8vw] top-[104px] z-[1] h-[560px] w-[min(820px,72vw)] rounded-[44%_56%_62%_38%/48%_42%_58%_52%] bg-[radial-gradient(circle_at_35%_38%,rgba(255,255,255,.96),rgba(255,255,255,.78)_36%,rgba(255,255,255,.42)_58%,rgba(255,255,255,0)_76%)] " />
      <div className="pointer-events-none absolute left-[-11vw] top-[72px] z-[1] h-[660px] w-[min(940px,82vw)] rounded-[48%_52%_58%_42%/42%_50%_50%_58%] bg-[radial-gradient(circle_at_38%_42%,rgba(247,248,243,.78),rgba(247,248,243,.38)_48%,rgba(197,255,46,.08)_66%,rgba(247,248,243,0)_82%)] " />
      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[720px] max-w-[1440px] items-center overflow-hidden px-5 py-20 sm:px-8 lg:px-12 xl:px-16">
        <div className="pointer-events-auto w-[calc(100vw-40px)] min-w-0 max-w-[680px] sm:w-full">
          <h1 className="demo-heading max-w-[340px] text-base-1000 sm:max-w-[760px]">
            <span
              className={cn(
                'block text-[50px] leading-[.88] sm:text-[82px] lg:text-[108px]',
                isGerman && 'text-[44px] sm:text-[70px] lg:text-[92px]',
              )}
            >
              {translate('hero.title', 'Trusted AI')}
            </span>
          </h1>

          <p className="mt-7 max-w-[330px] text-[21px] leading-[1.14] text-base-900 sm:max-w-[620px] sm:text-[31px]">
            {translate('hero.subtitle', 'Private execution. Verifiable results.')}
          </p>

          <p className="mt-6 max-w-[330px] text-[14px] leading-7 text-base-800 sm:max-w-[560px] sm:text-[15px]">
            {translate(
              'hero.body',
              'Run agents, private LLM models, and GPU jobs inside hardware-backed TEEs. Keep secrets private, and prove what ran.',
            )}
          </p>

          <div className="mt-10 flex max-w-[330px] flex-wrap gap-2 sm:max-w-none">
            <CopyInstallButton />
            <a
              href="https://cloud.phala.com/register"
              className="inline-flex h-11 items-center rounded-[4px] bg-base-1000 px-4 text-[15px] font-medium text-base-50 transition hover:opacity-90"
            >
              {translate('hero.startBuilding', 'Start building')}
            </a>
            <Link
              href={href('/contact')}
              className="inline-flex h-11 items-center rounded-[4px] border border-base-1000/15 bg-white/70 px-4 text-[15px] font-medium text-base-1000 transition hover:bg-white"
            >
              {translate('hero.talkToSales', 'Talk to sales')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
