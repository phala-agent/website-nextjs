import { ArrowUpRight, BookOpen, Cpu, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

import { CdnImage } from '@/components/ui/cdn-image'
import type { ParsedListPage } from '@/lib/notion-client'
import { getLearnArticleCover } from './article-cover'

interface HeroBlog14Props {
  featuredArticle: ParsedListPage
  popularArticles: ParsedListPage[]
}

export default function HeroBlog14({
  featuredArticle,
  popularArticles,
}: HeroBlog14Props) {
  return (
    <section className="border-border border-b px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-px border border-border bg-border lg:grid-cols-[minmax(0,1fr)_440px]">
          <div className="bg-background p-6 sm:p-8 lg:p-10">
            <div className="mb-6 font-mono text-sm font-bold uppercase tracking-[.08em] text-muted-foreground">
              Learn
            </div>
            <h1 className="max-w-4xl text-balance font-display text-5xl leading-[.98] tracking-normal sm:text-6xl lg:text-7xl">
              Private compute, explained for builders.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Guides, comparisons, and field notes for shipping AI systems where
              secrets stay private and proofs stay inspectable.
            </p>

            <div className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-3">
              {[
                [ShieldCheck, 'TEE basics'],
                [Cpu, 'GPU privacy'],
                [BookOpen, 'Build guides'],
              ].map(([Icon, label]) => (
                <div key={label as string} className="bg-background p-4">
                  <Icon className="mb-8 size-5 text-[#7aaa00]" />
                  <div className="font-mono text-xs font-bold uppercase tracking-[.08em]">
                    {label as string}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link
            href={`/learn/${featuredArticle.slug}`}
            className="group grid min-h-[540px] bg-[#070908] text-white"
          >
            <div className="relative min-h-[280px] overflow-hidden border-white/10 border-b">
              <CdnImage
                src={getLearnArticleCover(featuredArticle)}
                alt={featuredArticle.title}
                fill
                sizes="(min-width: 1024px) 440px, 100vw"
                className="object-cover opacity-76 grayscale transition duration-300 group-hover:scale-[1.03] group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070908] via-[#070908]/24 to-transparent" />
            </div>
            <div className="flex flex-col p-6">
              <div className="mb-5 flex items-center justify-between gap-4 font-mono text-xs font-bold uppercase tracking-[.08em] text-[#c5ff2e]">
                <span>{featuredArticle.tags[0] || 'Featured'}</span>
                <ArrowUpRight className="size-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <h2 className="text-balance text-3xl font-semibold leading-tight">
                {featuredArticle.title}
              </h2>
            </div>
          </Link>
        </div>

        <div className="mt-8 grid gap-px border border-border bg-border md:grid-cols-3">
          {popularArticles.map((article, index) => (
            <Link
              key={article.id}
              href={`/learn/${article.slug}`}
              className="group grid bg-background md:grid-cols-[120px_minmax(0,1fr)]"
            >
              <div className="relative min-h-[140px] overflow-hidden">
                <CdnImage
                  src={getLearnArticleCover(article)}
                  alt={article.title}
                  fill
                  sizes="(min-width: 768px) 120px, 100vw"
                  className="object-cover transition duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex min-h-[140px] flex-col justify-between p-4">
                <div className="font-mono text-xs font-bold uppercase tracking-[.08em] text-muted-foreground">
                  0{index + 1} / {article.tags[0] || 'Article'}
                </div>
                <h3 className="line-clamp-3 text-lg font-semibold leading-tight">
                  {article.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
