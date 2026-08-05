import type { QueryDatabaseParameters } from '@notionhq/client/build/src/api-endpoints'
import { NextResponse } from 'next/server'

import { env } from '@/env'
import { isValidDatabaseTag, queryDatabase } from '@/lib/notion-client'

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
  params: Promise<{ tag: string; cursor: string }>
}

export async function GET(_: Request, { params }: RouteParams) {
  const { tag: encodedTag, cursor } = await params
  const tag = decodeURIComponent(encodedTag)

  // Validate cursor format
  if (!CURSOR_REGEX.test(cursor)) {
    return NextResponse.json(
      { error: 'Invalid cursor format' },
      { status: 400 },
    )
  }

  // Validate tag (allow only alphanumeric, spaces, hyphens, and some special chars)
  if (!/^[\w\s\-&.]+$/i.test(tag)) {
    return NextResponse.json({ error: 'Invalid tag format' }, { status: 400 })
  }

  const isValid = await isValidDatabaseTag(env.NOTION_POSTS_DATABASE_ID, tag, {
    tags: ['blog', 'blog-tags'],
  })
  if (!isValid) {
    return NextResponse.json({
      pages: [],
      nextCursor: null,
      hasMore: false,
    })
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
          contains: tag,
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
    { tags: ['blog', 'blog-posts', `blog-tag-${tag}`] },
  )

  return NextResponse.json({
    pages,
    nextCursor: next_cursor,
    hasMore: !!next_cursor,
  })
}
