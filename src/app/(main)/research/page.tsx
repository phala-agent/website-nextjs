import type { Metadata } from 'next'

import { ExaSurface } from '@/components/product/exa-typography'
import { PaperCard } from '@/components/research/paper-card'
import { ResearchGrid } from '@/components/research/research-grid'
import { researchPapers } from '@/data/research-papers'
import { localizeHref } from '@/i18n/config'
import { getLingoMessage, getMessages, getRequestLocale } from '@/i18n/server'
import { makeMetadata } from '@/lib/metadata'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('research', {
    title: 'Phala Research — Trusted AI, TEEs & Secure GPU Inference',
    description:
      'Phala research toward trusted AI: trusted execution environments, secure GPU inference, and verifiable systems. Read the abstracts and full PDFs.',
    keywords: [
      'confidential computing research',
      'GPU TEE benchmark',
      'Intel TDX research',
      'dstack',
      'remote attestation',
      'LLM serving performance',
      'verifiable AI',
      'Phala research papers',
    ],
  })
}

export default async function ResearchPage() {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const t = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `research.${key}`, fallback)
  const hrefForSlug = (slug: string) =>
    localizeHref(`/research/${slug}`, locale)

  const sorted = [...researchPapers].sort((a, b) =>
    b.date.localeCompare(a.date),
  )
  const featured = sorted.find((p) => p.featured) ?? sorted[0]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Phala Research',
    description:
      'Research papers from Phala on confidential computing, TEEs, verifiable systems, and AI safety.',
    url: 'https://phala.com/research',
    hasPart: sorted.map((p) => ({
      '@type': 'ScholarlyArticle',
      headline: p.title,
      author: p.authors.map((name) => ({ '@type': 'Person', name })),
      datePublished: p.date,
      url: `https://phala.com/research/${p.slug}`,
      sameAs: `https://arxiv.org/abs/${p.arxivId}`,
    })),
  }

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>

      <main className="bg-[#f7f8f3]">
        {/* Hero — compact headline */}
        <section className="px-5 pt-10 pb-6 sm:px-8 lg:px-12 lg:pt-14 lg:pb-8">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <h1 className="font-display flex items-center gap-3 text-[40px] leading-[1] sm:text-[52px] lg:text-[60px]">
              <span className="inline-block size-2.5 rounded-full bg-primary" />
              Phala Research
            </h1>
            <p className="max-w-md text-[15px] leading-6 text-muted-foreground">
              {t(
                'heroCopy',
                'Our research toward trusted AI — trusted execution environments, secure GPU inference, and verifiable systems you can check yourself.',
              )}
            </p>
          </div>
        </section>

        {/* Latest paper — wide featured card */}
        {featured && (
          <section className="px-5 pb-2 sm:px-8 lg:px-12">
            <div className="mx-auto max-w-[1180px]">
              <div className="mb-4 flex items-center gap-4">
                <p className="shrink-0 font-mono text-[11px] uppercase tracking-[.1em] text-muted-foreground">
                  {t('latest', 'Latest')}
                </p>
                <span className="h-px flex-1 bg-border" />
              </div>
              <PaperCard
                paper={featured}
                href={hrefForSlug(featured.slug)}
                featured
                priority
                readPaperLabel={t('readPaper', 'Read paper')}
              />
            </div>
          </section>
        )}

        {/* All papers, filterable */}
        <section className="px-5 pt-12 pb-16 sm:px-8 lg:px-12 lg:pt-16 lg:pb-24">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-7 flex items-center gap-4">
              <h2 className="font-display shrink-0 text-2xl leading-tight text-foreground sm:text-3xl">
                {t('allPapers', 'All papers')}
              </h2>
              <span className="h-px flex-1 bg-border" />
            </div>
            <ResearchGrid
              papers={sorted.filter((p) => p.slug !== featured?.slug)}
              locale={locale}
              allLabel={t('filterAll', 'All')}
            />
          </div>
        </section>
      </main>
    </ExaSurface>
  )
}
