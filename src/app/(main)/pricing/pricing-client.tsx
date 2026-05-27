'use client'

import { ArrowRight, CirclePause, Cpu, Server, Zap } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { useState } from 'react'

import { ExaSurface } from '@/components/product/exa-typography'
import { useLocalizedHref, useT } from '@/i18n/client'
import { cn } from '@/lib/utils'
import {
  type BillingMode,
  type CvmInstance,
  faqItems,
  formatPrice,
  type GpuInstance,
  type ProductTab,
} from './pricing-data'

const STORAGE_PRICE_PER_GB_HOUR = 0.000139
const BILLING_EXAMPLE_STORAGE_GB = 100

type PricingClientProps = {
  cvmInstances: CvmInstance[]
  gpuInstances: GpuInstance[]
}

export default function PricingClient({
  cvmInstances,
  gpuInstances,
}: PricingClientProps) {
  const [billingMode, setBillingMode] = useState<BillingMode>('hourly')
  const [productTab, setProductTab] = useState<ProductTab>('cvm')

  return (
    <ExaSurface className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-background text-foreground">
      <main className="w-full max-w-[100vw] overflow-x-hidden">
        <PricingHero
          billingMode={billingMode}
          cvmInstances={cvmInstances}
          gpuInstances={gpuInstances}
          setBillingMode={setBillingMode}
        />
        <BillingModel billingMode={billingMode} cvmInstances={cvmInstances} />
        <InstanceMatrix
          billingMode={billingMode}
          cvmInstances={cvmInstances}
          gpuInstances={gpuInstances}
          productTab={productTab}
          setProductTab={setProductTab}
        />
        <PricingFaq />
        <PricingCta />
      </main>
    </ExaSurface>
  )
}

function PricingHero({
  billingMode,
  cvmInstances,
  gpuInstances,
  setBillingMode,
}: {
  billingMode: BillingMode
  cvmInstances: CvmInstance[]
  gpuInstances: GpuInstance[]
  setBillingMode: (mode: BillingMode) => void
}) {
  const hrefFor = useLocalizedHref()
  const translate = useT()
  const startingCvmPrice = Math.min(
    ...cvmInstances.map((instance) => instance.price),
  )
  const startingGpuPrice = Math.min(
    ...gpuInstances.map((instance) => instance.price),
  )

  return (
    <section className="border-border border-b bg-[#f7f8f3] pt-12 pb-16 md:pt-16 md:pb-20">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center">
          <div>
            <p className="exa-kicker font-mono">
              {translate('pricing.hero.eyebrow', 'Pricing')}
            </p>
            <h1 className="exa-hero-claim mt-6 max-w-[780px] text-balance">
              {translate(
                'pricing.hero.title',
                'Usage pricing for private AI compute.',
              )}
            </h1>
          </div>

          <div className="lg:justify-self-end">
            <BillingToggle value={billingMode} onChange={setBillingMode} />
          </div>
        </div>
        <div className="mt-10 grid gap-px border border-border bg-border lg:grid-cols-3">
          <PriceFamily
            eyebrow="Confidential VM"
            title={translate('pricing.lanes.cvm.title', 'CVMs from')}
            price={formatPrice(startingCvmPrice, billingMode)}
            cadence={billingMode === 'monthly' ? '/month' : '/hour'}
            description={translate(
              'pricing.lanes.cvm.description',
              'TDX-backed app servers for Docker workloads, APIs, agents, and proof-generating services.',
            )}
            href="https://cloud.phala.com/register"
            cta={translate('pricing.lanes.cvm.cta', 'Deploy CVM')}
            featured
          />
          <PriceFamily
            eyebrow="GPU TEE"
            title="GPU TEE from"
            price={formatPrice(startingGpuPrice, billingMode)}
            cadence={billingMode === 'monthly' ? '/month' : '/hour'}
            description={translate(
              'pricing.lanes.gpu.description',
              'TEE-ready GPU capacity for private inference, training, and protected batch jobs.',
            )}
            href={hrefFor('/gpu-tee')}
            cta={translate('pricing.lanes.gpu.cta', 'Compare GPUs')}
          />
          <PriceFamily
            eyebrow="Storage"
            title={translate('pricing.lanes.storage.title', 'CVM disk')}
            price={billingMode === 'monthly' ? '0.10' : '0.000139'}
            cadence={billingMode === 'monthly' ? '/GB/month' : '/GB/hour'}
            description={translate(
              'pricing.lanes.storage.description',
              'Persistent storage is billed while the CVM exists, whether compute is running or stopped.',
            )}
            href={hrefFor('/contact')}
            cta={translate('pricing.lanes.storage.cta', 'Ask about storage')}
          />
        </div>
      </Container>
    </section>
  )
}

function BillingToggle({
  value,
  onChange,
}: {
  value: BillingMode
  onChange: (value: BillingMode) => void
}) {
  const translate = useT()

  return (
    <div className="grid w-full max-w-[360px] grid-cols-2 gap-px border border-border bg-border">
      {(['hourly', 'monthly'] as const).map((mode) => (
        <button
          key={mode}
          type="button"
          onClick={() => onChange(mode)}
          className={cn(
            'h-11 bg-card px-2 text-[13px] transition hover:bg-muted sm:px-4 sm:text-[14px]',
            value === mode &&
              'bg-primary text-primary-foreground hover:bg-primary',
          )}
        >
          {mode === 'hourly'
            ? translate('pricing.billing.hourly', 'Hourly')
            : translate('pricing.billing.monthly', 'Monthly')}
        </button>
      ))}
    </div>
  )
}

function PriceFamily({
  eyebrow,
  title,
  price,
  cadence,
  description,
  href,
  cta,
  featured = false,
}: {
  eyebrow: string
  title: string
  price: string
  cadence: string
  description: string
  href: string
  cta: string
  featured?: boolean
}) {
  return (
    <div
      className={cn(
        'bg-card p-6 md:p-7',
        featured && 'bg-[#101310] text-white',
      )}
    >
      <p
        className={cn(
          'font-mono text-[12px]',
          featured ? 'text-white/52' : 'text-muted-foreground',
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          'mt-5 text-[24px] leading-tight',
          featured ? 'text-white' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      <div className="mt-4 flex items-end gap-2">
        <span
          className={cn(
            'font-display text-[54px] leading-none',
            featured ? 'text-primary' : 'text-foreground',
          )}
        >
          ${price}
        </span>
        <span
          className={cn(
            'pb-2 text-[14px]',
            featured ? 'text-white/58' : 'text-muted-foreground',
          )}
        >
          {cadence}
        </span>
      </div>
      <p
        className={cn(
          'mt-5 min-h-[72px] text-[15px] leading-6',
          featured ? 'text-white/66' : 'text-muted-foreground',
        )}
      >
        {description}
      </p>
      <Link
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={cn(
          'mt-7 inline-flex h-11 items-center gap-2 border px-3 text-[14px]',
          featured
            ? 'border-primary bg-primary text-primary-foreground'
            : 'border-border bg-background text-foreground hover:border-foreground',
        )}
      >
        {cta}
        <ArrowRight className="size-4" />
      </Link>
    </div>
  )
}

function BillingModel({
  billingMode,
  cvmInstances,
}: {
  billingMode: BillingMode
  cvmInstances: CvmInstance[]
}) {
  const translate = useT()
  const exampleInstance =
    cvmInstances.find((instance) => instance.featured) ?? cvmInstances[0]
  const computePrice = exampleInstance?.price ?? 0
  const storagePrice = STORAGE_PRICE_PER_GB_HOUR * BILLING_EXAMPLE_STORAGE_GB
  const runningCompute = formatPrice(computePrice, billingMode)
  const runningStorage = formatPrice(storagePrice, billingMode)
  const runningTotal = formatPrice(computePrice + storagePrice, billingMode)

  return (
    <section className="border-border border-b bg-[#101310] py-16 text-white md:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[.75fr_1fr] lg:items-start">
          <div>
            <p className="font-mono text-[13px] text-white/48">
              {translate('pricing.billing.eyebrow', 'Billing model')}
            </p>
            <h2 className="exa-section-title mt-4 max-w-[560px] text-white">
              {translate(
                'pricing.billing.title',
                'Compute stops. Storage stays until you delete it.',
              )}
            </h2>
            <p className="mt-6 max-w-[560px] text-[16px] leading-7 text-white/66">
              {translate(
                'pricing.billing.copy',
                'Pricing separates runtime from persistence. That makes short tests, demos, and one-off AI jobs cheaper without hiding disk costs.',
              )}
            </p>
          </div>

          <div className="grid max-w-full gap-px border border-white/12 bg-white/12 md:grid-cols-2">
            <UsageState
              icon={<Cpu className="size-5 text-primary" />}
              title={translate('pricing.billing.running', 'Running')}
              rows={[
                [
                  translate('pricing.billing.compute', 'Compute'),
                  `$${runningCompute}/${billingMode === 'monthly' ? 'mo' : 'hr'}`,
                ],
                [
                  translate('pricing.billing.storage', 'Storage 100 GB'),
                  `$${runningStorage}/${billingMode === 'monthly' ? 'mo' : 'hr'}`,
                ],
                [
                  translate('pricing.billing.total', 'Total'),
                  `~$${runningTotal}/${billingMode === 'monthly' ? 'mo' : 'hr'}`,
                ],
              ]}
            />
            <UsageState
              icon={<CirclePause className="size-5 text-white/62" />}
              title={translate('pricing.billing.stopped', 'Stopped')}
              rows={[
                [
                  translate('pricing.billing.compute', 'Compute'),
                  `$0.00/${billingMode === 'monthly' ? 'mo' : 'hr'}`,
                ],
                [
                  translate('pricing.billing.storage', 'Storage 100 GB'),
                  `$${runningStorage}/${billingMode === 'monthly' ? 'mo' : 'hr'}`,
                ],
                [
                  translate('pricing.billing.total', 'Total'),
                  `~$${runningStorage}/${billingMode === 'monthly' ? 'mo' : 'hr'}`,
                ],
              ]}
            />
          </div>
        </div>
      </Container>
    </section>
  )
}

function UsageState({
  icon,
  title,
  rows,
}: {
  icon: ReactNode
  title: string
  rows: [string, string][]
}) {
  return (
    <div className="bg-[#101310] p-6">
      <div className="flex items-center gap-3">
        {icon}
        <h3 className="text-[22px] leading-tight text-white">{title}</h3>
      </div>
      <div className="mt-7 grid max-w-full gap-px bg-white/12">
        {rows.map(([label, value], index) => (
          <div
            key={label}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 bg-[#101310] py-3"
          >
            <span className="font-mono text-[12px] text-white/48">{label}</span>
            <span
              className={cn(
                'text-[15px] text-white',
                index === rows.length - 1 && 'text-primary',
              )}
            >
              {value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function InstanceMatrix({
  billingMode,
  cvmInstances,
  gpuInstances,
  productTab,
  setProductTab,
}: {
  billingMode: BillingMode
  cvmInstances: CvmInstance[]
  gpuInstances: GpuInstance[]
  productTab: ProductTab
  setProductTab: (value: ProductTab) => void
}) {
  const translate = useT()

  return (
    <section className="border-border border-b py-16 md:py-20">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[.5fr_1fr] lg:items-center">
          <div>
            <p className="exa-kicker font-mono">
              {translate('pricing.inventory.eyebrow', 'Instance inventory')}
            </p>
            <h2 className="exa-section-title mt-4">
              {translate('pricing.inventory.title', 'Choose the pricing lane.')}
            </h2>
          </div>
          <div className="grid max-w-full grid-cols-2 gap-px border border-border bg-border lg:min-w-[420px] lg:justify-self-end">
            <TabButton
              active={productTab === 'cvm'}
              onClick={() => setProductTab('cvm')}
            >
              Confidential VM
            </TabButton>
            <TabButton
              active={productTab === 'gpu'}
              onClick={() => setProductTab('gpu')}
            >
              GPU TEE
            </TabButton>
          </div>
        </div>

        {productTab === 'cvm' ? (
          <>
            <div className="mt-9 grid gap-px border border-border bg-border md:grid-cols-3">
              {cvmInstances.map((instance) => (
                <CvmInstanceCard
                  key={instance.name}
                  instance={instance}
                  billingMode={billingMode}
                />
              ))}
            </div>
            <div className="mt-5 flex justify-end">
              <ActionLink
                href="https://cloud.phala.com/about/pricing"
                external
                variant="outline"
                compact
              >
                View all
              </ActionLink>
            </div>
          </>
        ) : (
          <div className="mt-9 grid gap-px border border-border bg-border md:grid-cols-3">
            {gpuInstances.map((instance) => (
              <GpuInstanceCard
                key={instance.name}
                instance={instance}
                billingMode={billingMode}
              />
            ))}
          </div>
        )}

        <div className="mt-5 border border-border bg-card p-4 text-[14px] leading-6 text-muted-foreground">
          {translate(
            'pricing.inventory.note',
            'Enterprise clusters, reserved GPU slots, and custom network requirements are quoted through sales. All listed prices are usage estimates and can change with capacity availability.',
          )}
        </div>
      </Container>
    </section>
  )
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'h-11 bg-card px-2 text-[13px] transition hover:bg-muted sm:px-4 sm:text-[14px]',
        active && 'bg-[#101310] text-white hover:bg-[#101310]',
      )}
    >
      {children}
    </button>
  )
}

function CvmInstanceCard({
  instance,
  billingMode,
}: {
  instance: CvmInstance
  billingMode: BillingMode
}) {
  return (
    <div className={cn('bg-card p-5', instance.featured && 'bg-[#f7f8f3]')}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[13px] text-foreground">
            {instance.name}
          </p>
          <p className="mt-2 text-[13px] text-muted-foreground">
            {instance.note}
          </p>
        </div>
        {instance.featured ? (
          <span className="border border-primary bg-primary px-2 py-1 font-mono text-[10px] text-primary-foreground">
            default
          </span>
        ) : null}
      </div>
      <div className="mt-7 flex items-end gap-2">
        <span className="text-[32px] leading-none sm:text-[34px]">
          ${formatPrice(instance.price, billingMode)}
        </span>
        <span className="pb-1 text-[13px] text-muted-foreground">
          /{billingMode === 'monthly' ? 'month' : 'hour'}
        </span>
      </div>
      <SpecRows
        rows={[
          ['CPU', instance.cpu],
          ['RAM', instance.ram],
          ['Disk', instance.storage],
        ]}
      />
      <ActionLink href="https://cloud.phala.com/register" external compact>
        Deploy
      </ActionLink>
    </div>
  )
}

function GpuInstanceCard({
  instance,
  billingMode,
}: {
  instance: GpuInstance
  billingMode: BillingMode
}) {
  return (
    <div
      className={cn(
        'bg-card p-5',
        instance.featured && 'bg-[#101310] text-white',
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p
            className={cn(
              'font-mono text-[13px]',
              instance.featured ? 'text-primary' : 'text-foreground',
            )}
          >
            {instance.name}
          </p>
          <p
            className={cn(
              'mt-2 text-[13px]',
              instance.featured ? 'text-white/58' : 'text-muted-foreground',
            )}
          >
            {instance.note}
          </p>
        </div>
        <Server
          className={cn(
            'size-5',
            instance.featured ? 'text-primary' : 'text-muted-foreground',
          )}
        />
      </div>
      <div className="mt-7 flex items-end gap-2">
        <span
          className={cn(
            'text-[32px] leading-none sm:text-[34px]',
            instance.featured && 'text-primary',
          )}
        >
          ${formatPrice(instance.price, billingMode)}
        </span>
        <span
          className={cn(
            'pb-1 text-[13px]',
            instance.featured ? 'text-white/58' : 'text-muted-foreground',
          )}
        >
          /{billingMode === 'monthly' ? 'month' : 'hour'}
        </span>
      </div>
      <p
        className={cn(
          'mt-2 text-[13px]',
          instance.featured ? 'text-white/58' : 'text-muted-foreground',
        )}
      >
        Best available plan from Phala Cloud
      </p>
      <SpecRows
        invert={instance.featured}
        rows={[
          ['GPU', instance.gpu],
          ['VRAM', instance.vram],
          ['Region', instance.region],
        ]}
      />
      <ActionLink
        href={instance.href}
        variant={instance.featured ? 'primary' : 'outline'}
        compact
      >
        View details
      </ActionLink>
    </div>
  )
}

function SpecRows({
  rows,
  invert = false,
}: {
  rows: [string, string][]
  invert?: boolean
}) {
  return (
    <div
      className={cn(
        'mt-6 grid max-w-full gap-px',
        invert ? 'bg-white/12' : 'bg-border',
      )}
    >
      {rows.map(([label, value]) => (
        <div
          key={label}
          className={cn(
            'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-2',
            invert ? 'bg-[#101310]' : 'bg-card',
          )}
        >
          <span
            className={cn(
              'font-mono text-[11px]',
              invert ? 'text-white/44' : 'text-muted-foreground',
            )}
          >
            {label}
          </span>
          <span
            className={cn(
              'text-right text-[13px]',
              invert ? 'text-white' : 'text-foreground',
            )}
          >
            {value}
          </span>
        </div>
      ))}
    </div>
  )
}

function PricingFaq() {
  const translate = useT()
  const items = faqItems.map((item, index) => ({
    question: translate(`pricing.faq.items.${index}.question`, item.question),
    answer: translate(`pricing.faq.items.${index}.answer`, item.answer),
  }))

  return (
    <section className="border-border border-b bg-[#f7f8f3] py-16 md:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[.42fr_1fr]">
          <div>
            <p className="exa-kicker font-mono">
              {translate('pricing.faq.eyebrow', 'Billing questions')}
            </p>
            <h2 className="exa-section-title mt-4">
              {translate('pricing.faq.title', 'Common edge cases.')}
            </h2>
          </div>
          <div className="grid gap-px border border-border bg-border">
            {items.map((item, index) => (
              <div
                key={item.question}
                className="grid gap-4 bg-card p-5 md:grid-cols-[56px_1fr]"
              >
                <span className="font-mono text-[16px] text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[20px] leading-tight">{item.question}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

function PricingCta() {
  const translate = useT()

  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className="grid overflow-hidden border border-border bg-[#101310] text-white lg:grid-cols-[.75fr_1fr]">
          <div className="border-white/12 border-b p-6 md:p-8 lg:border-r lg:border-b-0">
            <Zap className="size-8 text-primary" />
            <h2 className="exa-section-title mt-5 max-w-[520px] text-white">
              {translate(
                'pricing.cta.title',
                'Start with credits, then reserve what works.',
              )}
            </h2>
          </div>
          <div className="p-6 md:p-8">
            <p className="max-w-[560px] text-[16px] leading-7 text-white/66">
              {translate(
                'pricing.cta.copy',
                'Verified accounts get $20 in CVM credits. For GPU capacity, enterprise clusters, or volume commitments, talk to the Phala team.',
              )}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ActionLink href="https://cloud.phala.com/register" external>
                {translate('pricing.cta.startTrial', 'Start free trial')}
              </ActionLink>
              <ActionLink href="/contact" variant="outline">
                {translate('pricing.cta.contactSales', 'Contact sales')}
              </ActionLink>
            </div>
            <p className="mt-6 text-[13px] text-white/48">
              {translate('pricing.cta.enterpriseEmail', 'Enterprise email:')}{' '}
              <a href="mailto:cloud@phala.network" className="text-primary">
                cloud@phala.network
              </a>
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

function ActionLink({
  href,
  children,
  variant = 'primary',
  external,
  compact = false,
}: {
  href: string
  children: ReactNode
  variant?: 'primary' | 'outline' | 'ghost'
  external?: boolean
  compact?: boolean
}) {
  const hrefFor = useLocalizedHref()
  const resolvedHref = external ? href : hrefFor(href)

  return (
    <Link
      href={resolvedHref}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(
        'inline-flex items-center justify-center gap-2 border text-[14px] transition',
        compact ? 'mt-6 h-10 px-3' : 'h-11 px-4',
        variant === 'primary' &&
          'border-primary bg-primary text-primary-foreground hover:opacity-90',
        variant === 'outline' &&
          'border-border bg-card text-foreground hover:border-foreground',
        variant === 'ghost' &&
          'border-transparent bg-transparent text-foreground hover:border-border',
      )}
    >
      {children}
      <ArrowRight className="size-4" />
    </Link>
  )
}

function Container({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-[1440px] overflow-hidden px-5 sm:px-8 lg:px-12 xl:px-16">
      {children}
    </div>
  )
}
