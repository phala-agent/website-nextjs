#!/usr/bin/env bun
/**
 * Validate Notion Tags multi_select usage before it breaks production pages.
 *
 * Checks:
 * 1. Hardcoded multi_select filter values in src/ against live schema options
 * 2. INTERNAL_TAGS / PINNED_TAG exports against live schema
 * 3. Optional: tags present on published pages but missing from schema options
 *
 * Usage:
 *   bun scripts/check-notion-tags.ts
 *   bun scripts/check-notion-tags.ts --pages
 *
 * Requires:
 *   NOTION_TOKEN
 *   NOTION_POSTS_DATABASE_ID
 *   NOTION_LEARN_DATABASE_ID (optional; skipped with warning if missing)
 */
import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

import { Client } from '@notionhq/client'
import * as R from 'ramda'

// Keep in sync with src/lib/notion-client.ts
const INTERNAL_TAGS = ['Pinned', 'Pin'] as const
const PINNED_TAG = INTERNAL_TAGS[0]

const ROOT = path.resolve(import.meta.dir, '..')
const SRC_DIR = path.join(ROOT, 'src')
const INCLUDE_PAGES = process.argv.includes('--pages')

type DatabaseKind = 'posts' | 'learn'

function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) {
    throw new Error(`Missing required env: ${name}`)
  }
  return value
}

const NOTION_TOKEN = requireEnv('NOTION_TOKEN')
const DATABASES: Array<{
  kind: DatabaseKind
  id: string
  label: string
}> = [
  {
    kind: 'posts',
    id: requireEnv('NOTION_POSTS_DATABASE_ID'),
    label: 'Posts',
  },
]

if (process.env.NOTION_LEARN_DATABASE_ID) {
  DATABASES.push({
    kind: 'learn',
    id: process.env.NOTION_LEARN_DATABASE_ID,
    label: 'Learn',
  })
} else {
  console.warn(
    'WARN: NOTION_LEARN_DATABASE_ID not set; skipping Learn database checks',
  )
}

const client = new Client({ auth: NOTION_TOKEN })

function readTagOptions(schema: unknown): string[] {
  return R.map(
    R.prop('name'),
    R.pathOr([], ['properties', 'Tags', 'multi_select', 'options'], schema),
  )
}

async function retrieveTagsSchema(databaseId: string): Promise<unknown> {
  const database = (await client.databases.retrieve({
    database_id: databaseId,
  })) as {
    properties?: Record<string, unknown>
    data_sources?: Array<{ id: string }>
  }

  if (
    database.properties &&
    Object.keys(database.properties).length > 0 &&
    readTagOptions(database).length > 0
  ) {
    return database
  }

  const dataSourceId = database.data_sources?.[0]?.id
  if (!dataSourceId) return database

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
        Authorization: `Bearer ${NOTION_TOKEN}`,
        'Notion-Version': '2025-09-03',
      },
    },
  )
  if (!response.ok) {
    throw new Error(
      `Failed to retrieve data source ${dataSourceId}: ${response.status}`,
    )
  }
  return response.json()
}

async function fetchSchemaOptions(databaseId: string): Promise<Set<string>> {
  const schema = await retrieveTagsSchema(databaseId)
  return new Set(readTagOptions(schema))
}

async function walkSourceFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true })
  const files: string[] = []
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.next') continue
      files.push(...(await walkSourceFiles(fullPath)))
      continue
    }
    if (/\.(ts|tsx|js|jsx|mjs|cjs)$/.test(entry.name)) {
      files.push(fullPath)
    }
  }
  return files
}

type HardcodedHit = {
  file: string
  line: number
  operator: string
  value: string
  viaConstant?: string
}

async function scanHardcodedFilterValues(): Promise<HardcodedHit[]> {
  const files = await walkSourceFiles(SRC_DIR)
  const hits: HardcodedHit[] = []

  // Tight pattern: only the multi_select object itself, not neighboring filters.
  const multiSelectFilter =
    /multi_select\s*:\s*\{\s*(contains|does_not_contain|equals)\s*:\s*(?:'([^']+)'|"([^"]+)"|([A-Z][A-Z0-9_]*))\s*,?\s*\}/g

  const constantValues: Record<string, string> = {
    PINNED_TAG,
  }

  for (const file of files) {
    const source = await readFile(file, 'utf8')
    const rel = path.relative(ROOT, file)

    for (const match of source.matchAll(multiSelectFilter)) {
      const operator = match[1]
      const literal = match[2] ?? match[3]
      const constantName = match[4]
      const index = match.index ?? 0
      const line = source.slice(0, index).split('\n').length

      if (literal) {
        hits.push({ file: rel, line, operator, value: literal })
        continue
      }

      if (constantName) {
        const resolved = constantValues[constantName]
        if (!resolved) continue
        hits.push({
          file: rel,
          line,
          operator,
          value: resolved,
          viaConstant: constantName,
        })
      }
    }
  }

  return hits
}

async function queryPublishedPages(
  databaseId: string,
  startCursor?: string,
): Promise<{ results: unknown[]; next_cursor: string | null }> {
  const filter = {
    property: 'Status',
    status: { equals: 'Published' },
  }

  // Client v4: databases.query. Client v5+: dataSources.query.
  if (typeof client.databases.query === 'function') {
    return client.databases.query({
      database_id: databaseId,
      filter,
      page_size: 100,
      start_cursor: startCursor,
    })
  }

  const database = (await client.databases.retrieve({
    database_id: databaseId,
  })) as { data_sources?: Array<{ id: string }> }
  const dataSourceId = database.data_sources?.[0]?.id
  if (!dataSourceId) {
    throw new Error(`No data source found for database ${databaseId}`)
  }

  const clientWithDataSources = client as Client & {
    dataSources: {
      query: (args: Record<string, unknown>) => Promise<{
        results: unknown[]
        next_cursor: string | null
      }>
    }
  }

  return clientWithDataSources.dataSources.query({
    data_source_id: dataSourceId,
    filter,
    page_size: 100,
    start_cursor: startCursor,
  })
}

async function collectPageTags(databaseId: string): Promise<Set<string>> {
  const tags = new Set<string>()
  let startCursor: string | undefined

  do {
    const response = await queryPublishedPages(databaseId, startCursor)

    for (const page of response.results) {
      if (!page || typeof page !== 'object' || !('properties' in page)) continue
      const pageTags = R.map(
        R.prop('name'),
        R.pathOr([], ['Tags', 'multi_select'], (page as { properties: unknown }).properties),
      ) as string[]
      for (const tag of pageTags) tags.add(tag)
    }

    startCursor = response.next_cursor ?? undefined
  } while (startCursor)

  return tags
}

function printSection(title: string) {
  console.log(`\n== ${title} ==`)
}

async function main() {
  let failed = false

  printSection('Schema options')
  const schemaByKind = new Map<DatabaseKind, Set<string>>()
  for (const database of DATABASES) {
    const options = await fetchSchemaOptions(database.id)
    schemaByKind.set(database.kind, options)
    console.log(
      `${database.label} (${options.size}): ${[...options].sort().join(', ')}`,
    )
  }

  // Hardcoded filters are validated against the union of available schemas.
  const unionOptions = new Set<string>([
    ...(schemaByKind.get('posts') ?? []),
    ...(schemaByKind.get('learn') ?? []),
  ])

  printSection('Exported internal tags')
  for (const tag of INTERNAL_TAGS) {
    const ok = unionOptions.has(tag)
    console.log(`${ok ? 'OK' : 'MISSING'}: INTERNAL_TAGS includes "${tag}"`)
    if (!ok) failed = true
  }
  {
    const ok = unionOptions.has(PINNED_TAG)
    console.log(`${ok ? 'OK' : 'MISSING'}: PINNED_TAG = "${PINNED_TAG}"`)
    if (!ok) failed = true
  }

  printSection('Hardcoded multi_select filters in src/')
  const hits = await scanHardcodedFilterValues()
  if (hits.length === 0) {
    console.log('No hardcoded multi_select filter values found.')
  } else {
    for (const hit of hits) {
      const ok = unionOptions.has(hit.value)
      const via = hit.viaConstant ? ` via ${hit.viaConstant}` : ''
      console.log(
        `${ok ? 'OK' : 'INVALID'}: ${hit.file}:${hit.line} ${hit.operator} "${hit.value}"${via}`,
      )
      if (!ok) failed = true
    }
  }

  if (INCLUDE_PAGES) {
    printSection('Published page tags vs schema')
    for (const database of DATABASES) {
      const schema = schemaByKind.get(database.kind) ?? new Set()
      const pageTags = await collectPageTags(database.id)
      const orphans = [...pageTags].filter((tag) => !schema.has(tag)).sort()
      const unused = [...schema]
        .filter((tag) => !pageTags.has(tag))
        .sort()

      console.log(
        `\n${database.label}: ${pageTags.size} tags on published pages`,
      )
      if (orphans.length > 0) {
        failed = true
        console.log(`  ORPHAN (on pages, not in schema): ${orphans.join(', ')}`)
      } else {
        console.log('  ORPHAN: none')
      }
      console.log(
        `  unused schema options: ${unused.length ? unused.join(', ') : 'none'}`,
      )
    }
  } else {
    printSection('Page scan skipped')
    console.log('Pass --pages to compare published page tags against schema.')
  }

  console.log('')
  if (failed) {
    console.error('check-notion-tags: FAILED')
    process.exit(1)
  }
  console.log('check-notion-tags: OK')
}

main().catch((error) => {
  console.error('check-notion-tags: crashed')
  console.error(error)
  process.exit(1)
})
