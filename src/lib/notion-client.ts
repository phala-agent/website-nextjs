import {
  Client,
  collectPaginatedAPI,
  isFullBlock,
  isFullPage,
} from '@notionhq/client'
import type {
  BlockObjectResponse,
  PageObjectResponse,
  QueryDatabaseParameters,
} from '@notionhq/client/build/src/api-endpoints'
import { format } from 'date-fns'
import { NotionToMarkdown } from 'notion-to-md'
import * as R from 'ramda'

import { env } from '@/env'

// Create a Notion client with Next.js cache tags
// Always includes 'notion' as base tag, additional tags are appended
export function createNotionClient(additionalTags: string[] = []) {
  const tags = ['notion', ...additionalTags]
  return new Client({
    auth: env.NOTION_TOKEN,
    fetch: (url, init) => {
      return fetch(url, {
        ...init,
        next: { tags },
      })
    },
  })
}

// Default client for backwards compatibility (will use 'notion' tag)
export const notion = createNotionClient()

/** CMS-only multi_select tags; strip before public display. */
export const INTERNAL_TAGS = ['Pinned', 'Pin'] as const

/** Primary pin tag used in Notion query filters. */
export const PINNED_TAG = INTERNAL_TAGS[0]

export function isInternalTag(tag: string): boolean {
  return (INTERNAL_TAGS as readonly string[]).includes(tag)
}

export function withoutInternalTags(tags: readonly string[]): string[] {
  return tags.filter((tag) => !isInternalTag(tag))
}

const TAG_OPTIONS_TTL_MS = 5 * 60 * 1000
const tagOptionsCache = new Map<
  string,
  { options: Set<string>; expiresAt: number }
>()

function readMultiSelectOptions(schema: unknown): string[] {
  return R.map(
    R.prop('name'),
    R.pathOr([], ['properties', 'Tags', 'multi_select', 'options'], schema),
  )
}

/**
 * Notion API 2025-09-03+ moved property schema from databases to data_sources.
 * Support both shapes so tag validation keeps working across client versions.
 */
async function retrieveTagsSchema(
  client: Client,
  databaseId: string,
): Promise<unknown> {
  const database = (await client.databases.retrieve({
    database_id: databaseId,
  })) as {
    properties?: Record<string, unknown>
    data_sources?: Array<{ id: string }>
  }

  if (
    database.properties &&
    Object.keys(database.properties).length > 0 &&
    readMultiSelectOptions(database).length > 0
  ) {
    return database
  }

  const dataSourceId = database.data_sources?.[0]?.id
  if (!dataSourceId) {
    return database
  }

  const clientWithDataSources = client as Client & {
    dataSources?: {
      retrieve: (args: { data_source_id: string }) => Promise<unknown>
    }
  }
  if (clientWithDataSources.dataSources?.retrieve) {
    return clientWithDataSources.dataSources.retrieve({
      data_source_id: dataSourceId,
    })
  }

  const response = await fetch(
    `https://api.notion.com/v1/data_sources/${dataSourceId}`,
    {
      headers: {
        Authorization: `Bearer ${env.NOTION_TOKEN}`,
        'Notion-Version': '2025-09-03',
      },
      // Schema is not page content; skip Next fetch cache tagging.
      cache: 'no-store',
    },
  )
  if (!response.ok) {
    throw new Error(
      `Failed to retrieve Notion data source ${dataSourceId}: ${response.status}`,
    )
  }
  return response.json()
}

/** Fetch Tags multi_select option names for a database (short-lived cache). */
export async function getDatabaseTagOptions(
  databaseId: string,
  options?: { tags?: string[]; force?: boolean },
): Promise<Set<string>> {
  const now = Date.now()
  const cached = tagOptionsCache.get(databaseId)
  if (!options?.force && cached && cached.expiresAt > now) {
    return cached.options
  }

  const client = createNotionClient(options?.tags ?? ['tags-schema'])
  const schema = await retrieveTagsSchema(client, databaseId)
  const optionSet = new Set(readMultiSelectOptions(schema))
  tagOptionsCache.set(databaseId, {
    options: optionSet,
    expiresAt: now + TAG_OPTIONS_TTL_MS,
  })
  return optionSet
}

export async function isValidDatabaseTag(
  databaseId: string,
  tag: string,
  options?: { tags?: string[] },
): Promise<boolean> {
  const optionSet = await getDatabaseTagOptions(databaseId, options)
  // Fail open if schema could not be loaded.
  if (optionSet.size === 0) return true
  return optionSet.has(tag)
}

export async function firstValidDatabaseTag(
  databaseId: string,
  tags: readonly string[],
  options?: { tags?: string[] },
): Promise<string | undefined> {
  if (tags.length === 0) return undefined
  const optionSet = await getDatabaseTagOptions(databaseId, options)
  // Fail open if schema could not be loaded.
  if (optionSet.size === 0) return tags[0]
  return tags.find((tag) => optionSet.has(tag))
}

type MultiSelectFilterLeaf = {
  property?: string
  multi_select?: {
    contains?: string
    does_not_contain?: string
    equals?: string
  }
}

function collectMultiSelectFilterValues(
  filter: QueryDatabaseParameters['filter'] | undefined,
): string[] {
  if (!filter) return []

  const values: string[] = []

  const visit = (node: unknown) => {
    if (!node || typeof node !== 'object') return

    const record = node as Record<string, unknown>
    if (Array.isArray(record.and)) {
      for (const child of record.and) visit(child)
      return
    }
    if (Array.isArray(record.or)) {
      for (const child of record.or) visit(child)
      return
    }

    const leaf = node as MultiSelectFilterLeaf
    if (leaf.property === 'Tags' && leaf.multi_select) {
      const { contains, does_not_contain, equals } = leaf.multi_select
      if (typeof contains === 'string') values.push(contains)
      if (typeof does_not_contain === 'string') values.push(does_not_contain)
      if (typeof equals === 'string') values.push(equals)
    }
  }

  visit(filter)
  return values
}

function isMissingMultiSelectOptionError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false
  const record = error as {
    code?: string
    message?: string
    body?: string | { message?: string; code?: string }
  }
  const message =
    typeof record.message === 'string'
      ? record.message
      : typeof record.body === 'object' && record.body
        ? record.body.message
        : typeof record.body === 'string'
          ? record.body
          : ''
  const code =
    record.code ??
    (typeof record.body === 'object' && record.body ? record.body.code : undefined)

  return (
    code === 'validation_error' &&
    typeof message === 'string' &&
    message.includes('multi_select option') &&
    message.includes('not found')
  )
}

const n2m = new NotionToMarkdown({
  notionClient: notion,
  config: {
    parseChildPages: false,
  },
})

export interface ParsedPage {
  id: string
  cover: PageObjectResponse['cover']
  title: string
  slug: string
  tags: string[]
  blocks: ParsedBlock[]
  publishedTime: string
  lastEditedTime: string
  status: 'Published' | 'Hidden' | 'Drafting' | 'Raw Idea'
  markdown: string
}

export interface ParsedListPage {
  id: string
  cover: PageObjectResponse['cover']
  title: string
  slug: string
  tags: string[]
  publishedTime: string
  publishedDate: string
  createdTime: string
  lastEditedTime: string
}

export type ParsedBlock = BlockObjectResponse & {
  children?: ParsedBlock[]
}

export async function getParsedPage(
  page_id: string,
  options?: { tags?: string[] },
): Promise<ParsedPage | null> {
  const client = createNotionClient(options?.tags ?? ['page'])
  const page = await client.pages.retrieve({ page_id })
  if (!isFullPage(page)) {
    console.warn('Page is not a full page.')
    return null
  }
  const blocks = await collectPaginatedAPI(client.blocks.children.list, {
    block_id: page_id,
  })
  const fullBlocks: BlockObjectResponse[] = blocks.filter(isFullBlock)
  const parsedBlocks = await Promise.all(
    fullBlocks.map((block) => parsePageBlock(block, client)),
  )
  const title = R.pipe(
    R.pathOr([], ['Title', 'title']),
    R.map(R.prop('plain_text')),
    R.join(''),
  )(page.properties)
  const slug = R.pipe(
    R.pathOr([], ['Custom URL', 'rich_text']),
    R.map(R.prop('plain_text')),
    R.join(' '),
  )(page.properties)
    .split('?')[0]
    .replace(/^\//, '')
  const tags = R.map(
    R.prop('name'),
    R.pathOr([], ['Tags', 'multi_select'], page.properties),
  )
  const publishedTime = R.pathOr(
    '',
    ['Published Time', 'date', 'start'],
    page.properties,
  )
  const status = R.pathOr(
    'Drafting',
    ['Status', 'status', 'name'],
    page.properties,
  )
  const markdown = n2m.toMarkdownString(
    await n2m.blocksToMarkdown(blocks),
  ).parent
  return {
    id: page.id,
    cover: page.cover,
    title,
    slug,
    tags: withoutInternalTags(tags),
    status,
    blocks: parsedBlocks,
    publishedTime,
    lastEditedTime: page.last_edited_time,
    markdown,
  }
}

async function parsePageBlock(
  block: BlockObjectResponse,
  client: Client,
): Promise<ParsedBlock> {
  const commonFields = {
    id: block.id,
    type: block.type,
  }
  switch (block.type) {
    case 'column':
    case 'breadcrumb':
    case 'column_list':
    case 'link_to_page':
    case 'divider':
    case 'table_of_contents':
    case 'unsupported':
      return {
        ...commonFields,
      } as BlockObjectResponse

    case 'equation':
    case 'link_preview':
    case 'table_row':
    case 'code':
    case 'child_database':
    case 'bookmark':
    case 'embed':
    case 'file':
    case 'image':
    case 'pdf':
    case 'video':
    case 'audio':
      return {
        ...commonFields,
        [block.type]: block[block.type as never],
      } as BlockObjectResponse
    case 'table':
    case 'bulleted_list_item':
    case 'callout':
    case 'heading_1':
    case 'heading_2':
    case 'heading_3':
    case 'numbered_list_item':
    case 'paragraph':
    case 'quote':
    case 'template':
    case 'to_do':
    case 'toggle':
    case 'synced_block':
    case 'child_page':
      return withPotentialChildren(block, commonFields as BlockObjectResponse, client)

    default:
      ;((block: never) => {
        console.warn(
          { type: (block as { type: string }).type },
          'Unknown block type.',
        )
      })(block as never)
      return {
        ...commonFields,
      } as BlockObjectResponse
  }
}

async function withPotentialChildren(
  block: BlockObjectResponse,
  commonFields: BlockObjectResponse,
  client: Client,
): Promise<ParsedBlock> {
  if (!block.has_children) {
    return {
      ...commonFields,
      [block.type]: block[block.type as never],
    }
  }
  const parsedChildren: ParsedBlock[] = []
  for await (const child of iteratePaginatedWithRetries(
    client.blocks.children.list,
    {
      block_id: block.id,
    },
  )) {
    if (isFullBlock(child)) {
      parsedChildren.push(await parsePageBlock(child, client))
    }
  }
  return {
    ...commonFields,
    [block.type]: block[block.type as never],
    children: parsedChildren,
  }
}

function isParsedPage(page: ParsedPage | null): page is ParsedPage {
  return page !== null
}

export async function getParsedPagesByProperties({
  database_id,
  properties,
  tags,
}: {
  database_id: string
  // biome-ignore lint/suspicious/noExplicitAny: Notion filter types are complex
  properties: Record<string, any>
  tags?: string[]
}): Promise<ParsedPage[]> {
  const client = createNotionClient(tags ?? ['pages'])
  const database = await client.databases.query({
    database_id,
    filter: {
      and: Object.entries(properties).map(([key, value]) => {
        if (typeof value === 'object') {
          return Object.assign(
            {
              property: key,
            },
            value,
          )
        }
        return {
          property: key,
          rich_text: {
            equals: value,
          },
        }
      }),
    },
  })
  const pages = (
    await Promise.all(
      database.results.map((result) => getParsedPage(result.id, { tags })),
    )
  ).filter(isParsedPage)
  return pages
}

interface IPaginatedList<T> {
  object: 'list'
  results: T[]
  next_cursor: string | null
  has_more: boolean
}

async function* iteratePaginatedWithRetries<
  Args extends {
    start_cursor?: string
  },
  Item,
>(
  listFn: (args: Args) => Promise<IPaginatedList<Item>>,
  firstPageArgs: Args,
  options: { retries: number; timeout: number } = {
    retries: 5,
    timeout: 500,
  },
): AsyncIterableIterator<Item> {
  let nextCursor: string | null | undefined = firstPageArgs.start_cursor
  do {
    let tries = 0
    let response: IPaginatedList<Item> | null = null
    while (tries < options.retries) {
      try {
        response = await listFn({
          ...firstPageArgs,
          start_cursor: nextCursor,
        })
        break
      } catch (error) {
        console.error(
          { error },
          'Error while iterating on Notion paginated API.',
        )
        tries += 1
        if (tries >= options.retries) {
          throw error
        }
        const sleepTime = options.timeout ** tries
        console.info(`Retrying after a delay of ${sleepTime} ms.`)
        await new Promise((resolve) => setTimeout(resolve, sleepTime))
      }
    }

    if (!response) {
      throw new Error('Unreachable.')
    }

    yield* response.results
    nextCursor = response.next_cursor
  } while (nextCursor)
}

export async function queryDatabase(
  args: QueryDatabaseParameters,
  options?: { tags?: string[] },
) {
  const filterValues = collectMultiSelectFilterValues(args.filter)
  if (filterValues.length > 0) {
    try {
      const optionSet = await getDatabaseTagOptions(args.database_id, {
        tags: options?.tags,
      })
      // Empty schema means we could not load options; fail open and rely on
      // the Notion error catch below instead of blocking every tagged query.
      if (optionSet.size > 0) {
        const invalid = [...new Set(filterValues)].filter(
          (value) => !optionSet.has(value),
        )
        if (invalid.length > 0) {
          console.warn(
            '[notion] skipping query with unknown Tags multi_select options',
            {
              databaseId: args.database_id,
              invalid,
              available: [...optionSet],
            },
          )
          return {
            next_cursor: null,
            pages: [] as ParsedListPage[],
          }
        }
      }
    } catch (error) {
      // Schema lookup failed; fall through and let the query path handle errors.
      console.warn('[notion] failed to validate Tags multi_select options', error)
    }
  }

  const client = createNotionClient(options?.tags ?? ['posts'])
  try {
    const database = await client.databases.query(args)
    const { results = [], next_cursor } = database
    const pages = parsePages(results)
    return {
      next_cursor,
      pages,
    }
  } catch (error) {
    if (isMissingMultiSelectOptionError(error)) {
      console.warn(
        '[notion] multi_select option rejected by Notion; returning empty result',
        error,
      )
      // Drop cached schema so the next request refetches current options.
      tagOptionsCache.delete(args.database_id)
      return {
        next_cursor: null,
        pages: [] as ParsedListPage[],
      }
    }
    throw error
  }
}

function parsePages(results: unknown[]) {
  const pages = []
  for (const page of results) {
    // @ts-expect-error missing from Notion package
    const { id, properties, cover, last_edited_time } = page
    const title = R.pipe(
      R.pathOr([], ['Title', 'title']),
      R.map(R.prop('plain_text')),
      R.join(''),
    )(properties).replace('&nbsp;', ' ')
    const slug = R.pipe(
      R.pathOr([], ['Custom URL', 'rich_text']),
      R.map(R.prop('plain_text')),
      R.join(' '),
    )(properties)
      .split('?')[0]
      .replace(/^\//, '')
    const tags = R.map(
      R.prop('name'),
      R.pathOr([], ['Tags', 'multi_select'], properties),
    )
    const publishedTime = R.pathOr(
      '',
      ['Published Time', 'date', 'start'],
      properties,
    )
    const publishedDate =
      publishedTime && format(new Date(publishedTime), 'yyyy-MM-dd')
    const createdTime = R.pathOr(
      '',
      ['Created Time', 'created_time'],
      properties,
    )
    pages.push({
      id,
      cover,
      title,
      slug,
      tags: withoutInternalTags(tags),
      publishedTime,
      publishedDate,
      createdTime,
      lastEditedTime: last_edited_time,
    })
  }
  return pages
}
