/** biome-ignore-all lint/style/noNonNullAssertion: for env variables */
import createMDX from '@next/mdx'
import { withLingo } from '@lingo.dev/compiler/next'
import { withPostHogConfig } from '@posthog/nextjs-config'
import type { NextConfig } from 'next'
import remarkGfm from 'remark-gfm'

import redirects from './redirects'

const nextConfig: NextConfig = {
  poweredByHeader: false,
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  reactStrictMode: false,
  redirects,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.phala.com',
      },
      {
        protocol: 'https',
        hostname: 't0.gstatic.com',
      },
    ],
  },
  async rewrites() {
    return {
      beforeFiles: [
        // dstack.org: rewrite root to standalone dstack page
        {
          source: '/',
          has: [
            {
              type: 'host',
              value: '(.*\\.)?dstack\\.org',
            },
          ],
          destination: '/dstack-standalone',
        },
        // phala.com: block access to dstack-standalone route
        {
          source: '/dstack-standalone',
          has: [
            {
              type: 'host',
              value: '^(?!.*dstack\\.org).*$',
            },
          ],
          destination: '/_not-found',
        },
      ],
      afterFiles: [
        // PostHog proxy rewrites
        {
          source: '/relay-ph/static/:path*',
          destination: 'https://us-assets.i.posthog.com/static/:path*',
        },
        {
          source: '/relay-ph/:path*',
          destination: 'https://us.i.posthog.com/:path*',
        },
        {
          source: '/relay-ph/flags',
          destination: 'https://us.i.posthog.com/flags',
        },
        // dstack.org: block non-dstack pages (afterFiles runs after static files are matched)
        {
          source: '/:path*',
          has: [
            {
              type: 'host',
              value: '(.*\\.)?dstack\\.org',
            },
          ],
          destination: '/_not-found',
        },
      ],
      fallback: [],
    }
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
        ],
      },
    ]
  },
  // This is required to support PostHog trailing slash API requests
  skipTrailingSlashRedirect: true,
  webpack(config, { dev }) {
    if (dev) {
      config.watchOptions = {
        ...config.watchOptions,
        ignored: ['**/.lingo/**'],
      }
    }

    return config
  },
}

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
  options: {
    remarkPlugins: [remarkGfm],
  },
})

const configuredNextConfig = withPostHogConfig(withMDX(nextConfig), {
  personalApiKey: process.env.POSTHOG_API_KEY || '',
  envId: process.env.POSTHOG_ENV_ID || '',
  host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
  sourcemaps: {
    enabled:
      process.env.VERCEL_ENV === 'production' && !!process.env.POSTHOG_API_KEY,
  },
})

const lingoBuildMode =
  process.env.LINGO_BUILD_MODE === 'translate' ? 'translate' : 'cache-only'

type LingoNextConfig = Parameters<typeof withLingo>[1]

const lingoCompilerConfig: LingoNextConfig = {
  sourceRoot: './src',
  lingoDir: '../.lingo',
  sourceLocale: 'en',
  targetLocales: ['zh-CN', 'fr', 'de', 'nl', 'tr'],
  buildMode: lingoBuildMode,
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
}

export default process.env.ENABLE_LINGO_COMPILER === '1'
  ? withLingo(configuredNextConfig, lingoCompilerConfig)
  : configuredNextConfig
