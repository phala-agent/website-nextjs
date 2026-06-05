import { format } from 'date-fns'
import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import PostCard from '@/components/post-card'
import { ExaSurface } from '@/components/product/exa-typography'
import TagSearch from '@/components/TagSearch'
import { CdnImage } from '@/components/ui/cdn-image'
import { env } from '@/env'
import { localizeHref } from '@/i18n/config'
import { getLingoMessage, getMessages, getRequestLocale } from '@/i18n/server'
import { makeMetadata } from '@/lib/metadata'
import type { ParsedListPage } from '@/lib/notion-client'
import { queryDatabase } from '@/lib/notion-client'
import { getLearnArticleCover } from './sections/article-cover'

export const revalidate = 7200

const hiddenTags = new Set([
  'Changelog',
  'not-listed',
  'Pinned',
  'Weekly report',
  'Monthly report',
])

function countTags(pages: ParsedListPage[]) {
  const counts: Record<string, number> = {}
  for (const page of pages) {
    for (const tag of page.tags) {
      if (hiddenTags.has(tag)) continue
      counts[tag] = (counts[tag] || 0) + 1
    }
  }
  return counts
}

async function getLearnData() {
  const { pages } = await queryDatabase(
    {
      database_id: env.NOTION_LEARN_DATABASE_ID,
      filter: {
        and: [
          {
            property: 'Status',
            status: { equals: 'Published' },
          },
          {
            property: 'Tags',
            multi_select: { does_not_contain: 'Changelog' },
          },
          {
            property: 'Tags',
            multi_select: { does_not_contain: 'not-listed' },
          },
        ],
      },
      sorts: [{ property: 'Published Time', direction: 'descending' }],
      page_size: 100,
    },
    { tags: ['learn', 'learn-articles'] },
  )

  const tagCounts = countTags(pages)
  const tags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag]) => tag)

  const highlightArticles = pages.filter((page) =>
    page.tags.some((tag) =>
      ['Pinned', 'Weekly report', 'Monthly report'].includes(tag),
    ),
  )

  return {
    featuredArticles: [
      ...(highlightArticles.length ? highlightArticles : pages),
      ...pages,
    ].filter(
      (page, index, list) =>
        list.findIndex((item) => item.id === page.id) === index,
    ),
    tags,
    tagCounts,
    allArticles: pages,
  }
}

function ArticleImage({
  article,
  priority = false,
}: {
  article: ParsedListPage
  priority?: boolean
}) {
  return (
    <div className="overflow-hidden rounded-[4px] border border-border bg-[#f7f8f3]">
      <CdnImage
        src={getLearnArticleCover(article)}
        alt={article.title}
        width={priority ? 1200 : 824}
        height={priority ? 630 : 433}
        className="aspect-[1200/630] w-full object-cover transition duration-300 group-hover:scale-[1.025]"
        sizes={
          priority
            ? '(min-width: 1024px) 760px, 100vw'
            : '(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw'
        }
      />
    </div>
  )
}

function ArticleDate({ article }: { article: ParsedListPage }) {
  if (!article.publishedDate) return null

  return (
    <p
      className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground"
      suppressHydrationWarning
    >
      {format(new Date(article.publishedDate), 'MMM dd, yyyy')}
    </p>
  )
}

function FeaturedLearn({
  articles,
  hrefFor,
}: {
  articles: ParsedListPage[]
  hrefFor: (href: string) => string
}) {
  if (!articles.length) return null

  const [major, ...secondary] = articles.slice(0, 3)

  return (
    <section className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,.65fr)]">
      <Link
        href={hrefFor(`/learn/${major.slug}`)}
        className="group block space-y-4"
        aria-label={`Read ${major.title}`}
      >
        <ArticleImage article={major} priority />
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {major.tags.slice(0, 2).map((tag) => (
              <span
                key={`major-${tag}`}
                className="border border-border bg-background px-2.5 py-1 font-mono text-[11px] uppercase tracking-[.08em] text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
          <h2 className="exa-blog-feature-title max-w-[780px] text-pretty transition group-hover:text-muted-foreground">
            {major.title}
          </h2>
          <div className="flex items-center gap-3">
            <ArticleDate article={major} />
            <ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-foreground" />
          </div>
        </div>
      </Link>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
        {secondary.map((article) => (
          <Link
            key={article.id}
            href={hrefFor(`/learn/${article.slug}`)}
            className="group block space-y-3"
            aria-label={`Read ${article.title}`}
          >
            <ArticleImage article={article} />
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                {article.tags.slice(0, 2).map((tag) => (
                  <span
                    key={`${article.id}-${tag}`}
                    className="border border-border bg-background px-2.5 py-1 font-mono text-[11px] uppercase tracking-[.08em] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="exa-blog-card-title line-clamp-2 min-h-[49px] text-pretty transition group-hover:text-muted-foreground">
                {article.title}
              </h3>
              <ArticleDate article={article} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('learn', {
    title: 'Learn Confidential Computing - Phala Network',
    description:
      'Master confidential computing from basics to advanced. Learn what TEE is, how to build secure AI, explore real-world use cases, and dive into advanced topics.',
  })
}

export default async function LearnPage() {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const translate = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `content.learn.${key}`, fallback)
  const hrefFor = (href: string) => localizeHref(href, locale)
  const data = await getLearnData()

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <section className="px-5 pt-8 pb-5 sm:px-8 lg:px-12 lg:pt-10">
        <div className="mx-auto max-w-[1180px]">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[620px]">
              <div className="exa-kicker mb-4 font-mono uppercase tracking-[.08em]">
                {translate('eyebrow', 'Learn')}
              </div>
              <h1 className="max-w-[620px] text-balance font-display text-[34px] leading-[1.06] sm:text-[42px] lg:text-[48px]">
                {translate('title', 'Private compute, explained for builders.')}
              </h1>
            </div>
            <p className="max-w-[460px] text-[17px] leading-7 text-muted-foreground lg:pb-1">
              {translate(
                'copy',
                'Guides, comparisons, and field notes for shipping AI systems where secrets stay private and proofs stay inspectable.',
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <FeaturedLearn articles={data.featuredArticles} hrefFor={hrefFor} />
        </div>
      </section>

      <section className="px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-6 border-border border-b pb-5">
            <div className="exa-kicker mb-5 font-mono uppercase tracking-[.08em]">
              {translate('topics', 'Topics')}
            </div>
            <TagSearch
              tags={data.tags}
              tagCounts={data.tagCounts}
              basePath="/learn/tags"
            />
          </div>

          <div className="mb-8 flex items-end justify-between gap-6">
            <h2 className="font-mono text-sm font-bold uppercase tracking-[.08em] text-muted-foreground">
              {translate('latest', 'Latest articles')}
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
            {data.allArticles.map((article) => (
              <PostCard key={article.id} page={article} basePath="/learn" />
            ))}
          </div>
        </div>
      </section>
    </ExaSurface>
  )
}
