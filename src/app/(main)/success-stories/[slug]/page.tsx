import { ArrowLeft, ArrowUpRight, Download, FileText } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ExaSurface } from '@/components/product/exa-typography'
import { SuccessStoryCard } from '@/components/success-story-card'
import {
  getSuccessStoryBySlug,
  successStories,
} from '@/data/success-stories-data'

interface SuccessStoryPageProps {
  params: Promise<{
    slug: string
  }>
}

export const dynamicParams = false

export async function generateStaticParams() {
  return successStories.map((story) => ({
    slug: story.slug,
  }))
}

export async function generateMetadata({
  params,
}: SuccessStoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const story = getSuccessStoryBySlug(slug)

  if (!story) {
    notFound()
  }

  return {
    title: `${story.category.replace('\n', ' ')} + AI: ${story.title} - Success Story`,
    description: story.description,
  }
}

export default async function SuccessStoryPage({
  params,
}: SuccessStoryPageProps) {
  const { slug } = await params
  const story = getSuccessStoryBySlug(slug)

  if (!story) {
    notFound()
  }

  const otherStories = successStories.filter((s) => s.slug !== slug).slice(0, 4)
  const category = story.category.replace('\n', ' ')

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <main>
        <section className="border-border border-b bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-[1180px]">
            <Link
              href="/success-stories"
              className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground transition hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              Success stories
            </Link>

            <div className="grid gap-px border border-border bg-border lg:grid-cols-[minmax(0,1fr)_380px]">
              <div className="bg-background p-6 sm:p-8 lg:p-10">
                <div className="exa-kicker mb-6 font-mono uppercase tracking-[.08em]">
                  {category} case study
                </div>
                <h1 className="exa-hero-claim max-w-4xl text-balance">
                  {story.title}
                </h1>
                <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  {story.description}
                </p>
              </div>

              <div className="grid bg-[#070908] text-white">
                {story.stats.map((stat, index) => (
                  <div
                    key={`${story.id}-stat-${index}`}
                    className="border-white/14 border-b p-6 last:border-b-0"
                  >
                    <div className="font-mono text-xs uppercase tracking-[.08em] text-primary">
                      Signal 0{index + 1}
                    </div>
                    <div className="mt-4 text-2xl leading-tight">
                      {stat.replace('• ', '')}
                    </div>
                  </div>
                ))}
                <div className="p-6">
                  <div className="font-mono text-xs uppercase tracking-[.08em] text-primary">
                    Report
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={story.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 border border-white/18 bg-white/10 px-4 text-sm transition hover:border-primary hover:bg-primary hover:text-[#070908]"
                    >
                      View
                      <ArrowUpRight className="size-4" />
                    </a>
                    <a
                      href={story.pdfPath}
                      download
                      className="inline-flex h-11 items-center justify-center gap-2 border border-white/18 px-4 text-sm transition hover:border-primary hover:bg-primary hover:text-[#070908]"
                    >
                      <Download className="size-4" />
                      PDF
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex h-11 items-center justify-center gap-2 border border-primary bg-primary px-4 text-sm text-[#070908] transition hover:bg-primary/85"
                    >
                      Talk to expert
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-border border-b px-5 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border md:grid-cols-3">
            {[
              [
                'Trust boundary',
                'Private data and model context stay inside the measured runtime.',
              ],
              [
                'Evidence path',
                'The report packages the proof points buyers need to evaluate the deployment.',
              ],
              [
                'Next step',
                'Use the pattern as a reference for your own confidential AI workload.',
              ],
            ].map(([label, body]) => (
              <div key={label} className="bg-background p-5">
                <FileText className="mb-8 size-5 text-primary" />
                <div className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
                  {label}
                </div>
                <p className="mt-3 text-lg leading-snug">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-[1180px]">
            {/* Section header with primary actions */}
            <div className="mb-6 grid gap-4 sm:flex sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
                  Full report
                </p>
                <h2 className="mt-3 font-display text-2xl leading-tight text-foreground sm:text-3xl">
                  {story.title} · {category}
                </h2>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={story.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 border border-border bg-background px-4 font-mono text-[12px] text-foreground transition hover:border-foreground hover:bg-muted"
                >
                  Open in new tab
                  <ArrowUpRight className="size-3.5" />
                </a>
                <a
                  href={story.pdfPath}
                  download
                  className="inline-flex h-11 items-center gap-1.5 border border-foreground bg-foreground px-4 font-mono text-[12px] text-background transition hover:bg-foreground/90"
                >
                  <Download className="size-3.5" />
                  Download PDF
                </a>
              </div>
            </div>

            {/* Document viewer frame */}
            <div className="mx-auto max-w-[980px] overflow-hidden border border-border bg-background shadow-[0_2px_24px_-12px_rgba(9,11,10,.18)]">
              <iframe
                src={`${story.pdfPath}#page=1&view=Fit&zoom=page-fit&pagemode=none&toolbar=0&navpanes=0`}
                className="h-[82vh] min-h-[640px] w-full border-0 bg-background"
                title={`${story.title} - ${category} Success Story`}
                loading="lazy"
              />
            </div>

            <div className="mx-auto mt-4 flex max-w-[980px] justify-end">
              <Link
                href="/contact"
                className="group inline-flex h-11 items-center justify-center gap-2 border border-foreground bg-foreground px-4 text-sm text-background transition hover:border-primary hover:bg-primary hover:text-[#070908]"
              >
                Talk to expert
                <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </section>

        {otherStories.length > 0 && (
          <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
            <div className="mx-auto max-w-[1180px]">
              <div className="mb-6 flex items-end justify-between gap-6">
                <h2 className="font-mono text-sm uppercase tracking-[.08em] text-muted-foreground">
                  Other reports
                </h2>
                <div className="hidden h-px flex-1 bg-border sm:block" />
              </div>
              <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
                {otherStories.map((otherStory) => (
                  <SuccessStoryCard key={otherStory.id} story={otherStory} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </ExaSurface>
  )
}
