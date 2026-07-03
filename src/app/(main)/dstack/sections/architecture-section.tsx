import {
  ArrowRight,
  FileCheck2,
  Hexagon,
  type LucideIcon,
  Server,
  Users,
} from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'

import { ComposeHashIcon } from '@/components/icons/compose-hash'
import { CvmIcon } from '@/components/icons/cvm'
import { GatewayIcon } from '@/components/icons/gateway'
import { KmsIcon } from '@/components/icons/kms'
import { RaTlsIcon } from '@/components/icons/ra-tls'
import { getRequestLocale, getSourceT } from '@/i18n/server'
import { DESIGN_DOCS } from './data'
import { PageContainer } from './shared'

const guarantees = [
  {
    title: 'Code Integrity',
    tone: 'bg-primary text-[#070908]',
    Icon: FileCheck2,
  },
  {
    title: 'Data Confidentiality',
    tone: 'bg-[#101310] text-white',
    Icon: CvmIcon,
  },
  {
    title: 'Workload Identity',
    tone: 'bg-[#d5dbf8] text-[#101310]',
    Icon: ComposeHashIcon,
  },
] as const

type StepIcon = LucideIcon | React.ComponentType<{ className?: string }>

const steps: ReadonlyArray<readonly [string, string, StepIcon]> = [
  [
    'External users',
    'HTTPS traffic enters through the gateway boundary.',
    Users,
  ],
  [
    'Gateway CVM',
    'dstack-gateway terminates public access and routes over WireGuard.',
    GatewayIcon,
  ],
  [
    'VMM',
    'dstack-vmm creates and manages application CVMs on the host.',
    Server,
  ],
  [
    'Application CVM',
    'Guest Agent exposes the dstack API to workloads.',
    CvmIcon,
  ],
  [
    'KMS CVM',
    'dstack-kms verifies attestation before releasing secrets.',
    KmsIcon,
  ],
  [
    'Blockchain policy',
    'DstackKms and DstackApp contracts define authorization state.',
    Hexagon,
  ],
  [
    'Trust path',
    'RA-TLS, compose hash, and key requests bind runtime state to access.',
    RaTlsIcon,
  ],
] as const

export async function ArchitectureSection() {
  const locale = await getRequestLocale()
  const translateSource = getSourceT(locale)

  return (
    <section className="border-border border-b bg-[#fbfcf8] py-14 md:py-20">
      <PageContainer>
        <div className="grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] lg:grid-cols-[1.35fr_repeat(3,minmax(0,.72fr))]">
          <div className="bg-white p-5 md:p-6 lg:min-h-44">
            <p className="font-mono text-[11px] uppercase tracking-[.06em] text-muted-foreground">
              {translateSource('Runtime path')}
            </p>
            <h2 className="dstack-heading mt-5 max-w-xl text-[34px] leading-[.98] text-foreground md:text-[44px]">
              {translateSource('Architecture guarantees')}
            </h2>
            <p className="mt-5 max-w-2xl text-[19px] leading-[1.2] text-[#101310]">
              {translateSource(
                'dstack turns TEE hardware and cloud attestation evidence into a verifiable runtime path before peers, keys, or traffic are trusted.',
              )}
            </p>
          </div>
          {guarantees.map((item, index) => {
            const { Icon } = item
            return (
              <div
                key={item.title}
                className={`${item.tone} flex min-h-44 flex-col justify-between p-5 md:p-6`}
              >
                <div className="flex items-start justify-between">
                  <p className="font-mono text-[12px] opacity-70">
                    0{index + 1}
                  </p>
                  <Icon className="size-6 opacity-80" />
                </div>
                <h3 className="dstack-heading text-[28px] leading-[1.02]">
                  {translateSource(item.title)}
                </h3>
              </div>
            )
          })}
        </div>

        <div className="mt-8 border border-[#d8d6cc] bg-white p-3 shadow-none md:p-5">
          <DstackArchitectureDiagram />
          <div className="mt-4 grid gap-px border border-[#d8d6cc] bg-[#d8d6cc] sm:grid-cols-2 lg:grid-cols-7">
            {steps.map(([title, copy, Icon], index) => (
              <div
                key={title}
                className="dstack-arch-card bg-[#fbfcf8] p-4"
                style={{ '--arch-delay': `${index * 1.35}s` } as CSSProperties}
              >
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] text-[#686b63]">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <Icon className="size-4 text-[#686b63]" />
                </div>
                <p className="mt-3 text-[16px] leading-tight text-[#101310]">
                  {translateSource(title)}
                </p>
                <p className="mt-3 text-[13px] leading-5 text-[#686b63]">
                  {translateSource(copy)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <a
          className="group mt-4 inline-flex h-11 items-center gap-2 rounded-[4px] bg-primary px-4 text-[15px] text-primary-foreground"
          href={DESIGN_DOCS}
          target="_blank"
          rel="noopener noreferrer"
        >
          {translateSource('Read design docs')}
          <ArrowRight className="size-4 transition group-hover:translate-x-1" />
        </a>
      </PageContainer>
    </section>
  )
}

function DstackArchitectureDiagram() {
  return (
    <div className="relative overflow-hidden border border-[#d8d6cc] bg-[#f7f8f3]">
      <style>{`
        .dstack-arch-node,
        .dstack-arch-edge,
        .dstack-arch-card {
          animation: dstackArchPulse 9.45s infinite;
          animation-delay: var(--arch-delay);
        }
        .dstack-arch-edge {
          animation-name: dstackArchEdgePulse;
        }
        @keyframes dstackArchPulse {
          0%, 15% { filter: drop-shadow(0 0 16px rgba(197,255,46,.55)); opacity: 1; }
          16%, 100% { filter: none; opacity: .82; }
        }
        @keyframes dstackArchEdgePulse {
          0%, 15% { opacity: 1; stroke-width: 5px; }
          16%, 100% { opacity: .58; stroke-width: 3px; }
        }
      `}</style>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(17,20,18,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.07)_1px,transparent_1px)] bg-[size:34px_34px]" />
      <svg
        className="relative block aspect-[16/8.15] h-auto w-full"
        viewBox="0 40 1440 700"
        role="img"
        aria-label="dstack architecture diagram based on dstack_overview.mmd"
      >
        <defs>
          <marker
            id="arch-arrow-green"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="5"
            orient="auto"
          >
            <path d="M0 0 L10 5 L0 10 Z" fill="#7aaa00" />
          </marker>
          <marker
            id="arch-arrow-blue"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="5"
            orient="auto"
          >
            <path d="M0 0 L10 5 L0 10 Z" fill="#6b80cc" />
          </marker>
        </defs>

        <rect
          x="286"
          y="72"
          width="870"
          height="600"
          fill="rgba(255,255,255,.66)"
          stroke="#d8d6cc"
          strokeDasharray="10 9"
        />
        <text x="320" y="114" className="fill-[#5c6059] font-mono text-[15px]">
          Bare Metal Host
        </text>

        <ArchNode
          step={0}
          x={54}
          y={318}
          width={190}
          height={126}
          title="External Users"
          lines={['browser', 'API client', 'agent']}
          tone="white"
        />

        <ArchGroup
          x={346}
          y={126}
          width={238}
          height={158}
          label="Gateway CVM"
          step={1}
        >
          <ArchNode
            x={371}
            y={165}
            width={188}
            height={92}
            title="dstack-gateway"
            lines={['Gateway Service', 'port 9202']}
            tone="dark"
          />
        </ArchGroup>

        <ArchNode
          step={2}
          x={654}
          y={156}
          width={214}
          height={118}
          title="dstack-vmm"
          lines={['Host Service', 'port 9080', 'create / manage']}
          tone="white"
        />

        <ArchGroup
          x={364}
          y={394}
          width={318}
          height={218}
          label="Application CVM"
          step={3}
        >
          <ArchNode
            x={390}
            y={434}
            width={266}
            height={50}
            title="Guest Agent"
            lines={['DstackGuestRpc']}
            tone="green"
            small
          />
          <ArchNode
            x={390}
            y={502}
            width={266}
            height={48}
            title="Unix Socket"
            lines={['/var/run/dstack.sock']}
            tone="white"
            small
          />
          <ArchNode
            x={390}
            y={568}
            width={266}
            height={50}
            title="App Container"
            lines={['Your application']}
            tone="dark"
            small
          />
        </ArchGroup>

        <ArchGroup
          x={770}
          y={382}
          width={260}
          height={168}
          label="KMS CVM"
          step={4}
        >
          <ArchNode
            x={800}
            y={424}
            width={200}
            height={92}
            title="dstack-kms"
            lines={['KMS Service', 'port 9201']}
            tone="white"
          />
        </ArchGroup>

        <ArchNode
          step={5}
          x={1200}
          y={386}
          width={188}
          height={120}
          title="Ethereum Blockchain"
          lines={['DstackKms', 'DstackApp', 'Contracts']}
          tone="white"
        />

        <ArchEdge
          step={0}
          d="M244 381 H346"
          label="HTTPS"
          labelX={276}
          labelY={358}
          color="green"
        />
        <ArchEdge
          step={1}
          d="M466 284 V394"
          label="WireGuard VPN"
          labelX={484}
          labelY={346}
          color="green"
        />
        <ArchEdge
          step={2}
          d="M760 274 C730 336 684 358 660 394"
          label="Create / Manage"
          labelX={718}
          labelY={344}
          color="blue"
        />
        <ArchEdge
          step={2}
          d="M806 274 V382"
          label="Boot Authorization"
          labelX={824}
          labelY={336}
          color="blue"
        />
        <ArchEdge
          step={3}
          d="M656 460 H800"
          label="Key Request"
          labelX={688}
          labelY={438}
          color="green"
        />
        <ArchEdge
          step={6}
          d="M560 246 C646 314 720 354 812 424"
          label="RA-TLS"
          labelX={650}
          labelY={294}
          color="blue"
          dashed
        />
        <ArchEdge
          step={5}
          d="M1000 470 H1200"
          label="Authorization Query"
          labelX={1038}
          labelY={444}
          color="green"
        />
        <ArchEdge
          step={3}
          d="M523 484 V502"
          label=""
          labelX={0}
          labelY={0}
          color="blue"
        />
        <ArchEdge
          step={3}
          d="M523 550 V568"
          label=""
          labelX={0}
          labelY={0}
          color="blue"
        />

        <text x="320" y="722" className="fill-[#5c6059] font-mono text-[13px]">
          Source: External Users → Gateway → VMM → App CVM / KMS CVM →
          Blockchain, from dstack_overview.mmd.
        </text>
      </svg>
    </div>
  )
}

function ArchGroup({
  x,
  y,
  width,
  height,
  label,
  step,
  children,
}: {
  x: number
  y: number
  width: number
  height: number
  label: string
  step: number
  children: ReactNode
}) {
  return (
    <g
      className="dstack-arch-node"
      style={{ '--arch-delay': `${step * 1.35}s` } as CSSProperties}
    >
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill="#ffffff"
        stroke="#8b8b84"
        strokeDasharray="7 7"
      />
      <text
        x={x + 18}
        y={y + 28}
        className="fill-[#5c6059] font-mono text-[13px]"
      >
        {label}
      </text>
      {children}
    </g>
  )
}

function ArchNode({
  x,
  y,
  width,
  height,
  title,
  lines,
  tone,
  step,
  small = false,
}: {
  x: number
  y: number
  width: number
  height: number
  title: string
  lines: string[]
  tone: 'white' | 'dark' | 'green'
  step?: number
  small?: boolean
}) {
  const fill =
    tone === 'dark' ? '#090b0a' : tone === 'green' ? '#c5ff2e' : '#ffffff'
  const stroke = tone === 'dark' ? '#090b0a' : '#d8d6cc'
  const titleFill = tone === 'dark' ? '#ffffff' : '#101310'
  const lineFill = tone === 'dark' ? 'rgba(255,255,255,.66)' : '#5c6059'
  const content = (
    <>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={fill}
        stroke={stroke}
      />
      <text
        x={x + 18}
        y={y + (small ? 24 : 34)}
        fill={titleFill}
        className={`${small ? 'text-[14px]' : 'text-[17px]'}`}
      >
        {title}
      </text>
      {lines.map((line, index) => (
        <text
          key={line}
          x={x + 18}
          y={y + (small ? 44 : 64) + index * 20}
          fill={lineFill}
          className="font-mono text-[12px]"
        >
          {line}
        </text>
      ))}
    </>
  )

  if (step === undefined) return <g>{content}</g>

  return (
    <g
      className="dstack-arch-node"
      style={{ '--arch-delay': `${step * 1.35}s` } as CSSProperties}
    >
      {content}
    </g>
  )
}

function ArchEdge({
  d,
  label,
  labelX,
  labelY,
  color,
  step,
  dashed = false,
}: {
  d: string
  label: string
  labelX: number
  labelY: number
  color: 'green' | 'blue'
  step: number
  dashed?: boolean
}) {
  const stroke = color === 'green' ? '#7aaa00' : '#6b80cc'
  return (
    <g
      className="dstack-arch-edge"
      style={{ '--arch-delay': `${step * 1.35}s` } as CSSProperties}
    >
      <path
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={3}
        strokeDasharray={dashed ? '9 8' : undefined}
        markerEnd={
          color === 'green' ? 'url(#arch-arrow-green)' : 'url(#arch-arrow-blue)'
        }
      />
      {label ? (
        <text
          x={labelX}
          y={labelY}
          fill={stroke}
          className="font-mono text-[13px] font-semibold"
        >
          {label}
        </text>
      ) : null}
    </g>
  )
}
