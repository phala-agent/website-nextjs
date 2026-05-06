'use client'

import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  Search,
  ShieldCheck,
} from 'lucide-react'
import Image from 'next/image'
import { parseAsStringLiteral, useQueryState } from 'nuqs'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { useMemo, useState } from 'react'

import {
  type Control,
  complianceReports,
  controls,
  getControlCategories,
  getControlsByCategory,
  subprocessors,
} from '@/data/trust-center'
import { cn } from '@/lib/utils'

const VALID_TABS = ['compliance', 'controls', 'subprocessors'] as const
type TabValue = (typeof VALID_TABS)[number]

function ComplianceTab() {
  return (
    <div className="grid gap-8 lg:grid-cols-[.42fr_1fr]">
      <SectionIntro
        label="Compliance reports"
        title="Download the documents buyers ask for."
        copy="Keep the evidence simple: external reports, compliance status, and the next action."
      />

      <div className="grid gap-px border border-border bg-border md:grid-cols-2">
        {complianceReports.map((report) => (
          <div
            key={report.id}
            className="flex min-h-[420px] flex-col bg-card p-5"
          >
            <div className="flex min-h-40 items-center justify-center border border-border bg-[#f7f8f3] p-6">
              <Image
                src={
                  report.icon === 'hipaa'
                    ? '/trust/hipaa.svg'
                    : '/trust/soc2.png'
                }
                alt={report.name}
                width={140}
                height={140}
                className="object-contain"
              />
            </div>
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[12px] text-muted-foreground">
                  {report.complianceStatus === 'compliant'
                    ? 'Compliant'
                    : 'In progress'}
                </p>
                <h3 className="mt-2 text-[26px] leading-tight">
                  {report.name}
                </h3>
              </div>
              <CheckCircle2 className="mt-1 size-5 text-primary" />
            </div>
            <p className="mt-4 flex-1 text-[15px] leading-7 text-muted-foreground">
              {report.description}
            </p>
            {report.reportStatus === 'available' && report.downloadUrl ? (
              <a
                href={report.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-10 items-center justify-center gap-2 border border-primary bg-primary px-3 text-[14px] text-primary-foreground"
              >
                View report
                <ExternalLink className="size-4" />
              </a>
            ) : (
              <div className="mt-6 inline-flex h-10 items-center justify-center gap-2 border border-border bg-muted px-3 text-[14px] text-muted-foreground">
                <Clock className="size-4" />
                Report coming soon
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function ControlsTab() {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set([getControlCategories()[0]]),
  )

  const categories = useMemo(() => getControlCategories(), [])

  const filteredControlsByCategory = useMemo(() => {
    const query = searchQuery.toLowerCase()
    return categories.reduce(
      (acc, category) => {
        const categoryControls = getControlsByCategory(category).filter(
          (control) =>
            control.name.toLowerCase().includes(query) ||
            control.description.toLowerCase().includes(query) ||
            control.id.toLowerCase().includes(query) ||
            category.toLowerCase().includes(query),
        )
        if (categoryControls.length > 0) {
          acc[category] = categoryControls
        }
        return acc
      },
      {} as Record<string, Control[]>,
    )
  }, [categories, searchQuery])

  const totalControls = controls.length
  const implementedControls = controls.filter(
    (control) => control.status === 'implemented',
  ).length

  const toggleCategory = (category: string) => {
    setExpandedCategories((previous) => {
      const next = new Set(previous)
      if (next.has(category)) {
        next.delete(category)
      } else {
        next.add(category)
      }
      return next
    })
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[.42fr_1fr]">
      <div>
        <SectionIntro
          label="Security controls"
          title="A searchable control register."
          copy="Filter the control framework by control id, category, or text. Expand only what you need."
        />
        <div className="mt-7 grid grid-cols-2 gap-px border border-border bg-border">
          <MetricCell label="Implemented" value={implementedControls} />
          <MetricCell label="Total controls" value={totalControls} />
        </div>
      </div>

      <div>
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <label className="relative block">
            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search controls..."
              className="h-11 w-full border border-border bg-card pr-3 pl-9 text-[14px] outline-none transition focus:border-foreground"
            />
          </label>
          <div className="grid grid-cols-2 gap-px border border-border bg-border">
            <button
              type="button"
              onClick={() =>
                setExpandedCategories(
                  new Set(Object.keys(filteredControlsByCategory)),
                )
              }
              className="h-11 bg-card px-3 text-[13px] hover:bg-muted"
            >
              Expand
            </button>
            <button
              type="button"
              onClick={() => setExpandedCategories(new Set())}
              className="h-11 bg-card px-3 text-[13px] hover:bg-muted"
            >
              Collapse
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-px border border-border bg-border">
          {Object.entries(filteredControlsByCategory).length === 0 ? (
            <div className="bg-card p-8 text-center text-[15px] text-muted-foreground">
              No controls found.
            </div>
          ) : (
            Object.entries(filteredControlsByCategory).map(
              ([category, categoryControls]) => (
                <CategoryAccordion
                  key={category}
                  category={category}
                  controls={categoryControls}
                  isExpanded={expandedCategories.has(category)}
                  onToggle={() => toggleCategory(category)}
                />
              ),
            )
          )}
        </div>
      </div>
    </div>
  )
}

function CategoryAccordion({
  category,
  controls,
  isExpanded,
  onToggle,
}: {
  category: string
  controls: Control[]
  isExpanded: boolean
  onToggle: () => void
}) {
  return (
    <div className="bg-card">
      <button
        type="button"
        onClick={onToggle}
        className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 text-left hover:bg-muted"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center border border-primary bg-primary text-primary-foreground">
            <ShieldCheck className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[16px] leading-tight">{category}</p>
            <p className="mt-1 font-mono text-[11px] text-muted-foreground">
              {controls.length} controls
            </p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronDown className="size-4 text-muted-foreground" />
        ) : (
          <ChevronRight className="size-4 text-muted-foreground" />
        )}
      </button>
      {isExpanded ? (
        <div className="grid gap-px border-border border-t bg-border">
          {controls.map((control) => (
            <div
              key={control.id}
              className="grid gap-3 bg-card p-4 sm:grid-cols-[116px_1fr]"
            >
              <div className="flex items-center gap-2">
                <ControlStatusMark status={control.status} />
                <p className="font-mono text-[12px] text-foreground">
                  {control.id}
                </p>
              </div>
              <div>
                <p className="text-[15px] leading-tight">{control.name}</p>
                <p className="mt-2 text-[14px] leading-6 text-muted-foreground">
                  {control.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function ControlStatusMark({ status }: { status: Control['status'] }) {
  const isImplemented = status === 'implemented'

  return (
    <span
      className={cn(
        'flex size-6 shrink-0 items-center justify-center border',
        isImplemented
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-foreground bg-card text-foreground',
      )}
      title={status.replace('_', ' ')}
    >
      {isImplemented ? (
        <CheckCircle2 className="size-4" />
      ) : (
        <Clock className="size-4" />
      )}
    </span>
  )
}

function SubprocessorsTab() {
  return (
    <div className="grid gap-8 lg:grid-cols-[.42fr_1fr]">
      <SectionIntro
        label="Subprocessors"
        title="Third-party services in the delivery path."
        copy="Review purpose, jurisdiction, and external links for current subprocessors."
      />

      <div className="grid gap-px border border-border bg-border">
        {subprocessors.map((subprocessor) => (
          <div
            key={subprocessor.name}
            className="grid gap-4 bg-card p-5 md:grid-cols-[minmax(210px,.34fr)_minmax(260px,1fr)_120px_auto] md:items-center"
          >
            <div className="grid min-w-0 grid-cols-[44px_minmax(0,1fr)] items-center gap-3">
              <SubprocessorLogo
                name={subprocessor.name}
                website={subprocessor.website}
              />
              <p className="min-w-0 whitespace-nowrap text-[17px] leading-tight">
                {subprocessor.name}
              </p>
            </div>
            <p className="text-[14px] leading-6 text-muted-foreground">
              {subprocessor.purpose}
            </p>
            <div className="flex items-center gap-2 font-mono text-[12px] text-muted-foreground">
              <Globe className="size-4" />
              {subprocessor.jurisdiction}
            </div>
            {subprocessor.website ? (
              <a
                href={subprocessor.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 border border-border bg-background px-3 text-[13px] hover:border-foreground"
              >
                Visit
                <ExternalLink className="size-3.5" />
              </a>
            ) : null}
          </div>
        ))}

        <div className="bg-[#101310] p-6 text-white md:p-8">
          <FileText className="size-6 text-primary" />
          <h3 className="mt-4 text-[28px] leading-tight">
            Data Processing Agreement
          </h3>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-white/66">
            Subprocessor agreements impose data protection obligations similar
            to the main DPA. Customers are notified of additions or replacements
            and Phala remains liable under the DPA terms.
          </p>
          <a
            href="https://phala.com/data-processing-agreement"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-10 items-center gap-2 border border-primary bg-primary px-3 text-[14px] text-primary-foreground"
          >
            View DPA
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </div>
  )
}

function SubprocessorLogo({
  name,
  website,
}: {
  name: string
  website?: string
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('')
  const logoUrl = getSubprocessorLogoUrl(website)

  return (
    <span className="relative flex size-11 shrink-0 items-center justify-center border border-border bg-white font-mono text-[12px] text-foreground">
      <span aria-hidden={Boolean(logoUrl)}>{initials}</span>
      {logoUrl ? (
        <img
          src={logoUrl}
          alt={`${name} logo`}
          className="absolute size-7 object-contain"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
        />
      ) : null}
    </span>
  )
}

function getSubprocessorLogoUrl(website?: string) {
  if (!website) {
    return null
  }

  try {
    const domain = new URL(website).hostname
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
  } catch {
    return null
  }
}

function SectionIntro({
  label,
  title,
  copy,
}: {
  label: string
  title: string
  copy: string
}) {
  return (
    <div>
      <p className="exa-kicker font-mono">{label}</p>
      <h2 className="exa-section-title mt-4 max-w-[340px] sm:max-w-[520px]">
        {title}
      </h2>
      <p className="mt-5 max-w-[340px] text-[16px] leading-7 text-muted-foreground sm:max-w-[520px]">
        {copy}
      </p>
    </div>
  )
}

function MetricCell({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-card p-4">
      <p className="font-mono text-[11px] text-muted-foreground">{label}</p>
      <p className="mt-2 text-[34px] leading-none">{value}</p>
    </div>
  )
}

function TrustTabsInner() {
  const [tab, setTab] = useQueryState(
    'tab',
    parseAsStringLiteral(VALID_TABS).withDefault('compliance'),
  )

  return (
    <div>
      <div className="grid gap-px border border-border bg-border sm:inline-grid sm:grid-cols-3">
        {VALID_TABS.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setTab(value)}
            className={cn(
              'h-11 bg-card px-4 text-[14px] capitalize transition hover:bg-muted',
              tab === value && 'bg-[#101310] text-white hover:bg-[#101310]',
            )}
          >
            {value}
          </button>
        ))}
      </div>

      <div className="mt-10">
        {tab === 'compliance' ? <ComplianceTab /> : null}
        {tab === 'controls' ? <ControlsTab /> : null}
        {tab === 'subprocessors' ? <SubprocessorsTab /> : null}
      </div>
    </div>
  )
}

export default function TrustTabs() {
  return (
    <NuqsAdapter>
      <TrustTabsInner />
    </NuqsAdapter>
  )
}
