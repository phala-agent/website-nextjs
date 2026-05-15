import type { Metadata } from 'next'

import { localizeHref } from '@/i18n/config'
import { getLingoMessage, getMessages, getRequestLocale } from '@/i18n/server'
import { fetchModelList, isGpuTeeModel } from '@/lib/ai-models'
import { makeDescription, makeTitle } from '@/lib/seo'
import { ModelsCatalog } from './models-catalog'

export const revalidate = 7200

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const t = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `models.${key}`, fallback)

  const title = t('metadata.title', 'Confidential AI model catalog')
  const description = makeDescription(
    t(
      'metadata.description',
      'Browse OpenAI-compatible AI models with confidential runtime options, GPU TEE providers, pricing, context windows, and private inference API examples.',
    ),
  )

  return {
    title: makeTitle(title),
    description,
    alternates: {
      canonical: localizeHref('/models', locale),
    },
    openGraph: {
      title: `${title} | Phala`,
      description: t(
        'metadata.openGraphDescription',
        'Browse AI models that can run through Phala confidential AI infrastructure with GPU TEE privacy and verifiable execution.',
      ),
      url: `https://phala.com${localizeHref('/models', locale)}`,
      siteName: 'Phala',
      type: 'website',
    },
  }
}

export default async function ModelsPage() {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const t = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `models.${key}`, fallback)
  const allModels = await fetchModelList(100)
  const models = allModels.filter((model) => isGpuTeeModel(model.providers))
  const providerCount = new Set(
    models.map((model) => model.id.split('/')[0]).filter(Boolean),
  ).size

  return (
    <main className="min-h-screen bg-[#f7f8f3]">
      <section className="border-border border-b bg-[#f7f8f3]">
        <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 md:py-10 lg:px-12 xl:px-16">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <p className="font-mono text-[13px] uppercase tracking-[0.18em] text-muted-foreground">
                {t('hero.eyebrow', 'Models')}
              </p>
              <h1 className="mt-3 max-w-3xl font-display text-[34px] leading-[0.98] tracking-[-0.01em] sm:text-[46px] lg:text-[56px]">
                {t('hero.title', 'All TEE LLM Models')}
              </h1>
              <p className="mt-4 max-w-2xl text-[15px] leading-6 text-muted-foreground">
                {t(
                  'hero.description',
                  'GPU TEE model endpoints with pricing, context windows, API calls, and verification details.',
                )}
              </p>
            </div>

            <div className="grid min-w-[min(100%,420px)] grid-cols-3 border border-border bg-card">
              {[
                [t('stats.teeModels', 'TEE models'), models.length],
                [t('stats.providers', 'providers'), providerCount],
                [t('stats.api', 'API'), 1],
              ].map(([label, value], index) => (
                <div
                  className={index < 2 ? 'border-border border-r p-4' : 'p-4'}
                  key={label}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    {label}
                  </p>
                  <p className="mt-2 text-[28px] font-medium leading-none">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <ModelsCatalog models={models} />
    </main>
  )
}
