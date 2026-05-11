#!/usr/bin/env node

import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'

const supportedLocales = ['zh-CN', 'fr', 'de', 'nl', 'tr']
const localeNames = {
  'zh-CN': 'Simplified Chinese for technical developer marketing',
  fr: 'French for technical developer marketing',
  de: 'German for technical developer marketing',
  nl: 'Dutch for technical developer marketing',
  tr: 'Turkish for technical developer marketing',
}

const args = new Set(process.argv.slice(2))
const getArg = (name, fallback) => {
  const index = process.argv.indexOf(name)
  return index === -1 ? fallback : process.argv[index + 1]
}

const apiKey = process.env.OPENAI_API_KEY
const model = getArg('--model', process.env.OPENAI_TRANSLATION_MODEL || 'gpt-5.4-mini')
const locales = getArg('--locales', process.env.I18N_LOCALES || supportedLocales.join(','))
  .split(',')
  .map((locale) => locale.trim())
  .filter(Boolean)
const manifestPath = getArg('--manifest', 'src/i18n/generated/source-manifest.json')
const batchSize = Number(getArg('--batch-size', process.env.I18N_BATCH_SIZE || '80'))
const force = args.has('--force')
const dryRun = args.has('--dry-run')

if (!existsSync(manifestPath)) {
  throw new Error(`Missing manifest: ${manifestPath}. Run bun run i18n:extract first.`)
}

if (!apiKey && !dryRun) {
  throw new Error('OPENAI_API_KEY is required. Use --dry-run to inspect batches without calling OpenAI.')
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'))
}

function writeJson(path, value) {
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`)
}

function getNested(root, path) {
  let cursor = root
  for (const part of path.split('.')) {
    if (!cursor || typeof cursor !== 'object' || !(part in cursor)) return undefined
    cursor = cursor[part]
  }
  return cursor
}

function setNested(root, path, value) {
  const parts = path.split('.')
  let cursor = root
  for (const part of parts.slice(0, -1)) {
    if (!cursor[part] || typeof cursor[part] !== 'object') cursor[part] = {}
    cursor = cursor[part]
  }
  cursor[parts.at(-1)] = value
}

function chunk(items, size) {
  const chunks = []
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size))
  }
  return chunks
}

function outputText(response) {
  if (typeof response.output_text === 'string') return response.output_text

  return (response.output || [])
    .flatMap((item) => item.content || [])
    .map((content) => content.text || '')
    .join('')
}

function parseJsonObject(text) {
  try {
    return JSON.parse(text)
  } catch {
    const start = text.indexOf('{')
    const end = text.lastIndexOf('}')
    if (start === -1 || end === -1 || end <= start) throw new Error(text)
    return JSON.parse(text.slice(start, end + 1))
  }
}

async function translateBatch(locale, entries) {
  const glossary = readFileSync('docs/i18n/glossary.md', 'utf8')
  const payload = Object.fromEntries(entries.map((entry) => [entry.key, entry.source]))

  if (dryRun) {
    return Object.fromEntries(
      entries.map((entry) => [entry.key, `[${locale}] ${entry.source}`]),
    )
  }

  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      input: [
        {
          role: 'system',
          content:
            'You are a professional product localization engine. Return only valid JSON. Preserve keys exactly. Preserve placeholders like {email}, URLs, commands, model names, product names, acronyms, and Markdown punctuation. Keep UI labels concise.',
        },
        {
          role: 'user',
          content: JSON.stringify(
            {
              targetLocale: locale,
              targetLanguage: localeNames[locale] || locale,
              glossary,
              strings: payload,
            },
            null,
            2,
          ),
        },
      ],
    }),
  })

  if (!response.ok) {
    throw new Error(`OpenAI ${response.status}: ${await response.text()}`)
  }

  return parseJsonObject(outputText(await response.json()))
}

const manifest = readJson(manifestPath)
const messageEntries = manifest.entries.filter((entry) => !entry.key.startsWith('hardcoded.'))
const hardcodedEntries = manifest.entries.filter((entry) => entry.key.startsWith('hardcoded.'))

for (const locale of locales) {
  const path = `src/i18n/messages/${locale}.json`
  const target = existsSync(path) ? readJson(path) : {}

  const missingMessageEntries = messageEntries.filter(
    (entry) => force || typeof getNested(target, entry.key) !== 'string',
  )
  const missingHardcodedEntries = hardcodedEntries.filter(
    (entry) => force || typeof getNested(target, entry.key) !== 'string',
  )
  const pending = [...missingMessageEntries, ...missingHardcodedEntries]

  console.log(
    `${locale}: ${pending.length} pending (${missingMessageEntries.length} message, ${missingHardcodedEntries.length} hardcoded)`,
  )

  for (const [index, batch] of chunk(pending, batchSize).entries()) {
    console.log(`${locale}: translating batch ${index + 1}/${Math.ceil(pending.length / batchSize)}`)
    const translated = await translateBatch(locale, batch)

    for (const entry of batch) {
      const value = translated[entry.key]
      if (typeof value !== 'string' || !value.trim()) {
        throw new Error(`Missing translation for ${locale}:${entry.key}`)
      }
      setNested(target, entry.key, value)
    }

    if (!dryRun) writeJson(path, target)
    await sleep(250)
  }

  if (dryRun) {
    console.log(`${locale}: dry run complete; no files written`)
  } else {
    writeJson(path, target)
    console.log(`${locale}: wrote ${path}`)
  }
}
