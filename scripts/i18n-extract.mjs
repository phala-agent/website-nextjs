#!/usr/bin/env node

import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = process.cwd()
const outPath = process.argv.includes('--out')
  ? process.argv[process.argv.indexOf('--out') + 1]
  : 'src/i18n/generated/source-manifest.json'

const scanRoots = ['src/app', 'src/components', 'src/data']
const includeExt = new Set(['.ts', '.tsx'])
const ignorePathParts = ['/api/', '/i18n/', '/ui/']

const propNames = [
  'title',
  'body',
  'copy',
  'description',
  'label',
  'eyebrow',
  'text',
  'placeholder',
  'domain',
  'name',
  'sub',
  'metric',
  'org',
]

function flatten(value, prefix = '', out = {}) {
  if (typeof value === 'string') {
    out[prefix] = value
    return out
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => flatten(item, `${prefix}.${index}`, out))
    return out
  }

  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      flatten(child, prefix ? `${prefix}.${key}` : key, out)
    }
  }

  return out
}

function walk(dir, files = []) {
  if (!existsSync(dir)) return files

  for (const name of readdirSync(dir)) {
    const fullPath = join(dir, name)
    const stat = statSync(fullPath)

    if (stat.isDirectory()) {
      walk(fullPath, files)
    } else {
      const ext = fullPath.slice(fullPath.lastIndexOf('.'))
      const normalized = fullPath.replaceAll('\\', '/')

      if (
        includeExt.has(ext) &&
        !ignorePathParts.some((part) => normalized.includes(part))
      ) {
        files.push(fullPath)
      }
    }
  }

  return files
}

function normalizeText(value) {
  return value
    .replace(/\s+/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .trim()
}

function shouldKeep(value) {
  if (!value) return false
  if (value.length < 3) return false
  if (!/[A-Za-z]/.test(value)) return false
  if (/^[\w./:-]+$/.test(value) && !value.includes(' ')) return false
  if (/^(true|false|null|undefined|auto|none|left|right|center)$/i.test(value)) {
    return false
  }
  if (/^(#[0-9a-f]{3,8}|rgba?\(|hsla?\()/i.test(value)) return false
  if (/^(https?:|mailto:|tel:|\/|\.\/|\.\.\/)/.test(value)) return false
  if (value.includes('className')) return false
  return true
}

function keyFor(file, text) {
  const slug = relative(root, file)
    .replace(/^src\//, '')
    .replace(/\.(tsx|ts)$/, '')
    .replace(/[^a-zA-Z0-9]+/g, '.')
    .replace(/^\.|\.$/g, '')
    .toLowerCase()
  const hash = createHash('sha1').update(`${file}:${text}`).digest('hex').slice(0, 8)
  return `hardcoded.${slug}.${hash}`
}

function extractFromFile(file) {
  const source = readFileSync(file, 'utf8')
  const entries = []
  const seen = new Set()
  const rel = relative(root, file)

  const add = (raw, lineHint) => {
    const text = normalizeText(raw)
    if (!shouldKeep(text) || seen.has(text)) return
    seen.add(text)
    entries.push({
      key: keyFor(file, text),
      source: text,
      file: rel,
      line: lineHint,
    })
  }

  const lineForIndex = (index) => source.slice(0, index).split('\n').length

  const propPattern = new RegExp(
    `\\b(?:${propNames.join('|')})\\s*[:=]\\s*(['"\`])([\\s\\S]*?)\\1`,
    'g',
  )
  for (const match of source.matchAll(propPattern)) {
    const text = match[2]
    if (!/[{}<>]/.test(text)) add(text, lineForIndex(match.index ?? 0))
  }

  const jsxTextPattern = />\s*([^<>{}][^<>{}]*?[A-Za-z][^<>{}]*?)\s*</g
  for (const match of source.matchAll(jsxTextPattern)) {
    add(match[1], lineForIndex(match.index ?? 0))
  }

  return entries
}

const enMessages = JSON.parse(readFileSync('src/i18n/messages/en.json', 'utf8'))
const messageEntries = Object.entries(flatten(enMessages)).map(([key, source]) => ({
  key,
  source,
  file: 'src/i18n/messages/en.json',
}))

const hardcodedEntries = scanRoots
  .flatMap((dir) => walk(dir))
  .flatMap((file) => extractFromFile(file))
  .sort((a, b) => a.key.localeCompare(b.key))

const manifest = {
  generatedAt: new Date().toISOString(),
  sourceLocale: 'en',
  messageCount: messageEntries.length,
  hardcodedCount: hardcodedEntries.length,
  entries: [...messageEntries, ...hardcodedEntries],
}

mkdirSync(join(root, outPath, '..'), { recursive: true })
writeFileSync(outPath, `${JSON.stringify(manifest, null, 2)}\n`)

console.log(
  `Wrote ${outPath}: ${manifest.messageCount} message strings, ${manifest.hardcodedCount} hardcoded strings`,
)
