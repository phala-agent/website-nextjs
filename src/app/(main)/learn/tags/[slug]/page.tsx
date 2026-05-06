import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'

import { ExaSurface } from '@/components/product/exa-typography'
import { env } from '@/env'
import { queryDatabase } from '@/lib/notion-client'
import LearnTagClient from './learn-tag-client'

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

async function getLearnTagData(tag: string) {
  const { pages, next_cursor } = await queryDatabase(
    {
      database_id: env.NOTION_LEARN_DATABASE_ID,
      filter: {
        and: [
          {
            property: 'Status',
            status: {
              equals: 'Published',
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
    { tags: ['learn', 'learn-articles', `learn-tag-${tag}`] },
  )

  return {
    initialPages: pages,
    nextCursor: next_cursor || '',
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return {
    title: `${slug} - Learn - Phala Network`,
    description: `Learn about ${slug} in confidential computing`,
    alternates: {
      canonical: new URL(
        `/learn/tags/${slug}`,
        `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`,
      ).toString(),
    },
  }
}

export default async function LearnTagPage({ params }: Props) {
  const { slug } = await params
  const tag = decodeURIComponent(slug)
  const { initialPages, nextCursor } = await getLearnTagData(tag)

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <section className="bg-[#f7f8f3] px-5 pt-10 pb-8 sm:px-8 lg:px-12 lg:pt-12">
        <div className="mx-auto max-w-[1220px]">
          <a
            href="/learn"
            className="mb-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Learn
          </a>
          <div className="max-w-[760px]">
            <div className="exa-kicker mb-5 font-mono uppercase tracking-[.08em]">
              Learn tag
            </div>
            <h1 className="exa-blog-index-title max-w-[720px] text-balance capitalize">
              {tag}
            </h1>
            <p className="mt-5 max-w-[640px] text-[18px] leading-7 text-muted-foreground">
              {initialPages.length} articles filed under this topic.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-[1220px]">
          <LearnTagClient
            tag={tag}
            initialPages={initialPages}
            nextCursor={nextCursor}
          />
        </div>
      </section>
    </ExaSurface>
  )
}
