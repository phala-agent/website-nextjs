import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ExaSurface } from '@/components/product/exa-typography'
import { env } from '@/env'
import { localizeHref } from '@/i18n/config'
import { getLingoMessage, getMessages, getRequestLocale } from '@/i18n/server'
import { isValidDatabaseTag, queryDatabase } from '@/lib/notion-client'
import LearnTagClient from './learn-tag-client'

// Locale is resolved from request headers, so this route cannot use ISR.
export const dynamic = 'force-dynamic'
export const dynamicParams = true

interface Props {
  params: Promise<{ slug: string }>
}

async function getLearnTagData(tag: string) {
  const isValid = await isValidDatabaseTag(env.NOTION_LEARN_DATABASE_ID, tag, {
    tags: ['learn', 'learn-tags'],
  })
  if (!isValid) {
    notFound()
  }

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
  let initialPages: Awaited<ReturnType<typeof getLearnTagData>>['initialPages']
  let nextCursor: Awaited<ReturnType<typeof getLearnTagData>>['nextCursor']
  try {
    ;({ initialPages, nextCursor } = await getLearnTagData(tag))
  } catch (error) {
    if ((error as { digest?: string })?.digest?.startsWith('NEXT_HTTP_ERROR_FALLBACK;404')) {
      throw error
    }
    console.error('Failed to load learn tag page:', error)
    initialPages = []
    nextCursor = ''
  }
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const translate = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `content.learn.${key}`, fallback)
  const hrefFor = (href: string) => localizeHref(href, locale)

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <section className="bg-[#f7f8f3] px-5 pt-10 pb-8 sm:px-8 lg:px-12 lg:pt-12">
        <div className="mx-auto max-w-[1180px]">
          <a
            href={hrefFor('/learn')}
            className="mb-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            {translate('eyebrow', 'Learn')}
          </a>
          <div className="max-w-[760px]">
            <div className="exa-kicker mb-5 font-mono uppercase tracking-[.08em]">
              {translate('tag', 'Learn tag')}
            </div>
            <h1 className="exa-blog-index-title max-w-[720px] text-balance capitalize">
              {tag}
            </h1>
            <p className="mt-5 max-w-[640px] text-[18px] leading-7 text-muted-foreground">
              {translate(
                'tagArticles',
                '{count} articles filed under this topic.',
              ).replace('{count}', String(initialPages.length))}
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-[1180px]">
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
