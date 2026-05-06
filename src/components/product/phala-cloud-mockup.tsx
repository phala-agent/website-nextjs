'use client'

import { ExternalLink } from 'lucide-react'

import { TypingAnimation } from '@/components/magicui/terminal'

const DSTACK_CLOUD_URL = 'https://github.com/Phala-Network/dstack-cloud'
const TYPE_DURATION = 14
const TYPE_GAP = 120

type PhalaCloudMockupView = 'cvm' | 'gpu-marketplace'

const viewData = {
  cvm: {
    nav: ['Apps', 'CVMs', 'Attestations', 'Deployments'],
    active: 'CVMs',
    title: 'ai-agent',
    badge: 'verified',
    stats: [
      ['endpoint', 'https://agent.phala.network'],
      ['app id', '0x530f...7bd8'],
      ['compose hash', '8df2...ad91'],
    ],
    rows: [
      ['agent-api', 'running', '0.36 vCPU', 'AMS'],
      ['worker-gpu', 'verified', 'H200 TEE', 'SFO'],
      ['attestation', 'ready', 'quote.json', 'global'],
      ['custom-domain', 'online', 'https', 'edge'],
    ],
  },
  'gpu-marketplace': {
    nav: ['Marketplace', 'Orders', 'CVMs', 'Billing'],
    active: 'Marketplace',
    title: 'GPU Marketplace',
    badge: 'H200 ready',
    stats: [
      ['sku', 'NVIDIA H200 TEE'],
      ['capacity', '8 GPU node'],
      ['region', 'SFO / AMS'],
    ],
    rows: [
      ['H200 cluster', 'available', '$ / hr', 'SFO'],
      ['B200 cluster', 'waitlist', 'quote', 'US'],
      ['MI300X', 'available', '$ / hr', 'AMS'],
      ['private subnet', 'ready', 'CVM linked', 'edge'],
    ],
  },
} satisfies Record<
  PhalaCloudMockupView,
  {
    nav: string[]
    active: string
    title: string
    badge: string
    stats: string[][]
    rows: string[][]
  }
>

export function PhalaCloudMockup({
  view = 'cvm',
  className = '',
}: {
  view?: PhalaCloudMockupView
  className?: string
}) {
  const data = viewData[view]
  let sequenceDelay = 0
  const nextDelay = (text: string) => {
    const delay = sequenceDelay
    sequenceDelay += text.length * TYPE_DURATION + TYPE_GAP
    return delay
  }
  const navItems = data.nav.map((item) => ({
    item,
    delay: nextDelay(item),
  }))
  const titleDelay = nextDelay(data.title)
  const badgeDelay = nextDelay(data.badge)
  const stats = data.stats.map(([label, value]) => ({
    label,
    value,
    delay: nextDelay(value),
  }))
  const rows = data.rows.map(([name, status, size, region]) => ({
    name,
    status,
    size,
    region,
    nameDelay: nextDelay(name),
    sizeDelay: nextDelay(size),
    statusDelay: nextDelay(status),
    regionDelay: nextDelay(region),
  }))

  return (
    <div
      className={`relative overflow-hidden border border-border bg-background ${className}`}
    >
      <div className="grid border-border border-b bg-[#f7f8f3] md:grid-cols-[180px_1fr]">
        <div className="border-border border-b p-4 md:border-r md:border-b-0">
          <div className="flex items-center gap-2">
            <img src="/home/logo.svg" alt="" className="h-5 w-auto" />
            <span className="font-mono text-[12px]">Cloud</span>
          </div>
          <div className="mt-8 space-y-2 text-sm">
            {navItems.map(({ item, delay }) => (
              <div
                key={item}
                className={`flex items-center justify-between px-2 py-2 ${
                  item === data.active
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground'
                }`}
              >
                <TypingAnimation
                  as="span"
                  className="text-sm"
                  delay={delay}
                  duration={TYPE_DURATION}
                >
                  {item}
                </TypingAnimation>
                {item === data.active ? (
                  <span className="font-mono text-[10px]">
                    {view === 'cvm' ? '3' : '24'}
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
        <div className="p-4 md:p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-muted-foreground text-sm">
                {view === 'cvm' ? 'Application' : 'Capacity'}
              </p>
              <TypingAnimation
                as="h3"
                className="mt-1 text-3xl leading-none"
                delay={titleDelay}
                duration={TYPE_DURATION}
              >
                {data.title}
              </TypingAnimation>
            </div>
            <span className="bg-primary px-3 py-2 font-mono text-primary-foreground text-xs">
              <TypingAnimation
                as="span"
                className="font-mono text-xs"
                delay={badgeDelay}
                duration={TYPE_DURATION}
              >
                {data.badge}
              </TypingAnimation>
            </span>
          </div>
          <div className="mt-5 grid gap-px border border-border bg-border md:grid-cols-3">
            {stats.map(({ label, value, delay }) => (
              <div key={label} className="bg-background p-3">
                <p className="text-muted-foreground text-xs">{label}</p>
                <TypingAnimation
                  as="p"
                  className="mt-2 truncate font-mono text-sm"
                  delay={delay}
                  duration={TYPE_DURATION}
                >
                  {value}
                </TypingAnimation>
              </div>
            ))}
          </div>
          <div className="mt-5 space-y-2">
            {rows.map(
              ({
                name,
                status,
                size,
                region,
                nameDelay,
                sizeDelay,
                statusDelay,
                regionDelay,
              }) => (
              <div
                key={name}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border border-border bg-white px-3 py-3 text-sm"
              >
                <div className="min-w-0">
                  <TypingAnimation
                    as="p"
                    className="truncate font-mono text-sm"
                    delay={nameDelay}
                    duration={TYPE_DURATION}
                  >
                    {name}
                  </TypingAnimation>
                  <TypingAnimation
                    as="p"
                    className="mt-1 text-muted-foreground text-xs"
                    delay={sizeDelay}
                    duration={TYPE_DURATION}
                  >
                    {size}
                  </TypingAnimation>
                </div>
                <span className="bg-primary/18 px-2 py-1 font-mono text-[11px] text-foreground">
                  <TypingAnimation
                    as="span"
                    className="font-mono text-[11px]"
                    delay={statusDelay}
                    duration={TYPE_DURATION}
                  >
                    {status}
                  </TypingAnimation>
                </span>
                <TypingAnimation
                  as="span"
                  className="text-muted-foreground text-xs"
                  delay={regionDelay}
                  duration={TYPE_DURATION}
                >
                  {region}
                </TypingAnimation>
              </div>
              ),
            )}
          </div>
        </div>
      </div>
      <div className="grid gap-px border-border bg-border md:grid-cols-2">
        <a
          href={DSTACK_CLOUD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between bg-[#090b0a] p-5 text-white transition hover:bg-black"
        >
          <span>
            <span className="block font-mono text-primary text-xs">
              self hosted
            </span>
            <span className="mt-2 block text-2xl leading-none">
              dstack-cloud
            </span>
          </span>
          <ExternalLink className="size-5 transition group-hover:translate-x-0.5" />
        </a>
        <a
          href="https://cloud.phala.network"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between bg-primary p-5 text-primary-foreground transition hover:brightness-95"
        >
          <span>
            <span className="block font-mono text-xs">managed cloud</span>
            <span className="mt-2 block text-2xl leading-none">
              Phala Cloud
            </span>
          </span>
          <ExternalLink className="size-5 transition group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  )
}
