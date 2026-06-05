import { format } from 'date-fns'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { Badge } from '@/components/ui/badge'
import { CdnImage } from '@/components/ui/cdn-image'
import type { ParsedListPage } from '@/lib/notion-client'
import { getLearnArticleCover } from './article-cover'

interface AdvancedSectionProps {
  articles: ParsedListPage[]
}

export default function AdvancedSection({ articles }: AdvancedSectionProps) {
  if (!articles.length) return null

  return (
    <section className="px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-8 grid gap-4 lg:grid-cols-[0.7fr_0.3fr]">
          <h2 className="font-display text-4xl leading-tight md:text-5xl">
            Advanced Topics
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Deep dives into cutting-edge confidential computing concepts and
            implementations.
          </p>
        </div>

        <div className="grid gap-px border border-border bg-border">
          {articles.map((article) => (
            <article
              key={article.id}
              className="grid gap-px bg-border md:grid-cols-[260px_minmax(0,1fr)]"
            >
              <Link
                href={`/learn/${article.slug}`}
                className="relative min-h-[180px] overflow-hidden bg-background"
              >
                <CdnImage
                  src={getLearnArticleCover(article)}
                  alt={article.title}
                  fill
                  sizes="(min-width: 768px) 260px, 100vw"
                  className="object-cover object-center transition duration-300 hover:scale-[1.04]"
                />
              </Link>
              <div className="bg-background p-5">
                <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
                  <Badge variant="secondary" className="rounded-none">
                    Advanced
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
                    className="hover:text-[#7aaa00]"
                  >
                    {article.title}
                  </Link>
                </h3>
                <Link
                  href={`/learn/${article.slug}`}
                  className="mt-6 inline-flex items-center font-mono text-xs font-bold uppercase tracking-[.08em] text-[#7aaa00]"
                >
                  Read more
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
