'use server'

import type { QueryDatabaseParameters } from '@notionhq/client/build/src/api-endpoints'

import { env } from '@/env'
import type { GetLearnArticlesParams, GetLearnArticlesResult } from '@/lib/learn'
import { isValidDatabaseTag, queryDatabase } from '@/lib/notion-client'

export async function getLearnArticles(
  params: GetLearnArticlesParams = {},
): Promise<GetLearnArticlesResult> {
  const { cursor, tag, page_size = 18 } = params

  const filter: QueryDatabaseParameters['filter'] = {
    and: [
      {
        property: 'Status',
        status: {
          equals: 'Published',
        },
      },
    ],
  }

  if (tag) {
    const isValid = await isValidDatabaseTag(
      env.NOTION_LEARN_DATABASE_ID,
      tag,
      { tags: ['learn', 'learn-tags'] },
    )
    if (!isValid) {
      return { pages: [], next_cursor: null }
    }

    filter.and.push({
      property: 'Tags',
      multi_select: {
        contains: tag,
      },
    })
  }

  const tags = tag ? ['learn', 'learn-articles', `learn-tag-${tag}`] : ['learn', 'learn-articles']
  const { next_cursor, pages } = await queryDatabase(
    {
      database_id: env.NOTION_LEARN_DATABASE_ID,
      filter,
      sorts: [
        {
          property: 'Published Time',
          direction: 'descending',
        },
      ],
      page_size,
      start_cursor: cursor || undefined,
    },
    { tags },
  )

  return { pages, next_cursor }
}
