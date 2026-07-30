import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'

import { TypingAnimation } from '@/components/magicui/terminal'
import { ModelCatalogGrid } from '@/components/product/model-card'
import { getModelProviderIcon, type Model } from '@/lib/ai-models'
import { CopyCliButton } from '../../art-direction-demo/demo-interactions'
import { fallbackModelRows, products } from './data'
import { getLandingI18n } from './i18n'

export async function ProductSection({
  models = fallbackModelRows,
}: {
  models?: Model[]
}) {
  const { href, t: translate } = await getLandingI18n()
  const modelRows = models.length > 0 ? models.slice(0, 12) : fallbackModelRows
  const productRows = products.map((product, index) => ({
    ...product,
    title: translate(`products.cards.${index}.title`, product.title),
    description: translate(
      `products.cards.${index}.description`,
      product.description,
    ),
    cta: translate(`products.cards.${index}.cta`, product.cta),
    href: href(product.href),
  }))

  return (
    <section
      id="products"
      className="border-border border-b bg-background py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-8 max-w-3xl">
          <p className="mb-4 text-[13px] font-medium text-muted-foreground">
            {translate('products.eyebrow', 'Products')}
          </p>
          <h2 className="demo-heading demo-section-title">
            {translate(
              'products.title',
              'Full service for AI privacy: agent sandbox, LLM, and GPU.',
            )}
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {productRows.map((product) => (
            <div
              className="group border border-border bg-card p-4 transition hover:border-primary"
              key={product.title}
            >
              <ProductArt
                label={product.label}
                modeLabel={translate('products.modeLabel', 'proof path')}
              />
              <div className="mb-6 text-[13px]">
                <span className="text-muted-foreground">{product.label}</span>
              </div>
              <h3 className="text-[26px] font-medium leading-[1.08]">
                {product.title}
              </h3>
              <p className="mt-3 min-h-16 text-[15px] leading-6 text-muted-foreground">
                {product.description}
              </p>
              <div className="mt-6 grid gap-2 md:grid-cols-[1fr_auto]">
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

        <ModelListPanel
          ctaHref={href('/models')}
          ctaLabel={translate('products.models.cta', 'Check all')}
          eyebrow={translate('products.models.eyebrow', 'Confidential models')}
          models={modelRows}
          title={translate(
            'products.models.title',
            'Private LLM models with real model choice.',
          )}
          copy={translate(
            'products.models.copy',
            'OpenAI-compatible LLM endpoints, private prompts, and verifiable runtime state.',
          )}
        />
      </div>
    </section>
  )
}

function ProductArt({
  label,
  modeLabel,
}: {
  label: string
  modeLabel: string
}) {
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
    <div className="relative mb-5 h-44 overflow-hidden border border-border bg-[#f7f8f3] md:h-52">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,12,8,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,12,8,.08)_1px,transparent_1px)] bg-[size:28px_28px] opacity-55" />
      <div className="absolute left-[-10%] right-[-10%] top-[46%] h-[3px] overflow-hidden bg-base-1000/10">
        <span className="product-proof-pulse absolute inset-y-[-3px] left-0 w-28 bg-primary shadow-none" />
      </div>
      <Image
        alt=""
        className="absolute right-4 top-4 h-24 w-24 rotate-6 object-contain opacity-95 drop-shadow-none transition duration-500 group-hover:scale-105"
        height={96}
        src={chipSrc}
        width={96}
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
            ['H200', '141GB VRAM', 'from $3.20/GPU/hr', 'US · 24 vCPU'],
            ['B300', '288GB VRAM', 'from $5.60/GPU/hr', 'US · 16 vCPU'],
          ].map(([name, memory, price, status], index) => (
            <div
              className="grid grid-cols-[92px_1fr] gap-0 overflow-hidden border border-border bg-card"
              key={name}
            >
              <div
                className={
                  index === 0
                    ? 'bg-[#6b80cc] p-3 text-base-50'
                    : 'bg-base-1000 p-3 text-base-50'
                }
              >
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
          {Array.from({ length: 48 }, (_, index) => `cell-${index}`).map(
            (cell, index) => (
              <span
                className={
                  index % 7 === 0 || index % 11 === 0
                    ? 'square-in bg-primary'
                    : 'square-in bg-muted-foreground/15'
                }
                key={cell}
                style={{ '--i': index } as CSSProperties}
              />
            ),
          )}
          <div className="absolute bottom-4 left-4 right-4 border border-border bg-background/90 p-3 ">
            <TypingAnimation
              as="p"
              className="demo-mono text-[12px]"
              duration={14}
            >
              phala deploy -c docker-compose.yml -n myapp
            </TypingAnimation>
          </div>
        </div>
      )}
      <div className="absolute left-3 top-3 bg-base-1000 px-2 py-1 text-[11px] font-medium text-base-50">
        {modeLabel}
      </div>
      <div className="absolute right-3 bottom-3 bg-primary px-2 py-1 text-[12px] font-medium text-primary-foreground">
        {mode}
      </div>
    </div>
  )
}

function ModelListPanel({
  copy,
  ctaHref,
  ctaLabel,
  eyebrow,
  models,
  title,
}: {
  copy: string
  ctaHref: string
  ctaLabel: string
  eyebrow: string
  models: Model[]
  title: string
}) {
  return (
    <div className="mt-4 border border-border bg-card">
      <div className="border-border p-4 lg:border-r">
        <p className="mb-8 text-[13px] text-muted-foreground">{eyebrow}</p>
        <h3 className="text-[26px] font-medium leading-[1.08]">{title}</h3>
        <p className="mt-4 text-[15px] leading-6 text-muted-foreground">
          {copy}
        </p>
        <Link
          className="mt-6 inline-flex h-11 items-center rounded-[4px] bg-foreground px-3 text-[14px] font-medium text-background"
          href={ctaHref}
        >
          {ctaLabel}
        </Link>
        <div className="mt-8 overflow-hidden border border-border bg-background py-3">
          <div className="model-stream flex w-[200%] gap-3 px-3">
            {[...models, ...models].map((model, index) => (
              <div
                className="flex min-w-32 items-center gap-2 border border-border bg-card px-2 py-1.5"
                key={`${model.name}-${index}`}
              >
                <Image
                  alt=""
                  className="size-4 object-contain"
                  height={16}
                  src={getModelProviderIcon(
                    model.slug.split('/')[0] || model.provider,
                  )}
                  unoptimized
                  width={16}
                />
                <span className="truncate text-[12px]">{model.provider}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <ModelCatalogGrid models={models} />
        <div className="border-border border-t bg-background p-4 text-right">
          <Link
            className="inline-flex h-10 items-center justify-center rounded-[4px] border border-border bg-card px-3 text-[13px] font-medium text-foreground transition hover:bg-muted"
            href={ctaHref}
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </div>
  )
}
