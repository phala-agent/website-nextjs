import { Container, Cpu, ExternalLink, Github, Shield } from 'lucide-react'

import { GpuTeeIcon } from '@/components/icons/gpu-tee'
import { getRequestLocale, getSourceT } from '@/i18n/server'
import {
  AuditPdfWindow,
  PhalaCloudGpuMockup,
  PhalaCloudOverviewMockup,
} from './mockups'
import { PageContainer } from './shared'

const benefits = [
  {
    label: 'Zero friction onboarding',
    title: 'Bring Docker Compose as-is.',
    copy: 'dstack uses full-VM isolation, so teams can deploy an existing docker-compose.yaml without porting code into enclave-specific SDKs. Network traffic and disk state are encrypted by default.',
    visual: <PhalaCloudOverviewMockup />,
    Icon: Container,
  },
  {
    label: 'Hardware-rooted security',
    title: 'Private by hardware, verifiable by anyone.',
    copy: 'Intel TDX protects app memory from host operators. Reproducible OS images, workload identity, RTMR event logs, and attestation reports make the runtime state inspectable.',
    visual: <TrustCenterVisual />,
    Icon: Cpu,
    cta: { label: 'View Trust Center', href: 'https://trust.phala.com' },
  },
  {
    label: 'Trustless operations',
    title: 'Keys and upgrades follow policy.',
    copy: 'Per-app keys are derived inside TEEs and released only after attestation passes. Code governance rules prevent operators from swapping workloads or extracting secrets.',
    visual: <PolicyLifecycleVisual />,
    Icon: Shield,
  },
  {
    label: 'CPU and GPU TEEs',
    title: 'One runtime path for services and models.',
    copy: 'Run CPU services and NVIDIA Confidential Computing GPUs under the same trust model, including H100 and Blackwell-class private AI workloads.',
    visual: <PhalaCloudGpuMockup />,
    Icon: GpuTeeIcon,
  },
  {
    label: 'Open source stack',
    title: 'Open code, visible audit trail.',
    copy: 'dstack is an open-source Linux Foundation project with an audit surface developers can inspect: code, reproducible images, KMS behavior, gateway paths, and policy state.',
    visual: <AuditPdfWindow />,
    Icon: Github,
  },
]

export async function FeatureSection() {
  const translateSource = getSourceT(await getRequestLocale())

  return (
    <section className="border-border border-b bg-[#f7f8f3] py-12 md:py-16">
      <PageContainer>
        <div className="grid gap-6 lg:grid-cols-[0.4fr_1fr] lg:items-center">
          <h2 className="dstack-section-title max-w-3xl text-foreground">
            {translateSource('Why Dstack')}
          </h2>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            {translateSource(
              'dstack is the full developer stack around TEE hardware: Docker-native launch, reproducible runtime state, attested keys, gateway access, GPU support, and governance.',
            )}
          </p>
        </div>
        <div className="mt-8 grid gap-5">
          {benefits.map((benefit, index) => {
            const { Icon } = benefit
            const copy = (
              <div className="flex flex-col justify-between p-2 md:p-3">
                <div>
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[12px] text-muted-foreground">
                      0{index + 1}
                    </p>
                    <Icon className="size-5 text-foreground/55" />
                  </div>
                  <p className="mt-4 text-[14px] leading-none text-muted-foreground">
                    {translateSource(benefit.label)}
                  </p>
                  <h3 className="dstack-heading mt-3 max-w-sm text-[27px] leading-[1.04]">
                    {translateSource(benefit.title)}
                  </h3>
                  <p className="mt-4 max-w-sm text-[14px] leading-6 text-muted-foreground">
                    {translateSource(benefit.copy)}
                  </p>
                  {'cta' in benefit && benefit.cta ? (
                    <a
                      href={benefit.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex h-11 items-center gap-2 rounded-[4px] border border-border bg-card px-4 text-[14px] font-medium text-foreground transition hover:bg-muted"
                    >
                      {translateSource(benefit.cta.label)}
                      <ExternalLink className="size-4" />
                    </a>
                  ) : null}
                </div>
                <div className="mt-6 grid grid-cols-3 gap-px border border-border bg-border">
                  {['compose', 'proof', 'policy'].map((item) => (
                    <div
                      key={item}
                      className="bg-[#fbfcf8] px-3 py-3 font-mono text-[11px] text-muted-foreground"
                    >
                      {translateSource(item)}
                    </div>
                  ))}
                </div>
              </div>
            )
            const visual = (
              <div className="min-h-[300px] bg-[#070908] p-3 md:min-h-[380px] md:p-4">
                <div className="h-full min-h-[296px] overflow-hidden md:min-h-[328px]">
                  {benefit.visual}
                </div>
              </div>
            )
            const reversed = index % 2 === 1

            return (
              <article
                key={benefit.title}
                className={`grid gap-4 border border-border bg-background p-3 md:p-4 lg:items-stretch ${
                  reversed
                    ? 'lg:grid-cols-[0.66fr_0.34fr]'
                    : 'lg:grid-cols-[0.34fr_0.66fr]'
                }`}
              >
                {reversed ? (
                  <>
                    {visual}
                    {copy}
                  </>
                ) : (
                  <>
                    {copy}
                    {visual}
                  </>
                )}
              </article>
            )
          })}
        </div>
      </PageContainer>
    </section>
  )
}

function PolicyLifecycleVisual() {
  const nodes = [
    [['Instance', 'Registration'], 46, 46, 154, 70, 'normal'],
    [['Instance Reports', 'Policy'], 244, 46, 168, 70, 'normal'],
    [['Admin', 'Override?'], 470, 38, 160, 88, 'decision'],
    [['Admin Sets', 'Override'], 404, 170, 160, 72, 'normal'],
    [['Use Instance', 'Policy'], 656, 170, 160, 72, 'normal'],
    [['Enforce Effective', 'Policy'], 510, 286, 210, 78, 'active'],
    [['Policy', 'Change?'], 510, 408, 166, 80, 'decision'],
    [['Clear', 'Override'], 250, 408, 158, 72, 'normal'],
    [['New Instance', 'Policy'], 724, 408, 160, 72, 'normal'],
  ] as const

  const edges = [
    ['M200 81 H244', false],
    ['M412 81 H470', false],
    ['M525 126 L464 170', false],
    ['M590 126 L708 170', false],
    ['M484 242 L566 286', false],
    ['M736 242 L624 286', false],
    ['M615 364 V408', false],
    ['M510 449 H408 C342 449 342 348 510 330', true],
    ['M676 449 H724', true],
    ['M884 449 C910 400 850 326 720 326', true],
  ] as const

  const labels = [
    ['yes', 500, 154],
    ['no', 674, 154],
    ['admin clear', 340, 350],
    ['instance update', 676, 435],
    ['admin update', 782, 344],
  ] as const

  return (
    <div className="h-full min-h-[380px] border border-border bg-[#fbfcf8]">
      <div className="flex items-start justify-between gap-4 border-border border-b bg-white p-5">
        <div>
          <p className="font-mono text-[12px] text-muted-foreground">
            Policy lifecycle
          </p>
          <h3 className="dstack-heading mt-2 text-[30px] leading-none">
            Effective policy is enforced.
          </h3>
        </div>
        <span className="border border-primary bg-primary px-3 py-2 font-mono text-[11px]">
          governed
        </span>
      </div>
      <div className="relative min-h-[300px] overflow-hidden md:min-h-[380px]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(17,20,18,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.07)_1px,transparent_1px)] bg-[size:28px_28px]" />
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 920 520"
          aria-hidden="true"
        >
          <defs>
            <marker
              id="policy-arrow"
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="5"
              orient="auto"
            >
              <path d="M0 0 L10 5 L0 10 Z" fill="#111412" />
            </marker>
          </defs>
          {edges.map(([d, dashed], index) => (
            <g key={`${d}-${index}`}>
              <path
                d={d}
                fill="none"
                stroke={dashed ? '#7aaa00' : '#111412'}
                strokeWidth={dashed ? 3 : 2}
                strokeDasharray={dashed ? '7 7' : undefined}
                markerEnd="url(#policy-arrow)"
              />
            </g>
          ))}
          {labels.map(([label, x, y]) => (
            <g key={label}>
              <rect
                x={x - 6}
                y={y - 17}
                width={label.length * 8 + 12}
                height={23}
                fill="#fbfcf8"
                stroke="#d8d6cc"
              />
              <text
                x={x}
                y={y}
                className="fill-[#5c6059] font-mono text-[11px]"
              >
                {label}
              </text>
            </g>
          ))}
          {nodes.map(([titleLines, x, y, width, height, tone]) => (
            <PolicyNode
              key={titleLines.join(' ')}
              titleLines={titleLines}
              x={x}
              y={y}
              width={width}
              height={height}
              tone={tone}
            />
          ))}
        </svg>
      </div>
    </div>
  )
}

function PolicyNode({
  titleLines,
  x,
  y,
  width,
  height,
  tone,
}: {
  titleLines: readonly string[]
  x: number
  y: number
  width: number
  height: number
  tone: 'normal' | 'decision' | 'active'
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={tone === 'active' ? '#c5ff2e' : '#ffffff'}
        stroke={tone === 'decision' ? '#111412' : '#d8d6cc'}
        strokeWidth={tone === 'decision' ? 2 : 1}
      />
      <text x={x + 14} y={y + 25} className="fill-[#111412] text-[14px]">
        {titleLines.map((line, index) => (
          <tspan key={line} x={x + 14} dy={index === 0 ? 0 : 18}>
            {line}
          </tspan>
        ))}
      </text>
      <text
        x={x + 14}
        y={y + height - 16}
        className="fill-[#686b63] font-mono text-[10px]"
      >
        {tone === 'decision' ? 'decision' : 'policy state'}
      </text>
    </g>
  )
}

function TrustCenterVisual() {
  return (
    <div className="grid h-full min-h-[380px] border border-border bg-white lg:grid-cols-[0.42fr_0.58fr]">
      <div className="border-border border-b p-5 lg:border-r lg:border-b-0">
        <p className="font-mono text-[12px] text-muted-foreground">
          Trust Center
        </p>
        <h3 className="dstack-heading mt-3 text-[30px] leading-[1.04]">
          Inspectable proof graph.
        </h3>
        <p className="mt-4 text-[15px] leading-6 text-muted-foreground">
          Evidence objects connect the workload, source, image, event logs,
          hardware quote, KMS path, and gateway endpoint.
        </p>
        <div className="mt-6 border border-border bg-[#f7f8f3] p-4 font-mono text-[12px]">
          <p className="text-muted-foreground">selected proof</p>
          <p className="mt-3 text-[20px] text-foreground">
            Gateway attestation
          </p>
          <div className="mt-4 grid gap-2 text-muted-foreground">
            <p>status verified</p>
            <p>report intel_quote</p>
            <p>receipt gateway_app_id</p>
          </div>
        </div>
      </div>
      <div className="relative min-h-[300px] overflow-hidden bg-[#fbfcf8] md:min-h-[380px]">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(17,20,18,.2)_1px,transparent_1px)] bg-[size:18px_18px]" />
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 560 420"
          aria-hidden="true"
        >
          <path
            d="M95 210 C180 120 265 122 340 205 S440 260 492 185"
            fill="none"
            stroke="rgba(17,20,18,.3)"
            strokeWidth="2"
            strokeDasharray="6 8"
          />
          <path
            d="M148 84 C200 158 200 260 274 300 S412 290 450 110"
            fill="none"
            stroke="rgba(17,20,18,.22)"
            strokeWidth="2"
            strokeDasharray="6 8"
          />
          <path
            d="M286 202 C340 190 402 208 456 256"
            fill="none"
            stroke="rgba(197,255,46,.9)"
            strokeWidth="4"
          />
        </svg>
        {[
          ['Gateway', 'tls_endpoint', 'left-[7%] top-[42%] border-[#aabbff]'],
          ['Code', 'compose_hash', 'left-[22%] top-[14%] border-[#aabbff]'],
          ['OS Image', 'rtmr0..3', 'left-[40%] top-[55%] border-[#aabbff]'],
          ['KMS', 'app_key', 'left-[60%] top-[20%] border-[#c5ff2e]'],
          ['Logs', 'event_log', 'left-[72%] top-[52%] border-[#c5ff2e]'],
        ].map(([title, detail, position]) => (
          <div
            key={title}
            className={`absolute w-32 border-2 bg-white p-3 ${position}`}
          >
            <p className="text-[15px] leading-none">{title}</p>
            <p className="mt-3 font-mono text-[10px] text-muted-foreground">
              {detail}
            </p>
            <p className="mt-3 border-border border-t pt-2 font-mono text-[10px] text-emerald-700">
              linked
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
