import type { ReactNode } from 'react'

type Status = 'running' | 'idle' | 'verified'

function MockupShell({
  title,
  subtitle,
  children,
  stats,
}: {
  title: string
  subtitle: string
  children: ReactNode
  stats?: Array<[string, string]>
}) {
  return (
    <div className="w-full border border-border bg-white">
      <div className="flex flex-wrap items-start justify-between gap-5 border-border border-b bg-[#f7f8f3] p-5">
        <div>
          <h3 className="dstack-heading text-[30px] leading-[1.04]">{title}</h3>
          <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
            {subtitle}
          </p>
        </div>
        {stats ? (
          <div className="flex gap-8">
            {stats.map(([label, value]) => (
              <div key={label}>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {label}
                </p>
                <p className="dstack-heading mt-1 text-[26px] leading-none">
                  {value}
                </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
      {children}
    </div>
  )
}

function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex h-6 items-center border px-2 font-mono text-[11px] ${
        status === 'idle'
          ? 'border-border bg-white text-muted-foreground'
          : 'border-primary bg-primary text-primary-foreground'
      }`}
    >
      {status}
    </span>
  )
}

export function PhalaCloudOverviewMockup({
  compact = false,
}: {
  compact?: boolean
}) {
  const rows: Array<[string, string, string, Status]> = [
    ['prod-inference-01', 'H100 80GB', 'Verified', 'running'],
    ['ml-training-04', 'H200 141GB', 'Verified', 'running'],
    ['data-pipeline-x', 'Intel TDX 32vCPU', 'Verified', 'running'],
    ['ai-agent-m2', 'AMD SEV-SNP 16vCPU', 'Host support', 'running'],
    ['gcp-api-09', 'GCP TDX + TPM', 'Verified', 'idle'],
  ]

  return (
    <MockupShell
      title="Confidential computing for AI"
      subtitle="Hardware-backed TEEs with cryptographic verification"
      stats={[
        ['Active', '42'],
        ['Verified', '98.7%'],
      ]}
    >
      <div className={compact ? 'p-4' : 'p-6'}>
        <div className="border border-border">
          <div className="grid grid-cols-[2fr_1.4fr_1fr_1fr] gap-4 border-border border-b bg-[#f7f8f3] px-4 py-3 font-mono text-[11px] text-muted-foreground">
            <span>Instance</span>
            <span>Type</span>
            <span>TEE</span>
            <span>Status</span>
          </div>
          {rows.map(([name, type, tee, status]) => (
            <div
              key={name}
              className="grid grid-cols-[2fr_1.4fr_1fr_1fr] items-center gap-4 border-border/60 border-b px-4 py-3 last:border-b-0 hover:bg-[#f7f8f3]"
            >
              <span className="truncate text-[14px]">{name}</span>
              <span className="truncate font-mono text-[13px] text-muted-foreground">
                {type}
              </span>
              <span className="text-[14px]">{tee}</span>
              <StatusBadge status={status} />
            </div>
          ))}
        </div>
      </div>
    </MockupShell>
  )
}

export function PhalaCloudProfessionalMockup() {
  const rows = [
    ['prod-tee-01', 'H100 80GB', 'US-West-2', '347', '2 min'],
    ['staging-vm-04', 'Intel TDX 16vCPU', 'EU-Central-1', '218', '8 min'],
    ['ai-agent-m2', 'AMD SEV-SNP 8vCPU', 'BYOH', '156', '12 min'],
    ['nitro-signer-3', 'AWS Nitro NSM', 'US-East-1', '142', '15 min'],
  ]

  const chart = [
    ['prod', 86, 14, 5],
    ['stage', 64, 17, 7],
    ['agent', 52, 22, 8],
    ['gpu', 48, 18, 9],
    ['data', 36, 14, 4],
    ['train', 34, 12, 3],
    ['dev', 26, 8, 2],
    ['edge', 18, 5, 1],
  ]

  return (
    <div className="w-full overflow-hidden border border-[#d8d6cc] bg-white shadow-none">
      <div className="flex h-9 items-center gap-2 border-[#d8d6cc] border-b bg-[#f7f8f3] px-3">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="size-2.5 rounded-full bg-[#28ca42]" />
        <div className="mx-auto flex h-5 min-w-[190px] items-center justify-center border border-[#d8d6cc] bg-white px-4 font-mono text-[10px] text-[#5c6059]">
          operator.dstack.org
        </div>
      </div>

      <div className="grid min-h-[460px] grid-cols-[148px_minmax(0,1fr)] bg-white">
        <aside className="border-[#d8d6cc] border-r bg-[#fbfcf8]">
          <div className="flex items-center gap-2 border-[#d8d6cc] border-b px-3 py-3">
            <span className="grid size-7 place-items-center bg-primary font-mono text-[13px] font-bold text-black">
              P
            </span>
            <span className="text-[13px]">dstack operator</span>
          </div>
          <div className="space-y-4 px-2 py-3">
            <MockNav active count="12" label="Instances" />
            <MockNav label="Analytics" />
            <MockNav label="Attestations" />
            <div>
              <p className="px-3 py-2 font-mono text-[10px] uppercase tracking-[.08em] text-[#8b8b84]">
                Manage
              </p>
              <MockNav label="Billing" />
              <MockNav label="Settings" />
            </div>
          </div>
        </aside>

        <main className="min-w-0 bg-[#fbfcf8]">
          <div className="flex items-center justify-between border-[#d8d6cc] border-b bg-white px-4 py-3">
            <div>
              <h3 className="dstack-heading text-[22px] leading-none">
                Instances
              </h3>
              <p className="mt-1 text-[12px] text-[#686b63]">
                Confidential workloads
              </p>
            </div>
            <button
              type="button"
              className="h-8 border border-primary bg-primary px-3 text-[12px] text-black"
            >
              New
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 border-[#d8d6cc] border-b bg-white px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <div className="h-8 w-[210px] border border-[#d8d6cc] bg-white px-3 py-2 font-mono text-[10px] text-[#8b8b84]">
                Search instances...
              </div>
              <button
                type="button"
                className="h-8 border border-[#d8d6cc] bg-white px-3 text-[12px]"
              >
                All instances
              </button>
              <button
                type="button"
                className="h-8 border border-[#d8d6cc] bg-white px-3 text-[12px]"
              >
                10 rows
              </button>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="size-8 border border-[#d8d6cc] bg-white font-mono text-[12px]"
              >
                EX
              </button>
              <button
                type="button"
                className="size-8 border border-[#d8d6cc] bg-white font-mono text-[12px]"
              >
                CL
              </button>
            </div>
          </div>

          <div className="space-y-3 p-4">
            <div className="border border-[#d8d6cc] bg-white p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[15px]">Sessions by instance</p>
                <div className="flex gap-3 font-mono text-[10px] text-[#686b63]">
                  <span className="before:mr-1 before:inline-block before:size-2 before:bg-[#28ca42]">
                    complete
                  </span>
                  <span className="before:mr-1 before:inline-block before:size-2 before:bg-[#aabbff]">
                    active
                  </span>
                  <span className="before:mr-1 before:inline-block before:size-2 before:bg-[#ff5f57]">
                    error
                  </span>
                </div>
              </div>
              <svg
                viewBox="0 0 560 102"
                className="h-[102px] w-full"
                role="img"
                aria-label="Sessions by instance chart"
              >
                {chart.map(([label, complete, active, error], index) => {
                  const total =
                    Number(complete) + Number(active) + Number(error)
                  const max = 115
                  const barHeight = Math.max(18, (total / max) * 74)
                  const completeHeight = (Number(complete) / total) * barHeight
                  const activeHeight = (Number(active) / total) * barHeight
                  const errorHeight = (Number(error) / total) * barHeight
                  const x = 30 + index * 64
                  const base = 84
                  const y = base - barHeight

                  return (
                    <g key={label}>
                      <rect
                        x={x}
                        y={y}
                        width="30"
                        height={barHeight}
                        fill="#d8d6cc"
                      />
                      <rect
                        x={x}
                        y={base - completeHeight}
                        width="30"
                        height={completeHeight}
                        fill="#28ca42"
                      />
                      <rect
                        x={x}
                        y={base - completeHeight - activeHeight}
                        width="30"
                        height={activeHeight}
                        fill="#aabbff"
                      />
                      <rect
                        x={x}
                        y={base - completeHeight - activeHeight - errorHeight}
                        width="30"
                        height={errorHeight}
                        fill="#ff5f57"
                      />
                      <text
                        x={x + 15}
                        y="99"
                        textAnchor="middle"
                        className="fill-[#5c6059] font-mono text-[9px]"
                      >
                        {label}
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>

            <div className="overflow-hidden border border-[#d8d6cc] bg-white">
              <div className="grid grid-cols-[1.45fr_1fr_1fr_.7fr_.8fr_.7fr] bg-[#f7f8f3] px-3 py-2 font-mono text-[9px] uppercase tracking-[.04em] text-[#5c6059]">
                <span>Name</span>
                <span>Type</span>
                <span>Region</span>
                <span>Sessions</span>
                <span>Last used</span>
                <span>Status</span>
              </div>
              {rows.map(([name, type, region, sessions, last]) => (
                <div
                  key={name}
                  className="grid grid-cols-[1.45fr_1fr_1fr_.7fr_.8fr_.7fr] items-center border-[#f7f8f3] border-t px-3 py-2 text-[11px]"
                >
                  <strong className="truncate font-normal">{name}</strong>
                  <span className="truncate font-mono text-[11px] text-[#5c6059]">
                    {type}
                  </span>
                  <span className="truncate text-[#5c6059]">{region}</span>
                  <span className="font-mono">{sessions}</span>
                  <span className="text-[#5c6059]">{last}</span>
                  <span className="w-fit bg-[#edffad] px-2 py-1 font-mono text-[10px]">
                    Active
                  </span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

function MockNav({
  label,
  active = false,
  count,
}: {
  label: string
  active?: boolean
  count?: string
}) {
  return (
    <div
      className={`flex items-center justify-between gap-2 px-3 py-1.5 text-[12px] ${
        active ? 'bg-[#d8d6cc]' : 'text-[#5c6059]'
      }`}
    >
      <span>{label}</span>
      {count ? (
        <span className="bg-[#d8d6cc] px-1.5 font-mono text-[10px]">
          {count}
        </span>
      ) : null}
    </div>
  )
}

export function PhalaCloudAttestationsMockup() {
  const rows = [
    ['agent-api', 'tdx-cpu', '0x8f3a...21c9', 'verified'],
    ['llm-worker', 'h200-tee', '0x13ad...90ff', 'verified'],
    ['gateway', 'ra-https', '0x772c...db84', 'verified'],
    ['staging-vm-09', 'intel-tdx', '0xa429...10cc', 'pending'],
  ]

  return (
    <MockupShell
      title="Attestations"
      subtitle="Every workload reports hardware, image, and runtime state."
      stats={[
        ['Complete', '128'],
        ['Pending', '1'],
      ]}
    >
      <div className="border-border border-b bg-white px-6 py-4">
        <div className="flex flex-wrap gap-2">
          {['All', 'Verified', 'CPU TEE', 'GPU TEE', 'RA-HTTPS'].map(
            (item, index) => (
              <span
                key={item}
                className={`border px-3 py-2 text-[13px] ${
                  index === 1
                    ? 'border-primary bg-primary'
                    : 'border-border bg-white'
                }`}
              >
                {item}
              </span>
            ),
          )}
        </div>
      </div>
      <div className="p-6">
        <div className="border border-border">
          {rows.map(([name, tee, hash, status]) => (
            <div
              key={name}
              className="grid grid-cols-[1.5fr_1fr_1fr_auto] items-center gap-4 border-border border-b px-4 py-3 last:border-b-0"
            >
              <span className="font-mono text-[13px]">{name}</span>
              <span className="text-[14px] text-muted-foreground">{tee}</span>
              <span className="font-mono text-[12px] text-muted-foreground">
                {hash}
              </span>
              <StatusBadge
                status={status === 'pending' ? 'idle' : 'verified'}
              />
            </div>
          ))}
        </div>
      </div>
    </MockupShell>
  )
}

export function PhalaCloudGpuMockup() {
  const cards = [
    ['NVIDIA H100', 'from $2.38/hr', '80GB', 'TEE ready'],
    ['NVIDIA H200', 'from $3.20/hr', '141GB', 'verified'],
    ['NVIDIA B200', 'from $5.60/hr', '180GB', 'Blackwell CC'],
  ]

  return (
    <MockupShell
      title="GPU Marketplace"
      subtitle="Reserve confidential GPUs and keep the proof path intact."
    >
      <div className="p-6">
        <div className="mb-4 flex flex-wrap gap-2">
          {['H100', 'H200', 'B200', 'Available now'].map((filter, index) => (
            <span
              key={filter}
              className={`border px-3 py-2 text-[13px] ${index === 3 ? 'bg-primary' : 'bg-white'}`}
            >
              {filter}
            </span>
          ))}
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {cards.map(([name, price, memory, badge]) => (
            <div key={name} className="border border-border bg-white p-3">
              <div className="flex justify-between gap-3 border-border border-b pb-3">
                <div>
                  <p className="text-[17px] leading-[1.05]">{name}</p>
                  <p className="mt-2 font-mono text-[12px] text-muted-foreground">
                    NVIDIA CC
                  </p>
                </div>
                <p className="dstack-heading text-[20px] leading-none">
                  {price}
                </p>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-[12px]">
                <span className="text-muted-foreground">memory</span>
                <span className="font-mono">{memory}</span>
                <span className="text-muted-foreground">region</span>
                <span className="font-mono">us-east</span>
              </div>
              <p className="mt-4 inline-flex border border-primary bg-primary px-2 py-1 font-mono text-[10px]">
                {badge}
              </p>
            </div>
          ))}
        </div>
      </div>
    </MockupShell>
  )
}

export function PhalaCloudAgentsMockup() {
  const cards = [
    ['customer-support', 'GPT-4 Turbo', '1,247', '1.2s'],
    ['data-analyst', 'Claude Sonnet', '326', '2.4s'],
    ['trading-agent', 'Llama 70B', '84', '0.9s'],
  ]

  return (
    <MockupShell
      title="AI Agents"
      subtitle="Confidential agents running in TEE."
    >
      <div className="grid gap-4 p-6 md:grid-cols-3">
        {cards.map(([name, model, sessions, latency]) => (
          <div key={name} className="border border-border bg-white p-4">
            <div className="flex items-start justify-between gap-4 border-border border-b pb-4">
              <div>
                <p className="text-[18px] leading-none">{name}</p>
                <p className="mt-2 text-[13px] text-muted-foreground">
                  {model}
                </p>
              </div>
              <StatusBadge status="running" />
            </div>
            <p className="mt-4 text-[14px] leading-5 text-muted-foreground">
              Runs tool calls with encrypted memory and verifiable runtime
              status.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 border-border border-t pt-4">
              <div>
                <p className="font-mono text-[11px] text-muted-foreground">
                  sessions
                </p>
                <p className="dstack-heading mt-1 text-[24px]">{sessions}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-muted-foreground">
                  avg response
                </p>
                <p className="dstack-heading mt-1 text-[24px]">{latency}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </MockupShell>
  )
}

export function AuditPdfWindow() {
  const artifacts = [
    ['source', 'Dstack-TEE/dstack', 'public'],
    ['runtime', 'reproducible image state', 'pinned'],
    ['kms', 'attestation-gated key release', 'reviewed'],
    ['gateway', 'RA-TLS endpoint proof', 'bound'],
    ['policy', 'authorization state', 'tracked'],
  ] as const

  return (
    <div className="h-full min-h-[380px] border border-border bg-white md:min-h-[420px]">
      <div className="flex items-center justify-between border-border border-b bg-[#f7f8f3] px-5 py-4">
        <div>
          <p className="font-mono text-[12px] text-muted-foreground">
            audit surface
          </p>
          <p className="mt-1 text-[20px] leading-none">
            dstack security review
          </p>
        </div>
        <span className="border border-primary bg-primary px-3 py-2 font-mono text-[12px]">
          public
        </span>
      </div>
      <div className="grid min-h-[320px] gap-px bg-border md:grid-cols-[0.9fr_1.1fr]">
        <div className="bg-white p-5">
          <p className="font-mono text-[12px] text-muted-foreground">
            review packet
          </p>
          <h3 className="dstack-heading mt-5 max-w-sm text-[32px] leading-[1.02]">
            Public artifacts, not a black box.
          </h3>
          <p className="mt-5 max-w-sm text-[15px] leading-6 text-muted-foreground">
            Source, design docs, image state, KMS behavior, gateway paths, and
            policy state stay inspectable around the running workload.
          </p>
          <a
            href="/dstack/dstack-audit.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex h-10 items-center border border-border bg-[#fbfcf8] px-3 font-mono text-[12px]"
          >
            full audit report
          </a>
        </div>
        <div className="bg-[#fbfcf8] p-5">
          <div className="grid gap-2">
            {artifacts.map(([label, detail, status]) => (
              <div
                key={label}
                className="grid grid-cols-[96px_minmax(0,1fr)_auto] items-center gap-3 border border-border bg-white px-3 py-3"
              >
                <p className="font-mono text-[11px] text-muted-foreground">
                  {label}
                </p>
                <p className="min-w-0 truncate text-[14px]">{detail}</p>
                <p className="border border-primary/70 bg-primary/35 px-2 py-1 font-mono text-[10px]">
                  {status}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-4 border border-border bg-white p-4">
            <p className="font-mono text-[11px] text-muted-foreground">
              trust boundary
            </p>
            <div className="mt-4 grid grid-cols-3 gap-px bg-border">
              {['operator', 'runtime', 'user'].map((item) => (
                <div key={item} className="bg-[#f7f8f3] p-3 text-center">
                  <p className="font-mono text-[11px]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
