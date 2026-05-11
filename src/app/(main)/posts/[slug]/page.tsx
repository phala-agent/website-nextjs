import type { Metadata } from 'next'
import { Suspense } from 'react'

import { ExaSurface } from '@/components/product/exa-typography'
import { env } from '@/env'
import { localizeHref } from '@/i18n/config'
import { getLingoMessage, getMessages, getRequestLocale } from '@/i18n/server'
import { buildCoverUrl, buildOptimizedImageUrl } from '@/lib/image-url'
import {
  getNavigationPosts,
  getPostBySlug,
  getPostMetadata,
  getRecentPosts,
  getSimilarPosts,
} from '@/lib/post'
import Post from '../post'
import PostNavigation from '../post-navigation'
import PostSuggestions from '../post-suggestions'
import { PostNavigationSkeleton, PostsSectionSkeleton } from '../skeleton'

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
  const page = await getPostBySlug(slug)

  return getPostMetadata(page)
}

export default async function PostPage({ params }: Props) {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const translate = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `content.${key}`, fallback)
  const hrefFor = (href: string) => localizeHref(href, locale)
  const { slug } = await params
  const page = await getPostBySlug(slug)

  const recentPages = getRecentPosts(3, page.slug)
  const similarPages = getSimilarPosts(page)
  const navigation = getNavigationPosts(page)

  // Generate Article structured data for AI crawlers
  const coverUrl = buildCoverUrl(page.id, page.lastEditedTime)
  const optimizedCoverUrl = buildOptimizedImageUrl(coverUrl)
  const articleStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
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
      '@id': `${baseUrl}/posts/${page.slug}`,
    },
    keywords: page.tags.join(', '),
    articleSection: 'Technology Blog',
    inLanguage: 'en-US',
  }

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <script type="application/ld+json">
        {JSON.stringify(articleStructuredData)}
      </script>

      <Post url={baseUrl} page={page} />

      <section className="border-border border-t bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-[960px]">
          <Suspense fallback={<PostNavigationSkeleton />}>
            <PostNavigation
              navigation={navigation}
              basePath={hrefFor('/posts')}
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
          <Suspense fallback={<PostsSectionSkeleton title="Recent Posts" />}>
            <PostSuggestions
              pages={recentPages}
              type="recent"
              basePath={hrefFor('/posts')}
              titles={{
                recent: translate('post.recentPosts', 'Recent Posts'),
                related: translate('post.relatedPosts', 'Related Posts'),
              }}
            />
          </Suspense>

          <Suspense fallback={<PostsSectionSkeleton title="Related Posts" />}>
            <PostSuggestions
              pages={similarPages}
              type="related"
              basePath={hrefFor('/posts')}
              titles={{
                recent: translate('post.recentPosts', 'Recent Posts'),
                related: translate('post.relatedPosts', 'Related Posts'),
              }}
            />
          </Suspense>
        </div>
      </section>
    </ExaSurface>
  )
}
