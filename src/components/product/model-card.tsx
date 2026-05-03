'use client'

import Link from 'next/link'

import { getModelProviderIcon, type Model } from '@/lib/ai-models'
import { cn } from '@/lib/utils'
import { InlineCommandButton } from './marketing'

export function formatContextLength(length: number) {
  if (length >= 1_000_000) {
    const millions = length / 1_000_000
    return `${Number.isInteger(millions) ? millions : millions.toFixed(1)}M`
  }
  if (length >= 1000) return `${Math.round(length / 1000)}K`
  return length.toString()
}

export function formatModelPrice(price: string) {
  if (!price || price === '0' || price === '0.0' || price === '0.00') {
    return 'Free'
  }
  const parsed = Number.parseFloat(price)
  if (Number.isNaN(parsed)) return price
  return `$${(parsed * 1_000_000).toFixed(2)}/M input`
}

export function redpillModelDetailUrl(slug: string) {
  return `https://redpill.ai/models/${encodeURI(slug)}`
}

export function modelCurlCommand(model: Pick<Model, 'slug'>) {
  return `curl -s -X POST 'https://api.redpill.ai/v1/chat/completions' \\
  -H 'Authorization: Bearer $REDPILL_API_KEY' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "model": "${model.slug}",
    "messages": [
      {"role": "user", "content": "Run this privately and return a short answer."}
    ]
  }'`
}

export function ModelGridCard({
  model,
  className,
}: {
  model: Model
  className?: string
}) {
  const providerKey = model.slug.split('/')[0] || model.provider
  const iconSrc = model.thumbnailUrl || getModelProviderIcon(providerKey)

  return (
    <div
      className={cn(
        'group min-h-[218px] bg-background p-4 transition-colors hover:bg-[#e8eeff]',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex size-11 shrink-0 items-center justify-center border border-border bg-card transition-colors group-hover:border-primary-foreground/30 group-hover:bg-primary-foreground">
          <img
            alt=""
            className="size-6 object-contain"
            src={iconSrc}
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
        <p>{formatContextLength(model.contextLength)} context</p>
        <p>{formatModelPrice(model.promptPrice)}</p>
      </div>

      <div className="mt-5 grid gap-2 min-[420px]:grid-cols-[148px_minmax(0,1fr)]">
        <Link
          className="inline-flex h-9 items-center justify-center border border-border bg-card px-3 text-[13px] font-medium text-foreground transition group-hover:border-[#083fd1]/30 group-hover:bg-white group-hover:text-base-1000"
          href={redpillModelDetailUrl(model.slug)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Check detail
        </Link>
        <InlineCommandButton
          className="h-9 px-3 text-[12px] group-hover:bg-[#083fd1] group-hover:text-base-50 [&>span:last-child]:truncate"
          command={modelCurlCommand(model)}
          label="Copy API"
        />
      </div>
    </div>
  )
}

export function ModelCatalogGrid({
  models,
  className,
}: {
  models: Model[]
  className?: string
}) {
  return (
    <div
      className={cn(
        'grid gap-px border-border border-t bg-border p-px md:grid-cols-2 xl:grid-cols-4',
        className,
      )}
    >
      {models.map((model) => (
        <ModelGridCard key={model.slug} model={model} />
      ))}
    </div>
  )
}
