import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Bot,
  Download,
  FileText,
  HeartPulse,
  KeyRound,
  Landmark,
  LockKeyhole,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CandleCloudXrayAnime } from '@/components/ascii-anime/candle-cloud-xray'
import { DnaSpinAnime } from '@/components/ascii-anime/dna-spin'
import { NodeMeshAnime } from '@/components/ascii-anime/node-mesh'
import { ScaleBalanceAnime } from '@/components/ascii-anime/scale-balance'
import { TableScanAnime } from '@/components/ascii-anime/table-scan'
import { ExaSurface } from '@/components/product/exa-typography'
import { SuccessStoryCard } from '@/components/success-story-card'
import PrivateAIDataCard from '@/components/solutions/confidential-flow/private-ai-data-card'
import {
  getSuccessStoryBySlug,
  successStories,
} from '@/data/success-stories-data'
import { localizeHref } from '@/i18n/config'
import { getLingoMessage, getMessages, getRequestLocale } from '@/i18n/server'
import { localizeSuccessStory } from '@/i18n/success-stories'
import ContactForm from '../../contact/form'
import { AiSaasEnterpriseMockups } from './ai-saas-mockups'
import {
  DefiAgentMockup,
  MinerGpuMarketplaceMockup,
} from './defi-agent-mockup'
import { HealthcareDoctorChatMockup } from './healthcare-mockups'
import { LegalAiMockups } from './legal-mockups'

interface SuccessStoryPageProps {
  params: Promise<{
    slug: string
  }>
}

interface SuccessStoryDetailProps {
  story: NonNullable<ReturnType<typeof getSuccessStoryBySlug>>
  category: string
  otherStories: typeof successStories
  hrefFor: (href: string) => string
  translate: (key: string, fallback: string) => string
}

export const dynamicParams = false

export async function generateStaticParams() {
  return successStories.map((story) => ({
    slug: story.slug,
  }))
}

export async function generateMetadata({
  params,
}: SuccessStoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const story = getSuccessStoryBySlug(slug)

  if (!story) {
    notFound()
  }

  return {
    title: `${story.category.replace('\n', ' ')} + AI: ${story.title} - Success Story`,
    description: story.description,
  }
}

export default async function SuccessStoryPage({
  params,
}: SuccessStoryPageProps) {
  const { slug } = await params
  const story = getSuccessStoryBySlug(slug)

  if (!story) {
    notFound()
  }

  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const translate = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `successStories.${key}`, fallback)
  const hrefFor = (href: string) => localizeHref(href, locale)
  const localizedStory = localizeSuccessStory(locale, messages, story)
  const otherStories = successStories
    .filter((s) => s.slug !== slug)
    .slice(0, 4)
    .map((s) => localizeSuccessStory(locale, messages, s))
  const category = localizedStory.category.replace('\n', ' ')

  if (localizedStory.slug === 'decentralized-ai') {
    return (
      <DecentralizedAiStory
        story={localizedStory}
        category={category}
        otherStories={otherStories}
        hrefFor={hrefFor}
        translate={translate}
      />
    )
  }

  if (localizedStory.slug === 'financial-services') {
    return (
      <FinancialServicesStory
        story={localizedStory}
        category={category}
        otherStories={otherStories}
        hrefFor={hrefFor}
        translate={translate}
      />
    )
  }

  if (localizedStory.slug === 'healthcare-research') {
    return (
      <HealthcareResearchStory
        story={localizedStory}
        category={category}
        otherStories={otherStories}
        hrefFor={hrefFor}
        translate={translate}
      />
    )
  }

  if (localizedStory.slug === 'ai-saas-platform') {
    return (
      <AiSaasPlatformStory
        story={localizedStory}
        category={category}
        otherStories={otherStories}
        hrefFor={hrefFor}
        translate={translate}
      />
    )
  }

  if (localizedStory.slug === 'legal') {
    return (
      <LegalAiStory
        story={localizedStory}
        category={category}
        otherStories={otherStories}
        hrefFor={hrefFor}
        translate={translate}
      />
    )
  }

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <main>
        <section className="border-border border-b bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
          <div className="mx-auto max-w-[1180px]">
            <Link
              href={hrefFor('/success-stories')}
              className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground transition hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              {translate('eyebrow', 'Success stories')}
            </Link>

            <div className="grid gap-px border border-border bg-border lg:grid-cols-[minmax(0,1fr)_380px]">
              <div className="bg-background p-6 sm:p-8 lg:p-10">
                <div className="exa-kicker mb-6 font-mono uppercase tracking-[.08em]">
                  {category} case study
                </div>
                <h1 className="exa-hero-claim max-w-4xl text-balance">
                  {localizedStory.title}
                </h1>
                <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                  {localizedStory.description}
                </p>
              </div>

              <div className="grid bg-[#070908] text-white">
                {localizedStory.stats.map((stat, index) => (
                  <div
                    key={`${story.id}-stat-${index}`}
                    className="border-white/14 border-b p-6 last:border-b-0"
                  >
                    <div className="font-mono text-xs uppercase tracking-[.08em] text-primary">
                      Signal 0{index + 1}
                    </div>
                    <div className="mt-4 text-2xl leading-tight">
                      {stat.replace('• ', '')}
                    </div>
                  </div>
                ))}
                <div className="p-6">
                  <div className="font-mono text-xs uppercase tracking-[.08em] text-primary">
                    Report
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={story.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 border border-white/18 bg-white/10 px-4 text-sm transition hover:border-primary hover:bg-primary hover:text-[#070908]"
                    >
                      View
                      <ArrowUpRight className="size-4" />
                    </a>
                    <a
                      href={story.pdfPath}
                      download
                      className="inline-flex h-11 items-center justify-center gap-2 border border-white/18 px-4 text-sm transition hover:border-primary hover:bg-primary hover:text-[#070908]"
                    >
                      <Download className="size-4" />
                      PDF
                    </a>
                    <Link
                      href={hrefFor('/contact')}
                      className="inline-flex h-11 items-center justify-center gap-2 border border-primary bg-primary px-4 text-sm text-[#070908] transition hover:bg-primary/85"
                    >
                      {translate('talkToExpert', 'Talk to expert')}
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-border border-b px-5 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border md:grid-cols-3">
            {[
              [
                'Trust boundary',
                'Private data and model context stay inside the measured runtime.',
              ],
              [
                'Evidence path',
                'The report packages the proof points buyers need to evaluate the deployment.',
              ],
              [
                'Next step',
                'Use the pattern as a reference for your own confidential AI workload.',
              ],
            ].map(([label, body]) => (
              <div key={label} className="bg-background p-5">
                <FileText className="mb-8 size-5 text-primary" />
                <div className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
                  {label}
                </div>
                <p className="mt-3 text-lg leading-snug">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
          <div className="mx-auto max-w-[1180px]">
            {/* Section header with primary actions */}
            <div className="mb-6 grid gap-4 sm:flex sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
                  Full report
                </p>
                <h2 className="mt-3 font-display text-2xl leading-tight text-foreground sm:text-3xl">
                  {story.title} · {category}
                </h2>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={story.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-1.5 border border-border bg-background px-4 font-mono text-[12px] text-foreground transition hover:border-foreground hover:bg-muted"
                >
                  Open in new tab
                  <ArrowUpRight className="size-3.5" />
                </a>
                <a
                  href={story.pdfPath}
                  download
                  className="inline-flex h-11 items-center gap-1.5 border border-foreground bg-foreground px-4 font-mono text-[12px] text-background transition hover:bg-foreground/90"
                >
                  <Download className="size-3.5" />
                  Download PDF
                </a>
              </div>
            </div>

            {/* Document viewer frame */}
            <div className="mx-auto max-w-[980px] overflow-hidden border border-border bg-background shadow-[0_2px_24px_-12px_rgba(9,11,10,.18)]">
              <iframe
                src={`${story.pdfPath}#page=1&view=Fit&zoom=page-fit&pagemode=none&toolbar=0&navpanes=0`}
                className="h-[82vh] min-h-[620px] w-full border-0 bg-background"
                title={`${story.title} - ${category} Success Story`}
                loading="lazy"
              />
            </div>

            <div className="mx-auto mt-4 flex max-w-[980px] justify-end">
              <Link
                href={hrefFor('/contact')}
                className="group inline-flex h-11 items-center justify-center gap-2 border border-foreground bg-foreground px-4 text-sm text-background transition hover:border-primary hover:bg-primary hover:text-[#070908]"
              >
                {translate('talkToExpert', 'Talk to expert')}
                <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </section>

        {otherStories.length > 0 && (
          <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
            <div className="mx-auto max-w-[1180px]">
              <div className="mb-6 flex items-end justify-between gap-6">
                <h2 className="font-mono text-sm uppercase tracking-[.08em] text-muted-foreground">
                  {translate('otherReports', 'Other reports')}
                </h2>
                <div className="hidden h-px flex-1 bg-border sm:block" />
              </div>
              <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
                {otherStories.map((otherStory) => (
                  <SuccessStoryCard key={otherStory.id} story={otherStory} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </ExaSurface>
  )
}

async function SuccessStoryContactSection() {
  const locale = await getRequestLocale()
  const messages = getMessages(locale)
  const tc = (key: string, fallback: string) =>
    getLingoMessage(locale, messages, `contact.${key}`, fallback)
  const hrefFor = (href: string) => localizeHref(href, locale)

  return (
    <section className="border-border border-y bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
      <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border lg:grid-cols-[320px_1fr] lg:items-stretch">
        <div className="hidden bg-[#101310] p-3 text-white sm:p-4 lg:block">
          <div className="overflow-hidden border border-white/12 bg-black">
            <video
              className="aspect-[9/16] w-full bg-black object-contain"
              autoPlay
              controls
              loop
              muted
              playsInline
              preload="auto"
            >
              <source src="/contact/contact-phala.mp4" type="video/mp4" />
              <track
                src="/contact/contact-phala.vtt"
                kind="subtitles"
                srcLang="en"
                label="English"
                default
              />
            </video>
          </div>
          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-[18px] leading-tight">
              {tc('videoTitle', 'Founder welcome video')}
            </p>
            <p className="font-mono text-[12px] text-primary">
              {tc('videoDuration', '16 sec')}
            </p>
          </div>
        </div>

        <div className="bg-card">
          <div className="sm:p-4">
            <ContactForm />
          </div>
          <p className="border-border border-t px-5 py-4 text-[12px] leading-5 text-muted-foreground [overflow-wrap:anywhere] sm:px-4">
            {tc('termsPrefix', 'By submitting, you agree to our')}{' '}
            <Link href={hrefFor('/terms')} className="underline">
              {tc('terms', 'Terms of Service')}
            </Link>{' '}
            {tc('and', 'and')}{' '}
            <Link href={hrefFor('/privacy')} className="underline">
              {tc('privacy', 'Privacy Policy')}
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  )
}

function LegalAiStory({
  story,
  category,
  otherStories,
  hrefFor,
  translate,
}: SuccessStoryDetailProps) {
  const painPoints = [
    {
      icon: LockKeyhole,
      title: 'Privilege cannot leak',
      body: 'Legal prompts contain client facts, deal terms, strategy, and privileged work product that cannot become provider-visible data.',
      tone: 'bg-primary text-[#070908]',
    },
    {
      icon: FileText,
      title: 'AI output needs review evidence',
      body: 'Firms need to evaluate model utility and risk while proving what ran, where it ran, and which policy guarded the matter.',
      tone: 'bg-[#101310] text-white',
    },
    {
      icon: ShieldCheck,
      title: 'Audit trails must stay encrypted',
      body: 'Compliance teams need usage records, but logs themselves must not reveal privileged document text or litigation strategy.',
      tone: 'bg-[#d5dbf8] text-[#101310]',
    },
  ]

  const useCases = [
    {
      title: 'Privileged matter chat',
      body: 'Let lawyers ask questions over briefs, discovery, contracts, and deposition notes without exposing source text to the AI provider.',
    },
    {
      title: 'Contract drafting and redlines',
      body: 'Generate clause alternatives and negotiation notes inside a sealed runtime, with policy-bound access to the matter file.',
    },
    {
      title: 'Model evaluation for legal AI',
      body: 'Compare LLM performance and safety trade-offs while keeping prompts, evaluation data, and audit logs confidential.',
    },
  ]

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <main>
        <section className="border-border border-b bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-[1180px]">
            <Link
              href={hrefFor('/success-stories')}
              className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground transition hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              {translate('eyebrow', 'Success stories')}
            </Link>

            <div className="grid gap-px border border-border bg-border lg:grid-cols-[minmax(0,0.92fr)_minmax(360px,0.72fr)] lg:items-stretch">
              <div className="bg-background p-6 sm:p-8 lg:p-10">
                <div className="exa-kicker mb-5 font-mono uppercase tracking-[.08em]">
                  {category} solution
                </div>
                <h1 className="font-display max-w-4xl text-[44px] leading-[.98] text-balance sm:text-[58px] lg:text-[70px]">
                  Legal AI with privilege intact.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                  Confidential compute lets firms research, draft, summarize,
                  and evaluate legal AI without turning client records into
                  provider-visible data.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={hrefFor('/contact')}
                    className="inline-flex h-11 items-center justify-center gap-2 bg-foreground px-4 text-sm text-background transition hover:bg-primary hover:text-[#070908]"
                  >
                    {translate('talkToExpert', 'Talk to expert')}
                    <ArrowUpRight className="size-4" />
                  </Link>
                  <a
                    href={story.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 border border-border bg-background px-4 text-sm transition hover:border-foreground"
                  >
                    View report
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>

              <div className="relative min-h-[360px] overflow-hidden bg-[#2d3250] p-5 text-white">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,.12)_1px,transparent_1px)] bg-[size:42px_42px] opacity-35" />
                <div className="relative flex h-full min-h-[320px] flex-col justify-between border border-white/20 bg-white/8 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-xs uppercase tracking-[.14em] text-white/72">
                      privilege intact
                    </p>
                    <ShieldCheck className="size-5 text-primary" />
                  </div>
                  <div className="flex flex-1 items-center justify-center py-3 text-primary/90">
                    <ScaleBalanceAnime />
                  </div>
                  <div className="grid grid-cols-2 gap-px bg-white/18 font-mono text-[11px] uppercase tracking-[.08em]">
                    {['privilege', 'matter file', 'redlines', 'audit'].map(
                      (item) => (
                        <div key={item} className="bg-[#2d3250] p-3">
                          {item}
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-border border-b bg-background px-5 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border md:grid-cols-3">
            {painPoints.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={translate("inline.title", item.title)}
                  className={`${item.tone} flex min-h-56 flex-col justify-between p-5 sm:p-6`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-mono text-[12px] opacity-70">
                      0{index + 1}
                    </p>
                    <Icon className="size-6 opacity-80" />
                  </div>
                  <div>
                    <h2 className="text-2xl leading-tight">{translate("inline.title", item.title)}</h2>
                    <p className="mt-3 text-sm leading-6 opacity-70">
                      {translate("inline.body", item.body)}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="border-border border-b bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-6 grid gap-5 lg:grid-cols-[0.58fr_0.42fr] lg:items-center">
              <div>
                <p className="exa-kicker font-mono">solution mockup</p>
                <h2 className="mt-3 font-display text-[34px] leading-[1.02] sm:text-[44px] lg:text-[52px]">
                  Lawyers can use AI without waiving the trust boundary.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-muted-foreground">
                The matter chat stays inside a no-log legal CVM, while the
                compliance panel shows how privilege, drafting, and audit
                evidence fit into one private workflow.
              </p>
            </div>
            <LegalAiMockups />
          </div>
        </section>

        <section className="bg-background px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border lg:grid-cols-[minmax(0,0.9fr)_minmax(380px,0.7fr)]">
            <div className="bg-background p-5 sm:p-6 lg:p-8">
              <p className="exa-kicker font-mono">use cases from the report</p>
              <h2 className="mt-3 font-display text-[32px] leading-tight sm:text-[40px]">
                Where legal teams need confidential compute.
              </h2>
              <div className="mt-7 grid gap-px border border-border bg-border">
                {useCases.map((item, index) => (
                  <div key={translate("inline.title", item.title)} className="bg-background p-5">
                    <div className="font-mono text-xs uppercase tracking-[.08em] text-[#6b80cc]">
                      0{index + 1}
                    </div>
                    <h3 className="mt-3 text-2xl leading-tight">
                      {translate("inline.title", item.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {translate("inline.body", item.body)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#f7f8f3] p-5 sm:p-6 lg:p-8">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
                    report
                  </p>
                  <h2 className="mt-2 text-2xl leading-tight">
                    {story.title}
                  </h2>
                </div>
                <a
                  href={story.pdfPath}
                  download
                  className="inline-flex h-10 shrink-0 items-center gap-2 border border-border bg-background px-3 font-mono text-[11px] uppercase tracking-[.06em] transition hover:border-foreground"
                >
                  <Download className="size-3.5" />
                  PDF
                </a>
              </div>
              <div className="overflow-hidden border border-border bg-background">
                <iframe
                  src={`${story.pdfPath}#page=1&view=Fit&zoom=page-fit&pagemode=none&toolbar=0&navpanes=0`}
                  className="h-[520px] w-full border-0 bg-background"
                  title={`${story.title} - ${category} Success Story`}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <SuccessStoryContactSection />

        {otherStories.length > 0 && (
          <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
            <div className="mx-auto max-w-[1180px]">
              <div className="mb-6 flex items-end justify-between gap-6">
                <h2 className="font-mono text-sm uppercase tracking-[.08em] text-muted-foreground">
                  {translate('otherReports', 'Other reports')}
                </h2>
                <div className="hidden h-px flex-1 bg-border sm:block" />
              </div>
              <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
                {otherStories.map((otherStory) => (
                  <SuccessStoryCard key={otherStory.id} story={otherStory} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </ExaSurface>
  )
}

function AiSaasPlatformStory({
  story,
  category,
  otherStories,
  hrefFor,
  translate,
}: SuccessStoryDetailProps) {
  const painPoints = [
    {
      icon: LockKeyhole,
      title: 'Customer data blocks rollout',
      body: 'Enterprise buyers want AI features, but their contracts, tickets, files, and PII cannot become visible to the SaaS operator or model provider.',
      tone: 'bg-primary text-[#070908]',
    },
    {
      icon: ShieldCheck,
      title: 'Security reviews need proof',
      body: 'SOC 2 and procurement teams need attestable runtime evidence, no-log behavior, and a clear trust boundary before approving production AI.',
      tone: 'bg-[#101310] text-white',
    },
    {
      icon: Bot,
      title: 'AI must stay product-fast',
      body: 'Customers expect normal SaaS latency and developer ergonomics, not a bespoke self-hosted model project for every enterprise account.',
      tone: 'bg-[#d5dbf8] text-[#101310]',
    },
  ]

  const useCases = [
    {
      title: 'Enterprise support copilots',
      body: 'Route customer tickets, logs, and account history through private inference so support teams can use AI without exposing tenant data.',
    },
    {
      title: 'Private document analysis',
      body: 'Let customers summarize contracts, policies, and internal docs while prompts and retrieved context stay inside a measured runtime.',
    },
    {
      title: 'Customer analytics without PII exposure',
      body: 'Run segmentation, churn, and workflow recommendations with a signed proof path that security teams can inspect.',
    },
  ]

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <main>
        <section className="border-border border-b bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-[1180px]">
            <Link
              href={hrefFor('/success-stories')}
              className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground transition hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              {translate('eyebrow', 'Success stories')}
            </Link>

            <div className="grid gap-px border border-border bg-border lg:grid-cols-[minmax(0,0.92fr)_minmax(360px,0.72fr)] lg:items-stretch">
              <div className="bg-background p-6 sm:p-8 lg:p-10">
                <div className="exa-kicker mb-5 font-mono uppercase tracking-[.08em]">
                  {category} solution
                </div>
                <h1 className="font-display max-w-4xl text-[44px] leading-[.98] text-balance sm:text-[58px] lg:text-[70px]">
                  Enterprise AI SaaS with private inference.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                  Give enterprise customers AI features without exposing their
                  prompts, documents, or customer data to your cloud operators
                  or model providers.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={hrefFor('/contact')}
                    className="inline-flex h-11 items-center justify-center gap-2 bg-foreground px-4 text-sm text-background transition hover:bg-primary hover:text-[#070908]"
                  >
                    {translate('talkToExpert', 'Talk to expert')}
                    <ArrowUpRight className="size-4" />
                  </Link>
                  <a
                    href={story.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 border border-border bg-background px-4 text-sm transition hover:border-foreground"
                  >
                    View report
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>

              <div className="relative min-h-[360px] overflow-hidden bg-[#d5dbf8] p-5 text-[#101310]">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,19,16,.12)_1px,transparent_1px),linear-gradient(180deg,rgba(16,19,16,.12)_1px,transparent_1px)] bg-[size:42px_42px] opacity-45" />
                <div className="relative flex h-full min-h-[320px] flex-col justify-between border border-[#101310]/15 bg-white/35 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-xs uppercase tracking-[.14em] text-[#101310]/60">
                      tenant audit
                    </p>
                    <Bot className="size-5 text-[#6b80cc]" />
                  </div>
                  <div className="flex flex-1 items-center justify-center py-3 text-[#101310]/85">
                    <TableScanAnime />
                  </div>
                  <div className="grid grid-cols-2 gap-px bg-[#101310]/15 font-mono text-[11px] uppercase tracking-[.08em]">
                    {['tenant data', 'private LLM', 'no logs', 'receipt'].map(
                      (item) => (
                        <div key={item} className="bg-[#f7f8f3] p-3">
                          {item}
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-border border-b bg-background px-5 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border md:grid-cols-3">
            {painPoints.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={translate("inline.title", item.title)}
                  className={`${item.tone} flex min-h-56 flex-col justify-between p-5 sm:p-6`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-mono text-[12px] opacity-70">
                      0{index + 1}
                    </p>
                    <Icon className="size-6 opacity-80" />
                  </div>
                  <div>
                    <h2 className="text-2xl leading-tight">{translate("inline.title", item.title)}</h2>
                    <p className="mt-3 text-sm leading-6 opacity-70">
                      {translate("inline.body", item.body)}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="border-border border-b bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-6 grid gap-5 lg:grid-cols-[0.58fr_0.42fr] lg:items-center">
              <div>
                <p className="exa-kicker font-mono">solution mockup</p>
                <h2 className="mt-3 font-display text-[34px] leading-[1.02] sm:text-[44px] lg:text-[52px]">
                  Private inference fits behind the SaaS API your customers
                  already use.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-muted-foreground">
                Reusing the private inference mockup: application requests go
                through a measured CVM, model calls stay inside a no-log
                runtime, and each response can carry a receipt for security
                review.
              </p>
            </div>
            <AiSaasEnterpriseMockups />
          </div>
        </section>

        <section className="bg-background px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border lg:grid-cols-[minmax(0,0.9fr)_minmax(380px,0.7fr)]">
            <div className="bg-background p-5 sm:p-6 lg:p-8">
              <p className="exa-kicker font-mono">use cases from the report</p>
              <h2 className="mt-3 font-display text-[32px] leading-tight sm:text-[40px]">
                Where AI SaaS needs confidential compute.
              </h2>
              <div className="mt-7 grid gap-px border border-border bg-border">
                {useCases.map((item, index) => (
                  <div key={translate("inline.title", item.title)} className="bg-background p-5">
                    <div className="font-mono text-xs uppercase tracking-[.08em] text-[#6b80cc]">
                      0{index + 1}
                    </div>
                    <h3 className="mt-3 text-2xl leading-tight">
                      {translate("inline.title", item.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {translate("inline.body", item.body)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#f7f8f3] p-5 sm:p-6 lg:p-8">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
                    report
                  </p>
                  <h2 className="mt-2 text-2xl leading-tight">
                    {story.title}
                  </h2>
                </div>
                <a
                  href={story.pdfPath}
                  download
                  className="inline-flex h-10 shrink-0 items-center gap-2 border border-border bg-background px-3 font-mono text-[11px] uppercase tracking-[.06em] transition hover:border-foreground"
                >
                  <Download className="size-3.5" />
                  PDF
                </a>
              </div>
              <div className="overflow-hidden border border-border bg-background">
                <iframe
                  src={`${story.pdfPath}#page=1&view=Fit&zoom=page-fit&pagemode=none&toolbar=0&navpanes=0`}
                  className="h-[520px] w-full border-0 bg-background"
                  title={`${story.title} - ${category} Success Story`}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <SuccessStoryContactSection />

        {otherStories.length > 0 && (
          <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
            <div className="mx-auto max-w-[1180px]">
              <div className="mb-6 flex items-end justify-between gap-6">
                <h2 className="font-mono text-sm uppercase tracking-[.08em] text-muted-foreground">
                  {translate('otherReports', 'Other reports')}
                </h2>
                <div className="hidden h-px flex-1 bg-border sm:block" />
              </div>
              <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
                {otherStories.map((otherStory) => (
                  <SuccessStoryCard key={otherStory.id} story={otherStory} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </ExaSurface>
  )
}

function FinancialServicesStory({
  story,
  category,
  otherStories,
  hrefFor,
  translate,
}: SuccessStoryDetailProps) {
  const painPoints = [
    {
      icon: LockKeyhole,
      title: 'Financial data cannot leak',
      body: 'Portfolios, transaction streams, trading strategies, and M&A analysis carry regulatory liability and competitive value.',
      tone: 'bg-primary text-[#070908]',
    },
    {
      icon: Landmark,
      title: 'Cloud AI creates audit gaps',
      body: 'If a provider, operator, or shared host can inspect the workload, compliance teams cannot treat the model run as private.',
      tone: 'bg-[#101310] text-white',
    },
    {
      icon: BarChart3,
      title: 'Risk models need collaboration',
      body: 'Banks, funds, and payment teams want better models, but raw data sharing concentrates the most sensitive rows in one place.',
      tone: 'bg-[#d5dbf8] text-[#101310]',
    },
  ]

  const useCases = [
    {
      title: 'Portfolio analysis with private inference',
      body: 'Run recommendation, suitability, and exposure analysis while customer holdings stay inside a measured runtime.',
    },
    {
      title: 'Fraud detection on transaction data',
      body: 'Use richer payment signals without moving cardholder or account data into a standard cloud AI boundary.',
    },
    {
      title: 'Cross-institution risk modeling',
      body: 'Let multiple data owners co-approve an analysis build, then compute shared risk outputs without exposing source ledgers.',
    },
  ]

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <main>
        <section className="border-border border-b bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-[1180px]">
            <Link
              href={hrefFor('/success-stories')}
              className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground transition hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              {translate('eyebrow', 'Success stories')}
            </Link>

            <div className="grid gap-px border border-border bg-border lg:grid-cols-[minmax(0,0.92fr)_minmax(360px,0.72fr)] lg:items-stretch">
              <div className="bg-background p-6 sm:p-8 lg:p-10">
                <div className="exa-kicker mb-5 font-mono uppercase tracking-[.08em]">
                  {category} solution
                </div>
                <h1 className="font-display max-w-4xl text-[44px] leading-[.98] text-balance sm:text-[58px] lg:text-[70px]">
                  Private financial AI with audit-ready proof.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                  Confidential compute lets financial teams use cloud AI for
                  analysis, fraud detection, and collaborative risk modeling
                  while sensitive inputs stay sealed and every run can be
                  audited.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={hrefFor('/contact')}
                    className="inline-flex h-11 items-center justify-center gap-2 bg-foreground px-4 text-sm text-background transition hover:bg-primary hover:text-[#070908]"
                  >
                    {translate('talkToExpert', 'Talk to expert')}
                    <ArrowUpRight className="size-4" />
                  </Link>
                  <a
                    href={story.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 border border-border bg-background px-4 text-sm transition hover:border-foreground"
                  >
                    View report
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>

              <div className="relative min-h-[360px] overflow-hidden bg-[#101310] p-5 text-white">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(197,255,46,.12)_1px,transparent_1px),linear-gradient(180deg,rgba(197,255,46,.12)_1px,transparent_1px)] bg-[size:42px_42px] opacity-45" />
                <div className="relative flex h-full min-h-[320px] flex-col justify-between border border-white/18 bg-white/8 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-xs uppercase tracking-[.14em] text-white/72">
                      sealed analysis
                    </p>
                    <Landmark className="size-5 text-primary" />
                  </div>
                  <div className="flex flex-1 items-center justify-center py-3 text-primary/90">
                    <CandleCloudXrayAnime />
                  </div>
                  <div className="grid grid-cols-2 gap-px bg-white/18 font-mono text-[11px] uppercase tracking-[.08em]">
                    {['portfolio', 'risk model', 'fraud AI', 'receipt'].map(
                      (item) => (
                        <div key={item} className="bg-[#101310] p-3">
                          {item}
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-border border-b bg-background px-5 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border md:grid-cols-3">
            {painPoints.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={translate("inline.title", item.title)}
                  className={`${item.tone} flex min-h-56 flex-col justify-between p-5 sm:p-6`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-mono text-[12px] opacity-70">
                      0{index + 1}
                    </p>
                    <Icon className="size-6 opacity-80" />
                  </div>
                  <div>
                    <h2 className="text-2xl leading-tight">{translate("inline.title", item.title)}</h2>
                    <p className="mt-3 text-sm leading-6 opacity-70">
                      {translate("inline.body", item.body)}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="border-border border-b bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-6 grid gap-5 lg:grid-cols-[0.58fr_0.42fr] lg:items-center">
              <div>
                <p className="exa-kicker font-mono">solution mockup</p>
                <h2 className="mt-3 font-display text-[34px] leading-[1.02] sm:text-[44px] lg:text-[52px]">
                  Compute travels to the financial data. The data does not
                  travel to the operator.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-muted-foreground">
                Reusing the private-data solution mockup: each owner seals data
                locally, the approved analysis runs inside a CVM, KMS releases
                keys only after attestation, and the output is signed for audit.
              </p>
            </div>
            <div className="overflow-hidden border border-border bg-background">
              <PrivateAIDataCard height={620} />
            </div>
          </div>
        </section>

        <section className="bg-background px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border lg:grid-cols-[minmax(0,0.9fr)_minmax(380px,0.7fr)]">
            <div className="bg-background p-5 sm:p-6 lg:p-8">
              <p className="exa-kicker font-mono">use cases from the report</p>
              <h2 className="mt-3 font-display text-[32px] leading-tight sm:text-[40px]">
                Where finance needs confidential compute.
              </h2>
              <div className="mt-7 grid gap-px border border-border bg-border">
                {useCases.map((item, index) => (
                  <div key={translate("inline.title", item.title)} className="bg-background p-5">
                    <div className="font-mono text-xs uppercase tracking-[.08em] text-[#6b80cc]">
                      0{index + 1}
                    </div>
                    <h3 className="mt-3 text-2xl leading-tight">
                      {translate("inline.title", item.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {translate("inline.body", item.body)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#f7f8f3] p-5 sm:p-6 lg:p-8">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
                    report
                  </p>
                  <h2 className="mt-2 text-2xl leading-tight">
                    {story.title}
                  </h2>
                </div>
                <a
                  href={story.pdfPath}
                  download
                  className="inline-flex h-10 shrink-0 items-center gap-2 border border-border bg-background px-3 font-mono text-[11px] uppercase tracking-[.06em] transition hover:border-foreground"
                >
                  <Download className="size-3.5" />
                  PDF
                </a>
              </div>
              <div className="overflow-hidden border border-border bg-background">
                <iframe
                  src={`${story.pdfPath}#page=1&view=Fit&zoom=page-fit&pagemode=none&toolbar=0&navpanes=0`}
                  className="h-[520px] w-full border-0 bg-background"
                  title={`${story.title} - ${category} Success Story`}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <SuccessStoryContactSection />

        {otherStories.length > 0 && (
          <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
            <div className="mx-auto max-w-[1180px]">
              <div className="mb-6 flex items-end justify-between gap-6">
                <h2 className="font-mono text-sm uppercase tracking-[.08em] text-muted-foreground">
                  {translate('otherReports', 'Other reports')}
                </h2>
                <div className="hidden h-px flex-1 bg-border sm:block" />
              </div>
              <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
                {otherStories.map((otherStory) => (
                  <SuccessStoryCard key={otherStory.id} story={otherStory} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </ExaSurface>
  )
}

function HealthcareResearchStory({
  story,
  category,
  otherStories,
  hrefFor,
  translate,
}: SuccessStoryDetailProps) {
  const painPoints = [
    {
      icon: HeartPulse,
      title: 'PHI cannot leave the boundary',
      body: 'Clinical notes, medical images, lab results, and patient histories are useful to AI only if the provider and host cannot read them.',
      tone: 'bg-primary text-[#070908]',
    },
    {
      icon: ShieldCheck,
      title: 'HIPAA needs evidence',
      body: 'Healthcare buyers need more than a vendor policy. They need proof of runtime isolation, no-log behavior, and audit-ready access paths.',
      tone: 'bg-[#101310] text-white',
    },
    {
      icon: Stethoscope,
      title: 'Hospitals need collaboration',
      body: 'Research networks need shared model outputs without pooling raw PHI into a new central blast radius.',
      tone: 'bg-[#d5dbf8] text-[#101310]',
    },
  ]

  const useCases = [
    {
      title: 'Doctor-facing clinical assistant',
      body: 'Let clinicians query notes, imaging summaries, and care context while prompts and responses stay inside a no-log clinical runtime.',
    },
    {
      title: 'Radiology AI in GPU TEE',
      body: 'Run imaging analysis on protected GPU capacity with attestable model execution and sealed PHI handling.',
    },
    {
      title: 'Multi-hospital cohort analysis',
      body: 'Analyze shared cohorts across hospitals without each owner exposing raw records to a central operator.',
    },
  ]

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <main>
        <section className="border-border border-b bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-[1180px]">
            <Link
              href={hrefFor('/success-stories')}
              className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground transition hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              {translate('eyebrow', 'Success stories')}
            </Link>

            <div className="grid gap-px border border-border bg-border lg:grid-cols-[minmax(0,0.92fr)_minmax(360px,0.72fr)] lg:items-stretch">
              <div className="bg-background p-6 sm:p-8 lg:p-10">
                <div className="exa-kicker mb-5 font-mono uppercase tracking-[.08em]">
                  {category} solution
                </div>
                <h1 className="font-display max-w-4xl text-[44px] leading-[.98] text-balance sm:text-[58px] lg:text-[70px]">
                  Medical AI with sealed PHI.
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                  Confidential compute lets care teams use AI assistants,
                  imaging models, and research workflows while protected health
                  information stays sealed and every clinical run can carry
                  evidence.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={hrefFor('/contact')}
                    className="inline-flex h-11 items-center justify-center gap-2 bg-foreground px-4 text-sm text-background transition hover:bg-primary hover:text-[#070908]"
                  >
                    {translate('talkToExpert', 'Talk to expert')}
                    <ArrowUpRight className="size-4" />
                  </Link>
                  <a
                    href={story.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 border border-border bg-background px-4 text-sm transition hover:border-foreground"
                  >
                    View report
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>

              <div className="relative min-h-[360px] overflow-hidden bg-[#6b80cc] p-5 text-white">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.14)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,.14)_1px,transparent_1px)] bg-[size:42px_42px] opacity-45" />
                <div className="relative flex h-full min-h-[320px] flex-col justify-between border border-white/25 bg-white/8 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-xs uppercase tracking-[.14em] text-white/72">
                      sealed PHI
                    </p>
                    <HeartPulse className="size-5 text-primary" />
                  </div>
                  <div className="flex flex-1 items-center justify-center py-3 text-primary">
                    <DnaSpinAnime />
                  </div>
                  <div className="grid grid-cols-2 gap-px bg-white/18 font-mono text-[11px] uppercase tracking-[.08em]">
                    {['PHI', 'doctor chat', 'imaging AI', 'receipt'].map(
                      (item) => (
                        <div key={item} className="bg-[#6b80cc] p-3">
                          {item}
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-border border-b bg-background px-5 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border md:grid-cols-3">
            {painPoints.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={translate("inline.title", item.title)}
                  className={`${item.tone} flex min-h-56 flex-col justify-between p-5 sm:p-6`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-mono text-[12px] opacity-70">
                      0{index + 1}
                    </p>
                    <Icon className="size-6 opacity-80" />
                  </div>
                  <div>
                    <h2 className="text-2xl leading-tight">{translate("inline.title", item.title)}</h2>
                    <p className="mt-3 text-sm leading-6 opacity-70">
                      {translate("inline.body", item.body)}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="border-border border-b bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-6 grid gap-5 lg:grid-cols-[0.58fr_0.42fr] lg:items-center">
              <div>
                <p className="exa-kicker font-mono">solution mockup</p>
                <h2 className="mt-3 font-display text-[34px] leading-[1.02] sm:text-[44px] lg:text-[52px]">
                  A doctor can ask AI without turning the AI provider into a
                  PHI holder.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-muted-foreground">
                First, the clinical chat runs through private inference with a
                no-log build. Then the research workflow moves compute to each
                hospital dataset instead of moving PHI to a central operator.
              </p>
            </div>
            <HealthcareDoctorChatMockup />

            <div className="mt-8 overflow-hidden border border-border bg-background">
              <PrivateAIDataCard height={620} domain="healthcare" />
            </div>
          </div>
        </section>

        <section className="bg-background px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border lg:grid-cols-[minmax(0,0.9fr)_minmax(380px,0.7fr)]">
            <div className="bg-background p-5 sm:p-6 lg:p-8">
              <p className="exa-kicker font-mono">use cases from the report</p>
              <h2 className="mt-3 font-display text-[32px] leading-tight sm:text-[40px]">
                Where healthcare needs confidential compute.
              </h2>
              <div className="mt-7 grid gap-px border border-border bg-border">
                {useCases.map((item, index) => (
                  <div key={translate("inline.title", item.title)} className="bg-background p-5">
                    <div className="font-mono text-xs uppercase tracking-[.08em] text-[#6b80cc]">
                      0{index + 1}
                    </div>
                    <h3 className="mt-3 text-2xl leading-tight">
                      {translate("inline.title", item.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {translate("inline.body", item.body)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#f7f8f3] p-5 sm:p-6 lg:p-8">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
                    report
                  </p>
                  <h2 className="mt-2 text-2xl leading-tight">
                    {story.title}
                  </h2>
                </div>
                <a
                  href={story.pdfPath}
                  download
                  className="inline-flex h-10 shrink-0 items-center gap-2 border border-border bg-background px-3 font-mono text-[11px] uppercase tracking-[.06em] transition hover:border-foreground"
                >
                  <Download className="size-3.5" />
                  PDF
                </a>
              </div>
              <div className="overflow-hidden border border-border bg-background">
                <iframe
                  src={`${story.pdfPath}#page=1&view=Fit&zoom=page-fit&pagemode=none&toolbar=0&navpanes=0`}
                  className="h-[520px] w-full border-0 bg-background"
                  title={`${story.title} - ${category} Success Story`}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <SuccessStoryContactSection />

        {otherStories.length > 0 && (
          <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
            <div className="mx-auto max-w-[1180px]">
              <div className="mb-6 flex items-end justify-between gap-6">
                <h2 className="font-mono text-sm uppercase tracking-[.08em] text-muted-foreground">
                  {translate('otherReports', 'Other reports')}
                </h2>
                <div className="hidden h-px flex-1 bg-border sm:block" />
              </div>
              <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
                {otherStories.map((otherStory) => (
                  <SuccessStoryCard key={otherStory.id} story={otherStory} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </ExaSurface>
  )
}

function DecentralizedAiStory({
  story,
  category,
  otherStories,
  hrefFor,
  translate,
}: SuccessStoryDetailProps) {
  const painPoints = [
    {
      icon: Activity,
      title: 'Idle GPU supply is hard to trust',
      body: 'Decentralized AI needs many independent GPU operators, but training and inference buyers need proof that the claimed hardware and runtime actually ran.',
      tone: 'bg-primary text-[#070908]',
    },
    {
      icon: Bot,
      title: 'AI workloads need private execution',
      body: 'Models, prompts, datasets, and inference requests cannot become visible to the host just because compute is distributed across an open network.',
      tone: 'bg-[#101310] text-white',
    },
    {
      icon: KeyRound,
      title: 'Agents handle money and policy',
      body: 'Payment and trading agents need wallet access, but users need verifiable limits, revocation, and receipts for every autonomous action.',
      tone: 'bg-[#d5dbf8] text-[#101310]',
    },
  ]

  const useCases = [
    {
      title: 'Incentivized GPU training and inference',
      body: 'Use decentralized incentives to bring idle GPU capacity online, then use TEE attestation to prove the selected node ran the right model, image, and runtime.',
    },
    {
      title: 'AI agents with payment and trading',
      body: 'Let agents pay for inference, execute trades, or manage strategy under wallet policy, while each action is bound to a measured runtime and signed receipt.',
    },
  ]

  return (
    <ExaSurface className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <main>
        <section className="border-border border-b bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-[1180px]">
            <Link
              href={hrefFor('/success-stories')}
              className="mb-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground transition hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              {translate('eyebrow', 'Success stories')}
            </Link>

            <div className="grid gap-px border border-border bg-border lg:grid-cols-[minmax(0,0.92fr)_minmax(360px,0.72fr)] lg:items-stretch">
              <div className="bg-background p-6 sm:p-8 lg:p-10">
                <div className="exa-kicker mb-5 font-mono uppercase tracking-[.08em]">
                  {category} solution
                </div>
                <h1 className="font-display max-w-4xl text-[44px] leading-[.98] text-balance sm:text-[58px] lg:text-[70px]">
                  decentralized GPU and Vrifiable AI Economy
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                  dAGI needs two things to work in production: a way to turn
                  idle GPU supply into trusted training and inference, and AI
                  agents that can pay, trade, and act with receipts.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={hrefFor('/contact')}
                    className="inline-flex h-11 items-center justify-center gap-2 bg-foreground px-4 text-sm text-background transition hover:bg-primary hover:text-[#070908]"
                  >
                    {translate('talkToExpert', 'Talk to expert')}
                    <ArrowUpRight className="size-4" />
                  </Link>
                  <a
                    href={story.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 border border-border bg-background px-4 text-sm transition hover:border-foreground"
                  >
                    View report
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>

              <div className="relative min-h-[360px] overflow-hidden bg-[#6b80cc] p-5 text-white">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,.12)_1px,transparent_1px)] bg-[size:42px_42px] opacity-40" />
                <div className="relative flex h-full min-h-[320px] flex-col justify-between border border-white/25 bg-white/8 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-xs uppercase tracking-[.14em] text-white/72">
                      verifiable mesh
                    </p>
                    <Activity className="size-5 text-primary" />
                  </div>
                  <div className="flex flex-1 items-center justify-center py-3 text-primary">
                    <NodeMeshAnime />
                  </div>
                  <div className="grid grid-cols-2 gap-px bg-white/18 font-mono text-[11px] uppercase tracking-[.08em]">
                    {['GPU market', 'training', 'inference', 'agents'].map((item) => (
                      <div key={item} className="bg-[#6b80cc] p-3">
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-border border-b bg-background px-5 py-8 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border md:grid-cols-3">
            {painPoints.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={translate("inline.title", item.title)}
                  className={`${item.tone} flex min-h-56 flex-col justify-between p-5 sm:p-6`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-mono text-[12px] opacity-70">
                      0{index + 1}
                    </p>
                    <Icon className="size-6 opacity-80" />
                  </div>
                  <div>
                    <h2 className="text-2xl leading-tight">{translate("inline.title", item.title)}</h2>
                    <p className="mt-3 text-sm leading-6 opacity-70">
                    {translate("inline.body", item.body)}
                  </p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="border-border border-b bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-6 grid gap-5 lg:grid-cols-[0.58fr_0.42fr] lg:items-center">
              <div>
                <p className="exa-kicker font-mono">solution mockup</p>
                <h2 className="mt-3 font-display text-[34px] leading-[1.02] sm:text-[44px] lg:text-[52px]">
                  GPU work and agent actions share one proof path.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-muted-foreground">
                The decentralized AI stack needs compute markets and autonomous
                agents to meet in the same trust model: measured GPU runtime,
                sealed model execution, policy-bound payment, and signed
                receipts.
              </p>
            </div>
            <DefiAgentMockup />
            <MinerGpuMarketplaceMockup />
          </div>
        </section>

        <section className="bg-background px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <div className="mx-auto grid max-w-[1180px] gap-px border border-border bg-border lg:grid-cols-[minmax(0,0.9fr)_minmax(380px,0.7fr)]">
            <div className="bg-background p-5 sm:p-6 lg:p-8">
              <p className="exa-kicker font-mono">use cases from the report</p>
              <h2 className="mt-3 font-display text-[32px] leading-tight sm:text-[40px]">
                Two places decentralized AI needs confidential compute.
              </h2>
              <div className="mt-7 grid gap-px border border-border bg-border">
                {useCases.map((item, index) => (
                  <div key={translate("inline.title", item.title)} className="bg-background p-5">
                    <div className="font-mono text-xs uppercase tracking-[.08em] text-[#6b80cc]">
                      0{index + 1}
                    </div>
                    <h3 className="mt-3 text-2xl leading-tight">
                      {translate("inline.title", item.title)}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {translate("inline.body", item.body)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#f7f8f3] p-5 sm:p-6 lg:p-8">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
                    report
                  </p>
                  <h2 className="mt-2 text-2xl leading-tight">
                    {story.title}
                  </h2>
                </div>
                <a
                  href={story.pdfPath}
                  download
                  className="inline-flex h-10 shrink-0 items-center gap-2 border border-border bg-background px-3 font-mono text-[11px] uppercase tracking-[.06em] transition hover:border-foreground"
                >
                  <Download className="size-3.5" />
                  PDF
                </a>
              </div>
              <div className="overflow-hidden border border-border bg-background">
                <iframe
                  src={`${story.pdfPath}#page=1&view=Fit&zoom=page-fit&pagemode=none&toolbar=0&navpanes=0`}
                  className="h-[520px] w-full border-0 bg-background"
                  title={`${story.title} - ${category} Success Story`}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <SuccessStoryContactSection />

        {otherStories.length > 0 && (
          <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
            <div className="mx-auto max-w-[1180px]">
              <div className="mb-6 flex items-end justify-between gap-6">
                <h2 className="font-mono text-sm uppercase tracking-[.08em] text-muted-foreground">
                  {translate('otherReports', 'Other reports')}
                </h2>
                <div className="hidden h-px flex-1 bg-border sm:block" />
              </div>
              <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
                {otherStories.map((otherStory) => (
                  <SuccessStoryCard key={otherStory.id} story={otherStory} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </ExaSurface>
  )
}
