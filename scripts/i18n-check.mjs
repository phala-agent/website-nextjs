#!/usr/bin/env node

import { existsSync, readFileSync } from 'node:fs'

const locales = ['zh-CN', 'fr', 'de', 'nl', 'tr']
const manifestPath = 'src/i18n/generated/source-manifest.json'

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'))
}

function getNested(root, path) {
  let cursor = root
  for (const part of path.split('.')) {
    if (!cursor || typeof cursor !== 'object' || !(part in cursor)) return undefined
    cursor = cursor[part]
  }
  return cursor
}

if (!existsSync(manifestPath)) {
  throw new Error(`Missing ${manifestPath}. Run bun run i18n:extract first.`)
}

const manifest = readJson(manifestPath)
const sourceKeys = manifest.entries.map((entry) => entry.key)
let failed = false

for (const locale of locales) {
  const path = `src/i18n/messages/${locale}.json`
  const messages = readJson(path)
  const missing = sourceKeys.filter((key) => typeof getNested(messages, key) !== 'string')
  const english = sourceKeys.filter((key) => getNested(messages, key) === getNested(readJson('src/i18n/messages/en.json'), key))

  console.log(
    `${locale}: ${sourceKeys.length - missing.length}/${sourceKeys.length} translated, ${missing.length} missing, ${english.length} identical-to-English`,
  )

  if (missing.length > 0) {
    failed = true
    for (const key of missing.slice(0, 20)) console.log(`  missing ${key}`)
    if (missing.length > 20) console.log(`  ...and ${missing.length - 20} more`)
  }
}

if (failed) process.exit(1)
