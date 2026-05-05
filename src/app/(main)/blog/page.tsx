import { Rss } from 'lucide-react'
import type { Metadata } from 'next'

import { ExaSurface } from '@/components/product/exa-typography'
import TagSearch from '@/components/TagSearch'
import { env } from '@/env'
import { queryDatabase } from '@/lib/notion-client'
import { retrieveTags } from '@/lib/post'
import Banners from './banner'
import List from './list'

export const revalidate = 7200

async function getBlogData() {
  const tags = await retrieveTags()
  const queryBannerPages = await queryDatabase(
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
  )

  const { next_cursor, pages } = await queryDatabase(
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
  )

  return {
    tags,
    initialPages: pages,
    initialCursor: next_cursor,
    bannerPages: queryBannerPages ? queryBannerPages.pages : [],
  }
}

export const metadata: Metadata = {
  title: 'Blog',
}

export default async function BlogPage() {
  const { tags, initialPages, initialCursor, bannerPages } = await getBlogData()

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <section className="border-border border-b px-5 py-14 sm:px-8 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-[1220px]">
          <div className="grid gap-px border border-border bg-border lg:grid-cols-[minmax(0,1fr)_360px]">
            <div className="bg-background p-6 sm:p-8 lg:p-10">
              <div className="mb-6 font-mono text-sm font-bold uppercase tracking-[.08em] text-muted-foreground">
                Blog
              </div>
              <h1 className="max-w-4xl text-balance font-serif text-5xl leading-[.98] tracking-normal sm:text-6xl lg:text-7xl">
                Notes from the private compute frontier.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Product updates, engineering reports, ecosystem news, and
                writing from the Phala team.
              </p>
            </div>
            <a
              href="/atom.xml"
              target="_blank"
              rel="noopener"
              className="group flex min-h-[260px] flex-col justify-between bg-[#070908] p-6 text-white transition hover:bg-[#c5ff2e] hover:text-[#070908] sm:p-8"
            >
              <div>
                <Rss className="mb-8 size-6 text-[#c5ff2e] group-hover:text-[#070908]" />
                <div className="font-mono text-xs font-bold uppercase tracking-[.08em] text-white/58 group-hover:text-[#070908]/62">
                  RSS feed
                </div>
              </div>
              <div className="text-2xl font-semibold leading-tight">
                Subscribe to release notes and field reports.
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="border-border border-b px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1220px]">
          <div className="mb-5 flex items-end justify-between gap-6">
            <h2 className="font-mono text-sm font-bold uppercase tracking-[.08em] text-muted-foreground">
              Featured
            </h2>
            <div className="hidden h-px flex-1 bg-border sm:block" />
          </div>
          <section>
            <Banners pages={bannerPages} />
          </section>
        </div>
      </section>

      <section className="border-border border-b px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1220px]">
          <div className="mb-5 flex items-end justify-between gap-6">
            <h2 className="font-mono text-sm font-bold uppercase tracking-[.08em] text-muted-foreground">
              Latest posts
            </h2>
            <div className="hidden h-px flex-1 bg-border sm:block" />
          </div>
          <List initialPages={initialPages} initialCursor={initialCursor} />
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1220px] border border-border bg-background px-5 py-10 text-center sm:px-8">
          <h2 className="font-serif text-4xl leading-tight">Search by tag</h2>
          <TagSearch
            tags={tags}
            priorityTags={['Phala Cloud', 'TEE', 'Usecases']}
          />
        </div>
      </section>
    </ExaSurface>
  )
}
