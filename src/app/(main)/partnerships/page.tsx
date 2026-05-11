import type { Metadata } from 'next'

import { ExaSurface } from '@/components/product/exa-typography'
import { makeMetadata } from '@/lib/metadata'
import FeaturedLogoFlip from './featured-logo-flip'
import LatestNews from './latest-news'
import { partnersData } from './partners-data'
import PartnershipsClient from './partnerships-client'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('partnerships', {
    title: 'Partners — NVIDIA, Intel, OpenRouter on Phala',
    description:
      'Phala partners with NVIDIA, Intel, OpenRouter, OPPO, Z.AI and 50+ teams across AI, blockchain, security, and decentralized computing.',
    keywords: [
      'Phala partnerships',
      'NVIDIA partner',
      'Intel TDX partner',
      'OpenRouter',
      'OPPO AI',
      'AI ecosystem',
      'TEE partners',
      'decentralized AI partners',
      'confidential computing alliance',
    ],
  })
}

const featuredPartnerNames = [
  'Nvidia',
  'OpenRouter',
  'Z.AI',
  'OPPO',
  'Venice AI',
  'Intel',
  'Near',
  'Uniswap',
  'Flashbots',
  'Crossmint',
]

const featuredPartners = featuredPartnerNames
  .map((name) => partnersData.find((partner) => partner.name === name))
  .filter((partner): partner is NonNullable<typeof partner> => Boolean(partner))

const categoryStats = [
  [
    'AI',
    partnersData.filter((partner) => partner.tags.includes('AI')).length,
    '#c5ff2e',
    '#070908',
  ],
  [
    'GPU',
    partnersData.filter((partner) => partner.tags.includes('GPU')).length,
    '#d5dbf8',
    '#2d3250',
  ],
  [
    'Data',
    partnersData.filter((partner) => partner.tags.includes('Data')).length,
    '#8b9fe0',
    '#101310',
  ],
]

export default function Page() {
  return (
    <ExaSurface className="min-h-screen w-full overflow-x-hidden bg-background text-foreground">
      <main>
        <section className="border-border border-b bg-[#f7f8f3] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="mx-auto grid w-full max-w-[1180px] gap-8 lg:grid-cols-[minmax(0,0.92fr)_520px] lg:items-end">
            <div>
              <p className="exa-kicker font-mono">Partnerships</p>
              <h1 className="mt-5 max-w-[760px] text-balance text-[38px] leading-[.96] sm:text-[68px] lg:text-[76px]">
                The private AI ecosystem.
              </h1>
              <p className="mt-6 max-w-[620px] text-[17px] leading-7 text-muted-foreground sm:text-[18px]">
                Phala works with AI, GPU, data, security, and Web3 teams
                building products where private execution and verifiable results
                matter.
              </p>
              <div className="mt-8 grid max-w-[680px] gap-px border border-border bg-border sm:grid-cols-4">
                {[
                  ['Partners', partnersData.length, '#111510', '#ffffff'],
                  ...categoryStats,
                ].map(([label, value, bg, color]) => (
                  <div
                    key={label}
                    className="p-4"
                    style={{
                      backgroundColor: String(bg),
                      color: String(color),
                    }}
                  >
                    <p className="font-mono text-[11px] text-muted-foreground">
                      {label}
                    </p>
                    <p className="mt-2 text-[22px] leading-tight">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <FeaturedLogoFlip partners={featuredPartners} />
          </div>
        </section>

        <section className="border-border border-b px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
          <div className="mx-auto w-full max-w-[1180px]">
            <PartnershipsClient partnersData={partnersData} />
          </div>
        </section>

        <LatestNews />
      </main>
    </ExaSurface>
  )
}
