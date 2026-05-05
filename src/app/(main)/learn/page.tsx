import type { Metadata } from 'next'

import { ExaSurface } from '@/components/product/exa-typography'
import { env } from '@/env'
import type { ParsedListPage } from '@/lib/notion-client'
import { queryDatabase } from '@/lib/notion-client'
import AdvancedSection from './sections/advanced'
import ComparisonsBlog24 from './sections/comparisons-blog24'
import HeroBlog14 from './sections/hero-blog14'
import HowToBlog1 from './sections/how-to-blog1'
import TagsSkills2 from './sections/tags-skills2'
import UseCasesSection from './sections/use-cases'
import WhatIsBlog1 from './sections/what-is-blog1'

export const revalidate = 7200

async function getLearnData() {
  // Get all published articles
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
    },
    { tags: ['learn', 'learn-articles'] },
  )

  // Categorize articles by tags
  const whatIsArticles: ParsedListPage[] = []
  const howToArticles: ParsedListPage[] = []
  const useCasesArticles: ParsedListPage[] = []
  const comparisonsArticles: ParsedListPage[] = []
  const advancedArticles: ParsedListPage[] = []
  const highlightArticles: ParsedListPage[] = []

  // Count articles by tag
  const tagCounts: Record<string, number> = {}

  for (const page of pages) {
    // Count tags
    for (const tag of page.tags) {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1
    }

    const tags = page.tags as string[]

    // Check for highlight/pinned first
    if (
      tags.some((tag) =>
        ['Pinned', 'Weekly report', 'Monthly report'].includes(tag),
      )
    ) {
      highlightArticles.push(page)
    }

    // Categorize by primary tag
    if (tags.includes('what is')) {
      whatIsArticles.push(page)
    }
    if (tags.includes('How to') || tags.includes('Tips & Guide')) {
      howToArticles.push(page)
    }
    if (tags.includes('Usecases')) {
      useCasesArticles.push(page)
    }
    if (tags.includes('VS')) {
      comparisonsArticles.push(page)
    }
    if (tags.includes('Advanced') || tags.includes('Advance')) {
      advancedArticles.push(page)
    }
  }

  // Create tags array for Skills2 component
  const topTags = Object.entries(tagCounts)
    .filter(
      ([tag]) =>
        ![
          'Changelog',
          'not-listed',
          'Pinned',
          'Weekly report',
          'Monthly report',
        ].includes(tag),
    )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12) // Top 12 tags
    .map(([name, count]) => ({
      name,
      count,
      category: getCategoryForTag(name),
    }))

  return {
    featuredArticle: highlightArticles[0] || pages[0],
    popularArticles: pages.slice(1, 4), // Next 3 articles for popular section
    whatIsArticles,
    howToArticles,
    useCasesArticles,
    comparisonsArticles,
    advancedArticles,
    topTags,
    allArticles: pages,
  }
}

function getCategoryForTag(tag: string): string {
  const categoryMap: Record<string, string> = {
    Basic: 'fundamentals',
    'what is': 'concepts',
    'How to': 'practical guides',
    'Tips & Guide': 'best practices',
    Usecases: 'applications',
    VS: 'comparisons',
    Advanced: 'in-depth',
    Advance: 'expert level',
  }
  return categoryMap[tag] || 'topic'
}

export const metadata: Metadata = {
  title: 'Learn Confidential Computing - Phala Network',
  description:
    'Master confidential computing from basics to advanced. Learn what TEE is, how to build secure AI, explore real-world use cases, and dive into advanced topics.',
}

export default async function LearnPage() {
  const data = await getLearnData()

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <HeroBlog14
        featuredArticle={data.featuredArticle}
        popularArticles={data.popularArticles}
      />

      <WhatIsBlog1 articles={data.whatIsArticles} />

      <TagsSkills2 tags={data.topTags} />

      <HowToBlog1 articles={data.howToArticles} />

      <ComparisonsBlog24 articles={data.comparisonsArticles} />

      <UseCasesSection articles={data.useCasesArticles} />

      <AdvancedSection articles={data.advancedArticles} />
    </ExaSurface>
  )
}
