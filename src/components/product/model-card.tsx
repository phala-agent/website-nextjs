'use client'

import Image from 'next/image'
import Link from 'next/link'

import { useLocalizedHref, useT } from '@/i18n/client'
import {
  formatContextLength,
  formatModelPrice,
  getModelProviderIcon,
  localModelDetailUrl,
  type Model,
  modelCurlCommand,
} from '@/lib/ai-models'
import { cn } from '@/lib/utils'
import { InlineCommandButton } from './marketing'

export function ModelGridCard({
  model,
  className,
}: {
  model: Model
  className?: string
}) {
  const hrefFor = useLocalizedHref()
  const translate = useT()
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
          <Image
            alt=""
            className="size-5 object-contain sm:size-6"
            height={24}
            src={iconSrc}
            unoptimized
            width={24}
          />
        </div>

        <span
          className={cn(
            'px-1.5 py-0.5 text-[10px] font-medium transition-colors sm:px-2 sm:py-1 sm:text-[12px]',
            model.verifiable
              ? 'bg-primary text-primary-foreground group-hover:bg-[#6b80cc] group-hover:text-base-50'
              : 'bg-[#d5dbf8] text-[#31448d] group-hover:bg-base-50',
          )}
        >
          {model.verifiable
            ? translate('modelCard.encrypted', 'encrypted')
            : translate('modelCard.api', 'api')}
        </span>
      </div>

      <p className="mt-5 line-clamp-2 text-[14px] font-medium leading-[1.25] transition-colors group-hover:text-base-1000 sm:mt-8 sm:text-[17px] sm:leading-6">
        {model.name}
      </p>
      <div className="mt-3 grid gap-1 text-[11px] text-muted-foreground transition-colors group-hover:text-base-700 sm:mt-4 sm:text-[13px]">
        <p>
          {formatContextLength(model.contextLength)}{' '}
          {translate('modelCard.context', 'context')}
        </p>
        <p>{formatModelPrice(model.promptPrice)}</p>
      </div>

      <div className="mt-4 grid gap-1.5 sm:mt-5 sm:gap-2 min-[460px]:grid-cols-[148px_minmax(0,1fr)]">
        <Link
          className="inline-flex h-8 items-center justify-center border border-border bg-card px-2 text-[11px] font-medium text-foreground transition group-hover:border-[#6b80cc]/30 group-hover:bg-white group-hover:text-base-1000 sm:h-9 sm:px-3 sm:text-[13px]"
          href={hrefFor(localModelDetailUrl(model.slug))}
        >
          {translate('modelCard.checkDetail', 'Check detail')}
        </Link>
        <InlineCommandButton
          className="h-8 px-2 text-[11px] group-hover:bg-[#6b80cc] group-hover:text-base-50 sm:h-9 sm:px-3 sm:text-[12px] [&>span:last-child]:truncate"
          command={modelCurlCommand(model)}
          label={translate('modelCard.copyApi', 'Copy API')}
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
