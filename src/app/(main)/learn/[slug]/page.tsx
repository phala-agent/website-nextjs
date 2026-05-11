import type { Metadata } from 'next'
import { Suspense } from 'react'

import { ExaSurface } from '@/components/product/exa-typography'
import { env } from '@/env'
import { localizeHref } from '@/i18n/config'
import { getLingoMessage, getMessages, getRequestLocale } from '@/i18n/server'
import { buildCoverUrl, buildOptimizedImageUrl } from '@/lib/image-url'
import {
  getLearnArticleBySlug,
  getLearnMetadata,
  getNavigationLearnArticles,
  getRecentLearnArticles,
  getSimilarLearnArticles,
} from '@/lib/learn'
import Post from '../../posts/post'
import PostNavigation from '../../posts/post-navigation'
import PostSuggestions from '../../posts/post-suggestions'
import {
  PostNavigationSkeleton,
  PostsSectionSkeleton,
} from '../../posts/skeleton'

// ISR configuration
export const revalidate = 7200
export const dynamicParams = true

// Return empty array to skip build-time generation
// Pages will be generated on-demand and cached
export async function generateStaticParams() {
  return []
}

const baseUrl = `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = await getLearnArticleBySlug(slug)

  return getLearnMetadata(page)
}

export default async function LearnArticlePage({ params }: Props) {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const translate = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `content.${key}`, fallback)
  const hrefFor = (href: string) => localizeHref(href, locale)
  const { slug } = await params
  const page = await getLearnArticleBySlug(slug)

  const recentPages = getRecentLearnArticles(3, page.slug)
  const similarPages = getSimilarLearnArticles(page)
  const navigation = getNavigationLearnArticles(page)

  // Generate Article structured data for AI crawlers
  const coverUrl = buildCoverUrl(page.id, page.lastEditedTime)
  const optimizedCoverUrl = buildOptimizedImageUrl(coverUrl)
  const articleStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: page.title,
    description: page.title,
    image: optimizedCoverUrl,
    datePublished: page.publishedTime,
    dateModified: page.publishedTime,
    author: {
      '@type': 'Organization',
      name: 'Phala Network',
      url: baseUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Phala Network',
      url: baseUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${baseUrl}/learn/${page.slug}`,
    },
    keywords: page.tags.join(', '),
    articleSection: 'Confidential Computing Education',
    inLanguage: 'en-US',
  }

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <script type="application/ld+json">
        {JSON.stringify(articleStructuredData)}
      </script>

      <Post
        url={baseUrl}
        page={page}
        basePath="/learn"
        breadcrumbLabel={translate('learn.eyebrow', 'Learn')}
      />

      <section className="border-border border-t bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-[960px]">
          <Suspense fallback={<PostNavigationSkeleton />}>
            <PostNavigation
              navigation={navigation}
              basePath={hrefFor('/learn')}
              labels={{
                previous: translate('post.previous', 'Previous'),
                next: translate('post.next', 'Next'),
              }}
            />
          </Suspense>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
        <div className="mx-auto grid max-w-[960px] grid-cols-1 gap-6 md:grid-cols-2">
          <Suspense fallback={<PostsSectionSkeleton title="Recent Articles" />}>
            <PostSuggestions
              pages={recentPages}
              type="recent"
              basePath={hrefFor('/learn')}
              titles={{
                recent: translate('post.recentArticles', 'Recent Articles'),
                related: translate('post.relatedArticles', 'Related Articles'),
              }}
            />
          </Suspense>

          <Suspense
            fallback={<PostsSectionSkeleton title="Related Articles" />}
          >
            <PostSuggestions
              pages={similarPages}
              type="related"
              basePath={hrefFor('/learn')}
              titles={{
                recent: translate('post.recentArticles', 'Recent Articles'),
                related: translate('post.relatedArticles', 'Related Articles'),
              }}
            />
          </Suspense>
        </div>
      </section>
    </ExaSurface>
  )
}
