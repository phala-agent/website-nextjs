import type { Metadata } from 'next'
import { Suspense } from 'react'

import { ExaSurface } from '@/components/product/exa-typography'
import { env } from '@/env'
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
        <div className="mx-auto max-w-[1220px]">
          <Suspense fallback={<PostNavigationSkeleton />}>
            <PostNavigation navigation={navigation} />
          </Suspense>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-px border border-border bg-border md:grid-cols-2">
          <Suspense fallback={<PostsSectionSkeleton title="Recent Posts" />}>
            <PostSuggestions pages={recentPages} type="recent" />
          </Suspense>

          <Suspense fallback={<PostsSectionSkeleton title="Related Posts" />}>
            <PostSuggestions pages={similarPages} type="related" />
          </Suspense>
        </div>
      </section>
    </ExaSurface>
  )
}
