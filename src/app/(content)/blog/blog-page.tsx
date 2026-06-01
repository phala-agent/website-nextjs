import { ArrowRight, Rss } from 'lucide-react'
import type { Metadata } from 'next'
import { unstable_cache } from 'next/cache'

import { ExaSurface } from '@/components/product/exa-typography'
import TagSearch from '@/components/TagSearch'
import { env } from '@/env'
import { type Locale, localeEntries, localizeHref } from '@/i18n/config'
import { getLingoMessage, getMessage, getMessages } from '@/i18n/server'
import { queryDatabase } from '@/lib/notion-client'
import { retrieveTags } from '@/lib/post'
import { makeDescription, makeTitle } from '@/lib/seo'
import Banners from './banner'
import List from './list'

export const blogRevalidateSeconds = 3600

function countTags(pages: Awaited<ReturnType<typeof queryDatabase>>['pages']) {
  const counts: Record<string, number> = {}
  for (const page of pages) {
    for (const tag of page.tags) {
      if (tag === 'Changelog' || tag === 'Pinned' || tag === 'not-listed') {
        continue
      }
      counts[tag] = (counts[tag] || 0) + 1
    }
  }
  return counts
}

async function getAllPublishedPostPages() {
  const pages = []
  let startCursor: string | null = null

  do {
    const result = await queryDatabase(
      {
        database_id: env.NOTION_POSTS_DATABASE_ID,
        filter: {
          and: [
            {
              property: 'Status',
              status: {
                equals: 'Published',
              },
            },
            {
              property: 'Post Type',
              select: {
                equals: 'Post',
              },
            },
            {
              property: 'Tags',
              multi_select: {
                does_not_contain: 'Changelog',
              },
            },
            {
              property: 'Tags',
              multi_select: {
                does_not_contain: 'not-listed',
              },
            },
          ],
        },
        sorts: [
          {
            property: 'Published Time',
            direction: 'descending',
          },
        ],
        page_size: 100,
        ...(startCursor ? { start_cursor: startCursor } : {}),
      },
      { tags: ['blog', 'blog-tag-counts'] },
    )

    pages.push(...result.pages)
    startCursor = result.next_cursor
  } while (startCursor)

  return pages
}

async function getBlogDataUncached() {
  const [tags, queryBannerPages, postsResult, allPublishedPages] =
    await Promise.all([
      retrieveTags(),
      queryDatabase(
        {
          database_id: env.NOTION_POSTS_DATABASE_ID,
          filter: {
            or: [
              {
                property: 'Tags',
                multi_select: {
                  contains: 'Weekly report',
                },
              },
              {
                property: 'Tags',
                multi_select: {
                  contains: 'Monthly report',
                },
              },
              {
                property: 'Tags',
                multi_select: {
                  contains: 'Pinned',
                },
              },
            ],
          },
          sorts: [
            {
              property: 'Published Time',
              direction: 'descending',
            },
          ],
          page_size: 5,
        },
        { tags: ['blog', 'blog-banners'] },
      ),
      queryDatabase(
        {
          database_id: env.NOTION_POSTS_DATABASE_ID,
          filter: {
            and: [
              {
                property: 'Status',
                status: {
                  equals: 'Published',
                },
              },
              {
                property: 'Post Type',
                select: {
                  equals: 'Post',
                },
              },
              {
                property: 'Tags',
                multi_select: {
                  does_not_contain: 'Changelog',
                },
              },
              {
                property: 'Tags',
                multi_select: {
                  does_not_contain: 'not-listed',
                },
              },
            ],
          },
          sorts: [
            {
              property: 'Published Time',
              direction: 'descending',
            },
          ],
          page_size: 18,
        },
        { tags: ['blog', 'blog-posts'] },
      ),
      getAllPublishedPostPages(),
    ])
  const tagCounts = countTags(allPublishedPages)

  return {
    tags: tags.filter((tag) => tagCounts[tag] > 0),
    tagCounts,
    initialPages: postsResult.pages,
    initialCursor: postsResult.next_cursor,
    bannerPages: queryBannerPages ? queryBannerPages.pages : [],
  }
}

const getBlogData = unstable_cache(getBlogDataUncached, ['blog-index-data'], {
  revalidate: blogRevalidateSeconds,
  tags: ['notion', 'blog', 'blog-posts', 'blog-banners'],
})

function absoluteUrl(pathname: string) {
  return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}${pathname}`
}

export function generateBlogMetadata(locale: Locale): Metadata {
  const messages = getMessages(locale)
  const t = (key: string, fallback: string) =>
    getMessage(messages, `meta.blog.${key}`, fallback)
  const path = localizeHref('/blog', locale)

  return {
    title: makeTitle(t('title', 'Blog')),
    description: makeDescription(
      t(
        'description',
        'Confidential AI engineering notes, TEE deep dives, and product updates from the Phala team.',
      ),
    ),
    alternates: {
      canonical: absoluteUrl(path),
      languages: Object.fromEntries(
        localeEntries.map((entry) => [
          entry.code,
          absoluteUrl(localizeHref('/blog', entry.code)),
        ]),
      ),
    },
  }
}

export async function BlogIndexPage({ locale }: { locale: Locale }) {
  const messages = getMessages(locale)
  const translate = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `content.blog.${key}`, fallback)
  let blogData: Awaited<ReturnType<typeof getBlogData>>
  try {
    blogData = await getBlogData()
  } catch (error) {
    console.error('Failed to load blog data:', error)
    blogData = {
      tags: [],
      tagCounts: {},
      initialPages: [],
      initialCursor: null,
      bannerPages: [],
    }
  }
  const { tags, tagCounts, initialPages, initialCursor, bannerPages } = blogData

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <section className="px-5 pt-8 pb-5 sm:px-8 lg:px-12 lg:pt-10">
        <div className="mx-auto max-w-[1180px]">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[620px]">
              <div className="exa-kicker mb-4 font-mono uppercase tracking-[.08em]">
                {translate('eyebrow', 'Blog')}
              </div>
              <h1 className="max-w-[620px] text-balance font-display text-[34px] leading-[1.06] sm:text-[42px] lg:text-[48px]">
                {translate('title', 'Notes from the private compute frontier.')}
              </h1>
            </div>
            <div className="max-w-[460px] lg:pb-1">
              <p className="text-[17px] leading-7 text-muted-foreground">
                {translate(
                  'copy',
                  'Product updates, engineering reports, ecosystem news, and writing from the Phala team.',
                )}
              </p>
              <a
                href="/atom.xml"
                target="_blank"
                rel="noopener"
                className="group mt-4 inline-flex h-9 items-center gap-2 border border-border bg-background px-3 text-[14px] transition hover:bg-primary hover:text-[#070908]"
              >
                <Rss className="size-4" />
                {translate('rss', 'RSS feed')}
                <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <Banners pages={bannerPages} locale={locale} />
        </div>
      </section>

      <section className="px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1180px]">
          <div className="mb-6 border-border border-b pb-5">
            <div className="exa-kicker mb-5 font-mono uppercase tracking-[.08em]">
              {translate('topics', 'Topics')}
            </div>
            <TagSearch tags={tags} tagCounts={tagCounts} />
          </div>
          <div className="mb-8 flex items-end justify-between gap-6">
            <h2 className="font-mono text-sm font-bold uppercase tracking-[.08em] text-muted-foreground">
              {translate('latest', 'Latest posts')}
            </h2>
          </div>
          <List initialPages={initialPages} initialCursor={initialCursor} />
        </div>
      </section>
    </ExaSurface>
  )
}
