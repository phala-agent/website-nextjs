import { Check, Container, Github, type LucideIcon, Minus } from 'lucide-react'

import { AttestationReportIcon } from '@/components/icons/attestation-report'
import { GpuTeeIcon } from '@/components/icons/gpu-tee'
import { KmsIcon } from '@/components/icons/kms'
import { PageContainer } from './shared'

// One glyph per column header. Mixed source: lucide direct (Container, Github)
// and our custom domain compositions (GpuTeeIcon, KmsIcon, AttestationReportIcon).
const COLUMN_ICONS: Record<
  string,
  LucideIcon | React.ComponentType<{ className?: string }>
> = {
  'Container native': Container,
  'GPU TEE': GpuTeeIcon,
  'Key management': KmsIcon,
  'Attestation tooling': AttestationReportIcon,
  'Open source': Github,
}

const rows = [
  {
    approach: 'dstack',
    cells: ['yes', 'yes', 'yes', 'yes', 'yes'],
    note: 'Repo, runtime, and policy',
    highlighted: true,
  },
  {
    approach: 'Direct AWS Nitro',
    cells: ['no', 'no', 'manual', 'manual', 'no'],
    note: 'Hardware primitive',
  },
  {
    approach: 'Direct Azure CVMs',
    cells: ['no', 'preview', 'manual', 'manual', 'no'],
    note: 'Cloud platform primitive',
  },
  {
    approach: 'Direct GCP Confidential VMs',
    cells: ['no', 'no', 'manual', 'manual', 'no'],
    note: 'Cloud platform primitive',
  },
] as const

const columns = [
  'Container native',
  'GPU TEE',
  'Key management',
  'Attestation tooling',
  'Open source',
] as const

export function ComparisonSection() {
  return (
    <section className="border-border border-b bg-[#070908] py-16 text-white md:py-20">
      <PageContainer>
        <div className="grid gap-8 lg:grid-cols-[0.34fr_0.66fr] lg:items-start">
          <div>
            <p className="mb-4 text-[13px] text-white/55">Comparison</p>
            <h2 className="dstack-section-title max-w-lg text-white">
              Hardware is only the starting point.
            </h2>
            <p className="mt-6 max-w-sm text-[16px] leading-7 text-white/65">
              Cloud providers expose the Confidential Computing primitive.
              dstack adds the OS image, attestation flow, app keys, TLS, and
              upgrade policy around it.
            </p>
          </div>

          <div className="border border-white/12 bg-[#101310] p-3 shadow-none">
            <div className="grid gap-3 sm:hidden">
              {rows.map((row) => (
                <div
                  key={row.approach}
                  className={`border border-[#d8d6cc] ${
                    'highlighted' in row && row.highlighted
                      ? 'bg-primary/35 text-[#101310]'
                      : 'bg-[#fbfcf8] text-[#101310]'
                  }`}
                >
                  <div className="border-[#d8d6cc] border-b bg-white/70 px-4 py-4">
                    <p className="text-[20px] leading-none">{row.approach}</p>
                    <p className="mt-2 font-mono text-[11px] text-[#686b63]">
                      {row.note}
                    </p>
                  </div>
                  <div className="grid gap-px bg-[#d8d6cc]">
                    {row.cells.map((cell, index) => {
                      const column = columns[index]
                      const Icon = COLUMN_ICONS[column]

                      return (
                        <div
                          key={`${row.approach}-${column}`}
                          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 bg-[#fbfcf8] px-4 py-3"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            {Icon ? (
                              <Icon className="size-4 shrink-0 text-[#686b63]" />
                            ) : null}
                            <p className="text-[14px] leading-tight">
                              {column}
                            </p>
                          </div>
                          <ComparisonCell value={cell} />
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden overflow-x-auto sm:block">
              <div className="min-w-[860px] overflow-hidden border border-[#d8d6cc] bg-[#fbfcf8] text-[#101310]">
                <div className="grid grid-cols-[minmax(170px,1.45fr)_repeat(5,minmax(110px,1fr))] border-[#d8d6cc] border-b bg-[#f7f8f3] font-mono text-[10px] uppercase tracking-[.04em] text-[#686b63]">
                  <div className="px-4 py-3">Approach</div>
                  {columns.map((column) => {
                    const Icon = COLUMN_ICONS[column]
                    return (
                      <div
                        key={column}
                        className="flex flex-col items-center justify-center gap-1 border-[#d8d6cc] border-l px-3 py-3 text-center"
                      >
                        {Icon && <Icon className="size-4" />}
                        <span>{column}</span>
                      </div>
                    )
                  })}
                </div>

                {rows.map((row) => (
                  <div
                    key={row.approach}
                    className={`grid grid-cols-[minmax(170px,1.45fr)_repeat(5,minmax(110px,1fr))] border-[#d8d6cc] border-b last:border-b-0 ${
                      'highlighted' in row && row.highlighted
                        ? 'bg-primary/35'
                        : 'bg-white'
                    }`}
                  >
                    <div className="px-4 py-4">
                      <p className="text-[17px] leading-none">{row.approach}</p>
                      <p className="mt-2 font-mono text-[11px] text-[#686b63]">
                        {row.note}
                      </p>
                    </div>
                    {row.cells.map((cell, index) => (
                      <div
                        key={`${row.approach}-${columns[index]}`}
                        className="grid place-items-center border-[#d8d6cc] border-l px-3 py-4 text-center"
                      >
                        <ComparisonCell value={cell} />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 grid gap-px border border-white/12 bg-white/12 sm:grid-cols-3">
              {[
                'No vendor lock-in',
                'Bring Compose apps',
                'Verify before trust',
              ].map((item) => (
                <div
                  key={item}
                  className="bg-[#070908] px-4 py-3 font-mono text-[12px] text-white/70"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}

function ComparisonCell({
  value,
}: {
  value: (typeof rows)[number]['cells'][number]
}) {
  if (value === 'yes') {
    return (
      <span className="inline-flex size-8 items-center justify-center bg-primary text-[#070908]">
        <Check className="size-4" />
      </span>
    )
  }

  if (value === 'no') {
    return (
      <span className="inline-flex size-8 items-center justify-center bg-[#f7f8f3] text-[#686b63]">
        <Minus className="size-4" />
      </span>
    )
  }

  return (
    <span className="border border-[#d8d6cc] bg-white px-2 py-1 font-mono text-[11px] text-[#5c6059]">
      {value}
    </span>
  )
}
