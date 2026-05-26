import { ArrowLeft, Check, ExternalLink, ShieldCheck } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Badge } from '@/components/ui/badge'
import { localizeHref } from '@/i18n/config'
import { getLingoMessage, getMessages, getRequestLocale } from '@/i18n/server'
import {
  BETA_MODEL_IDS,
  fetchModelDetail,
  fetchModelList,
  formatContextLength,
  formatModelCurrency,
  getModelProviderIcon,
  isGpuTeeModel,
  localModelDetailUrl,
  type ServiceApiModelDetail,
} from '@/lib/ai-models'
import { makeDescription, makeTitle } from '@/lib/seo'
import { CopyModelId } from './copy-model-id'
import { ModelConsolePanel } from './model-console-panel'

export const revalidate = 7200
export const dynamicParams = true

type PageProps = {
  params: Promise<{ modelId: string[] }>
}

function resolveModelId(modelId: string[]) {
  return modelId.map((part) => decodeURIComponent(part)).join('/')
}

function pricePerMillion(price?: string) {
  const parsed = Number.parseFloat(price || '0')
  return Number.isFinite(parsed) ? parsed * 1_000_000 : 0
}

function createdLabel(created: number | undefined, locale = 'en') {
  if (!created) return 'Unknown'
  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(created * 1000))
}

function primaryProvider(model: ServiceApiModelDetail) {
  return model.id.split('/')[0] || model.providers[0]?.name || 'unknown'
}

function supports(model: ServiceApiModelDetail, parameter: string) {
  return model.specs.supported_parameters?.includes(parameter) ?? false
}

function supportLabel(
  model: ServiceApiModelDetail,
  parameter: string,
  supportedLabel: string,
  notListedLabel: string,
) {
  return supports(model, parameter) ? supportedLabel : notListedLabel
}

export async function generateStaticParams() {
  const models = await fetchModelList(100)
  return models.map((model) => ({
    modelId: model.id.split('/'),
  }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const t = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `modelDetail.${key}`, fallback)
  const resolvedParams = await params
  const modelId = resolveModelId(resolvedParams.modelId)
  const model = await fetchModelDetail(modelId)

  if (!model) {
    return {
      title: makeTitle(t('metadata.notFoundTitle', 'Model not found')),
      description: t(
        'metadata.notFoundDescription',
        'The requested AI model could not be found.',
      ),
    }
  }

  const description = makeDescription(
    model.description ||
      `${model.name} ${t(
        'metadata.fallbackDescriptionSuffix',
        'is available through an OpenAI-compatible API with confidential AI runtime options and verifiable execution on Phala.',
      )}`,
  )
  const ogImageUrl = `/api/og/model?id=${encodeURIComponent(model.id)}`
  const modelUrl = localizeHref(localModelDetailUrl(model.id), locale)
  const catalogTitle = t('metadata.catalogTitle', 'Phala model catalog')

  return {
    title: makeTitle(`${model.name} ${t('metadata.modelWord', 'model')}`),
    description,
    alternates: {
      canonical: modelUrl,
    },
    openGraph: {
      title: `${model.name} | ${catalogTitle}`,
      description,
      url: `https://phala.com${modelUrl}`,
      siteName: 'Phala',
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${model.name} ${t('metadata.ogAltSuffix', 'model on Phala')}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@PhalaNetwork',
      title: `${model.name} | ${catalogTitle}`,
      description,
      images: [ogImageUrl],
    },
  }
}

export default async function ModelDetailPage({ params }: PageProps) {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const t = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `modelDetail.${key}`, fallback)
  const hrefFor = (href: string) => localizeHref(href, locale)
  const resolvedParams = await params
  const modelId = resolveModelId(resolvedParams.modelId)
  const [model, models] = await Promise.all([
    fetchModelDetail(modelId),
    fetchModelList(24),
  ])

  if (!model) notFound()

  const provider = primaryProvider(model)
  const isGpu = isGpuTeeModel(model.providers)
  const isBeta = BETA_MODEL_IDS.includes(
    model.id as (typeof BETA_MODEL_IDS)[number],
  )
  const deprecatedAt = model.deprecated_at
    ? new Date(model.deprecated_at * 1000)
    : null
  const isDeprecated = deprecatedAt ? deprecatedAt < new Date() : false
  const isDeprecating = deprecatedAt ? deprecatedAt >= new Date() : false
  const isEmbeddingModel = model.specs.output_modalities?.includes('embeddings')
  const routeLabel = isGpu
    ? t('badges.gpuTee', 'GPU TEE')
    : t('badges.intelTdx', 'Intel TDX')
  const relatedModels = models
    .filter((candidate) => candidate.id !== model.id)
    .sort((a, b) => {
      const aSameProvider = a.id.split('/')[0] === provider ? 1 : 0
      const bSameProvider = b.id.split('/')[0] === provider ? 1 : 0
      const aTee = isGpuTeeModel(a.providers) ? 1 : 0
      const bTee = isGpuTeeModel(b.providers) ? 1 : 0
      return bSameProvider - aSameProvider || bTee - aTee
    })
    .slice(0, 4)

  return (
    <main className="min-h-screen bg-[#f7f8f3]">
      <section className="border-border border-b bg-[#f7f8f3]">
        <div className="container max-w-[1440px] py-5 md:py-7">
          <Link
            className="inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground"
            href={hrefFor('/models')}
          >
            <ArrowLeft className="size-4" />
            {t('back', 'Models')}
          </Link>

          <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,0.6fr)_minmax(420px,0.4fr)] lg:items-start">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex size-9 items-center justify-center border border-border bg-card">
                  <Image
                    alt=""
                    className="size-5 object-contain"
                    height={20}
                    src={getModelProviderIcon(provider)}
                    unoptimized
                    width={20}
                  />
                </span>
                <Badge className="rounded-none bg-primary text-primary-foreground">
                  {t('badges.ready', 'Ready')}
                </Badge>
                <Badge className="rounded-none bg-[#d5dbf8] text-[#31448d]">
                  {routeLabel}
                </Badge>
                {isBeta ? (
                  <Badge className="rounded-none" variant="outline">
                    {t('badges.beta', 'beta')}
                  </Badge>
                ) : null}
                {isDeprecated ? (
                  <Badge
                    className="rounded-none border-red-300 text-red-700"
                    variant="outline"
                  >
                    {t('badges.deprecated', 'deprecated')}
                  </Badge>
                ) : null}
                {isDeprecating && deprecatedAt ? (
                  <Badge
                    className="rounded-none border-amber-300 text-amber-700"
                    variant="outline"
                  >
                    {t('badges.deprecates', 'deprecates')}{' '}
                    {createdLabel(model.deprecated_at || undefined, locale)}
                  </Badge>
                ) : null}
              </div>

              <h1 className="mt-4 max-w-4xl font-display text-[32px] leading-[1] tracking-normal sm:text-[40px] lg:text-[46px]">
                {model.name}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="font-mono uppercase tracking-[0.14em] text-muted-foreground">
                  {t('modelId', 'Model ID')}
                </span>
                <code className="border border-border bg-card px-2.5 py-1.5 font-mono text-[12px]">
                  {model.id}
                </code>
                <CopyModelId modelId={model.id} />
              </div>

              {model.description ? (
                <p className="mt-4 max-w-3xl text-[14px] leading-6 text-muted-foreground">
                  {model.description}
                </p>
              ) : null}

              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  className="inline-flex h-9 items-center justify-center rounded-[4px] bg-primary px-3.5 text-[14px] font-medium text-primary-foreground transition hover:opacity-90"
                  href="https://cloud.phala.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('actions.startBuilding', 'Start building')}
                </Link>
                <Link
                  className="inline-flex h-9 items-center justify-center gap-2 rounded-[4px] border border-border bg-card px-3.5 text-[14px] font-medium text-foreground transition hover:bg-muted"
                  href="https://docs.phala.com/phala-cloud/confidential-ai/confidential-model/confidential-ai-api"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('actions.docs', 'Docs')}
                  <ExternalLink className="size-4" />
                </Link>
              </div>

              <div className="mt-5 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
                {[
                  [
                    t('metrics.input', 'input'),
                    `${formatModelCurrency(pricePerMillion(model.pricing.prompt))}/M`,
                  ],
                  [
                    t('metrics.output', 'output'),
                    `${formatModelCurrency(
                      pricePerMillion(model.pricing.completion),
                    )}/M`,
                  ],
                  [
                    t('metrics.context', 'context'),
                    formatContextLength(model.specs.context_length),
                  ],
                  [
                    t('metrics.created', 'created'),
                    createdLabel(model.created, locale),
                  ],
                ].map(([label, value]) => (
                  <div key={label} className="bg-card p-3">
                    <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted-foreground">
                      {label}
                    </p>
                    <p className="mt-1.5 text-[18px] font-medium leading-none">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
                <div className="overflow-hidden border border-border bg-card">
                  <div className="border-border border-b p-3">
                    <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted-foreground">
                      {t('apiShape.title', 'Supported API shape')}
                    </p>
                  </div>
                  <div className="grid gap-px bg-border sm:grid-cols-2">
                    {[
                      [
                        t('metrics.input', 'input'),
                        model.specs.input_modalities?.join(' · ') || 'text',
                      ],
                      [
                        t('metrics.output', 'output'),
                        model.specs.output_modalities?.join(' · ') || 'text',
                      ],
                      [
                        t('apiShape.tools', 'tools'),
                        supportLabel(
                          model,
                          'tools',
                          t('apiShape.supported', 'Supported'),
                          t('apiShape.notListed', 'Not listed'),
                        ),
                      ],
                      [
                        t('apiShape.jsonMode', 'json mode'),
                        supportLabel(
                          model,
                          'structured_outputs',
                          t('apiShape.supported', 'Supported'),
                          t('apiShape.notListed', 'Not listed'),
                        ),
                      ],
                    ].map(([label, value]) => (
                      <div key={label} className="bg-background p-3">
                        <div className="flex items-center justify-between gap-4">
                          <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted-foreground">
                            {label}
                          </p>
                          <Check className="size-4 text-primary" />
                        </div>
                        <p className="mt-2 text-[15px] font-medium leading-tight">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-border bg-card p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted-foreground">
                      {t('verification.title', 'Verification')}
                    </p>
                    <ShieldCheck className="size-4 text-primary" />
                  </div>
                  <div className="mt-3 grid gap-px border border-border bg-border">
                    {[
                      [
                        t('verification.signature', 'signature'),
                        t('verification.responseId', 'response ID'),
                      ],
                      [
                        t('verification.attestation', 'attestation'),
                        routeLabel,
                      ],
                      [
                        t('verification.provider', 'provider'),
                        `${model.providers.length} ${t(
                          'verification.routes',
                          'routes',
                        )}`,
                      ],
                    ].map(([label, value]) => (
                      <div key={label} className="bg-[#f7f8f3] px-3 py-2">
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                          {label}
                        </p>
                        <p className="mt-1 text-[13px] font-medium">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 overflow-hidden border border-border bg-card">
                <div className="border-border border-b p-3">
                  <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-muted-foreground">
                    {t('providers.title', 'Providers')}
                  </p>
                </div>
                <div className="grid gap-px bg-border">
                  {model.providers.map((modelProvider) => (
                    <div
                      key={modelProvider.name}
                      className="grid gap-3 bg-card p-3 sm:grid-cols-[minmax(140px,1fr)_100px_100px_100px] sm:items-center"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center border border-border bg-background">
                          <Image
                            alt=""
                            className="size-5 object-contain"
                            height={20}
                            src={getModelProviderIcon(modelProvider.name)}
                            unoptimized
                            width={20}
                          />
                        </span>
                        <div>
                          <p className="text-[14px] font-medium capitalize">
                            {modelProvider.name}
                          </p>
                          <p className="font-mono text-[11px] text-muted-foreground">
                            {isGpuTeeModel([modelProvider])
                              ? t('badges.gpuTee', 'GPU TEE')
                              : t('providers.tdxRoute', 'TDX route')}
                          </p>
                        </div>
                      </div>
                      {[
                        [
                          t('metrics.input', 'input'),
                          `${formatModelCurrency(
                            pricePerMillion((modelProvider.pricing ?? model.pricing).prompt),
                          )}/M`,
                        ],
                        [
                          t('metrics.output', 'output'),
                          `${formatModelCurrency(
                            pricePerMillion((modelProvider.pricing ?? model.pricing).completion),
                          )}/M`,
                        ],
                        [
                          t('metrics.context', 'context'),
                          formatContextLength(model.specs.context_length),
                        ],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                            {label}
                          </p>
                          <p className="mt-1 text-[13px] font-medium">
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:sticky lg:top-[104px]">
              <ModelConsolePanel
                model={model.id}
                embeddings={isEmbeddingModel}
              />
            </aside>
          </div>
        </div>
      </section>

      {relatedModels.length > 0 ? (
        <section className="border-border border-b bg-[#f7f8f3]">
          <div className="container max-w-[1440px] py-8 md:py-10">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[13px] uppercase tracking-[0.16em] text-muted-foreground">
                  {t('related.eyebrow', 'More models')}
                </p>
                <h2 className="mt-3 font-display text-[34px] leading-[1.04] md:text-[44px]">
                  {t('related.title', 'Other private inference routes.')}
                </h2>
              </div>
              <Link
                className="inline-flex h-11 items-center rounded-[4px] border border-border bg-card px-4 text-[15px] font-medium transition hover:bg-muted"
                href={hrefFor('/models')}
              >
                {t('related.viewCatalog', 'View catalog')}
              </Link>
            </div>
            <div className="grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-4">
              {relatedModels.map((relatedModel) => {
                const relatedProvider =
                  relatedModel.id.split('/')[0] ||
                  relatedModel.providers[0] ||
                  'unknown'
                return (
                  <Link
                    key={relatedModel.id}
                    className="group grid min-h-[220px] grid-rows-[auto_1fr_auto] bg-card p-4 transition-colors hover:bg-[#d5dbf8]"
                    href={hrefFor(localModelDetailUrl(relatedModel.id))}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex size-10 items-center justify-center border border-border bg-background">
                        <Image
                          alt=""
                          className="size-6 object-contain"
                          height={24}
                          src={getModelProviderIcon(relatedProvider)}
                          unoptimized
                          width={24}
                        />
                      </span>
                      <Badge className="rounded-none bg-primary text-primary-foreground">
                        {t('related.encrypted', 'encrypted')}
                      </Badge>
                    </div>
                    <div className="mt-6">
                      <p className="line-clamp-2 text-[19px] font-medium leading-tight">
                        {relatedModel.name}
                      </p>
                      {relatedModel.description ? (
                        <p className="mt-3 line-clamp-2 text-[14px] leading-6 text-muted-foreground">
                          {relatedModel.description}
                        </p>
                      ) : null}
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-px bg-border text-[12px]">
                      <div className="bg-background p-3">
                        <p className="font-mono text-muted-foreground">
                          {t('metrics.context', 'context')}
                        </p>
                        <p className="mt-1 font-medium">
                          {formatContextLength(
                            relatedModel.specs.context_length,
                          )}
                        </p>
                      </div>
                      <div className="bg-background p-3">
                        <p className="font-mono text-muted-foreground">
                          {t('metrics.input', 'input')}
                        </p>
                        <p className="mt-1 font-medium">
                          {formatModelCurrency(
                            pricePerMillion(relatedModel.pricing.prompt),
                          )}
                          /M
                        </p>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  )
}
