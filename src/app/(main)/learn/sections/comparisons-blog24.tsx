import { format } from 'date-fns'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { Badge } from '@/components/ui/badge'
import { CdnImage } from '@/components/ui/cdn-image'
import type { ParsedListPage } from '@/lib/notion-client'
import { getLearnArticleCover } from './article-cover'

interface ComparisonsBlog24Props {
  articles: ParsedListPage[]
}

export default function ComparisonsBlog24({
  articles,
}: ComparisonsBlog24Props) {
  if (!articles.length) return null

  return (
    <section className="border-border border-b bg-[#070908] px-5 py-12 text-white sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-8 grid gap-4 lg:grid-cols-[0.7fr_0.3fr]">
          <h2 className="font-display text-4xl leading-tight md:text-5xl">
            Compare Technologies
          </h2>
          <p className="text-lg leading-relaxed text-white/68">
            Understand the differences between confidential computing and other
            security approaches.
          </p>
        </div>

        <div className="grid gap-px border border-white/14 bg-white/14">
          {articles.map((article) => (
            <article
              key={article.id}
              className="grid gap-px bg-white/14 md:grid-cols-[260px_minmax(0,1fr)]"
            >
              <Link
                href={`/learn/${article.slug}`}
                className="relative min-h-[180px] overflow-hidden bg-[#f7f8f3]"
              >
                <CdnImage
                  src={getLearnArticleCover(article)}
                  alt={article.title}
                  fill
                  sizes="(min-width: 768px) 260px, 100vw"
                  className="object-cover object-center transition duration-300 hover:scale-[1.04]"
                />
              </Link>
              <div className="bg-[#070908] p-5">
                <div className="mb-4 flex items-center gap-4 text-sm text-white/58">
                  <Badge variant="secondary" className="rounded-none">
                    Comparison
                  </Badge>
                  {article.publishedDate && (
                    <span suppressHydrationWarning>
                      {format(new Date(article.publishedDate), 'MMM dd, yyyy')}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold leading-tight lg:text-2xl">
                  <Link
                    href={`/learn/${article.slug}`}
                    className="hover:text-[#c5ff2e]"
                  >
                    {article.title}
                  </Link>
                </h3>
                <Link
                  href={`/learn/${article.slug}`}
                  className="mt-6 inline-flex items-center font-mono text-xs font-bold uppercase tracking-[.08em] text-[#c5ff2e]"
                >
                  Read comparison
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
