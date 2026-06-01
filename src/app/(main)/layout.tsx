import type { Metadata } from 'next'

import Footer from '@/components/footer'
import { PhalaNavbar4 } from '@/components/navbar4-phala'
import { env } from '@/env'
import { getMessage, getMessages, getRequestLocale } from '@/i18n/server'
import { I18nServerProvider } from '@/i18n/server-provider'
import { makeDescription } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const metaMessage = (k: string, fallback: string) =>
    getMessage(messages, `meta.home.${k}`, fallback)
  return {
    title: {
      template: '%s | Phala',
      // title.default is the homepage title and is NOT processed by the template,
      // so it must already include the " | Phala" brand suffix. Do NOT run it
      // through makeTitle() — that 50-char clamp is for page titles before the
      // template appends "| Phala", and would truncate this string mid-word.
      default: metaMessage(
        'title',
        'Confidential AI Cloud · Private Inference on GPU TEE | Phala',
      ),
    },
    description: makeDescription(
      metaMessage(
        'description',
        'Phala Cloud delivers confidential AI on TEE-protected GPUs — private LLM inference, sealed agents, and verifiable compute on Intel TDX + NVIDIA H100/H200.',
      ),
    ),
    keywords: [
      'confidential AI',
      'confidential AI cloud',
      'private AI inference',
      'private LLM inference',
      'GPU TEE',
      'TEE GPU',
      'NVIDIA H100 confidential compute',
      'NVIDIA H200 confidential compute',
      'Intel TDX cloud',
      'sealed AI agents',
      'verifiable compute',
      'attestation cloud',
      'trusted execution environment cloud',
      'private GPU compute',
      'confidential cloud computing',
    ],
    twitter: {
      site: '@PhalaNetwork',
      card: 'summary_large_image',
    },
    alternates: {
      types: {
        'application/rss+xml': [
          {
            url: `https://${env.VERCEL_PROJECT_PRODUCTION_URL}/rss.xml`,
            title: 'Phala News',
          },
        ],
        'application/atom+xml': [
          {
            url: `https://${env.VERCEL_PROJECT_PRODUCTION_URL}/atom.xml`,
            title: 'Phala News',
          },
        ],
      },
    },
  }
}

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getRequestLocale()

  return (
    <I18nServerProvider locale={locale}>
      <PhalaNavbar4 />
      <div className="pt-20">
        {children}
        <Footer />
      </div>
    </I18nServerProvider>
  )
}
