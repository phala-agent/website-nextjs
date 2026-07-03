import { ExternalLink } from 'lucide-react'
import Image from 'next/image'

import { TRUST_CENTER } from './data'
import { PageContainer, SectionHeader } from './shared'

export function DemoSection() {
  return (
    <section className="border-border border-b bg-[#f7f8f3] py-16 md:py-20">
      <PageContainer>
        <SectionHeader
          eyebrow="Demo surfaces"
          title="Run the cloud. Show the proof."
          copy="Deploy and operate workloads from a cloud console, then expose the source, image, event logs, hardware quote, KMS path, and endpoint proof in Trust Center."
        />
        <div className="mt-10 grid gap-6">
          <DstackCloudMockup />
          <TrustCenterMockup />
        </div>
      </PageContainer>
    </section>
  )
}

function DstackCloudMockup() {
  const nav = ['Clusters', 'Apps', 'KMS', 'Gateway', 'Trust Center']
  const apps = [
    ['agent-api', 'verified', 'tdx-cpu', 'ra-https'],
    ['llm-worker', 'gpu ready', 'h200-tee', 'kms bound'],
    ['gateway', 'online', 'cert issued', 'trust.phala'],
  ]

  return (
    <div className="overflow-hidden border border-border bg-background">
      <div className="grid border-border border-b bg-[#f7f8f3] md:grid-cols-[190px_1fr]">
        <div className="border-border border-b p-4 md:border-r md:border-b-0">
          <div className="flex items-center gap-2">
            <Image
              src="/dstack-icon.svg"
              alt=""
              width={24}
              height={24}
              className="size-6"
            />
            <span className="font-mono text-[12px]">dstack operator</span>
          </div>
          <div className="mt-8 grid gap-1 text-sm">
            {nav.map((item, index) => (
              <div
                key={item}
                className={
                  index === 0
                    ? 'bg-primary px-2 py-2 text-primary-foreground'
                    : 'px-2 py-2 text-muted-foreground'
                }
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="p-4 md:p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Workspace</p>
              <h3 className="mt-1 text-[34px] leading-none">
                Own cloud / AI agents
              </h3>
            </div>
            <span className="bg-primary px-3 py-2 font-mono text-xs text-primary-foreground">
              3 verified apps
            </span>
          </div>
          <div className="mt-5 grid gap-px border border-border bg-border md:grid-cols-4">
            {[
              ['provider', 'BYOH + Cloud'],
              ['cpu tee', 'TDX / SEV-SNP'],
              ['gpu tee', 'Hopper / Blackwell'],
              ['gateway', 'RA-HTTPS'],
            ].map(([label, value]) => (
              <div key={label} className="bg-background p-3">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="mt-2 truncate font-mono text-sm">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 grid gap-2">
            {apps.map(([name, status, hardware, proof]) => (
              <div
                key={name}
                className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border border-border bg-white px-3 py-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-mono">{name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {hardware}
                  </p>
                </div>
                <span className="bg-primary/18 px-2 py-1 font-mono text-[11px]">
                  {status}
                </span>
                <span className="text-xs text-muted-foreground">{proof}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="grid gap-px bg-border md:grid-cols-3">
        {[
          ['BYOH', 'register host'],
          ['AWS Nitro', 'nitro enclave support'],
          ['Google Cloud', 'confidential VM'],
        ].map(([label, value]) => (
          <div key={label} className="bg-[#070908] p-4 text-white">
            <p className="font-mono text-xs text-primary">{label}</p>
            <p className="mt-3 text-[20px] leading-none">{value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function TrustCenterMockup() {
  const nodes = [
    [
      'Gateway',
      'tls_endpoint',
      'verified',
      'left-[7%] top-[36%] border-[#aabbff]',
    ],
    [
      'App Code',
      'compose_hash',
      'linked',
      'left-[22%] top-[12%] border-[#aabbff]',
    ],
    [
      'OS Image',
      'kernel + rootfs',
      'measured',
      'left-[38%] top-[55%] border-[#aabbff]',
    ],
    ['KMS', 'app_key', 'sealed', 'left-[58%] top-[22%] border-[#c5ff2e]'],
    [
      'RTMR Logs',
      'event_log_0..3',
      'complete',
      'left-[72%] top-[50%] border-[#c5ff2e]',
    ],
  ]

  return (
    <div className="grid overflow-hidden border border-border bg-background lg:grid-cols-[0.72fr_1.28fr]">
      <div className="border-border border-b p-5 lg:border-r lg:border-b-0">
        <p className="font-mono text-[13px] text-muted-foreground">
          Trust Center
        </p>
        <h3 className="mt-4 text-[34px] leading-none">
          Inspectable proof graph.
        </h3>
        <p className="mt-5 text-[15px] leading-6 text-muted-foreground">
          Each evidence object is connected to the runtime story: source, image,
          event logs, hardware quote, KMS, gateway, and endpoint.
        </p>
        <div className="mt-8 border border-border bg-[#f7f8f3] p-4 font-mono text-sm">
          <p>selected proof</p>
          <p className="mt-4 text-[24px] leading-none">KMS app key</p>
          <div className="mt-5 grid gap-2 text-[12px] text-muted-foreground">
            <p>
              <span className="text-foreground">status</span> verified
            </p>
            <p>
              <span className="text-foreground">report</span>{' '}
              intel_attestation_report
            </p>
            <p>
              <span className="text-foreground">receipt</span> gateway_app_id
            </p>
          </div>
        </div>
        <a
          className="mt-5 inline-flex h-11 items-center gap-2 rounded-[4px] bg-[#070908] px-4 text-sm text-white"
          href={TRUST_CENTER}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open Trust Center <ExternalLink className="size-4" />
        </a>
      </div>
      <div className="relative min-h-[380px] overflow-hidden bg-[#fbfcf8] md:min-h-[460px]">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(17,20,18,.18)_1px,transparent_1px)] bg-[size:18px_18px]" />
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 900 520"
          aria-hidden="true"
        >
          <path
            d="M155 215 C260 160 360 160 510 238 S690 315 760 250"
            fill="none"
            stroke="rgba(17,20,18,.28)"
            strokeWidth="2"
            strokeDasharray="6 8"
          />
          <path
            d="M310 105 C330 210 330 300 390 330 S560 320 650 170"
            fill="none"
            stroke="rgba(17,20,18,.22)"
            strokeWidth="2"
            strokeDasharray="6 8"
          />
          <path
            d="M520 238 C610 215 650 245 735 310"
            fill="none"
            stroke="rgba(197,255,46,.85)"
            strokeWidth="3"
          />
        </svg>
        {nodes.map(([title, detail, status, position]) => (
          <div
            key={title}
            className={`absolute w-40 border-2 bg-white p-3 shadow-none ${position}`}
          >
            <p className="text-[16px] leading-tight">{title}</p>
            <p className="mt-3 font-mono text-[11px] text-muted-foreground">
              {detail}
            </p>
            <p className="mt-3 border-border border-t pt-2 font-mono text-[11px] text-emerald-700">
              {status}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
