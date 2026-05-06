import type { QueryDatabaseParameters } from '@notionhq/client/build/src/api-endpoints'
import { NextResponse } from 'next/server'

import { env } from '@/env'
import { queryDatabase } from '@/lib/notion-client'

// ISR cache - same as blog page
export const revalidate = 7200
export const dynamicParams = true

// Return empty array - pages will be generated on-demand and cached
export function generateStaticParams() {
  return []
}

// Fixed page size - not configurable
const PAGE_SIZE = 18

// Notion cursors are opaque. Newer cursors can look like
// `s:<uuid>:<uuid>`, so validate for path-safe characters instead of UUID
// shape.
const CURSOR_REGEX = /^[A-Za-z0-9:_-]{1,256}$/

interface RouteParams {
  params: Promise<{ cursor: string }>
}

export async function GET(_: Request, { params }: RouteParams) {
  const { cursor } = await params

  // Validate cursor format
  if (!CURSOR_REGEX.test(cursor)) {
    return NextResponse.json(
      { error: 'Invalid cursor format' },
      { status: 400 },
    )
  }

  const filter: QueryDatabaseParameters['filter'] = {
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
  }

  const { next_cursor, pages } = await queryDatabase(
    {
      database_id: env.NOTION_POSTS_DATABASE_ID,
      filter,
      sorts: [
        {
          property: 'Published Time',
          direction: 'descending',
        },
      ],
      page_size: PAGE_SIZE,
      start_cursor: cursor,
    },
    { tags: ['blog', 'blog-posts'] },
  )

  return NextResponse.json({
    pages,
    nextCursor: next_cursor,
    hasMore: !!next_cursor,
  })
}
