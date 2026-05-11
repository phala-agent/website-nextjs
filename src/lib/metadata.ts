import 'server-only'

import type { Metadata } from 'next'

import { getMessage, getMessages, getRequestLocale } from '@/i18n/server'

import { makeDescription, makeTitle } from './seo'

export interface MetaInput {
  title: string
  description: string
  keywords?: string[]
  /** Pass-through Metadata fields (openGraph, twitter, alternates, etc.). */
  extra?: Omit<Metadata, 'title' | 'description' | 'keywords'>
}

/**
 * Build locale-aware page metadata.
 *
 * The English `title` / `description` passed in are the source strings for
 * the Lingo translation extractor and ALSO the runtime fallback when a
 * locale's translation hasn't been generated yet.
 *
 * Translation keys live under `meta.<pageKey>.{title,description}` in
 * `src/i18n/messages/<locale>.json`. After adding a new page, run:
 *   bun run i18n:extract && bun run i18n:translate
 *
 * Usage in a Next.js page or layout:
 *   export async function generateMetadata(): Promise<Metadata> {
 *     return makeMetadata('about', {
 *       title: 'About Phala — Building Verifiable Private AI',
 *       description: 'Meet the team building Phala Cloud...',
 *       keywords: ['about Phala', ...],
 *     })
 *   }
 *
 * `keywords` are NOT translated — Google ignores `<meta name="keywords">`
 * for ranking, and per-locale long-tail keywords are usually the same
 * English technical terms (e.g. "GPU TEE", "TDX", "H100").
 */
export async function makeMetadata(
  pageKey: string,
  input: MetaInput,
): Promise<Metadata> {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const t = (k: string, fallback: string) =>
    getMessage(messages, `meta.${pageKey}.${k}`, fallback)
  return {
    title: makeTitle(t('title', input.title)),
    description: makeDescription(t('description', input.description)),
    keywords: input.keywords,
    ...input.extra,
  }
}
