import type { Metadata } from 'next'
import Link from 'next/link'

import { ExaSurface } from '@/components/product/exa-typography'
import { SuccessStoryCard } from '@/components/success-story-card'
import { successStories } from '@/data/success-stories-data'
import { makeDescription, makeTitle } from '@/lib/seo'
import ContactForm from '../contact/form'

// Keywords from CSV row 14: confidential AI case studies, private AI success stories, TEE use cases, secure AI usecase, private AI usecases
export const metadata: Metadata = {
  title: makeTitle('Success Stories - Confidential AI Case Studies'),
  description: makeDescription(
    'Discover how leading companies leverage confidential AI and TEE technology. Real-world private AI success stories across healthcare, finance, and enterprise sectors.',
  ),
  keywords: [
    'confidential AI case studies',
    'private AI success stories',
    'TEE use cases',
    'secure AI usecase',
    'private AI usecases',
  ],
}

export default function SuccessStoriesPage() {
  const sectors = successStories.map((story) => story.category.replace('\n', ' '))

  // SEO: JSON-LD CollectionPage Schema
  const collectionPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Success Stories - Confidential AI Case Studies',
    description:
      'Real-world success stories of companies using Phala confidential AI and TEE technology for private, secure AI deployments.',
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
          name: 'Success Stories',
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
                  Success stories
                </div>
                <h1 className="font-display max-w-4xl text-[48px] leading-[.96] text-balance sm:text-[64px] lg:text-[78px]">
                  Private AI proof by industry.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                  Case studies for teams that need private model calls, governed
                  data paths, and evidence that survives the vendor dashboard.
                </p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {['private inference', 'sealed data', 'GPU TEE', 'AI agents'].map(
                    (item) => (
                      <span
                        key={item}
                        className="border border-border bg-[#f7f8f3] px-3 py-2 font-mono text-[11px] uppercase tracking-[.08em] text-muted-foreground"
                      >
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>

            <div className="grid bg-[#070908] text-white">
              <div className="border-white/14 border-b p-6">
                <div className="font-mono text-xs uppercase tracking-[.08em] text-primary">
                  evidence library
                </div>
                <div className="font-display mt-4 text-5xl leading-none">
                  05
                </div>
                <p className="mt-3 text-sm leading-6 text-white/62">
                  Industry pages with mockups, use cases, and downloadable
                  reports.
                </p>
              </div>
              <div className="grid gap-px bg-white/14">
                {sectors.map((sector, index) => (
                  <div
                    key={sector}
                    className="flex items-center justify-between bg-[#070908] px-5 py-3"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[.08em] text-white/55">
                      0{index + 1}
                    </span>
                    <span className="text-sm">{sector}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
                  Reports
                </p>
                <h2 className="mt-2 text-3xl leading-tight text-foreground sm:text-4xl">
                  Production evidence library.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-muted-foreground sm:text-right">
                Browse private AI deployments by sector, trust boundary, and
                proof pattern.
              </p>
            </div>
            <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {successStories.map((story, index) => (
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
            <div className="bg-[#101310] p-3 text-white sm:p-4">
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
                  Founder welcome video
                </p>
                <p className="font-mono text-[12px] text-primary">16 sec</p>
              </div>
            </div>

            <div className="bg-card">
              <div className="sm:p-4">
                <ContactForm />
              </div>
              <p className="border-border border-t px-5 py-4 text-[12px] leading-5 text-muted-foreground [overflow-wrap:anywhere] sm:px-4">
                By submitting, you agree to our{' '}
                <Link href="/terms" className="underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="underline">
                  Privacy Policy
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
