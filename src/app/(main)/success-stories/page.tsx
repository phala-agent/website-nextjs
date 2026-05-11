import type { Metadata } from 'next'
import Link from 'next/link'

import { ListingVideoAnime } from '@/components/ascii-anime/listing-video'
import { ExaSurface } from '@/components/product/exa-typography'
import { SuccessStoryCard } from '@/components/success-story-card'
import { successStories } from '@/data/success-stories-data'
import { localizeHref } from '@/i18n/config'
import { getLingoMessage, getMessages, getRequestLocale } from '@/i18n/server'
import { localizeSuccessStory } from '@/i18n/success-stories'
import { makeMetadata } from '@/lib/metadata'
import ContactForm from '../contact/form'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('successStories', {
    title: 'Success Stories — Confidential AI Case Studies',
    description:
      'Real confidential AI deployments across finance, healthcare, legal, AI SaaS, and decentralized AI. Case studies, mockups, and downloadable evidence reports.',
    keywords: [
      'confidential AI case studies',
      'private AI success stories',
      'TEE use cases',
      'private AI usecases',
      'finance confidential AI',
      'healthcare confidential AI',
      'legal AI privilege',
      'AI SaaS TEE',
      'decentralized AI proof',
    ],
  })
}

export default async function SuccessStoriesPage() {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const translate = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `successStories.${key}`, fallback)
  const tc = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `contact.${key}`, fallback)
  const hrefFor = (href: string) => localizeHref(href, locale)
  const stories = successStories.map((story) =>
    localizeSuccessStory(locale, messages, story),
  )

  // SEO: JSON-LD CollectionPage Schema
  const collectionPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: translate('metaName', 'Success Stories - Confidential AI Case Studies'),
    description: translate(
      'metaDescription',
      'Real-world success stories of companies using Phala confidential AI and TEE technology for private, secure AI deployments.',
    ),
    url: 'https://phala.com/success-stories',
    publisher: {
      '@type': 'Organization',
      name: 'Phala',
      url: 'https://phala.com',
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://phala.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: translate('eyebrow', 'Success Stories'),
          item: 'https://phala.com/success-stories',
        },
      ],
    },
  }

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <script type="application/ld+json">
        {JSON.stringify(collectionPageJsonLd)}
      </script>

      <main>
        <section className="border-border border-b bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border lg:grid-cols-[minmax(0,1fr)_400px]">
            <div className="relative overflow-hidden bg-background p-6 sm:p-8 lg:p-10">
              <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(90deg,rgba(197,255,46,.28),rgba(139,159,224,.2),transparent)]" />
              <div className="relative">
                <div className="exa-kicker mb-5 font-mono uppercase tracking-[.08em]">
                  {translate('eyebrow', 'Success stories')}
                </div>
                <h1 className="font-display max-w-4xl text-[48px] leading-[.96] text-balance sm:text-[64px] lg:text-[78px]">
                  {translate('heroTitle', 'Private AI proof by industry.')}
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                  {translate(
                    'heroCopy',
                    'Case studies for teams that need private model calls, governed data paths, and evidence that survives the vendor dashboard.',
                  )}
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {[
                    translate('heroTags.0', 'private inference'),
                    translate('heroTags.1', 'sealed data'),
                    translate('heroTags.2', 'GPU TEE'),
                    translate('heroTags.3', 'AI agents'),
                  ].map((item) => (
                      <span
                        key={item}
                        className="border border-border bg-[#f7f8f3] px-3 py-2 font-mono text-[11px] uppercase tracking-[.08em] text-muted-foreground"
                      >
                        {item}
                      </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right hero panel: forest-green ground for the
             * christmas-tree anime. Matches the colored-panel pattern
             * used by every story page (no copy, just the visual). */}
            <div className="relative overflow-hidden bg-[#061410] p-5 text-primary">
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.10)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,.10)_1px,transparent_1px)] bg-[size:42px_42px] opacity-30" />
              <div className="relative flex h-full min-h-[320px] flex-col items-center justify-center border border-primary/25 bg-white/5 p-5">
                <ListingVideoAnime />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
                  {translate('reportsEyebrow', 'Reports')}
                </p>
                <h2 className="mt-2 text-3xl leading-tight text-foreground sm:text-4xl">
                  {translate('reportsTitle', 'Production evidence library.')}
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-muted-foreground sm:text-right">
                {translate(
                  'reportsCopy',
                  'Browse private AI deployments by sector, trust boundary, and proof pattern.',
                )}
              </p>
            </div>
            <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {stories.map((story, index) => (
                <SuccessStoryCard
                  key={story.id}
                  story={story}
                  featured={index === 0}
                  className={index === 0 ? 'lg:col-span-2' : undefined}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="border-border border-t bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
          <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border lg:grid-cols-[320px_1fr] lg:items-stretch">
            <div className="hidden bg-[#101310] p-3 text-white sm:p-4 lg:block">
              <div className="overflow-hidden border border-white/12 bg-black">
                <video
                  className="aspect-[9/16] w-full bg-black object-contain"
                  autoPlay
                  controls
                  loop
                  muted
                  playsInline
                  preload="auto"
                >
                  <source src="/contact/contact-phala.mp4" type="video/mp4" />
                  <track
                    src="/contact/contact-phala.vtt"
                    kind="subtitles"
                    srcLang="en"
                    label="English"
                    default
                  />
                </video>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <p className="text-[18px] leading-tight">
                  {tc('videoTitle', 'Founder welcome video')}
                </p>
                <p className="font-mono text-[12px] text-primary">
                  {tc('videoDuration', '16 sec')}
                </p>
              </div>
            </div>

            <div className="bg-card">
              <div className="sm:p-4">
                <ContactForm />
              </div>
              <p className="border-border border-t px-5 py-4 text-[12px] leading-5 text-muted-foreground [overflow-wrap:anywhere] sm:px-4">
                {tc('termsPrefix', 'By submitting, you agree to our')}{' '}
                <Link href={hrefFor('/terms')} className="underline">
                  {tc('terms', 'Terms of Service')}
                </Link>{' '}
                {tc('and', 'and')}{' '}
                <Link href={hrefFor('/privacy')} className="underline">
                  {tc('privacy', 'Privacy Policy')}
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
    </ExaSurface>
  )
}
