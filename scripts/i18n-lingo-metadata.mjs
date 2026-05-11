import fs from 'node:fs'
import net from 'node:net'
import path from 'node:path'

const cwd = process.cwd()
const sourceRoot = path.resolve(cwd, 'src')
const metadataPath = path.resolve(cwd, '.lingo/metadata-dev')
const sourceCachePath = path.resolve(cwd, '.lingo/cache/en.json')

function isPortOpen(port) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host: '127.0.0.1', port })
    socket.once('connect', () => {
      socket.destroy()
      resolve(true)
    })
    socket.once('error', () => {
      socket.destroy()
      resolve(false)
    })
    socket.setTimeout(300, () => {
      socket.destroy()
      resolve(false)
    })
  })
}

if (await isPortOpen(60000)) {
  console.error(
    'Lingo translation server is running on 60000. Stop the Next dev server before regenerating metadata.'
  )
  process.exit(1)
}

const [
  { transformComponent },
  { loadMetadata, saveMetadata },
  { createTranslationEntry, normalizeWhitespace },
  parserModule,
  traverseModule,
] =
  await Promise.all([
    import(
      path.resolve(
        cwd,
        'node_modules/@lingo.dev/compiler/build/plugin/transform/index.mjs'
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
        'node_modules/@lingo.dev/compiler/build/plugin/transform/utils.mjs'
      )
    ),
    import('@babel/parser'),
    import('@babel/traverse'),
  ])

const parser = parserModule.default ?? parserModule
const traverse = traverseModule.default?.default ?? traverseModule.default ?? traverseModule

const DATA_UI_KEYS = new Set([
  'answer',
  'alternativeText',
  'body',
  'content',
  'copy',
  'cta',
  'dataType',
  'description',
  'descriptionUnprotected',
  'eyebrow',
  'feature',
  'headline',
  'intro',
  'k',
  'label',
  'milestone',
  'mode',
  'modelLoaded',
  'name',
  'org',
  'phalaText',
  'question',
  'quote',
  'recordCount',
  'second',
  'sub',
  'subtitle',
  'summary',
  'text',
  'title',
  'titleUnprotected',
  'value',
  'v',
  'competitorText',
  'withConfidentialAI',
  'withoutConfidentialAI',
])

const DATA_SOURCE_FILES = new Set([
  'src/components/navbar4-phala.tsx',
  'src/components/footer.tsx',
  'src/app/(main)/(home)/sections/data.ts',
  'src/app/(main)/confidential-vm/sections/data.ts',
  'src/app/(main)/dstack/sections/data.ts',
  'src/app/(main)/gpu-tee/sections/data.ts',
  'src/app/(main)/pricing/pricing-data.ts',
  'src/app/(main)/partnerships/partners-data.ts',
  'src/app/(main)/(solutions)/solutions/private-ai-data/content.ts',
  'src/data/comparisons.ts',
])

const DATA_ALL_STRING_FILES = new Set([
  'src/app/(main)/gpu-tee/sections/data.ts',
])

function shouldIncludeDataText(text, { allowSimpleText = false } = {}) {
  const normalized = normalizeWhitespace(text)

  if (normalized.length < 3 || normalized.length > 420) {
    return false
  }

  if (!/[A-Za-z]/.test(normalized)) {
    return false
  }

  if (
    /^(https?:|\/|#)/i.test(normalized) ||
    (!allowSimpleText && /^[a-z0-9-]+$/i.test(normalized)) ||
    /\.(png|jpe?g|svg|webp|gif|json|xml|yml|yaml)$/i.test(normalized) ||
    /[{}<>]/.test(normalized)
  ) {
    return false
  }

  return true
}

function objectPropertyKeyName(node) {
  if (node.type !== 'ObjectProperty' && node.type !== 'ObjectMethod') {
    return undefined
  }

  if (node.key.type === 'Identifier') {
    return node.key.name
  }

  if (node.key.type === 'StringLiteral') {
    return node.key.value
  }

  return undefined
}

function collectDataEntries(filePath) {
  const code = fs.readFileSync(filePath, 'utf8')
  const relativePath = path.relative(cwd, filePath).split(path.sep).join('/')
  const collectAllStrings = DATA_ALL_STRING_FILES.has(relativePath)
  const ast = parser.parse(code, {
    sourceType: 'module',
    plugins: ['jsx', 'typescript'],
  })
  const entries = []

  traverse(ast, {
    CallExpression(nodePath) {
      if (nodePath.node.callee.type !== 'Identifier') {
        return
      }

      const sourceArgIndex =
        nodePath.node.callee.name === 'translateSource'
          ? 0
          : nodePath.node.callee.name === 'translate'
            ? 1
            : -1

      if (sourceArgIndex === -1) {
        return
      }

      const sourceArg = nodePath.node.arguments[sourceArgIndex]
      if (sourceArg?.type !== 'StringLiteral') {
        return
      }

      const text = normalizeWhitespace(sourceArg.value)
      if (!shouldIncludeDataText(text, { allowSimpleText: true })) {
        return
      }

      entries.push(
        createTranslationEntry(
          'data',
          text,
          {
            attributeName: 'source',
            componentName: nodePath.node.callee.name,
          },
          path.relative(cwd, filePath).split(path.sep).join('/'),
          sourceArg.loc?.start.line,
          sourceArg.loc?.start.column
        )
      )
    },
    StringLiteral(nodePath) {
      const parent = nodePath.parent
      const key = objectPropertyKeyName(parent)

      if ((!key || !DATA_UI_KEYS.has(key)) && !collectAllStrings) {
        return
      }

      const text = normalizeWhitespace(nodePath.node.value)
      if (
        !shouldIncludeDataText(text, {
          allowSimpleText: Boolean(key && DATA_UI_KEYS.has(key)) || collectAllStrings,
        })
      ) {
        return
      }

      entries.push(
        createTranslationEntry(
          'data',
          text,
          {
            attributeName: key ?? 'source',
            componentName: 'data',
          },
          relativePath,
          nodePath.node.loc?.start.line,
          nodePath.node.loc?.start.column
        )
      )
    },
    TemplateLiteral(nodePath) {
      const parent = nodePath.parent
      const key = objectPropertyKeyName(parent)

      if (
        ((!key || !DATA_UI_KEYS.has(key)) && !collectAllStrings) ||
        nodePath.node.expressions.length > 0
      ) {
        return
      }

      const text = normalizeWhitespace(nodePath.node.quasis[0]?.value.cooked ?? '')
      if (
        !shouldIncludeDataText(text, {
          allowSimpleText: Boolean(key && DATA_UI_KEYS.has(key)) || collectAllStrings,
        })
      ) {
        return
      }

      entries.push(
        createTranslationEntry(
          'data',
          text,
          {
            attributeName: key ?? 'source',
            componentName: 'data',
          },
          relativePath,
          nodePath.node.loc?.start.line,
          nodePath.node.loc?.start.column
        )
      )
    },
  })

  return entries
}

function walk(dir, files = []) {
  for (const name of fs.readdirSync(dir)) {
    const filePath = path.join(dir, name)
    const stat = fs.statSync(filePath)

    if (stat.isDirectory()) {
      walk(filePath, files)
      continue
    }

    if (/\.(tsx|jsx|ts)$/.test(filePath)) {
      files.push(filePath)
    }
  }

  return files
}

const files = walk(sourceRoot)
const entriesByHash = new Map()
let skippedDynamicEntries = 0

for (const filePath of files) {
  const relativeFilePath = path.relative(cwd, filePath).split(path.sep).join('/')
  const transformEntries = /\.(tsx|jsx)$/.test(filePath)
    ? transformComponent({
        code: fs.readFileSync(filePath, 'utf8'),
        filePath,
        config: {
          sourceRoot: './src',
          useDirective: false,
        },
      }).newEntries ?? []
    : []
  const dataEntries =
    DATA_SOURCE_FILES.has(relativeFilePath) || /\.(tsx|jsx)$/.test(filePath)
      ? collectDataEntries(filePath)
      : []

  for (const entry of [...transformEntries, ...dataEntries]) {
    // The current Lingo compiler metadata serializer can crash on `${expressionN}`
    // placeholders. Static copy still covers the website content that matters most.
    if (String(entry.sourceText ?? '').includes('${')) {
      skippedDynamicEntries += 1
      continue
    }

    entriesByHash.set(entry.hash, JSON.parse(JSON.stringify(entry)))
  }
}

const entries = [...entriesByHash.values()]
await saveMetadata(metadataPath, entries, false)

fs.mkdirSync(path.dirname(sourceCachePath), { recursive: true })
fs.writeFileSync(
  sourceCachePath,
  `${JSON.stringify(
    {
      version: 0.1,
      locale: 'en',
      entries: Object.fromEntries(
        entries.map((entry) => [entry.hash, entry.sourceText])
      ),
    },
    null,
    2
  )}\n`
)

const loaded = await loadMetadata(metadataPath)

console.log(
  JSON.stringify(
    {
      files: files.length,
      entries: entries.length,
      loaded: Object.keys(loaded).length,
      sourceCache: Object.keys(
        JSON.parse(fs.readFileSync(sourceCachePath, 'utf8')).entries
      ).length,
      skippedDynamicEntries,
    },
    null,
    2
  )
)
