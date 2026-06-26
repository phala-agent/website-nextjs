import { ArrowLeft, ExternalLink } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ExaSurface } from '@/components/product/exa-typography'
import { AuthorList } from '@/components/research/author-avatars'
import { PdfViewer } from '@/components/research/pdf-viewer'
import {
  getPaperBySlug,
  paperArxivUrl,
  paperPdfPath,
  researchPapers,
} from '@/data/research-papers'
import { localizeHref } from '@/i18n/config'
import { getLingoMessage, getMessages, getRequestLocale } from '@/i18n/server'
import { makeMetadata } from '@/lib/metadata'

export function generateStaticParams() {
  return researchPapers.map((p) => ({ slug: p.slug }))
}

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const paper = getPaperBySlug(slug)
  if (!paper)
    return makeMetadata('research', { title: 'Research', description: '' })
  return makeMetadata(`research.${slug}`, {
    title: `${paper.title} — Phala Research`,
    description: paper.summary,
    keywords: [paper.category, 'Phala research', `arXiv ${paper.arxivId}`],
    extra: {
      alternates: { canonical: `https://phala.com/research/${paper.slug}` },
    },
  })
}

export default async function PaperDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const paper = getPaperBySlug(slug)
  if (!paper) notFound()

  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const t = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `research.${key}`, fallback)
  const pdf = paperPdfPath(paper)
  const arxivUrl = paperArxivUrl(paper)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: paper.title,
    abstract: paper.abstract,
    author: paper.authors.map((name) => ({ '@type': 'Person', name })),
    datePublished: paper.date,
    url: `https://phala.com/research/${paper.slug}`,
    sameAs: arxivUrl,
    publisher: { '@type': 'Organization', name: 'Phala' },
  }

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>

      <main className="bg-[#f7f8f3] px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-[1180px]">
          <Link
            href={localizeHref('/research', locale)}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[.08em] text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            {t('backToResearch', 'All research')}
          </Link>

          <div className="mt-6 grid gap-px border border-border bg-border lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            {/* Left: metadata + abstract */}
            <article className="bg-background p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="border border-border bg-[#f7f8f3] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[.08em] text-muted-foreground">
                  {paper.category}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[.06em] text-muted-foreground">
                  {paper.venue} · {formatDate(paper.date)}
                </span>
              </div>

              <h1 className="font-display mt-5 text-balance text-[30px] leading-[1.05] text-foreground sm:text-[38px]">
                {paper.title}
              </h1>

              <AuthorList authors={paper.authors} className="mt-5" />

              <div className="mt-6 flex flex-wrap gap-2">
                <a
                  href={arxivUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-foreground bg-foreground px-4 py-2 font-mono text-[11px] uppercase tracking-[.06em] text-background transition hover:bg-foreground/90"
                >
                  <ExternalLink className="size-3.5" />
                  {t('viewArxiv', 'View on arXiv')}
                </a>
                <a
                  href={pdf}
                  download
                  className="inline-flex items-center gap-2 border border-border bg-background px-4 py-2 font-mono text-[11px] uppercase tracking-[.06em] text-foreground transition hover:border-primary hover:bg-primary"
                >
                  {t('downloadPdf', 'Download PDF')}
                </a>
              </div>

              {paper.highlights.length > 0 && (
                <div className="mt-8">
                  <h2 className="font-mono text-[11px] uppercase tracking-[.08em] text-muted-foreground">
                    {t('highlights', 'Highlights')}
                  </h2>
                  <ul className="mt-3 space-y-2.5">
                    {paper.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex gap-3 text-[14px] leading-6 text-foreground"
                      >
                        <span
                          aria-hidden
                          className="mt-2.5 size-1.5 shrink-0 bg-primary"
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-8">
                <h2 className="font-mono text-[11px] uppercase tracking-[.08em] text-muted-foreground">
                  {t('abstract', 'Abstract')}
                </h2>
                <p className="mt-3 text-[15px] leading-7 text-foreground/90">
                  {paper.abstract}
                </p>
              </div>

              <p className="mt-8 border-border border-t pt-4 font-mono text-[11px] text-muted-foreground">
                arXiv:{paper.arxivId}
              </p>
            </article>

            {/* Right: embedded PDF */}
            <div className="bg-background p-3 sm:p-4 lg:p-5">
              <PdfViewer
                src={pdf}
                arxivUrl={arxivUrl}
                title={paper.arxivId}
                className="h-full"
              />
            </div>
          </div>
        </div>
      </main>
    </ExaSurface>
  )
}
