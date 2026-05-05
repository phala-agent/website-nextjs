import type { Metadata } from 'next'

import { ExaSurface } from '@/components/product/exa-typography'
import { env } from '@/env'
import { queryDatabase } from '@/lib/notion-client'
import TagPageClient from './tag-page-client'

// ISR configuration
export const revalidate = 7200
export const dynamicParams = true

// Return empty array to skip build-time generation
// Pages will be generated on-demand and cached
export async function generateStaticParams() {
  return []
}

interface Props {
  params: Promise<{ slug: string }>
}

async function getTagData(tag: string) {
  const { pages, next_cursor } = await queryDatabase(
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
              contains: tag,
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
    { tags: ['blog', 'blog-posts', `blog-tag-${tag}`] },
  )

  return {
    initialPages: pages,
    initialCursor: next_cursor,
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return {
    title: slug,
    alternates: {
      canonical: new URL(
        `/tags/${slug}`,
        `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`,
      ).toString(),
    },
  }
}

export default async function TagPage({ params }: Props) {
  const { slug } = await params
  const tag = decodeURIComponent(slug)
  const { initialPages, initialCursor } = await getTagData(tag)

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <section className="border-border border-b bg-[#f7f8f3] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mx-auto max-w-[1220px]">
          <a
            href="/blog"
            className="mb-6 inline-flex font-mono text-xs uppercase tracking-[.08em] text-muted-foreground transition hover:text-foreground"
          >
            Blog
          </a>
          <div className="grid gap-px border border-border bg-border lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="bg-background p-6 sm:p-8 lg:p-10">
              <div className="exa-kicker mb-6 font-mono uppercase tracking-[.08em]">
                Tag
              </div>
              <h1 className="exa-hero-claim max-w-4xl text-balance capitalize">
                {tag}
              </h1>
            </div>
            <div className="flex min-h-[220px] flex-col justify-between bg-[#070908] p-6 text-white sm:p-8">
              <div className="font-mono text-xs uppercase tracking-[.08em] text-primary">
                Posts
              </div>
              <div className="font-display text-6xl leading-none">
                {initialPages.length}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-[1220px]">
          <TagPageClient
            tag={tag}
            initialPages={initialPages}
            initialCursor={initialCursor}
          />
        </div>
      </section>
    </ExaSurface>
  )
}
