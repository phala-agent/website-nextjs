import { ArrowUpRight, FileText, ShieldCheck } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { ExaSurface } from '@/components/product/exa-typography'
import { SuccessStoryCard } from '@/components/success-story-card'
import { successStories } from '@/data/success-stories-data'
import { makeDescription, makeTitle } from '@/lib/seo'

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
        <section className="border-border border-b bg-[#f7f8f3] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="mx-auto grid max-w-[1220px] gap-px border border-border bg-border lg:grid-cols-[minmax(0,1fr)_420px]">
            <div className="bg-background p-6 sm:p-8 lg:p-10">
              <div className="exa-kicker mb-6 font-mono uppercase tracking-[.08em]">
                Success stories
              </div>
              <h1 className="exa-hero-claim max-w-4xl text-balance">
                Proof-backed private AI in production.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Case studies for teams that need private model calls, governed
                data paths, and evidence that survives the vendor dashboard.
              </p>
            </div>

            <div className="grid bg-[#070908] text-white sm:grid-cols-3 lg:grid-cols-1">
              {[
                ['05', 'field reports'],
                ['03', 'regulated sectors'],
                ['PDF', 'evidence packs'],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="border-white/14 border-b p-6 last:border-b-0 sm:border-r sm:last:border-r-0 lg:border-r-0"
                >
                  <div className="font-mono text-xs uppercase tracking-[.08em] text-primary">
                    {label}
                  </div>
                  <div className="font-display mt-4 text-5xl leading-none">
                    {value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-border border-b bg-background px-5 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1220px] gap-px border border-border bg-border md:grid-cols-2">
            <div className="flex items-start gap-4 bg-background p-5">
              <ShieldCheck className="mt-1 size-5 shrink-0 text-primary" />
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-[.08em] text-muted-foreground">
                  What to look for
                </div>
                <p className="mt-2 text-lg leading-snug">
                  Workloads where privacy, compliance, and verifiable execution
                  are buying criteria.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="group flex items-center justify-between gap-6 bg-background p-5 transition hover:bg-primary"
            >
              <div className="flex items-start gap-4">
                <FileText className="mt-1 size-5 shrink-0" />
                <div>
                  <div className="font-mono text-xs font-bold uppercase tracking-[.08em] text-muted-foreground group-hover:text-[#070908]/62">
                    Talk to expert
                  </div>
                  <p className="mt-2 text-lg leading-snug">
                    Get help mapping your private compute path.
                  </p>
                </div>
              </div>
              <ArrowUpRight className="size-5 shrink-0 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </section>

        <section className="bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
          <div className="mx-auto max-w-[1220px]">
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
              {successStories.map((story) => (
                <SuccessStoryCard key={story.id} story={story} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </ExaSurface>
  )
}
