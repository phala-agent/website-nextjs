import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import { Geist_Mono } from 'next/font/google'
import Link from 'next/link'

import { partnersData } from '@/app/(main)/partnerships/partners-data'
import { successStories } from '@/data/success-stories-data'
import {
  CopyCliButton,
  CopyInstallButton,
  JumpNumber,
  PlatformFeatureSwitch,
} from './demo-interactions'
import { ComputeGenomeHero } from './compute-genome-hero'

export const metadata: Metadata = {
  title: 'Phala Landing Demo',
  description: 'Phala landing page prototype using Phala color and Exa-inspired structure.',
}

export const dynamic = 'force-dynamic'

const demoMono = Geist_Mono({
  display: 'swap',
  subsets: ['latin'],
  variable: '--demo-mono-next',
})

const typeVars = {
  fontFamily: 'var(--demo-body)',
  '--demo-heading': '"ABCArizonaFlare", Georgia, serif',
  '--demo-body': '"ABCDiatype", "Trebuchet MS", sans-serif',
  '--demo-ui': '"ABCDiatype", "Trebuchet MS", sans-serif',
  '--demo-mono': '"SuisseIntlMono", var(--demo-mono-next), "SFMono-Regular", Consolas, monospace',
} as CSSProperties

const products = [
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
      'Reserve H200 and B200 confidential GPU capacity for private AI training and inference.',
    command: 'nvidia-smi -q',
    cta: 'Open GPU marketplace',
    href: '/gpu-tee',
  },
]

const platformCards = [
  {
    title: 'Easy',
    subtitle: 'Build in minutes',
    copy: 'Write code, dockerize, and deploy it as trustless TEE apps.',
  },
  {
    title: 'Open',
    subtitle: 'Audit everything',
    copy: 'Explore the chain of trust, public verification, and open-source infrastructure.',
  },
  {
    title: 'Private',
    subtitle: 'Hardware-level security',
    copy: 'Only you can access your data: no one else, not even us.',
  },
]

const modelRows = [
  {
    name: 'DeepSeek V3.1',
    provider: 'deepseek',
    slug: 'deepseek/deepseek-chat-v3.1',
    context: '128K context',
    price: '$0.27/M input',
  },
  {
    name: 'Qwen3 Coder 480B',
    provider: 'qwen',
    slug: 'qwen/qwen3-coder-480b-a35b-instruct',
    context: '256K context',
    price: '$0.40/M input',
  },
  {
    name: 'Llama 3.3 70B',
    provider: 'meta',
    slug: 'meta-llama/llama-3.3-70b-instruct',
    context: '128K context',
    price: '$0.15/M input',
  },
  {
    name: 'GPT OSS 120B',
    provider: 'openai',
    slug: 'openai/gpt-oss-120b',
    context: '128K context',
    price: '$0.10/M input',
  },
  {
    name: 'Claude Sonnet 4.5',
    provider: 'anthropic',
    slug: 'anthropic/claude-sonnet-4.5',
    context: '200K context',
    price: '$3.00/M input',
  },
  {
    name: 'Gemini 2.5 Pro',
    provider: 'google',
    slug: 'google/gemini-2.5-pro',
    context: '1M context',
    price: '$1.25/M input',
  },
  {
    name: 'Mistral Large',
    provider: 'mistral',
    slug: 'mistralai/mistral-large',
    context: '128K context',
    price: '$2.00/M input',
  },
  {
    name: 'Kimi K2',
    provider: 'moonshot',
    slug: 'moonshotai/kimi-k2-instruct',
    context: '128K context',
    price: '$0.60/M input',
  },
  {
    name: 'Gemma 3 27B',
    provider: 'google',
    slug: 'google/gemma-3-27b-it',
    context: '128K context',
    price: '$0.08/M input',
  },
  {
    name: 'Llama 4 Scout',
    provider: 'meta',
    slug: 'meta-llama/llama-4-scout',
    context: '10M context',
    price: '$0.11/M input',
  },
  {
    name: 'Qwen Max',
    provider: 'qwen',
    slug: 'qwen/qwen-max',
    context: '128K context',
    price: '$1.60/M input',
  },
  {
    name: 'DeepSeek R1',
    provider: 'deepseek',
    slug: 'deepseek/deepseek-r1',
    context: '128K context',
    price: '$0.55/M input',
  },
]

const modelIcons: Record<string, string> = {
  deepseek: '/confidential-ai-models/deepseek.svg',
  qwen: '/confidential-ai-models/qwen.svg',
  meta: '/confidential-ai-models/meta.svg',
  openai: '/confidential-ai-models/openai.svg',
  anthropic: '/confidential-ai-models/anthropic.svg',
  google: '/confidential-ai-models/google.svg',
  mistral: '/confidential-ai-models/mistral.svg',
  moonshot: 'https://t0.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://www.moonshot.cn/&size=32',
}

function modelCurlCommand(model: (typeof modelRows)[number]) {
  return `curl -s -X POST 'https://api.redpill.ai/v1/chat/completions' \\
  -H 'Authorization: Bearer <API_KEY>' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "model": "${model.slug}",
    "messages": [
      {"role": "user", "content": "Run this privately and return a short answer."}
    ]
  }'`
}

type OpenRouterUsageMetric = {
  latestDate: string | null
  latestTokens: number | null
  modelCount: number
  series: Array<{ date: string; total: number }>
  source: string
}

const openRouterProviderUrl = 'https://openrouter.ai/provider/phala'

function formatCompactNumber(value: number | null) {
  if (value === null) return 'Live source'
  return new Intl.NumberFormat('en-US', {
    compactDisplay: 'short',
    maximumFractionDigits: value >= 1_000_000_000 ? 1 : 0,
    notation: 'compact',
  }).format(value)
}

function extractOpenRouterUsage(html: string): OpenRouterUsageMetric | null {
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
    const rawRows = JSON.parse(html.slice(start, end + 1).replace(/\\"/g, '"')) as Array<{
      x?: string
      ys?: Record<string, number>
    }>
    const series = rawRows
      .map((row) => ({
        date: row.x?.slice(0, 10) ?? '',
        total: Object.values(row.ys ?? {}).reduce((sum, value) => sum + Number(value ?? 0), 0),
      }))
      .filter((row) => row.date && row.total > 0)
    const latest = series.at(-1)

    return {
      latestDate: latest?.date ?? null,
      latestTokens: latest?.total ?? null,
      modelCount: rawRows.at(-1)?.ys ? Object.keys(rawRows.at(-1)?.ys ?? {}).length : 0,
      series: series.slice(-18),
      source: openRouterProviderUrl,
    }
  } catch {
    return null
  }
}

async function getOpenRouterUsage(): Promise<OpenRouterUsageMetric> {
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

const partnerNames = [
  'Nvidia',
  'OpenRouter',
  'OODA',
  'PublicAI',
  'Near',
  'Vana',
  'Nethermind',
  'ElizaOS',
  '0G',
]

const partnerLogos = partnerNames
  .map((name) => partnersData.find((partner) => partner.name === name))
  .filter((partner): partner is NonNullable<typeof partner> => Boolean(partner))

const featureShowcases = [
  {
    eyebrow: 'Confidential VM',
    title: 'Confidential AI cloud',
    description:
      'Move existing Docker Compose workloads into CPU or GPU confidential machines. Keep the deploy path familiar; make the runtime verifiable.',
    cta: 'phala deploy -c docker-compose.yml -n myapp',
    secondaryCta: 'Check detail page',
    ctaTitle: 'Deploy a confidential VM',
    ctaCopy: 'Use your existing Compose file, then inspect the running CVM from Phala Cloud.',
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
    cta: 'npx phala cvms verify <cvm-id>',
    secondaryCta: 'Read attestation docs',
    ctaTitle: 'Verify the runtime',
    ctaCopy: 'Fetch and verify the CVM attestation before trusting workload output.',
    ctaHref: 'https://docs.phala.com/phala-cloud/getting-started/attestation',
    secondaryHref: 'https://docs.phala.com/phala-cloud/getting-started/attestation',
    visual: 'attestation',
  },
]

const metrics = [
  { value: 5000, suffix: '+', label: 'Users', description: 'Building with confidential AI' },
  { value: 10000, suffix: '+', label: 'Daily Attestations', description: 'Runtime proofs generated and checked' },
  { value: 95, suffix: '%', label: 'TEE Performance', description: 'Near-native confidential GPU execution' },
]

const compliance = [
  'SOC 2 Type I Certified',
  'HIPAA Compliant',
  'ISO 27001 In Progress',
  '99.9% Uptime SLA',
  'GDPR Compliant Processing',
  '24/7 Enterprise Support',
]

const faqs = [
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

export default function ArtDirectionDemoPage() {
  return (
    <main
      className={`${demoMono.variable} min-h-screen bg-background text-foreground`}
      style={typeVars}
    >
      <style>{`
        @font-face {
          font-family: 'ABCArizonaFlare';
          src: url('/fonts/exa/ABCArizonaFlare-Regular.woff2') format('woff2');
          font-style: normal;
          font-weight: 400;
          font-display: swap;
        }

        @font-face {
          font-family: 'ABCDiatype';
          src: url('/fonts/exa/ABCDiatype-Regular.woff2') format('woff2');
          font-style: normal;
          font-weight: 400;
          font-display: swap;
        }

        @font-face {
          font-family: 'SuisseIntlMono';
          src: url('/fonts/exa/SuisseIntlMono-Regular-WebTrial.woff2') format('woff2');
          font-style: normal;
          font-weight: 400;
          font-display: swap;
        }

        main {
          font-family: var(--demo-body);
          font-weight: 400;
          line-height: 1.4;
        }

        main a,
        main button {
          font-family: var(--demo-ui);
          font-weight: 500;
        }

        .demo-sans {
          font-family: var(--demo-body);
          font-weight: 400;
        }

        .demo-heading {
          font-family: var(--demo-heading);
          font-weight: 400;
          letter-spacing: 0;
          line-height: 1.125;
        }

        .demo-section-title {
          font-size: clamp(32px, 3.6vw, 48px);
          line-height: 1.125;
        }

        .demo-copy {
          font-family: var(--demo-body);
          font-weight: 400;
          line-height: 1.4;
        }

        .demo-mono {
          font-family: var(--demo-mono);
          font-weight: 400;
        }

        @keyframes request-flow {
          0% { transform: translateX(-178px) scale(.86); opacity: 0; }
          16% { opacity: 1; }
          46% { transform: translateX(0) scale(1); opacity: 1; }
          64%, 100% { transform: translateX(0) scale(.78); opacity: 0; }
        }

        @keyframes proof-flow {
          0%, 52% { transform: translateX(0) scale(.8); opacity: 0; }
          66% { opacity: 1; }
          100% { transform: translateX(184px) scale(1); opacity: 1; }
        }

        @keyframes seal-runtime {
          0%, 34% { background: white; box-shadow: inset 0 0 0 1px var(--border); }
          48%, 84% { background: var(--base-950); box-shadow: inset 0 0 0 1px var(--primary); }
          100% { background: white; box-shadow: inset 0 0 0 1px var(--border); }
        }

        @keyframes mask-data {
          0%, 32% { opacity: 1; filter: blur(0); }
          46%, 82% { opacity: .35; filter: blur(4px); }
          100% { opacity: 1; filter: blur(0); }
        }

        @keyframes stamp-proof {
          0%, 56% { opacity: 0; transform: scale(.9); }
          68%, 100% { opacity: 1; transform: scale(1); }
        }

        @keyframes quiet-pulse {
          0%, 100% { opacity: .34; }
          50% { opacity: .9; }
        }

        @keyframes proof-check {
          0%, 38% { transform: translateX(0); opacity: .28; }
          56%, 100% { transform: translateX(188px); opacity: 1; }
        }

        @keyframes proof-reveal {
          0%, 44% { opacity: 0; transform: translateY(6px); }
          62%, 100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes square-in {
          0% { opacity: 0; transform: scale(.72); }
          100% { opacity: 1; transform: scale(1); }
        }

        @keyframes signal-in {
          0% { transform: translateX(-140px); opacity: 0; }
          18% { opacity: 1; }
          54% { transform: translateX(0); opacity: 1; }
          70%, 100% { transform: translateX(0) scale(.45); opacity: 0; }
        }

        @keyframes signal-out {
          0%, 48% { transform: translateX(0) scale(.45); opacity: 0; }
          62% { opacity: 1; }
          100% { transform: translateX(142px) scale(1); opacity: 1; }
        }

        @keyframes core-glow {
          0%, 100% { box-shadow: inset 0 0 0 1px var(--border), 0 0 0 0 color-mix(in oklab, var(--primary) 0%, transparent); }
          48%, 72% { box-shadow: inset 0 0 0 1px var(--primary), 0 0 0 18px color-mix(in oklab, var(--primary) 18%, transparent); }
        }

        @keyframes proof-ring {
          0%, 48% { transform: scale(.78); opacity: 0; }
          68%, 100% { transform: scale(1); opacity: 1; }
        }

        @keyframes graph-rise {
          0% { transform: scaleX(.08); opacity: .45; }
          100% { transform: scaleX(1); opacity: 1; }
        }

        @keyframes model-stream {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes particle-field {
          0%, 100% { transform: translate3d(0, 0, 0) scale(.8); opacity: .28; }
          50% { transform: translate3d(var(--x), var(--y), 0) scale(1); opacity: .9; }
        }

        @keyframes pane-shift {
          0%, 100% { transform: translateY(0) skewY(-4deg); }
          50% { transform: translateY(-10px) skewY(-4deg); }
        }

        @keyframes line-reveal {
          0%, 100% { transform: scaleX(.18); opacity: .35; }
          50% { transform: scaleX(1); opacity: 1; }
        }

        @keyframes workload-lane {
          0% { transform: translateX(-22%); opacity: 0; }
          14% { opacity: 1; }
          58% { transform: translateX(48%); opacity: 1; }
          74%, 100% { transform: translateX(48%) scale(.55); opacity: 0; }
        }

        @keyframes trust-machine {
          0%, 100% { background: var(--card); }
          45%, 76% { background: var(--base-950); }
        }

        @keyframes proof-dot {
          0%, 45% { opacity: 0; transform: translateX(0) scale(.6); }
          68%, 100% { opacity: 1; transform: translateX(128px) scale(1); }
        }

        @keyframes gear-rotate-cw {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes gear-rotate-ccw {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }

        @keyframes proof-token {
          0%, 58% { opacity: 0; transform: translate(0, 0) scale(.72); }
          70% { opacity: 1; transform: translate(18px, -10px) scale(1); }
          100% { opacity: 1; transform: translate(108px, -58px) scale(1); }
        }

        @keyframes proof-card-one {
          0%, 8% { opacity: 0; transform: translateY(10px); }
          14%, 30% { opacity: 1; transform: translateY(0); }
          38%, 100% { opacity: 0; transform: translateY(-8px); }
        }

        @keyframes terminal-print {
          0%, 18% { opacity: 0; transform: translateY(8px); }
          28%, 100% { opacity: 1; transform: translateY(0); }
        }


        @keyframes proof-flash {
          0%, 60% { opacity: 0; transform: scale(.84); }
          72%, 100% { opacity: 1; transform: scale(1); }
        }

        @keyframes room-line {
          0%, 100% { opacity: .22; }
          50% { opacity: .72; }
        }

        @keyframes workload-packet {
          0% { opacity: 0; transform: translateX(-72px) scale(.72); }
          16% { opacity: 1; }
          58% { opacity: 1; transform: translateX(170px) scale(1); }
          72%, 100% { opacity: 0; transform: translateX(170px) scale(.64); }
        }

        @keyframes trust-step-1 {
          0%, 30% { background: color-mix(in oklab, var(--primary) 18%, var(--card)); border-color: var(--primary); }
          40%, 100% { background: var(--card); border-color: var(--border); }
        }

        @keyframes trust-step-2 {
          0%, 30% { background: var(--card); border-color: var(--border); }
          34%, 64% { background: color-mix(in oklab, var(--primary) 18%, var(--card)); border-color: var(--primary); }
          74%, 100% { background: var(--card); border-color: var(--border); }
        }

        @keyframes trust-step-3 {
          0%, 66% { background: var(--card); border-color: var(--border); }
          70%, 100% { background: color-mix(in oklab, var(--primary) 18%, var(--card)); border-color: var(--primary); }
        }

        @keyframes product-proof-pulse {
          0% { transform: translateX(-24%) scaleX(.7); opacity: 0; }
          18% { opacity: 1; }
          72% { opacity: 1; }
          100% { transform: translateX(124%) scaleX(1); opacity: 0; }
        }

        @keyframes proof-rail-pulse {
          0% { transform: translateX(-18%); opacity: 0; }
          16% { opacity: 1; }
          78% { opacity: 1; }
          100% { transform: translateX(112%); opacity: 0; }
        }

        @keyframes metric-rail-grow {
          0% { transform: scaleX(.08); opacity: .35; }
          100% { transform: scaleX(var(--w)); opacity: 1; }
        }

        @keyframes verification-card {
          0% { transform: translateY(10px); opacity: 0; }
          28%, 100% { transform: translateY(0); opacity: 1; }
        }

        @keyframes vibe-step-1 {
          0%, 30% { background: color-mix(in oklab, var(--primary) 22%, white); border-color: var(--primary); }
          38%, 100% { background: white; border-color: rgba(10,12,8,.12); }
        }

        @keyframes vibe-step-2 {
          0%, 30% { background: white; border-color: rgba(10,12,8,.12); }
          34%, 64% { background: color-mix(in oklab, var(--primary) 22%, white); border-color: var(--primary); }
          72%, 100% { background: white; border-color: rgba(10,12,8,.12); }
        }

        @keyframes vibe-step-3 {
          0%, 64% { background: white; border-color: rgba(10,12,8,.12); }
          68%, 96% { background: color-mix(in oklab, var(--primary) 22%, white); border-color: var(--primary); }
          100% { background: white; border-color: rgba(10,12,8,.12); }
        }

        @keyframes vibe-terminal-line {
          0%, 8% { opacity: 0; transform: translateY(6px); }
          14%, 82% { opacity: 1; transform: translateY(0); }
          100% { opacity: .22; transform: translateY(0); }
        }

        @keyframes radar-fill {
          0%, 100% { transform: scale(.96); opacity: .58; }
          50% { transform: scale(1.015); opacity: .86; }
        }

        @keyframes vibe-cursor {
          0%, 48% { opacity: 1; }
          49%, 100% { opacity: .18; }
        }

        .request-flow { animation: request-flow 4.8s cubic-bezier(.2,.72,.2,1) infinite; }
        .proof-flow { animation: proof-flow 4.8s cubic-bezier(.2,.72,.2,1) infinite; }
        .seal-runtime { animation: seal-runtime 4.8s ease-in-out infinite; }
        .mask-data { animation: mask-data 4.8s ease-in-out infinite; }
        .stamp-proof { animation: stamp-proof 4.8s ease-out infinite; }
        .quiet-pulse { animation: quiet-pulse 4.8s ease-in-out infinite; }
        .proof-check { animation: proof-check 3.8s cubic-bezier(.2,.72,.2,1) infinite; }
        .proof-reveal { animation: proof-reveal 3.8s ease-out infinite; }
        .square-in {
          animation: square-in .42s ease-out both;
          animation-delay: calc(var(--i) * 40ms);
        }
        .signal-in { animation: signal-in 4.8s cubic-bezier(.2,.72,.2,1) infinite; }
        .signal-out { animation: signal-out 4.8s cubic-bezier(.2,.72,.2,1) infinite; }
        .core-glow { animation: core-glow 4.8s ease-in-out infinite; }
        .proof-ring { animation: proof-ring 4.8s ease-out infinite; }
        .graph-rise {
          animation: graph-rise 1.1s cubic-bezier(.2,.72,.2,1) both;
          animation-delay: calc(var(--i) * 120ms);
          transform-origin: left;
        }
        .model-stream { animation: model-stream 22s linear infinite; }
        .particle-field {
          animation: particle-field 5.6s ease-in-out infinite;
          animation-delay: calc(var(--i) * 65ms);
        }
        .pane-shift { animation: pane-shift 5s ease-in-out infinite; }
        .line-reveal {
          animation: line-reveal 4.2s ease-in-out infinite;
          animation-delay: calc(var(--i) * 160ms);
          transform-origin: left;
        }
        .workload-lane {
          animation: workload-lane 4.8s cubic-bezier(.2,.72,.2,1) infinite;
          animation-delay: calc(var(--i) * 180ms);
        }
        .trust-machine {
          animation: trust-machine 4.8s ease-in-out infinite;
          animation-delay: calc(var(--i) * 70ms);
        }
        .proof-dot {
          animation: proof-dot 4.8s cubic-bezier(.2,.72,.2,1) infinite;
          animation-delay: calc(var(--i) * 120ms);
        }
        .gear-spin {
          animation: gear-rotate-cw 22s linear infinite;
          animation-delay: var(--gear-delay, 0ms);
          transform-box: fill-box;
          transform-origin: center;
        }
        .gear-spin-reverse {
          animation: gear-rotate-ccw 22s linear infinite;
          animation-delay: var(--gear-delay, 0ms);
          transform-box: fill-box;
          transform-origin: center;
        }
        .proof-token {
          animation: proof-token 6.2s cubic-bezier(.2,.72,.2,1) infinite;
        }
        .proof-flash { animation: proof-flash 6.2s ease-out infinite; }
        .room-line {
          animation: room-line 6.2s ease-in-out infinite;
          animation-delay: calc(var(--i) * 180ms);
        }
        .workload-packet {
          animation: workload-packet 10.8s cubic-bezier(.2,.72,.2,1) infinite;
          animation-delay: calc(var(--i) * 240ms);
        }
        .proof-card-one {
          animation: proof-card-one 12s ease-in-out infinite;
          animation-delay: calc(var(--i) * 4s);
        }
        .terminal-print {
          animation: terminal-print 6s ease-out infinite both;
          animation-delay: calc(var(--i) * 520ms);
        }
        .trust-highlight-0 { animation: trust-step-1 5.4s ease-in-out infinite; }
        .trust-highlight-1 { animation: trust-step-2 5.4s ease-in-out infinite; }
        .trust-highlight-2 { animation: trust-step-3 5.4s ease-in-out infinite; }
        .product-proof-pulse { animation: product-proof-pulse 4.8s cubic-bezier(.2,.72,.2,1) infinite; }
        .proof-rail-pulse {
          animation: proof-rail-pulse 5.6s cubic-bezier(.2,.72,.2,1) infinite;
          animation-delay: calc(var(--i) * 520ms);
        }
        .metric-rail-grow {
          animation: metric-rail-grow 1.4s cubic-bezier(.2,.72,.2,1) both;
          animation-delay: calc(var(--i) * 120ms);
          transform-origin: left;
        }
        .verification-card {
          animation: verification-card 3.8s ease-in-out infinite;
          animation-delay: calc(var(--i) * 130ms);
        }
        .vibe-step-1 { animation: vibe-step-1 9.2s ease-in-out infinite; }
        .vibe-step-2 { animation: vibe-step-2 9.2s ease-in-out infinite; }
        .vibe-step-3 { animation: vibe-step-3 9.2s ease-in-out infinite; }
        .vibe-terminal-line {
          animation: vibe-terminal-line 9.2s ease-in-out infinite both;
          animation-delay: calc(var(--i) * 520ms);
        }
        .radar-fill {
          animation: radar-fill 4.8s ease-in-out infinite;
          transform-box: fill-box;
          transform-origin: center;
        }
        .vibe-cursor { animation: vibe-cursor .9s steps(2, end) infinite; }

      `}</style>

      <HeroSection />
      <FeatureShowcases />
      <LogoBand />
      <ProductSection />
      <PlatformSection />
      <ScaleSection />
      <SuccessSection />
      <ComplianceSection />
      <FAQSection />
      <FinalCTASection />
    </main>
  )
}

function HeroSection() {
  return (
    <section className="relative min-h-[760px] overflow-hidden border-border border-b bg-[#f7f8f3]">
      <ComputeGenomeHero backgroundColor="#f7f8f3" />
      <div className="pointer-events-none absolute left-[-8vw] top-[104px] z-[1] h-[560px] w-[min(820px,72vw)] rounded-[44%_56%_62%_38%/48%_42%_58%_52%] bg-[radial-gradient(circle_at_35%_38%,rgba(255,255,255,.96),rgba(255,255,255,.78)_36%,rgba(255,255,255,.42)_58%,rgba(255,255,255,0)_76%)] blur-[1px]" />
      <div className="pointer-events-none absolute left-[-11vw] top-[72px] z-[1] h-[660px] w-[min(940px,82vw)] rounded-[48%_52%_58%_42%/42%_50%_50%_58%] bg-[radial-gradient(circle_at_38%_42%,rgba(247,248,243,.78),rgba(247,248,243,.38)_48%,rgba(197,255,46,.08)_66%,rgba(247,248,243,0)_82%)] blur-[18px]" />
      <div className="pointer-events-none relative z-10 mx-auto flex min-h-[760px] max-w-[1440px] items-center overflow-hidden px-5 py-24 sm:px-8 lg:px-12 xl:px-16">
        <div className="pointer-events-auto w-[calc(100vw-40px)] min-w-0 max-w-[680px] sm:w-full">
          <h1 className="demo-heading max-w-[340px] text-base-1000 sm:max-w-[760px]">
            <span className="block text-[64px] leading-[.86] sm:text-[106px] lg:text-[142px]">
              AI Trust
            </span>
          </h1>

          <p className="mt-7 max-w-[330px] text-[21px] leading-[1.14] text-base-900 sm:max-w-[620px] sm:text-[31px]">
            <span className="mr-2 text-[15px] text-base-600 sm:text-[19px]">by</span>
            Private execution. Verifiable results.
          </p>

          <p className="mt-6 max-w-[330px] text-[14px] leading-7 text-base-800 sm:max-w-[560px] sm:text-[15px]">
            Run agents, private LLM models, and GPU jobs inside hardware-backed TEEs.
            Keep secrets private, and prove what ran.
          </p>

          <div className="mt-10 flex max-w-[330px] flex-wrap gap-2 sm:max-w-none">
            <CopyInstallButton />
            <a
              href="https://cloud.phala.com/register"
              className="inline-flex h-11 items-center rounded-[4px] bg-base-1000 px-4 text-[15px] font-medium text-base-50 transition hover:opacity-90"
            >
              Start building
            </a>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-[4px] border border-base-1000/15 bg-white/70 px-4 text-[15px] font-medium text-base-1000 transition hover:bg-white"
            >
              Talk to sales
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function FeatureShowcases() {
  return (
    <section className="bg-background">
      {featureShowcases.map((feature, index) => (
        <div
          className="border-border border-b bg-background py-20 text-foreground md:py-28"
          key={feature.title}
        >
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.96fr] lg:items-center lg:px-12 xl:px-16">
            <FeatureVisual type={feature.visual} dark={feature.dark} />

            <div>
              <p className="mb-5 text-[13px] font-medium text-muted-foreground">
                {feature.eyebrow}
              </p>
              <h2 className="demo-heading demo-section-title max-w-2xl">
                {feature.title}
              </h2>
              <p className="mt-5 max-w-2xl text-[17px] leading-7 text-muted-foreground">
                {feature.description}
              </p>
              <FeatureCtaPanel
                command={feature.cta}
                dark={feature.dark}
                secondaryHref={feature.secondaryHref}
                secondaryLabel={feature.secondaryCta}
              />
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}

function FeatureCtaPanel({
  command,
  secondaryHref,
  secondaryLabel,
}: {
  command: string
  dark?: boolean
  secondaryHref: string
  secondaryLabel: string
}) {
  return (
    <div className="mt-10 flex flex-wrap items-center gap-2">
      <CopyCliButton
        className="demo-mono inline-flex min-h-11 max-w-full items-center overflow-x-auto rounded-[4px] bg-base-1000 px-4 text-left text-[13px] leading-5 text-base-50 transition hover:bg-base-900"
        command={command}
      />
      <Link
        className="inline-flex h-11 items-center justify-center rounded-[4px] bg-primary px-4 text-[14px] font-medium text-primary-foreground transition hover:opacity-90"
        href={secondaryHref}
      >
        {secondaryLabel}
      </Link>
    </div>
  )
}

function FeatureVisual({
  type,
  dark,
}: {
  type: string
  dark?: boolean
}) {
  return (
    <div
      className={
        dark
          ? 'relative min-h-[520px] overflow-hidden bg-base-1000'
          : 'relative min-h-[520px] overflow-hidden bg-primary/80'
      }
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.14)_1px,transparent_1px)] bg-[size:64px_64px] opacity-35" />

      {type === 'fleet' && <FleetVisual />}
      {type === 'proof' && <ProofVisual />}
      {type === 'cvm' && <CvmVisual />}
      {type === 'attestation' && <AttestationTerminalVisual />}
    </div>
  )
}

function CvmVisual() {
  const lines = [
    '$ phala deploy -c docker-compose.yml -n myapp',
    'building compose plan',
    'selecting CPU TEE: Intel TDX',
    'selecting GPU TEE: NVIDIA CC',
    'injecting encrypted env',
    'cvm ready: https://myapp.phala.network',
  ]

  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_24%,rgba(190,246,49,.2),transparent_28%)]" />
      <div className="absolute left-8 top-8 right-8 border border-base-50/15 bg-base-950 p-4">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="size-2.5 rounded-full bg-primary" />
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 items-center bg-base-50 px-2">
              <img alt="Phala" className="h-4 w-auto" src="/home/logo.svg" />
            </span>
            <span className="flex h-7 items-center bg-base-50 px-2">
              <img alt="Google" className="h-4 w-auto" src="/confidential-ai-models/google.svg" />
            </span>
            <span className="flex h-7 items-center bg-base-50 px-2 text-[12px] font-medium text-base-1000">
              AWS
            </span>
          </div>
        </div>
        <div className="demo-mono grid gap-3 text-[13px] leading-5 text-base-50">
          {lines.map((line, index) => (
            <p className="terminal-print" key={line} style={{ '--i': index } as CSSProperties}>
              {line}
            </p>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-8 right-8 grid grid-cols-2 gap-3">
        <div className="flex min-h-40 flex-col justify-between border border-base-50/15 bg-base-900 p-4">
          <div className="grid grid-cols-6 gap-1.5">
            {Array.from({ length: 24 }).map((_, node) => (
              <span
                className={node % 7 === 0 ? 'square-in h-3 bg-primary' : 'square-in h-3 bg-base-50/12'}
                key={node}
                style={{ '--i': node } as CSSProperties}
              />
            ))}
          </div>
          <p className="mt-5 text-[13px] text-base-300">CPU machine</p>
        </div>
        <div className="flex min-h-40 flex-col justify-between border border-base-50/15 bg-base-900 p-4">
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }).map((_, node) => (
              <span
                className={node % 4 === 0 ? 'square-in h-8 bg-primary' : 'square-in h-8 bg-base-50/12'}
                key={node}
                style={{ '--i': node } as CSSProperties}
              />
            ))}
          </div>
          <p className="mt-5 text-[13px] text-base-300">GPU machine</p>
        </div>
      </div>
    </>
  )
}

function AttestationTerminalVisual() {
  const fields = [
    ['quote', 'AgABAL8LAAAMAAsA...'],
    ['mrenclave', 'a7f2c8d9e1b4...'],
    ['tcb_level', 'UpToDate'],
    ['signature', 'Intel/NVIDIA signed'],
  ]

  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_28%,rgba(190,246,49,.28),transparent_26%)]" />
      <div className="absolute left-8 right-8 top-8 grid grid-cols-3 gap-3">
        {['hardware quote', 'runtime measurement', 'verifier report'].map((label, index) => (
          <div className="relative overflow-hidden border border-border bg-card px-3 py-2 text-[12px] font-medium text-muted-foreground" key={label}>
            <span>{label}</span>
            <span className="proof-rail-pulse absolute bottom-0 left-0 h-[3px] w-16 bg-primary shadow-[0_0_18px_rgba(197,255,46,.72)]" style={{ '--i': index } as CSSProperties} />
          </div>
        ))}
      </div>
      <div className="absolute bottom-10 left-10 right-10 top-28 border border-border bg-base-1000 text-base-50">
        <div className="border-base-50/10 border-b px-4 py-3 text-[13px] text-base-300">
          terminal · attestation.json
        </div>
        <div className="demo-mono p-5 text-[13px] leading-6">
          <p className="text-primary">$ curl https://api.phala.network/attest/&lt;cvm-id&gt;</p>
          <p className="mt-4">{'{'}</p>
          {fields.map(([key, value], index) => (
            <p className="terminal-print pl-4" key={key} style={{ '--i': index } as CSSProperties}>
              "{key}": "{value}",
            </p>
          ))}
          <p>{'}'}</p>
          <p className="terminal-print mt-5 text-primary" style={{ '--i': 5 } as CSSProperties}>
            ✓ TEE signature valid · code integrity verified
          </p>
        </div>
      </div>
    </>
  )
}

function FleetVisual() {
  return (
    <>
      <div className="absolute inset-12 grid grid-cols-5 gap-4">
        {Array.from({ length: 25 }).map((_, index) => (
          <span
            className={
              index % 6 === 0
                ? 'trust-machine border border-primary bg-primary/40'
                : 'trust-machine border border-base-50/15 bg-base-900'
            }
            key={index}
            style={{ '--i': index } as CSSProperties}
          />
        ))}
      </div>
      <div className="absolute top-20 left-12 right-12 h-px bg-base-50/25">
        {Array.from({ length: 8 }).map((_, index) => (
          <span
            className="workload-lane absolute -top-1.5 left-0 size-3 bg-primary"
            key={index}
            style={{ '--i': index } as CSSProperties}
          />
        ))}
      </div>
      <div className="absolute right-10 bottom-10 left-10 border border-base-50/15 bg-base-950/90 p-4">
        <p className="demo-mono text-[13px] leading-6 text-base-50">
          phala deploy --fleet ai-workers
          <br />
          sealed: 48 workloads · proofs streaming
        </p>
      </div>
    </>
  )
}

function ProofVisual() {
  return (
    <>
      <div className="pane-shift absolute left-12 top-20 h-72 w-60 bg-white/22" />
      <div className="pane-shift absolute bottom-16 left-40 h-72 w-60 bg-white/28 [animation-delay:600ms]" />
      <div className="absolute top-24 right-12 left-16 border border-border bg-card p-5 shadow-[0_20px_70px_rgba(0,0,0,.16)]">
        <p className="mb-7 flex items-center gap-2 text-[13px] font-medium text-muted-foreground">
          <span className="size-3 bg-primary" />
          Attestation report
        </p>
        {['measurement: 0x8f2a...', 'runtime: expected', 'secrets: sealed', 'result: signed'].map((line, index) => (
          <div className="mb-4" key={line}>
            <p className="demo-mono mb-2 text-[13px] text-foreground">{line}</p>
            <div
              className="line-reveal h-2 bg-primary"
              style={{ '--i': index } as CSSProperties}
            />
          </div>
        ))}
      </div>
      <div className="absolute bottom-10 left-10 bg-foreground px-4 py-3 text-[13px] font-medium text-background">
        Verify on
      </div>
    </>
  )
}

function LogoBand() {
  return (
    <section className="border-border border-b bg-card py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
          <div>
            <h2 className="text-[24px] font-medium leading-tight">
              Trusted by <span className="text-primary-700">5,000+</span> users
            </h2>
            <p className="mt-3 text-[15px] leading-6 text-muted-foreground">
              Trusted by industry leaders and developers worldwide.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-3 lg:grid-cols-5">
            {partnerLogos.map((partner) => (
              <a
                className="flex h-20 items-center justify-center bg-background px-5 transition hover:bg-muted"
                href={partner.url}
                key={partner.name}
                rel="noopener noreferrer"
                target="_blank"
              >
                <img
                  alt={`${partner.name} logo`}
                  className="max-h-9 max-w-[132px] object-contain opacity-55 grayscale transition hover:opacity-90"
                  src={partner.icon}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductSection() {
  return (
    <section id="products" className="border-border border-b bg-background py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-[13px] font-medium text-muted-foreground">
            Products
          </p>
          <h2 className="demo-heading demo-section-title">
            Full service for AI privacy: agent sandbox, LLM, and GPU.
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {products.map((product) => (
            <div
              className="group border border-border bg-card p-4 transition hover:border-primary"
              key={product.title}
            >
              <ProductArt label={product.label} />
              <div className="mb-12 text-[13px]">
                <span className="text-muted-foreground">{product.label}</span>
              </div>
              <h3 className="text-[26px] font-medium leading-[1.08]">
                {product.title}
              </h3>
              <p className="mt-4 min-h-24 text-[15px] leading-6 text-muted-foreground">
                {product.description}
              </p>
              <div className="mt-8 grid gap-2 md:grid-cols-[1fr_auto]">
                <CopyCliButton
                  className="demo-mono flex min-h-11 items-center overflow-x-auto border border-border bg-foreground p-3 text-left text-[12px] leading-5 text-background"
                  command={product.command}
                />
                <Link
                  className="inline-flex h-11 items-center justify-center rounded-[4px] bg-primary px-4 text-[14px] font-medium text-primary-foreground"
                  href={product.href}
                >
                  {product.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>

        <ModelListPanel />
      </div>
    </section>
  )
}

function ProductArt({ label }: { label: string }) {
  const mode =
    label === 'Confidential AI models'
      ? 'models'
      : label === 'Confidential GPU'
        ? 'gpu'
        : 'cloud'
  const chipSrc =
    mode === 'gpu'
      ? '/chips_final_webp/nvidia_h200.webp'
      : mode === 'models'
        ? '/chips_final_webp/nvidia_b300.webp'
        : '/chips_final_webp/intel_xeon.webp'

  return (
    <div className="relative mb-5 h-56 overflow-hidden border border-border bg-[#f5f6f0]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,12,8,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,12,8,.08)_1px,transparent_1px)] bg-[size:28px_28px] opacity-55" />
      <div className="absolute left-[-10%] right-[-10%] top-[46%] h-[3px] overflow-hidden bg-base-1000/10">
        <span className="product-proof-pulse absolute inset-y-[-3px] left-0 w-28 bg-primary shadow-[0_0_22px_rgba(197,255,46,.78)]" />
      </div>
      <img
        alt=""
        className="absolute right-4 top-4 h-24 w-24 rotate-6 object-contain opacity-95 drop-shadow-[0_16px_28px_rgba(0,0,0,.18)] transition duration-500 group-hover:scale-105"
        src={chipSrc}
      />
      {mode === 'models' && (
        <div className="absolute inset-x-4 top-6 flex gap-2">
          {[24, 54, 36, 72, 44, 64].map((height, index) => (
            <span
              className="graph-rise flex-1 bg-primary"
              key={height}
              style={{ height, '--i': index } as CSSProperties}
            />
          ))}
        </div>
      )}
      {mode === 'gpu' && (
        <div className="absolute bottom-4 left-4 right-4 grid gap-3">
          {[
            ['H200', '141GB VRAM', '$2.56/GPU/hr', 'US · 24 vCPU'],
            ['B200', '180GB VRAM', '$3.80/GPU/hr', 'US · 12 vCPU'],
          ].map(([name, memory, price, status], index) => (
            <div
              className="grid grid-cols-[92px_1fr] gap-0 overflow-hidden border border-border bg-card"
              key={name}
            >
              <div className={index === 0 ? 'bg-[#083fd1] p-3 text-base-50' : 'bg-base-1000 p-3 text-base-50'}>
                <p className="text-[24px] font-medium leading-none">{name}</p>
                <p className="mt-2 text-[11px] text-base-200">{status}</p>
              </div>
              <div className="grid grid-cols-[1fr_auto] items-center gap-3 p-3">
                <div>
                  <p className="text-[14px] font-medium">{memory}</p>
                  <p className="mt-1 text-[12px] text-muted-foreground">
                  Intel TDX + NVIDIA CC
                  </p>
                </div>
                <p className="bg-muted px-2 py-1 text-[13px] font-medium">
                  {price}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
      {mode === 'cloud' && (
        <div className="absolute inset-5 grid grid-cols-6 gap-2 pr-28">
          {Array.from({ length: 48 }).map((_, index) => (
            <span
              className={
                index % 7 === 0 || index % 11 === 0
                  ? 'square-in bg-primary'
                  : 'square-in bg-muted-foreground/15'
              }
              key={index}
              style={{ '--i': index } as CSSProperties}
            />
          ))}
          <div className="absolute bottom-4 left-4 right-4 border border-border bg-background/90 p-3 backdrop-blur">
            <p className="demo-mono text-[12px]">
              phala deploy -c docker-compose.yml -n myapp
            </p>
          </div>
        </div>
      )}
      <div className="absolute left-3 top-3 bg-base-1000 px-2 py-1 text-[11px] font-medium text-base-50">
        proof path
      </div>
      <div className="absolute right-3 bottom-3 bg-primary px-2 py-1 text-[12px] font-medium text-primary-foreground">
        {mode}
      </div>
    </div>
  )
}

function ModelListPanel() {
  return (
    <div className="mt-4 border border-border bg-card">
      <div className="border-border p-4 lg:border-r">
        <p className="mb-8 text-[13px] text-muted-foreground">
          Confidential models
        </p>
        <h3 className="text-[26px] font-medium leading-[1.08]">
          Private LLM models with real model choice.
        </h3>
        <p className="mt-4 text-[15px] leading-6 text-muted-foreground">
          OpenAI-compatible LLM endpoints, private prompts, and verifiable runtime
          state.
        </p>
        <Link
          className="mt-6 inline-flex h-10 items-center rounded-[4px] bg-foreground px-3 text-[14px] font-medium text-background"
          href="/confidential-ai-models"
        >
          Explore LLM models
        </Link>
        <div className="mt-8 overflow-hidden border border-border bg-background py-3">
          <div className="model-stream flex w-[200%] gap-3 px-3">
            {[...modelRows, ...modelRows].map((model, index) => (
              <div
                className="flex min-w-32 items-center gap-2 border border-border bg-card px-2 py-1.5"
                key={`${model.name}-${index}`}
              >
                <img
                  alt=""
                  className="size-4 object-contain"
                  src={modelIcons[model.provider]}
                />
                <span className="truncate text-[12px]">{model.provider}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-px border-border border-t bg-border p-px md:grid-cols-2 xl:grid-cols-4">
        {modelRows.map((model) => (
          <div
            className="group min-h-52 bg-background p-4 transition-colors hover:bg-[#e8eeff]"
            key={model.name}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center border border-border bg-card transition-colors group-hover:border-primary-foreground/30 group-hover:bg-primary-foreground">
                <img
                  alt=""
                  className="size-6 object-contain"
                  src={modelIcons[model.provider]}
                />
              </div>
              <span className="bg-primary px-2 py-1 text-[12px] font-medium text-primary-foreground transition-colors group-hover:bg-[#083fd1] group-hover:text-base-50">
                encrypted
              </span>
            </div>
            <p className="mt-8 text-[17px] font-medium leading-6 transition-colors group-hover:text-base-1000">
              {model.name}
            </p>
            <div className="mt-4 grid gap-1 text-[13px] text-muted-foreground transition-colors group-hover:text-base-700">
              <p>{model.context}</p>
              <p>{model.price}</p>
            </div>
            <div className="mt-5 grid gap-2 min-[420px]:grid-cols-[148px_minmax(0,1fr)]">
              <Link
                className="inline-flex h-9 items-center justify-center rounded-[4px] border border-border bg-card px-3 text-[13px] font-medium text-foreground transition group-hover:border-[#083fd1]/30 group-hover:bg-white group-hover:text-base-1000"
                href="/confidential-ai-models"
              >
                Check detail
              </Link>
              <CopyCliButton
                className="demo-mono inline-flex h-9 min-w-0 items-center overflow-hidden rounded-[4px] bg-base-1000 px-3 text-left text-[12px] font-medium text-base-50 transition group-hover:bg-[#083fd1] group-hover:text-base-50 [&>span:last-child]:truncate"
                command={modelCurlCommand(model)}
                displayText="Copy API"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PlatformSection() {
  return (
    <section className="border-border border-b bg-card py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-12 max-w-3xl">
          <p className="mb-4 text-[13px] font-medium text-muted-foreground">
            Private cloud compute
          </p>
          <h2 className="demo-heading demo-section-title">
            All-in-one confidential compute platform for AI workloads.
          </h2>
        </div>

        <PlatformFeatureSwitch cards={platformCards} />
      </div>
    </section>
  )
}

function PlatformGraph() {
  return (
    <div className="mt-10 border border-primary-foreground/20 bg-base-1000 p-4 text-base-50">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-[13px] uppercase tracking-[.12em] text-base-300">
            TEE performance
          </p>
          <p className="mt-2 text-[34px] font-medium leading-none">
            95% speed
          </p>
        </div>
        <div className="bg-primary px-3 py-2 text-[13px] font-medium text-primary-foreground">
          100% private
        </div>
      </div>

      <div className="grid gap-4">
        {[
          ['Native GPU', '100%', 'bg-base-50', 'no runtime proof'],
          ['GPU TEE', '95%', 'bg-primary', 'private + verifiable'],
        ].map(([label, value, color, note], index) => (
          <div key={label}>
            <div className="mb-2 flex items-center justify-between text-[13px]">
              <span>{label}</span>
              <span className="text-base-300">{note}</span>
            </div>
            <div className="h-4 bg-base-800">
              <div
                className={`graph-rise h-4 ${color}`}
                style={
                  {
                    width: value,
                    '--i': index,
                    transformOrigin: 'left',
                  } as CSSProperties
                }
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-px bg-base-50/12 text-center text-[12px]">
        {['CVM', 'GPU', 'LLM'].map((label) => (
          <div className="bg-base-950 py-3" key={label}>
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}

function Meter({
  label,
  performance,
  privacy,
  muted,
}: {
  label: string
  performance: string
  privacy: string
  muted?: boolean
}) {
  return (
    <div className="grid grid-cols-[92px_1fr_1fr] items-center gap-3">
      <span className="font-medium">{label}</span>
      <div>
        <div className="mb-1 flex justify-between text-muted-foreground">
          <span>performance</span>
          <span>{performance}</span>
        </div>
        <div className="h-2 bg-muted">
          <div
            className={muted ? 'h-2 bg-muted-foreground/35' : 'h-2 bg-primary'}
            style={{ width: performance }}
          />
        </div>
      </div>
      <div>
        <div className="mb-1 flex justify-between text-muted-foreground">
          <span>privacy</span>
          <span>{privacy}</span>
        </div>
        <div className="h-2 bg-muted">
          <div
            className={muted ? 'h-2 bg-muted-foreground/20' : 'h-2 bg-primary'}
            style={{ width: privacy }}
          />
        </div>
      </div>
    </div>
  )
}

function ScaleSection() {
  return (
    <section className="border-border border-b bg-background py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-12">
          <h2 className="demo-heading demo-section-title">
            Proven at Scale
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-muted-foreground">
            Built for enterprise security and regulatory requirements.
          </p>
        </div>

        <div className="grid border-border md:grid-cols-3 md:border-l md:border-t">
          {metrics.map((metric, index) => (
            <div
              className="relative overflow-hidden border border-border bg-card p-6 md:border-l-0 md:border-t-0"
              key={metric.label}
            >
              <p className="text-[15px] leading-6 text-muted-foreground">
                {metric.description}
              </p>
              <p className="demo-heading mt-10 text-[48px] leading-none">
                <JumpNumber value={metric.value} suffix={metric.suffix} />
              </p>
              <div className="mt-5 h-2 bg-muted">
                <div
                  className="metric-rail-grow h-2 bg-primary"
                  style={
                    {
                      '--i': index,
                      '--w': index === 2 ? '.95' : index === 1 ? '.86' : '.72',
                    } as CSSProperties
                  }
                />
              </div>
              <p className="mt-3 text-[18px] font-medium text-muted-foreground">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
        <NetworkChartPanel />
      </div>
    </section>
  )
}

async function NetworkChartPanel() {
  const openRouterUsage = await getOpenRouterUsage()
  const maxTokens = Math.max(...openRouterUsage.series.map((point) => point.total), 1)
  const chartPoints = openRouterUsage.series

  return (
    <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
      <div className="overflow-hidden border border-border bg-card">
        <div className="flex items-center justify-between border-border border-b px-4 py-3">
          <div>
            <p className="text-[13px] font-medium">Total VMs</p>
            <p className="mt-1 text-[12px] text-muted-foreground">Live network source from Dune</p>
          </div>
          <a
            className="text-[13px] font-medium text-muted-foreground transition hover:text-foreground"
            href="https://dune.com/queries/4614059/7689150"
            rel="noopener noreferrer"
            target="_blank"
          >
            Open source
          </a>
        </div>
        <iframe
          className="h-[320px] w-full bg-background"
          loading="lazy"
          src="https://dune.com/embeds/4614059/7689150"
          title="Phala total VM chart"
        />
      </div>

      <div className="border border-border bg-base-1000 p-5 text-base-50">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[13px] font-medium text-base-400">Confidential model tokens/day</p>
          <span className="rounded-[4px] border border-base-50/12 px-2 py-1 text-[12px] text-base-300">
            {openRouterUsage.latestDate ?? 'live'}
          </span>
        </div>
        <p className="demo-heading mt-8 text-[56px] leading-none">
          {formatCompactNumber(openRouterUsage.latestTokens)}
        </p>
        <p className="mt-4 text-[15px] leading-6 text-base-300">
          Crawled from Phala's OpenRouter provider chart during server render.
        </p>
        <div className="mt-8 border border-base-50/12 bg-base-950 p-4">
          <div className="mb-5 flex items-center justify-between text-[12px] text-base-400">
            <span>daily tokens</span>
            <span>{openRouterUsage.modelCount ? `${openRouterUsage.modelCount} active models` : 'source unavailable'}</span>
          </div>
          <div className="flex h-32 items-end gap-1.5">
            {chartPoints.length ? (
              chartPoints.map((point, index) => (
                <div className="flex min-w-0 flex-1 flex-col items-center gap-2" key={point.date}>
                  <div
                    className="w-full bg-primary transition"
                    style={{
                      height: `${Math.max(8, (point.total / maxTokens) * 112)}px`,
                      opacity: 0.34 + (index / Math.max(chartPoints.length - 1, 1)) * 0.66,
                    }}
                    title={`${point.date}: ${formatCompactNumber(point.total)} tokens`}
                  />
                </div>
              ))
            ) : (
              <div className="flex h-full w-full items-center justify-center border border-base-50/10 text-[13px] text-base-400">
                OpenRouter source unavailable
              </div>
            )}
          </div>
        </div>
        <a
          className="mt-8 inline-flex h-10 items-center rounded-[4px] bg-primary px-3 text-[14px] font-medium text-primary-foreground"
          href={openRouterUsage.source}
          rel="noopener noreferrer"
          target="_blank"
        >
          View token source
        </a>
      </div>
    </div>
  )
}

function SuccessSection() {
  return (
    <section className="border-border border-b bg-card py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-12 max-w-4xl">
          <h2 className="demo-heading demo-section-title">
            Real-World Success Stories
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-muted-foreground">
            Discover how leading companies are leveraging Phala's confidential
            AI to build exceptional digital experiences, while maintaining
            complete data privacy and regulatory compliance.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {successStories.slice(0, 4).map((story) => (
            <article
              className="overflow-hidden border border-border bg-background"
              key={story.id}
            >
              <div className="relative h-48 overflow-hidden border-border border-b bg-muted">
                <img
                  alt=""
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  src={story.bgImage}
                />
              </div>
              <div className="p-4">
                <p className="mb-8 whitespace-pre-line text-[13px] text-muted-foreground">
                  {story.category}
                </p>
                <h3 className="text-[24px] font-medium leading-tight">
                  {story.title}
                </h3>
                <p className="mt-4 line-clamp-3 text-[15px] leading-6 text-muted-foreground">
                  {story.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ComplianceSection() {
  return (
    <section className="border-border border-b bg-muted/50 py-20 md:py-28">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 xl:px-16">
        <div>
          <h2 className="demo-heading demo-section-title">
            Enterprise-Grade Compliance & Security
          </h2>
          <p className="mt-5 text-[16px] leading-7 text-muted-foreground">
            Deploy confidential AI with confidence. Phala is SOC 2 Type I
            certified and HIPAA compliant, with ISO 27001 certification in
            progress and privacy-by-design controls aligned with GDPR.
          </p>
          <Link
            className="mt-8 inline-flex h-11 items-center rounded-[4px] border border-border bg-card px-4 text-[15px] font-medium"
            href="/trust"
          >
            Visit Trust Center
          </Link>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          {compliance.map((item) => (
            <div
              className="flex items-center gap-3 border border-border bg-card p-4 text-[15px] font-medium"
              key={item}
            >
              <span className="size-3 bg-primary" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  return (
    <section className="border-border border-b bg-background py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-12 text-center">
          <p className="mx-auto mb-4 w-fit rounded-[4px] bg-primary px-2.5 py-1 text-[13px] font-medium">
            FAQ
          </p>
          <h2 className="demo-heading demo-section-title">
            Common Questions & Answers
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-7 text-muted-foreground">
            Find out all the essential details about our platform and how it can
            serve your needs.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {faqs.map(([question, answer], index) => (
            <div className="flex gap-4 border border-border bg-card p-4" key={question}>
              <span className="demo-mono flex size-7 shrink-0 items-center justify-center bg-muted text-[13px] text-muted-foreground">
                {index + 1}
              </span>
              <div>
                <h3 className="text-[18px] font-medium leading-7">{question}</h3>
                <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
                  {answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCTASection() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-8 border border-border bg-card p-5 md:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
          <div>
            <p className="mb-4 text-[13px] font-medium text-muted-foreground">
              Start building
            </p>
            <h2 className="demo-heading demo-section-title max-w-xl">
              Build AI you can prove.
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-7 text-muted-foreground">
              Deploy private workloads, verify execution, and scale from models
              to GPU jobs.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              <a
                href="https://cloud.phala.com/register"
                className="inline-flex h-11 items-center rounded-[4px] bg-foreground px-4 text-[15px] font-medium text-background"
              >
                Start building
              </a>
              <a
                href="https://cloud.phala.com"
                className="inline-flex h-11 items-center rounded-[4px] bg-primary px-4 text-[15px] font-medium text-primary-foreground"
              >
                Open dashboard
              </a>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-[4px] border border-border bg-background px-4 text-[15px] font-medium"
              >
                Talk to sales
              </Link>
            </div>
          </div>

          <div className="grid gap-3">
            <div className="border border-border bg-foreground p-4 text-background">
              <div className="border-background/15 border-b pb-3 text-[13px] text-background/60">
                useful next commands
              </div>
              <pre className="demo-mono overflow-x-auto pt-4 text-[13px] leading-6">
                <code>{`phala apps --status running
phala logs --cvm-id my-app
phala cvms get my-app
phala cvms attestation --json`}</code>
              </pre>
            </div>
            <div className="grid grid-cols-3 border border-border bg-background text-[13px]">
              {[
                ['workload', 'measured'],
                ['secrets', 'sealed'],
                ['result', 'signed'],
              ].map(([label, value], index) => (
                <div
                  className={index === 2 ? 'p-3' : 'border-border border-r p-3'}
                  key={label}
                >
                  <p className="text-muted-foreground">{label}</p>
                  <p className="mt-3 font-medium">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
