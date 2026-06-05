import Link from 'next/link'

import { Badge } from '@/components/ui/badge'
import { CdnImage } from '@/components/ui/cdn-image'
import type { ParsedListPage } from '@/lib/notion-client'
import { getLearnArticleCover } from './article-cover'

interface WhatIsBlog1Props {
  articles: ParsedListPage[]
}

export default function WhatIsBlog1({ articles }: WhatIsBlog1Props) {
  if (!articles.length) return null

  return (
    <section className="border-border border-b px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-8 grid gap-4 lg:grid-cols-[0.7fr_0.3fr]">
          <h2 className="font-display text-4xl leading-tight md:text-5xl">
            Start here: what is confidential computing?
          </h2>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            New to confidential computing? Start with these foundational
            concepts and understand the basics.
          </p>
        </div>

        <div className="grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => (
            <Link
              key={article.id}
              href={`/learn/${article.slug}`}
              className="group flex flex-col justify-between overflow-hidden bg-background"
            >
              <div>
                <div className="aspect-3/2 flex overflow-hidden">
                  <div className="flex-1">
                    <div className="relative h-full w-full origin-bottom transition duration-300 group-hover:scale-105">
                      <CdnImage
                        src={getLearnArticleCover(article)}
                        alt={article.title}
                        fill
                        sizes="(min-width: 1280px) 393px, (min-width: 768px) 50vw, 100vw"
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mb-2 line-clamp-3 break-words px-5 pt-4 text-lg font-medium md:mb-3 md:text-2xl">
                {article.title}
              </div>
              <div className="px-5 pb-5">
                <Badge
                  variant="outline"
                  className="rounded-none font-mono uppercase"
                >
                  Basics
                </Badge>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
