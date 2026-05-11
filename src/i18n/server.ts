import 'server-only'

import { headers } from 'next/headers'

import deLingoCache from '../../.lingo/cache/de.json'
import enLingoCache from '../../.lingo/cache/en.json'
import frLingoCache from '../../.lingo/cache/fr.json'
import nlLingoCache from '../../.lingo/cache/nl.json'
import trLingoCache from '../../.lingo/cache/tr.json'
import zhCNLingoCache from '../../.lingo/cache/zh-CN.json'
import { defaultLocale, normalizeLocale, type Locale } from './config'
import deMessages from './messages/de.json'
import enMessages from './messages/en.json'
import frMessages from './messages/fr.json'
import nlMessages from './messages/nl.json'
import trMessages from './messages/tr.json'
import zhCNMessages from './messages/zh-CN.json'

export type Messages = typeof enMessages
export type LingoCompilerTranslations = Record<string, string>
export type SourceTranslations = Record<string, string>
type LingoCacheFile = {
  entries?: Record<string, unknown>
}

const messagesByLocale: Record<Locale, Messages> = {
  en: enMessages,
  'zh-CN': zhCNMessages,
  fr: frMessages,
  de: deMessages,
  nl: nlMessages,
  tr: trMessages,
}

const sourceTranslationsCache = new Map<Locale, SourceTranslations>()

const lingoCacheByLocale: Record<Locale, LingoCacheFile> = {
  en: enLingoCache,
  'zh-CN': zhCNLingoCache,
  fr: frLingoCache,
  de: deLingoCache,
  nl: nlLingoCache,
  tr: trLingoCache,
}

function normalizeLingoEntries(
  cacheFile: LingoCacheFile | undefined,
): LingoCompilerTranslations {
  const entries = cacheFile?.entries ?? {}
  const translations: LingoCompilerTranslations = {}

  for (const [key, value] of Object.entries(entries)) {
    if (value != null) {
      translations[key] = String(value)
    }
  }

  return translations
}

const sourceTranslationOverrides: Partial<Record<Locale, SourceTranslations>> = {
  'zh-CN': {
    'attestation proof': '可验证证明',
    'Better Security.': '更强安全性。',
    'H100 vs H200 vs B300': 'H100、H200 与 B300',
    'Less complexity.': '更低复杂度。',
    'Phala Cloud vs AWS Nitro Enclaves': 'Phala Cloud 与 AWS Nitro Enclaves 对比',
    'Phala Cloud vs AWS Nitro Enclaves - Open Source Alternative':
      'Phala Cloud 与 AWS Nitro Enclaves 对比 - 开源替代方案',
    'Phala Cloud vs GCP Confidential VMs':
      'Phala Cloud 与 GCP Confidential VMs 对比',
    'Phala Cloud vs GCP Confidential VMs - Open Source Alternative':
      'Phala Cloud 与 GCP Confidential VMs 对比 - 开源替代方案',
    'Phala vs AWS Nitro': 'Phala 与 AWS Nitro 对比',
    'Phala vs GCP Confidential VM': 'Phala 与 GCP Confidential VM 对比',
    'Phala vs Tinfoil': 'Phala 与 Tinfoil 对比',
    'Phala vs Tinfoil - Open Source Confidential AI Alternative':
      'Phala 与 Tinfoil 对比 - 开源隐私 AI 替代方案',
    'Phala turns TEE hardware into a developer primitive.':
      'Phala 把 TEE 硬件变成开发者可以直接使用的基础能力。',
    'Private memory': '私密内存',
    'hardware creates an isolated runtime for your workload.':
      '硬件为你的工作负载创建一个隔离运行时。',
    'keeps operators, hosts, and cloud admins out.':
      '让运营方、宿主机和云管理员无法进入数据边界。',
    'operators can schedule the workload without reading it.':
      '运营方可以调度工作负载，但无法读取其中内容。',
    'proof can leave the cloud and travel with the output.':
      '证明可以离开云账户，并随输出结果一起流转。',
    'secrets stay in encrypted memory while apps keep running.':
      '应用持续运行时，密钥和敏感数据始终留在加密内存中。',
    'Run Docker in a confidential VM.': '在隐私 VM 中运行 Docker。',
    'that measurement covers firmware, runtime, image, and configuration.':
      '这份测量覆盖固件、运行时、镜像和配置。',
    'the CPU or GPU runs code inside a measured boundary.':
      'CPU 或 GPU 在可测量的边界内执行代码。',
    'verify hardware, firmware, image, and runtime before trusting the result.':
      '在信任结果前，先验证硬件、固件、镜像和运行时。',
    'What is TEE': '什么是 TEE',
    workload: '工作负载',
  },
  fr: {
    'Phala Cloud vs AWS Nitro Enclaves':
      'Phala Cloud face à AWS Nitro Enclaves',
    'Phala Cloud vs AWS Nitro Enclaves - Open Source Alternative':
      'Phala Cloud face à AWS Nitro Enclaves - alternative open source',
    'Phala Cloud vs GCP Confidential VMs':
      'Phala Cloud face aux VM confidentielles GCP',
    'Phala Cloud vs GCP Confidential VMs - Open Source Alternative':
      'Phala Cloud face aux VM confidentielles GCP - alternative open source',
    'Phala vs AWS Nitro': 'Phala face à AWS Nitro',
    'Phala vs GCP Confidential VM': 'Phala face aux VM confidentielles GCP',
    'Phala vs Tinfoil': 'Phala face à Tinfoil',
    'Phala vs Tinfoil - Open Source Confidential AI Alternative':
      'Phala face à Tinfoil - alternative open source pour l’IA confidentielle',
  },
  de: {
    'Phala Cloud vs AWS Nitro Enclaves':
      'Phala Cloud im Vergleich zu AWS Nitro Enclaves',
    'Phala Cloud vs AWS Nitro Enclaves - Open Source Alternative':
      'Phala Cloud im Vergleich zu AWS Nitro Enclaves - Open-Source-Alternative',
    'Phala Cloud vs GCP Confidential VMs':
      'Phala Cloud im Vergleich zu GCP Confidential VMs',
    'Phala Cloud vs GCP Confidential VMs - Open Source Alternative':
      'Phala Cloud im Vergleich zu GCP Confidential VMs - Open-Source-Alternative',
    'Phala vs AWS Nitro': 'Phala im Vergleich zu AWS Nitro',
    'Phala vs GCP Confidential VM':
      'Phala im Vergleich zu GCP Confidential VM',
    'Phala vs Tinfoil': 'Phala im Vergleich zu Tinfoil',
    'Phala vs Tinfoil - Open Source Confidential AI Alternative':
      'Phala im Vergleich zu Tinfoil - Open-Source-Alternative für vertrauliche KI',
  },
  nl: {
    'Phala Cloud vs AWS Nitro Enclaves':
      'Phala Cloud vergeleken met AWS Nitro Enclaves',
    'Phala Cloud vs AWS Nitro Enclaves - Open Source Alternative':
      'Phala Cloud vergeleken met AWS Nitro Enclaves - open-source alternatief',
    'Phala Cloud vs GCP Confidential VMs':
      'Phala Cloud vergeleken met GCP Confidential VMs',
    'Phala Cloud vs GCP Confidential VMs - Open Source Alternative':
      'Phala Cloud vergeleken met GCP Confidential VMs - open-source alternatief',
    'Phala vs AWS Nitro': 'Phala vergeleken met AWS Nitro',
    'Phala vs GCP Confidential VM': 'Phala vergeleken met GCP Confidential VM',
    'Phala vs Tinfoil': 'Phala vergeleken met Tinfoil',
    'Phala vs Tinfoil - Open Source Confidential AI Alternative':
      'Phala vergeleken met Tinfoil - open-source alternatief voor confidential AI',
  },
  tr: {
    'Phala Cloud vs AWS Nitro Enclaves':
      'Phala Cloud ve AWS Nitro Enclaves karşılaştırması',
    'Phala Cloud vs AWS Nitro Enclaves - Open Source Alternative':
      'Phala Cloud ve AWS Nitro Enclaves karşılaştırması - açık kaynak alternatif',
    'Phala Cloud vs GCP Confidential VMs':
      'Phala Cloud ve GCP Confidential VM karşılaştırması',
    'Phala Cloud vs GCP Confidential VMs - Open Source Alternative':
      'Phala Cloud ve GCP Confidential VM karşılaştırması - açık kaynak alternatif',
    'Phala vs AWS Nitro': 'Phala ve AWS Nitro karşılaştırması',
    'Phala vs GCP Confidential VM':
      'Phala ve GCP Confidential VM karşılaştırması',
    'Phala vs Tinfoil': 'Phala ve Tinfoil karşılaştırması',
    'Phala vs Tinfoil - Open Source Confidential AI Alternative':
      'Phala ve Tinfoil karşılaştırması - gizli AI için açık kaynak alternatif',
  },
}

export async function getRequestLocale(): Promise<Locale> {
  const headersList = await headers()
  return normalizeLocale(headersList.get('x-phala-locale')) ?? defaultLocale
}

export function getMessages(locale: Locale): Messages {
  return messagesByLocale[locale] ?? messagesByLocale[defaultLocale]
}

export function getLingoCompilerTranslations(
  locale: Locale,
): LingoCompilerTranslations {
  if (locale === defaultLocale) {
    return {}
  }

  return normalizeLingoEntries(lingoCacheByLocale[locale])
}

export function getSourceTranslations(locale: Locale): SourceTranslations {
  if (locale === defaultLocale) {
    return {}
  }

  const shouldMemoize = process.env.NODE_ENV !== 'development'
  const cached = shouldMemoize ? sourceTranslationsCache.get(locale) : undefined

  if (cached) {
    return cached
  }

  const sourceEntries = readLingoCache(defaultLocale)
  const targetEntries = readLingoCache(locale)
  const translations: SourceTranslations = {}

  for (const [hash, source] of Object.entries(sourceEntries)) {
    const translated = targetEntries[hash]
    if (translated && translated !== source) {
      translations[source] = translated
    }
  }

  Object.assign(translations, sourceTranslationOverrides[locale])

  if (shouldMemoize) {
    sourceTranslationsCache.set(locale, translations)
  }

  return translations
}

export function getSourceT(locale: Locale): (fallback: string) => string {
  const translations = getSourceTranslations(locale)
  return (fallback) => translations[fallback] ?? fallback
}

function readLingoCache(locale: Locale): LingoCompilerTranslations {
  return normalizeLingoEntries(lingoCacheByLocale[locale])
}

export function getMessage(
  messages: Messages,
  key: string,
  fallback: string,
): string {
  let cursor: unknown = messages

  for (const segment of key.split('.')) {
    if (!cursor || typeof cursor !== 'object' || !(segment in cursor)) {
      return fallback
    }

    cursor = (cursor as Record<string, unknown>)[segment]
  }

  return typeof cursor === 'string' ? cursor : fallback
}

export function getLingoMessage(
  locale: Locale,
  messages: Messages,
  key: string,
  fallback: string,
): string {
  return getSourceTranslations(locale)[fallback] ?? getMessage(messages, key, fallback)
}
