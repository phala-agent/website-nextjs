export type Model = {
  id: number
  slug: string
  name: string
  provider: string
  description: string
  contextLength: number
  promptPrice: string
  completionPrice: string
  imagePrice: string
  requestPrice: string
  createdAt: string
  updatedAt: string
  enabled: boolean
  verifiable: boolean
  teeProviders: string[]
  thumbnailUrl?: string
}

export type ModelPricing = {
  prompt: string
  completion: string
  image?: string
  request?: string
  input_cache_read?: string
  input_cache_write?: string
  input_cache_reads?: string
  input_cache_writes?: string
  web_search?: string
  internal_reasoning?: string
}

export type ModelProvider = {
  name: string
  pricing?: ModelPricing
}

export type ServiceApiModel = {
  id: string
  name: string
  created: number
  description?: string
  specs: {
    context_length?: number
    input_modalities?: string[]
    output_modalities?: string[]
    supported_parameters?: string[]
    [key: string]: unknown
  }
  deprecated_at?: number | null
  providers: string[]
  thumbnail?: string
  thumbnail_url?: string
  icon?: string
  icon_url?: string
  logo?: string
  logo_url?: string
  avatar?: string
  avatar_url?: string
  pricing: ModelPricing
}

export type ServiceApiModelDetail = Omit<ServiceApiModel, 'providers'> & {
  providers: ModelProvider[]
}

type ServiceApiResponse = {
  data: ServiceApiModel[]
  total?: number
  page?: number
  page_size?: number
  has_next?: boolean
}

export const BETA_MODEL_IDS = ['z-ai/glm-4.7-flash'] as const
export const HIDDEN_MODEL_IDS: string[] = []

// GPU TEE infrastructure providers using NVIDIA Confidential Compute.
// Normalize common API aliases so status/catalog filters stay stable.
export const GPU_TEE_PROVIDERS = [
  'phala',
  'near',
  'tinfoil',
  'chutes',
  'secretai',
] as const

function normalizeProvider(provider: string) {
  const normalized = provider
    .toLowerCase()
    .trim()
    .replace(/[_\s-]/g, '')
  if (normalized === 'nearai') return 'near'
  if (normalized === 'secretai' || normalized.startsWith('secretai')) {
    return 'secretai'
  }
  return normalized
}

export function getTeeProviders(providers: string[]) {
  return providers
    .map(normalizeProvider)
    .filter((provider): provider is (typeof GPU_TEE_PROVIDERS)[number] =>
      GPU_TEE_PROVIDERS.includes(
        provider as (typeof GPU_TEE_PROVIDERS)[number],
      ),
    )
}

function providerNames(
  providers: string[] | ModelProvider[] | undefined,
): string[] {
  return (providers ?? []).map((provider) =>
    typeof provider === 'string' ? provider : provider.name,
  )
}

export function getPrimaryModelProvider(
  providers: string[] | ModelProvider[] | undefined,
  fallback = 'phala',
) {
  const names = providerNames(providers).filter(Boolean)
  const teeProvider = names.find((provider) =>
    GPU_TEE_PROVIDERS.includes(
      normalizeProvider(provider) as (typeof GPU_TEE_PROVIDERS)[number],
    ),
  )
  return teeProvider || names[0] || fallback
}

function getModelThumbnail(apiModel: ServiceApiModel) {
  return (
    apiModel.thumbnail_url ||
    apiModel.thumbnail ||
    apiModel.icon_url ||
    apiModel.icon ||
    apiModel.logo_url ||
    apiModel.logo ||
    apiModel.avatar_url ||
    apiModel.avatar ||
    undefined
  )
}

function inferModelProvider(apiModel: ServiceApiModel) {
  if (apiModel.name.includes(':')) {
    return apiModel.name.split(':')[0]?.trim() || 'Phala'
  }
  if (apiModel.name.includes('/')) {
    return apiModel.name.split('/')[0]?.trim() || 'Phala'
  }

  const providerFromId = apiModel.id.split('/')[0]?.trim()
  if (providerFromId) return providerFromId

  const firstWord = apiModel.name.split(' ')[0]?.trim() || 'Phala'
  return firstWord.replace(/[0-9.]+$/, '') || firstWord
}

export function serviceModelToModel(
  apiModel: ServiceApiModel,
  index = 0,
): Model {
  return {
    id: index + 1,
    slug: apiModel.id,
    name: apiModel.name,
    provider: inferModelProvider(apiModel),
    description: apiModel.description || '',
    contextLength: apiModel.specs.context_length || 0,
    promptPrice: apiModel.pricing.prompt || '0',
    completionPrice: apiModel.pricing.completion || '0',
    imagePrice: apiModel.pricing.image || '0',
    requestPrice: apiModel.pricing.request || '0',
    createdAt: new Date(apiModel.created * 1000).toISOString(),
    updatedAt: new Date(apiModel.created * 1000).toISOString(),
    enabled: !apiModel.deprecated_at,
    verifiable: isGpuTeeModel(apiModel.providers),
    teeProviders: getTeeProviders(apiModel.providers),
    thumbnailUrl: getModelThumbnail(apiModel),
  }
}

// Local icon overrides - use local SVGs when available for better quality
const LOCAL_ICONS: Record<string, string> = {
  openai: '/confidential-ai-models/openai.svg',
  claude: '/confidential-ai-models/claude.svg',
  anthropic: '/confidential-ai-models/anthropic.svg',
  gemini: '/confidential-ai-models/gemini.svg',
  google: '/confidential-ai-models/google.svg',
  meta: '/confidential-ai-models/meta.svg',
  qwen: '/confidential-ai-models/qwen.svg',
  deepseek: '/confidential-ai-models/deepseek.svg',
  mistral: '/confidential-ai-models/mistral.svg',
  openrouter: '/confidential-ai-models/openrouter.svg',
  huggingface: '/confidential-ai-models/huggingface.svg',
  phala: '/confidential-ai-models/phala.svg',
  redpill: '/confidential-ai-models/redpill.svg',
  // TEE inference providers (as returned by the uptime API). Real logos beat
  // the Gstatic favicon fallback these names would otherwise resolve to.
  'near-ai': '/providers/near-ai.png',
  nearai: '/providers/near-ai.png',
  near: '/providers/near-ai.png',
  chutes: '/providers/chutes.png',
  tinfoil: '/providers/tinfoil.png',
  '0g': '/partnerships/0g.svg',
  zerog: '/partnerships/0g.svg',
}

// Provider website URLs for Gstatic favicon fallback
const PROVIDER_URLS: Record<string, string> = {
  openai: 'https://openai.com/',
  anthropic: 'https://anthropic.com/',
  claude: 'https://anthropic.com/',
  google: 'https://ai.google/',
  gemini: 'https://ai.google/',
  gemma: 'https://ai.google/',
  mistral: 'https://mistral.ai/',
  meta: 'https://ai.meta.com/',
  'meta-llama': 'https://ai.meta.com/',
  llama: 'https://ai.meta.com/',
  deepseek: 'https://deepseek.com/',
  qwen: 'https://qwenlm.github.io/',
  'z-ai': 'https://z.ai/',
  zai: 'https://z.ai/',
  glm: 'https://z.ai/',
  minimax: 'https://www.minimaxi.com/',
  moonshotai: 'https://www.moonshot.cn/',
  moonshot: 'https://www.moonshot.cn/',
  kimi: 'https://www.moonshot.cn/',
  xiaomi: 'https://www.mi.com/global/',
  mimo: 'https://github.com/XiaomiMiMo',
  together: 'https://www.together.xyz/',
  groq: 'https://groq.com/',
  phala: 'https://phala.network/',
  'near-ai': 'https://near.ai/',
  nearai: 'https://near.ai/',
  tinfoil: 'https://tinfoil.sh/',
  chutes: 'https://chutes.ai/',
  'secret-ai': 'https://secretai.scrtlabs.com/',
  secretai: 'https://secretai.scrtlabs.com/',
  secret: 'https://secretai.scrtlabs.com/',
  'x-ai': 'https://x.ai/',
  xai: 'https://x.ai/',
  huggingface: 'https://huggingface.co/',
  'sentence-transformers': 'https://huggingface.co/',
}

const PROVIDER_LABELS: Record<string, string> = {
  phala: 'Phala',
  'near-ai': 'Near AI',
  nearai: 'Near AI',
  near: 'Near AI',
  chutes: 'Chutes',
  tinfoil: 'Tinfoil',
  'secret-ai': 'Secret AI',
  secretai: 'Secret AI',
  secret: 'Secret AI',
  '0g': '0G',
  zerog: '0G',
  redpill: 'RedPill',
  openai: 'OpenAI',
  anthropic: 'Anthropic',
  google: 'Google',
  'x-ai': 'xAI',
  xai: 'xAI',
  openrouter: 'OpenRouter',
}

function titleCase(slug: string): string {
  return slug
    .split(/[-_\s]+/)
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ')
}

export function getModelProviderLabel(providerName: string): string {
  const lowercaseName = providerName.toLowerCase().trim()
  const normalizedName = normalizeProvider(providerName)
  return (
    PROVIDER_LABELS[lowercaseName] ??
    PROVIDER_LABELS[normalizedName] ??
    titleCase(providerName)
  )
}

/**
 * Get the icon URL for a model provider
 * Uses local SVG if available, otherwise falls back to Google's Gstatic favicon service
 */
export function getModelProviderIcon(providerName: string): string {
  const lowercaseName = providerName.toLowerCase().trim()
  const normalizedName = normalizeProvider(providerName)

  // Check for local icon first
  const localIcon = LOCAL_ICONS[lowercaseName] ?? LOCAL_ICONS[normalizedName]
  if (localIcon) {
    return localIcon
  }

  // Check for provider URL to use Gstatic
  const providerUrl =
    PROVIDER_URLS[lowercaseName] ?? PROVIDER_URLS[normalizedName]
  if (providerUrl) {
    return `https://t0.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${providerUrl}&size=32`
  }

  // Default fallback to HuggingFace
  return `https://t0.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://huggingface.co/&size=32`
}

export function isGpuTeeModel(
  providers: string[] | ModelProvider[] | undefined,
) {
  if (!providers || providers.length === 0) return false
  return getTeeProviders(providerNames(providers)).length > 0
}

export function getModelContextLength(model: {
  contextLength?: number
  context_length?: number
  specs?: { context_length?: number }
}) {
  return (
    model.contextLength ?? model.context_length ?? model.specs?.context_length
  )
}

export function formatContextLength(length?: number) {
  if (!length) return 'Unknown'
  if (length >= 1_000_000) {
    const millions = length / 1_000_000
    return `${Number.isInteger(millions) ? millions : millions.toFixed(1)}M`
  }
  if (length >= 1000) return `${Math.round(length / 1000)}K`
  return length.toString()
}

export function formatModelCurrency(value: number) {
  if (!Number.isFinite(value)) return '-'
  if (value === 0) return 'Free'
  if (value < 0.01) return `$${value.toFixed(4)}`
  return `$${value.toFixed(2)}`
}

export function formatModelPrice(price?: string, suffix = '/M input') {
  if (!price || price === '0' || price === '0.0' || price === '0.00') {
    return 'Free'
  }
  const parsed = Number.parseFloat(price)
  if (Number.isNaN(parsed)) return price
  return `${formatModelCurrency(parsed * 1_000_000)}${suffix}`
}

export function localModelDetailUrl(slug: string) {
  return `/models/${slug
    .split('/')
    .map((part) => encodeURIComponent(part))
    .join('/')}`
}

export function modelCurlCommand(model: Pick<Model, 'slug'>) {
  const isEmbedding =
    model.slug.toLowerCase().includes('embed') ||
    model.slug.toLowerCase().includes('embedding')

  if (isEmbedding) {
    return `curl -s -X POST 'https://inference.phala.com/v1/embeddings' \\
  -H 'Authorization: Bearer $PHALA_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "model": "${model.slug}",
    "input": "Phala keeps inference data inside a confidential runtime.",
    "provider": {"aci_verified": true}
  }'`
  }

  return `curl -s -X POST 'https://inference.phala.com/v1/chat/completions' \\
  -H 'Authorization: Bearer $PHALA_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "model": "${model.slug}",
    "messages": [
      {"role": "user", "content": "Run this privately and return a short answer."}
    ],
    "provider": {"aci_verified": true}
  }'`
}

// Legacy icons array for backward compatibility
export const icons = [
  { name: 'openai', icon: '/confidential-ai-models/openai.svg' },
  { name: 'claude', icon: '/confidential-ai-models/claude.svg' },
  { name: 'gemini', icon: '/confidential-ai-models/gemini.svg' },
  { name: 'meta', icon: '/confidential-ai-models/meta.svg' },
  { name: 'llama', icon: '/confidential-ai-models/meta.svg' },
  { name: 'qwen', icon: '/confidential-ai-models/qwen.svg' },
  { name: 'deepseek', icon: '/confidential-ai-models/deepseek.svg' },
  { name: 'mistral', icon: '/confidential-ai-models/mistral.svg' },
  { name: 'anthropic', icon: '/confidential-ai-models/anthropic.svg' },
  { name: 'openrouter', icon: '/confidential-ai-models/openrouter.svg' },
  { name: 'google', icon: '/confidential-ai-models/google.svg' },
  { name: 'gemma', icon: '/confidential-ai-models/google.svg' },
  { name: 'huggingface', icon: '/confidential-ai-models/huggingface.svg' },
  {
    name: 'sentence-transformers',
    icon: '/confidential-ai-models/huggingface.svg',
  },
  { name: 'minimax', icon: getModelProviderIcon('minimax') },
  { name: 'moonshotai', icon: getModelProviderIcon('moonshotai') },
  { name: 'kimi', icon: getModelProviderIcon('kimi') },
  { name: 'phala', icon: '/confidential-ai-models/phala.svg' },
  { name: 'redpill', icon: '/confidential-ai-models/redpill.svg' },
] as const

export const iconMap = new Map(icons.map((icon) => [icon.name, icon.icon]))

export type Icon = (typeof icons)[number]['name']

export const fetchAiModels = async (limit: number = 20, skip: number = 0) => {
  let apiData: ServiceApiResponse

  try {
    const res = await fetch('https://service.redpill.ai/api/models', {
      next: { revalidate: 3600 }, // Cache for 1 hour
    })
    if (!res.ok) return []
    apiData = await res.json()
  } catch {
    return []
  }

  const apiModels = Array.isArray(apiData.data) ? apiData.data : []

  // Filter to TEE model providers only: phala, near, tinfoil, chutes.
  const gpuTeeModels = apiModels.filter(
    (model) => getTeeProviders(model.providers).length > 0,
  )

  // Sort by created timestamp (newest first)
  const sortedModels = gpuTeeModels.sort((a, b) => b.created - a.created)

  const models = sortedModels.map(serviceModelToModel)

  return models.slice(skip, skip + limit)
}

export async function fetchModelList(
  pageSize = 1000,
): Promise<ServiceApiModel[]> {
  const safePageSize = Math.min(Math.max(pageSize, 1), 100)

  try {
    const res = await fetch(
      `https://service.redpill.ai/api/models?page_size=${safePageSize}`,
      { next: { revalidate: 7200, tags: ['models'] } },
    )
    if (!res.ok) return []
    const apiData: ServiceApiResponse = await res.json()
    return Array.isArray(apiData.data)
      ? apiData.data.filter((model) => !HIDDEN_MODEL_IDS.includes(model.id))
      : []
  } catch {
    return []
  }
}

export async function fetchModelDetail(
  modelId: string,
): Promise<ServiceApiModelDetail | null> {
  if (HIDDEN_MODEL_IDS.includes(modelId)) return null

  try {
    const res = await fetch(
      `https://service.redpill.ai/api/models/${modelId
        .split('/')
        .map((part) => encodeURIComponent(part))
        .join('/')}`,
      { next: { revalidate: 7200, tags: ['models', `model-${modelId}`] } },
    )
    if (!res.ok) return null
    const model: ServiceApiModelDetail = await res.json()
    return model?.id ? model : null
  } catch {
    return null
  }
}

// --- Provider uptime / status --------------------------------------------
// Backed by the same inference service the catalog uses. `inference.phala.com`
// is the OpenAI-compatible gateway and does not expose this internal endpoint,
// so we read it server-side (never browser-visible). Swap this base if a Phala
// mirror of /api/models/:id/uptime ships.
const UPTIME_API_BASE = 'https://service.redpill.ai/api'

export interface ProviderUptimeBucket {
  /** ISO 8601, start of the hour (UTC). */
  hour: string
  /** successes / eligible requests; null when no eligible data that hour. */
  uptime: number | null
}

export interface ProviderUptimeEntry {
  provider: string
  is_self?: boolean
  /** Overall uptime across the window. */
  uptime: number | null
  /** p50 time-to-first-token, ms. */
  ttft_ms: number | null
  /** Average output tokens/sec. */
  tps: number | null
  /** Gap-filled hourly buckets, oldest → newest. */
  buckets: ProviderUptimeBucket[]
}

export interface ModelUptime {
  model: string
  period_start: string
  period_end: string
  providers: ProviderUptimeEntry[]
}

/** Rolling 72h provider uptime + latency for a model. Null on any failure —
 *  the status panel is supplementary and hides itself when unavailable. */
export async function fetchModelUptime(
  modelId: string,
): Promise<ModelUptime | null> {
  try {
    const encodedId = modelId
      .split('/')
      .map((part) => encodeURIComponent(part))
      .join('/')
    const res = await fetch(`${UPTIME_API_BASE}/models/${encodedId}/uptime`, {
      next: {
        revalidate: 900,
        tags: ['model-uptime', `model-uptime-${modelId}`],
      },
    })
    if (!res.ok) return null
    const data: ModelUptime = await res.json()
    return Array.isArray(data?.providers) && data.providers.length > 0
      ? data
      : null
  } catch {
    return null
  }
}
