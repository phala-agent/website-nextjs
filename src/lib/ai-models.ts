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

type ServiceApiModel = {
  id: string
  name: string
  created: number
  description: string
  specs: {
    context_length: number
  }
  providers: string[]
  thumbnail?: string
  thumbnail_url?: string
  icon?: string
  icon_url?: string
  logo?: string
  logo_url?: string
  avatar?: string
  avatar_url?: string
  pricing: {
    prompt: string
    completion: string
    image: string
    request: string
  }
}

type ServiceApiResponse = {
  data: ServiceApiModel[]
}

// GPU TEE infrastructure providers using NVIDIA Confidential Compute.
// Redpill has used both `near` and `nearai`; normalize both to `near`.
export const GPU_TEE_PROVIDERS = ['phala', 'near', 'tinfoil', 'chutes'] as const

function normalizeProvider(provider: string) {
  const normalized = provider.toLowerCase().trim().replace(/[_\s-]/g, '')
  if (normalized === 'nearai') return 'near'
  return normalized
}

function getTeeProviders(providers: string[]) {
  return providers
    .map(normalizeProvider)
    .filter((provider): provider is (typeof GPU_TEE_PROVIDERS)[number] =>
      GPU_TEE_PROVIDERS.includes(
        provider as (typeof GPU_TEE_PROVIDERS)[number],
      ),
    )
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
  'x-ai': 'https://x.ai/',
  xai: 'https://x.ai/',
  huggingface: 'https://huggingface.co/',
  'sentence-transformers': 'https://huggingface.co/',
}

/**
 * Get the icon URL for a model provider
 * Uses local SVG if available, otherwise falls back to Google's Gstatic favicon service
 */
export function getModelProviderIcon(providerName: string): string {
  const lowercaseName = providerName.toLowerCase()

  // Check for local icon first
  if (LOCAL_ICONS[lowercaseName]) {
    return LOCAL_ICONS[lowercaseName]
  }

  // Check for provider URL to use Gstatic
  const providerUrl = PROVIDER_URLS[lowercaseName]
  if (providerUrl) {
    return `https://t0.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${providerUrl}&size=32`
  }

  // Default fallback to HuggingFace
  return `https://t0.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://huggingface.co/&size=32`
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
  { name: 'sentence-transformers', icon: '/confidential-ai-models/huggingface.svg' },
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

  // Transform API response to match expected Model type
  const models: Model[] = sortedModels.map((apiModel, index) => {
    // Use the original model ID as slug (e.g., "meta-llama/llama-3.3-70b-instruct")
    const slug = apiModel.id

    // Extract provider from model name
    let provider: string

    if (apiModel.name.includes(':')) {
      // Format: "OpenAI: GPT OSS 20B" -> provider="OpenAI"
      provider = apiModel.name.split(':')[0]?.trim() || 'Phala'
    } else if (apiModel.name.includes('/')) {
      // Format: "deepseek/deepseek-chat-v3-0324" -> provider="deepseek"
      provider = apiModel.name.split('/')[0]?.trim() || 'Phala'
    } else {
      // Fallback: extract provider from first word, removing version numbers
      // e.g., "Qwen2.5 7B Instruct" -> "Qwen"
      const firstWord = apiModel.name.split(' ')[0]?.trim() || 'Phala'
      // Remove version numbers from provider (e.g., "Qwen2.5" -> "Qwen")
      const providerClean = firstWord.replace(/[0-9.]+$/, '')
      provider = providerClean || firstWord
    }

    return {
      id: index + 1,
      slug,
      name: apiModel.name,
      provider,
      description: apiModel.description,
      contextLength: apiModel.specs.context_length,
      promptPrice: apiModel.pricing.prompt,
      completionPrice: apiModel.pricing.completion,
      imagePrice: apiModel.pricing.image,
      requestPrice: apiModel.pricing.request,
      createdAt: new Date(apiModel.created * 1000).toISOString(),
      updatedAt: new Date(apiModel.created * 1000).toISOString(),
      enabled: true,
      verifiable: true,
      teeProviders: getTeeProviders(apiModel.providers),
      thumbnailUrl: getModelThumbnail(apiModel),
    }
  })

  // Apply pagination
  return models.slice(skip, skip + limit)
}
