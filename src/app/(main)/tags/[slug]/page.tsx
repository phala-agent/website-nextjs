import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ExaSurface } from '@/components/product/exa-typography'
import { env } from '@/env'
import { localizeHref } from '@/i18n/config'
import { getLingoMessage, getMessages, getRequestLocale } from '@/i18n/server'
import { isValidDatabaseTag, queryDatabase } from '@/lib/notion-client'
import TagPageClient from './tag-page-client'

// Locale is resolved from request headers, so this route cannot use ISR.
export const dynamic = 'force-dynamic'
export const dynamicParams = true

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const tagLabel = slug.replace(/-/g, ' ')
  return {
    title: `${tagLabel} — Articles`,
    description: `All Phala blog posts tagged "${tagLabel}". Confidential AI, TEE, GPU TEE, and verifiable compute coverage on the topic.`,
    alternates: {
      canonical: new URL(
        `/tags/${slug}`,
        `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`,
      ).toString(),
    },
  }
}

async function getTagData(tag: string) {
  const isValid = await isValidDatabaseTag(env.NOTION_POSTS_DATABASE_ID, tag, {
    tags: ['blog', 'blog-tags'],
  })
  if (!isValid) {
    notFound()
  }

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


export default async function TagPage({ params }: Props) {
  const { slug } = await params
  const tag = decodeURIComponent(slug)
  let initialPages: Awaited<ReturnType<typeof getTagData>>['initialPages']
  let initialCursor: Awaited<ReturnType<typeof getTagData>>['initialCursor']
  try {
    ;({ initialPages, initialCursor } = await getTagData(tag))
  } catch (error) {
    if ((error as { digest?: string })?.digest?.startsWith('NEXT_HTTP_ERROR_FALLBACK;404')) {
      throw error
    }
    console.error('Failed to load tag page:', error)
    initialPages = []
    initialCursor = null
  }
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const translate = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `content.blog.${key}`, fallback)
  const hrefFor = (href: string) => localizeHref(href, locale)

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <section className="bg-[#f7f8f3] px-5 pt-10 pb-8 sm:px-8 lg:px-12 lg:pt-12">
        <div className="mx-auto max-w-[1180px]">
          <a
            href={hrefFor('/blog')}
            className="mb-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            {translate('eyebrow', 'Blog')}
          </a>
          <div className="max-w-[760px]">
            <div className="exa-kicker mb-5 font-mono uppercase tracking-[.08em]">
              {translate('tag', 'Tag')}
            </div>
            <h1 className="exa-blog-index-title max-w-[720px] text-balance capitalize">
              {tag}
            </h1>
            <p className="mt-5 max-w-[640px] text-[18px] leading-7 text-muted-foreground">
              {translate('tagPosts', '{count} posts filed under this topic.').replace(
                '{count}',
                String(initialPages.length),
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
        <div className="mx-auto max-w-[1180px]">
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
