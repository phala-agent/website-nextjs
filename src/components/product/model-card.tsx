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
        'group min-h-[188px] bg-background p-3 transition-colors hover:bg-[#d5dbf8] sm:min-h-[218px] sm:p-4',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2 sm:gap-4">
        <div className="flex size-9 shrink-0 items-center justify-center border border-border bg-card transition-colors group-hover:border-primary-foreground/30 group-hover:bg-primary-foreground sm:size-11">
          <img alt="" className="size-5 object-contain sm:size-6" src={iconSrc} />
        </div>

        <span className="bg-primary px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground transition-colors group-hover:bg-[#6b80cc] group-hover:text-base-50 sm:px-2 sm:py-1 sm:text-[12px]">
          encrypted
        </span>
      </div>

      <p className="mt-5 line-clamp-2 text-[14px] font-medium leading-[1.25] transition-colors group-hover:text-base-1000 sm:mt-8 sm:text-[17px] sm:leading-6">
        {model.name}
      </p>
      <div className="mt-3 grid gap-1 text-[11px] text-muted-foreground transition-colors group-hover:text-base-700 sm:mt-4 sm:text-[13px]">
        <p>{formatContextLength(model.contextLength)} context</p>
        <p>{formatModelPrice(model.promptPrice)}</p>
      </div>

      <div className="mt-4 grid gap-1.5 sm:mt-5 sm:gap-2 min-[460px]:grid-cols-[148px_minmax(0,1fr)]">
        <Link
          className="inline-flex h-8 items-center justify-center border border-border bg-card px-2 text-[11px] font-medium text-foreground transition group-hover:border-[#6b80cc]/30 group-hover:bg-white group-hover:text-base-1000 sm:h-9 sm:px-3 sm:text-[13px]"
          href={redpillModelDetailUrl(model.slug)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Check detail
        </Link>
        <InlineCommandButton
          className="h-8 px-2 text-[11px] group-hover:bg-[#6b80cc] group-hover:text-base-50 sm:h-9 sm:px-3 sm:text-[12px] [&>span:last-child]:truncate"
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
        'grid grid-cols-2 gap-px border-border border-t bg-border p-px md:grid-cols-2 xl:grid-cols-4',
        className,
      )}
    >
      {models.map((model) => (
        <ModelGridCard key={model.slug} model={model} />
      ))}
    </div>
  )
}
