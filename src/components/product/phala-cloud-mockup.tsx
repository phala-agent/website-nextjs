import { ExternalLink } from 'lucide-react'

const DSTACK_CLOUD_URL = 'https://github.com/Phala-Network/dstack-cloud'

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

  return (
    <div className={`relative overflow-hidden border border-border bg-background ${className}`}>
      <div className="grid border-border border-b bg-[#f7f8f3] md:grid-cols-[180px_1fr]">
        <div className="border-border border-b p-4 md:border-r md:border-b-0">
          <div className="flex items-center gap-2">
            <img src="/home/logo.svg" alt="" className="h-5 w-auto" />
            <span className="font-mono text-[12px]">Cloud</span>
          </div>
          <div className="mt-8 space-y-2 text-sm">
            {data.nav.map((item) => (
              <div
                key={item}
                className={`flex items-center justify-between px-2 py-2 ${
                  item === data.active
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground'
                }`}
              >
                <span>{item}</span>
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
              <h3 className="mt-1 text-3xl leading-none">{data.title}</h3>
            </div>
            <span className="bg-primary px-3 py-2 font-mono text-primary-foreground text-xs">
              {data.badge}
            </span>
          </div>
          <div className="mt-5 grid gap-px border border-border bg-border md:grid-cols-3">
            {data.stats.map(([label, value]) => (
              <div key={label} className="bg-background p-3">
                <p className="text-muted-foreground text-xs">{label}</p>
                <p className="mt-2 truncate font-mono text-sm">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 space-y-2">
            {data.rows.map(([name, status, size, region]) => (
              <div
                key={name}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border border-border bg-white px-3 py-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-mono">{name}</p>
                  <p className="mt-1 text-muted-foreground text-xs">{size}</p>
                </div>
                <span className="bg-primary/18 px-2 py-1 font-mono text-[11px] text-foreground">
                  {status}
                </span>
                <span className="text-muted-foreground text-xs">{region}</span>
              </div>
            ))}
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
            <span className="block font-mono text-primary text-xs">self hosted</span>
            <span className="mt-2 block text-2xl leading-none">dstack-cloud</span>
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
            <span className="mt-2 block text-2xl leading-none">Phala Cloud</span>
          </span>
          <ExternalLink className="size-5 transition group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  )
}
