import fs from 'node:fs'
import path from 'node:path'

const cwd = process.cwd()
const metadataPath = path.resolve(cwd, '.lingo/metadata-dev')
const targetLocales = ['en', 'zh-CN', 'fr', 'de', 'nl', 'tr']
const buildMode =
  process.argv.includes('--check') || process.env.LINGO_BUILD_MODE === 'cache-only'
    ? 'cache-only'
    : 'translate'

const [{ createLingoConfig }, { loadMetadata }, { TranslationService }, { logger }] =
  await Promise.all([
    import(
      path.resolve(
        cwd,
        'node_modules/@lingo.dev/compiler/build/utils/config-factory.mjs'
      )
    ),
    import(
      path.resolve(
        cwd,
        'node_modules/@lingo.dev/compiler/build/metadata/manager.mjs'
      )
    ),
    import(
      path.resolve(
        cwd,
        'node_modules/@lingo.dev/compiler/build/translators/translation-service.mjs'
      )
    ),
    import(
      path.resolve(cwd, 'node_modules/@lingo.dev/compiler/build/utils/logger.mjs')
    ),
  ])

const metadata = await loadMetadata(metadataPath)
const hashes = Object.keys(metadata)

if (hashes.length === 0) {
  console.error(
    'No Lingo metadata entries found. Run `node scripts/i18n-lingo-metadata.mjs` first.'
  )
  process.exit(1)
}

function readLocalEnvOpenAiKey() {
  const envPath = path.resolve(cwd, '.env.local')

  if (!fs.existsSync(envPath)) {
    return undefined
  }

  return fs.readFileSync(envPath, 'utf8').match(/^OPENAI_API_KEY=(.*)$/m)?.[1]?.trim()
}

function readCache(locale) {
  const cachePath = path.resolve(cwd, '.lingo', 'cache', `${locale}.json`)

  if (!fs.existsSync(cachePath)) {
    return {}
  }

  const parsed = JSON.parse(fs.readFileSync(cachePath, 'utf8'))
  return parsed.entries ?? {}
}

function validateCache() {
  const missingByLocale = new Map()

  for (const locale of targetLocales) {
    const entries = readCache(locale)
    const missing = hashes.filter((hash) => !entries[hash])

    if (missing.length > 0) {
      missingByLocale.set(locale, missing)
    }

    console.log(
      `${locale}: ${hashes.length - missing.length}/${hashes.length} cached`
    )
  }

  if (missingByLocale.size === 0) {
    console.log('Lingo cache validation passed.')
    return true
  }

  for (const [locale, missing] of missingByLocale) {
    console.error(
      `${locale}: ${missing.length} missing hashes (${missing.slice(0, 8).join(', ')}${missing.length > 8 ? '...' : ''})`
    )
  }

  return false
}

if (buildMode === 'cache-only') {
  process.exit(validateCache() ? 0 : 1)
}

process.env.OPENAI_API_KEY =
  process.env.OPENAI_API_KEY ?? readLocalEnvOpenAiKey() ?? ''

if (!process.env.OPENAI_API_KEY) {
  console.error('OPENAI_API_KEY is required to generate Lingo cache files.')
  process.exit(1)
}

const config = createLingoConfig({
  sourceRoot: './src',
  lingoDir: '../.lingo',
  environment: 'development',
  sourceLocale: 'en',
  targetLocales,
  buildMode,
  localePersistence: {
    type: 'cookie',
    config: {
      name: 'phala_locale',
      maxAge: 60 * 60 * 24 * 365,
    },
  },
  models: {
    '*:*': `openai:${process.env.OPENAI_TRANSLATION_MODEL ?? 'gpt-5.4-mini'}`,
  },
  prompt:
    'Translate Phala website UI copy from {SOURCE_LOCALE} to {TARGET_LOCALE}. The output language must match {TARGET_LOCALE}; for zh-CN use Simplified Chinese, not Spanish. For zh-CN, translate “private” in private AI/private compute/privacy-preserving contexts as “隐私”, not “私有”. Keep product names and protocol names unchanged: Phala, Phala Cloud, dstack, TEE, TDX, GPU TEE, CVM, OpenClaw, OpenRouter, NVIDIA, Intel, AMD, NEAR, Uniswap, Flashbots, Crossmint, Z.ai, Venice. Keep URLs, code, env vars, CLI commands, JSON keys, markdown links, and placeholders unchanged. Use concise, technical, natural marketing copy for developers and enterprise buyers.',
})

console.log(`Generating Lingo cache from ${hashes.length} metadata entries...`)

const translationService = new TranslationService(config, logger)

for (const locale of targetLocales) {
  if (locale === 'en') {
    continue
  }

  console.log(`Translating ${locale}...`)
  const result = await translationService.translate(locale, metadata, hashes)
  console.log(
    `${locale}: ${result.stats.cached} cached, ${result.stats.translated} translated, ${result.stats.failed} failed`
  )
}

process.exit(validateCache() ? 0 : 1)
