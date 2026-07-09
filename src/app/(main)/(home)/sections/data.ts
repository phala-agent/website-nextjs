import type { CSSProperties } from 'react'
import type { Metadata } from 'next'

import { partnersData } from '@/app/(main)/partnerships/partners-data'
import type { Model } from '@/lib/ai-models'

// Empty page-level metadata so the (main)/layout.tsx defaults take over:
//   title:       "Phala: The New Cloud for Confidential AI"
//   description: "Phala is the new cloud for confidential AI helping build AI people can trust."
// (Previously a placeholder "Phala Landing Demo" leaked into Google's index
// because the layout's `'%s | Phala'` template wraps any page-level title.)
export const metadata: Metadata = {}

export const dynamic = 'force-dynamic'

export const typeVars = {
  fontFamily: 'var(--demo-body)',
  '--demo-heading': 'var(--v3-heading)',
  '--demo-body': 'var(--v3-body)',
  '--demo-ui': 'var(--v3-ui)',
  '--demo-mono': 'var(--v3-mono)',
} as CSSProperties

export const products = [
  {
    label: 'Runtime sandbox',
    title: 'Agent sandbox',
    description:
      'Run agent tools, app servers, and Docker services inside TEE-backed runtime sandboxes.',
    command: 'phala deploy',
    cta: 'Deploy sandbox',
    href: '/confidential-vm',
  },
  {
    label: 'Confidential GPU',
    title: 'GPU marketplace',
    description:
      'Reserve H200 and B300 confidential GPU capacity for private AI training and inference.',
    command: 'nvidia-smi -q',
    cta: 'Open GPU marketplace',
    href: '/gpu-tee',
  },
]

export const platformCards = [
  {
    title: 'Easy',
    subtitle: 'Build in minutes',
    copy: 'Write code, dockerize, and deploy it as trustless TEE apps.',
    cta: { kind: 'vibe' as const },
  },
  {
    title: 'Open',
    subtitle: 'Audit everything',
    copy: 'Explore the chain of trust, public verification, and open-source infrastructure.',
    cta: {
      kind: 'link' as const,
      label: 'View Trust Center',
      href: 'https://trust.phala.com',
    },
  },
  {
    title: 'Private',
    subtitle: 'Hardware-level security',
    copy: 'Only you can access your data: no one else, not even us.',
    cta: {
      kind: 'link' as const,
      label: 'Explore GPU TEE',
      href: '/gpu-tee',
    },
  },
]

export const fallbackModelRows: Model[] = [
  {
    id: 1,
    name: 'DeepSeek V3.1',
    provider: 'deepseek',
    slug: 'deepseek/deepseek-chat-v3.1',
    description: '',
    contextLength: 128000,
    promptPrice: '0.00000027',
    completionPrice: '0',
    imagePrice: '0',
    requestPrice: '0',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    enabled: true,
    verifiable: true,
    teeProviders: ['phala'],
  },
  {
    id: 2,
    name: 'Qwen3 Coder 480B',
    provider: 'qwen',
    slug: 'qwen/qwen3-coder-480b-a35b-instruct',
    description: '',
    contextLength: 256000,
    promptPrice: '0.0000004',
    completionPrice: '0',
    imagePrice: '0',
    requestPrice: '0',
    createdAt: '2025-12-01T00:00:00.000Z',
    updatedAt: '2025-12-01T00:00:00.000Z',
    enabled: true,
    verifiable: true,
    teeProviders: ['phala'],
  },
  {
    id: 3,
    name: 'Llama 3.3 70B',
    provider: 'meta',
    slug: 'meta-llama/llama-3.3-70b-instruct',
    description: '',
    contextLength: 128000,
    promptPrice: '0.00000015',
    completionPrice: '0',
    imagePrice: '0',
    requestPrice: '0',
    createdAt: '2025-11-01T00:00:00.000Z',
    updatedAt: '2025-11-01T00:00:00.000Z',
    enabled: true,
    verifiable: true,
    teeProviders: ['phala'],
  },
  {
    id: 4,
    name: 'GPT OSS 120B',
    provider: 'openai',
    slug: 'openai/gpt-oss-120b',
    description: '',
    contextLength: 128000,
    promptPrice: '0.0000001',
    completionPrice: '0',
    imagePrice: '0',
    requestPrice: '0',
    createdAt: '2025-10-01T00:00:00.000Z',
    updatedAt: '2025-10-01T00:00:00.000Z',
    enabled: true,
    verifiable: true,
    teeProviders: ['phala'],
  },
  {
    id: 5,
    name: 'Claude Sonnet 4.5',
    provider: 'anthropic',
    slug: 'anthropic/claude-sonnet-4.5',
    description: '',
    contextLength: 200000,
    promptPrice: '0.000003',
    completionPrice: '0',
    imagePrice: '0',
    requestPrice: '0',
    createdAt: '2025-09-01T00:00:00.000Z',
    updatedAt: '2025-09-01T00:00:00.000Z',
    enabled: true,
    verifiable: true,
    teeProviders: ['phala'],
  },
  {
    id: 6,
    name: 'Gemini 2.5 Pro',
    provider: 'google',
    slug: 'google/gemini-2.5-pro',
    description: '',
    contextLength: 1000000,
    promptPrice: '0.00000125',
    completionPrice: '0',
    imagePrice: '0',
    requestPrice: '0',
    createdAt: '2025-08-01T00:00:00.000Z',
    updatedAt: '2025-08-01T00:00:00.000Z',
    enabled: true,
    verifiable: true,
    teeProviders: ['phala'],
  },
  {
    id: 7,
    name: 'Mistral Large',
    provider: 'mistral',
    slug: 'mistralai/mistral-large',
    description: '',
    contextLength: 128000,
    promptPrice: '0.000002',
    completionPrice: '0',
    imagePrice: '0',
    requestPrice: '0',
    createdAt: '2025-07-01T00:00:00.000Z',
    updatedAt: '2025-07-01T00:00:00.000Z',
    enabled: true,
    verifiable: true,
    teeProviders: ['phala'],
  },
  {
    id: 8,
    name: 'Kimi K2',
    provider: 'moonshot',
    slug: 'moonshotai/kimi-k2-instruct',
    description: '',
    contextLength: 128000,
    promptPrice: '0.0000006',
    completionPrice: '0',
    imagePrice: '0',
    requestPrice: '0',
    createdAt: '2025-06-01T00:00:00.000Z',
    updatedAt: '2025-06-01T00:00:00.000Z',
    enabled: true,
    verifiable: true,
    teeProviders: ['phala'],
  },
  {
    id: 9,
    name: 'Gemma 3 27B',
    provider: 'google',
    slug: 'google/gemma-3-27b-it',
    description: '',
    contextLength: 128000,
    promptPrice: '0.00000008',
    completionPrice: '0',
    imagePrice: '0',
    requestPrice: '0',
    createdAt: '2025-05-01T00:00:00.000Z',
    updatedAt: '2025-05-01T00:00:00.000Z',
    enabled: true,
    verifiable: true,
    teeProviders: ['phala'],
  },
  {
    id: 10,
    name: 'Llama 4 Scout',
    provider: 'meta',
    slug: 'meta-llama/llama-4-scout',
    description: '',
    contextLength: 10000000,
    promptPrice: '0.00000011',
    completionPrice: '0',
    imagePrice: '0',
    requestPrice: '0',
    createdAt: '2025-04-01T00:00:00.000Z',
    updatedAt: '2025-04-01T00:00:00.000Z',
    enabled: true,
    verifiable: true,
    teeProviders: ['phala'],
  },
  {
    id: 11,
    name: 'Qwen Max',
    provider: 'qwen',
    slug: 'qwen/qwen-max',
    description: '',
    contextLength: 128000,
    promptPrice: '0.0000016',
    completionPrice: '0',
    imagePrice: '0',
    requestPrice: '0',
    createdAt: '2025-03-01T00:00:00.000Z',
    updatedAt: '2025-03-01T00:00:00.000Z',
    enabled: true,
    verifiable: true,
    teeProviders: ['phala'],
  },
  {
    id: 12,
    name: 'DeepSeek R1',
    provider: 'deepseek',
    slug: 'deepseek/deepseek-r1',
    description: '',
    contextLength: 128000,
    promptPrice: '0.00000055',
    completionPrice: '0',
    imagePrice: '0',
    requestPrice: '0',
    createdAt: '2025-02-01T00:00:00.000Z',
    updatedAt: '2025-02-01T00:00:00.000Z',
    enabled: true,
    verifiable: true,
    teeProviders: ['phala'],
  },
]

export const modelIcons: Record<string, string> = {
  deepseek: '/confidential-ai-models/deepseek.svg',
  qwen: '/confidential-ai-models/qwen.svg',
  meta: '/confidential-ai-models/meta.svg',
  openai: '/confidential-ai-models/openai.svg',
  anthropic: '/confidential-ai-models/anthropic.svg',
  google: '/confidential-ai-models/google.svg',
  mistral: '/confidential-ai-models/mistral.svg',
  moonshot:
    'https://t0.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.moonshot.cn/&size=32',
}

export type OpenRouterUsageMetric = {
  latestDate: string | null
  latestTokens: number | null
  modelCount: number
  series: Array<{ date: string; total: number }>
  source: string
}

export const openRouterProviderUrl = 'https://openrouter.ai/provider/phala'

export function formatCompactNumber(value: number | null) {
  if (value === null) return 'Live source'
  return new Intl.NumberFormat('en-US', {
    compactDisplay: 'short',
    maximumFractionDigits: value >= 1_000_000_000 ? 1 : 0,
    notation: 'compact',
  }).format(value)
}

export function extractOpenRouterUsage(
  html: string,
): OpenRouterUsageMetric | null {
  const markerIndex = html.indexOf('Tokens processed on OpenRouter')
  if (markerIndex < 0) return null

  const dataIndex = html.indexOf('\\"data\\":[', markerIndex)
  if (dataIndex < 0) return null

  const start = html.indexOf('[', dataIndex)
  if (start < 0) return null

  let depth = 0
  let end = -1
  for (let index = start; index < html.length; index += 1) {
    const character = html[index]
    if (character === '[') depth += 1
    if (character === ']') {
      depth -= 1
      if (depth === 0) {
        end = index
        break
      }
    }
  }

  if (end < 0) return null

  try {
    const rawRows = JSON.parse(
      html.slice(start, end + 1).replace(/\\"/g, '"'),
    ) as Array<{
      x?: string
      ys?: Record<string, number>
    }>
    const rawSeries = rawRows
      .map((row) => ({
        date: row.x?.slice(0, 10) ?? '',
        total: Object.values(row.ys ?? {}).reduce(
          (sum, value) => sum + Number(value ?? 0),
          0,
        ),
        ys: row.ys ?? {},
      }))
      .filter((row) => row.date && row.total > 0)

    // OpenRouter's last data point is today's partial running total — drop any
    // row dated today (UTC) so the headline reflects the last *complete* 24h.
    const todayUtc = new Date().toISOString().slice(0, 10)
    const completeSeries = rawSeries.filter((row) => row.date < todayUtc)
    const series = completeSeries.length ? completeSeries : rawSeries
    const latest = series.at(-1)

    return {
      latestDate: latest?.date ?? null,
      latestTokens: latest?.total ?? null,
      modelCount: latest ? Object.keys(latest.ys).length : 0,
      series: series.slice(-18).map(({ date, total }) => ({ date, total })),
      source: openRouterProviderUrl,
    }
  } catch {
    return null
  }
}

export async function getOpenRouterUsage(): Promise<OpenRouterUsageMetric> {
  try {
    const response = await fetch(openRouterProviderUrl, {
      cache: 'no-store',
      headers: {
        accept: 'text/html',
        'user-agent': 'PhalaWebsite/1.0 (+https://phala.network)',
      },
    })
    if (!response.ok) throw new Error(`OpenRouter responded ${response.status}`)

    const metric = extractOpenRouterUsage(await response.text())
    if (metric) return metric
  } catch {
    // Keep rendering if OpenRouter is unavailable; the source link remains visible.
  }

  return {
    latestDate: null,
    latestTokens: null,
    modelCount: 0,
    series: [],
    source: openRouterProviderUrl,
  }
}

export const partnerNames = [
  'Nvidia',
  'OpenRouter',
  'Z.AI',
  'Linux Foundation',
  'Venice AI',
  'Intel',
  'Near',
  'Uniswap',
  'Flashbots',
  'Crossmint',
]

export const partnerLogos = partnerNames
  .map((name) => partnersData.find((partner) => partner.name === name))
  .filter((partner): partner is NonNullable<typeof partner> => Boolean(partner))

export const featureShowcases = [
  {
    eyebrow: 'Confidential VM',
    title: 'Confidential AI cloud',
    description:
      'Move existing Docker Compose workloads into CPU or GPU confidential machines. Keep the deploy path familiar; make the runtime verifiable.',
    cta: 'phala deploy -c docker-compose.yml -n myapp',
    secondaryCta: 'Check detail page',
    ctaTitle: 'Deploy a confidential VM',
    ctaCopy:
      'Use your existing Compose file, then inspect the running CVM from Phala Cloud.',
    ctaHref: '/confidential-vm',
    secondaryHref: '/confidential-vm',
    visual: 'cvm',
    dark: true,
  },
  {
    eyebrow: 'Attestation',
    title: 'Every result can carry proof',
    description:
      'Instead of asking users to trust a cloud claim, Phala emits runtime measurements that software can verify.',
    cta: 'phala cvms attestation <cvm-id>',
    secondaryCta: 'Read attestation docs',
    ctaTitle: 'Verify the runtime',
    ctaCopy:
      'Fetch and verify the CVM attestation before trusting workload output.',
    ctaHref: 'https://docs.phala.com/phala-cloud/getting-started/attestation',
    secondaryHref:
      'https://docs.phala.com/phala-cloud/getting-started/attestation',
    visual: 'attestation',
  },
]

export const metrics = [
  {
    value: 5000,
    suffix: '+',
    label: 'Users',
    description: 'Building with confidential AI',
  },
  {
    value: 10000,
    suffix: '+',
    label: 'Daily Attestations',
    description: 'Runtime proofs generated and checked',
  },
  {
    value: 95,
    suffix: '%',
    label: 'TEE Performance',
    description: 'Near-native confidential GPU execution',
  },
]

export const compliance = [
  'SOC 2 Type I Certified',
  'HIPAA Compliant',
  'ISO 27001 In Progress',
  '99.9% Uptime SLA',
  'GDPR Compliant Processing',
  '24/7 Enterprise Support',
]

export const faqs = [
  [
    'What is Trusted Execution Environment (TEE)?',
    'TEE is a secure area inside a processor that protects code and data from the operating system, hypervisor, and other applications.',
  ],
  [
    'How does confidential AI protect sensitive data?',
    'Sensitive data and AI models remain private during processing by running inside hardware-backed secure environments.',
  ],
  [
    'Is Phala compatible with existing AI frameworks?',
    'Yes. Phala supports existing Docker services and popular AI frameworks including TensorFlow, PyTorch, and Hugging Face.',
  ],
  [
    'What are the performance implications?',
    'Confidential GPU workloads typically target near-native performance, with roughly 5-10% overhead depending on workload and hardware.',
  ],
  [
    'How can I verify the security of my AI workloads?',
    'Phala exposes cryptographic attestations so users and systems can verify the workload and runtime state.',
  ],
  [
    'How do I get started?',
    'Install the Phala CLI, deploy a Docker workload, then inspect status, logs, and attestation from the command line.',
  ],
]
