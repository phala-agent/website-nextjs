'use client'

import { ArrowRight, CheckCircle2, CircleCheck, Clock3 } from 'lucide-react'
import { type FormEvent, useState } from 'react'

import { ExaSurface } from '@/components/product/exa-typography'
import { useT } from '@/i18n/client'

const CONTACT_EMAIL = 'startups@phala.network'

const benefitLanes = [
  {
    label: 'Cloud credits',
    value: 'Up to $1,000',
    text: 'CVM, GPU TEE, and private model API credits for early product builds.',
  },
  {
    label: 'Engineering access',
    value: 'Architecture review',
    text: 'Direct help mapping your agent, model, dataset, or workload to Phala.',
  },
  {
    label: 'Launch support',
    value: 'Demo and partner path',
    text: 'Support for demos, ecosystem intros, and proof-of-concept launches.',
  },
]

const partnerLogos = [
  {
    name: 'NVIDIA Inception',
    logo: '/partnerships/nvidia-inception.svg',
  },
  {
    name: 'OpenRouter',
    logo: '/partnerships/open-router.svg',
  },
  {
    name: 'NEAR',
    logo: '/partnerships/near.svg',
  },
  {
    name: 'Vana',
    logo: '/partnerships/vana.svg',
  },
  {
    name: 'ElizaOS',
    logo: '/partnerships/eliza-os.svg',
  },
  {
    name: '0G',
    logo: '/partnerships/0g.svg',
  },
]

const fitRows = [
  [
    'Private AI products',
    'Prompts, datasets, model weights, or agent state need a private runtime.',
  ],
  [
    'GPU TEE workloads',
    'You need confidential inference, fine-tuning, or training capacity.',
  ],
  [
    'Verifiable agents',
    'Outputs, actions, or backend jobs need execution evidence.',
  ],
  [
    'Regulated data apps',
    'Healthcare, finance, or enterprise data cannot leave the trust boundary.',
  ],
]

const processSteps = [
  {
    title: 'Apply',
    text: 'Send the workload, team, stage, and what needs to stay private.',
  },
  {
    title: 'Technical review',
    text: 'We map the right runtime, proof path, and launch support.',
  },
  {
    title: 'Build with credits',
    text: 'Qualified teams receive credits and engineering access within 48 hours.',
  },
]

const storyRows = [
  {
    name: 'Apillon',
    category: 'Web3 development platform',
    result: 'Confidential cloud services',
    mark: 'A',
  },
  {
    name: 'Blormmy',
    category: 'AI-powered platform',
    result: 'Privacy-first AI deployments',
    mark: 'B',
  },
  {
    name: 'Kosher Capital',
    category: 'Financial technology',
    result: 'Sensitive data workflows',
    mark: 'K',
  },
]

const faqs = [
  ['Do you take equity?', 'No. The program is credit and engineering support.'],
  [
    'Who should apply?',
    'Pre-seed to Series A teams building with private or verifiable AI.',
  ],
  [
    'Do we need TEE experience?',
    'No. Bring the product and workload context; we help with the path.',
  ],
  [
    'Can international startups apply?',
    'Yes. The program is open to teams worldwide.',
  ],
]

export default function StartupProgramClient() {
  return (
    <ExaSurface className="min-h-screen w-full overflow-x-hidden bg-background text-foreground">
      <main>
        <HeroSection />
        <ApplicationSection />
        <BenefitSection />
        <FitSection />
        <ProcessSection />
        <StoriesSection />
        <FaqSection />
      </main>
    </ExaSurface>
  )
}

function HeroSection() {
  return (
    <section className="border-border border-b bg-[#f7f8f3] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
        <div className="max-w-[720px]">
          <p className="exa-kicker font-mono">Startup Program</p>
          <h1 className="mt-4 text-balance text-[44px] leading-[.96] [overflow-wrap:anywhere] sm:text-[64px] lg:text-[72px]">
            Private AI startup credits.
          </h1>
          <p className="mt-5 max-w-[610px] text-[18px] leading-7 text-muted-foreground">
            Credits, GPU TEE capacity, and engineering review for startups
            building private or verifiable AI products.
          </p>

          <div className="mt-6 grid max-w-[680px] gap-px border border-border bg-border sm:grid-cols-3">
            {[
              ['Decision', '48 hours'],
              ['Credit pool', '$1,000'],
              ['Best fit', 'pre-seed to Series A'],
            ].map(([label, value]) => (
              <div key={label} className="bg-background p-3 sm:p-4">
                <p className="font-mono text-[11px] text-muted-foreground">
                  {label}
                </p>
                <p className="mt-2 text-[20px] leading-tight">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-border bg-[#101310] p-5 text-white">
          <p className="font-mono text-[12px] text-white/45">
            What the review maps
          </p>
          <div className="mt-5 grid gap-px bg-white/15">
            {[
              ['Runtime', 'CVM, GPU TEE, or model API'],
              ['Proof', 'What users need to verify'],
              ['Launch', 'Credits, support, and demo path'],
            ].map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[92px_1fr] gap-4 bg-[#101310] px-4 py-3"
              >
                <p className="font-mono text-[11px] text-white/42">{label}</p>
                <p className="text-[15px] leading-5 text-white/82">{value}</p>
              </div>
            ))}
          </div>
          <a
            href="#startup-application"
            className="mt-5 inline-flex h-11 items-center justify-center gap-2 border border-primary bg-primary px-4 text-[15px] text-primary-foreground transition hover:bg-primary/90"
          >
            Apply below
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

function ApplicationSection() {
  return (
    <section
      id="startup-application"
      className="border-border border-b px-5 py-8 sm:px-8 lg:px-12 lg:py-10"
    >
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-6 lg:grid-cols-[300px_1fr] lg:items-start">
        <div>
          <p className="exa-kicker font-mono">Application</p>
          <h2 className="exa-section-title mt-4">Send the build context.</h2>
          <p className="mt-5 text-[15px] leading-6 text-muted-foreground">
            One note is enough: product, stage, private data, and the proof your
            users or customers need.
          </p>
        </div>
        <ApplicationForm />
      </div>
    </section>
  )
}

function ApplicationForm() {
  const [status, setStatus] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = new FormData(event.currentTarget)
    const body = [
      `Name: ${String(form.get('name') || '')}`,
      `Email: ${String(form.get('email') || '')}`,
      `Company: ${String(form.get('company') || '')}`,
      `Stage: ${String(form.get('stage') || '')}`,
      '',
      'What are you building?',
      String(form.get('message') || ''),
    ].join('\n')

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      'Phala Startup Program application',
    )}&body=${encodeURIComponent(body)}`
    setStatus('Opening your email client...')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid w-full max-w-full gap-px border border-border bg-border"
    >
      <div className="grid gap-px bg-border sm:grid-cols-[1fr_auto] sm:items-stretch">
        <div className="bg-card p-4">
          <p className="font-mono text-[12px] text-muted-foreground">
            Startup Program application
          </p>
          <p className="mt-2 text-[22px] leading-tight">
            Tell us what you are building.
          </p>
        </div>
        <div className="flex items-center bg-card p-4">
          <p className="font-mono text-[12px] text-muted-foreground">
            48-hour review target
          </p>
        </div>
      </div>

      <div className="grid gap-px bg-border sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" required />
        <Field
          label="Work email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </div>

      <div className="grid gap-px bg-border sm:grid-cols-2">
        <Field label="Company" name="company" autoComplete="organization" />
        <label className="grid gap-3 bg-card p-4">
          <span className="font-mono text-[11px] text-muted-foreground">
            Stage
          </span>
          <select
            name="stage"
            className="h-10 w-full border border-border bg-background px-3 text-[15px] outline-none transition focus:border-foreground"
            defaultValue=""
          >
            <option value="" disabled>
              Select stage
            </option>
            <option>Pre-seed</option>
            <option>Seed</option>
            <option>Series A</option>
            <option>Prototype</option>
            <option>Other</option>
          </select>
        </label>
      </div>

      <label className="grid gap-3 bg-card p-4">
        <span className="font-mono text-[11px] text-muted-foreground">
          Product context
        </span>
        <textarea
          name="message"
          required
          rows={4}
          placeholder="What needs to stay private? What do you need to prove?"
          className="w-full resize-y border border-border bg-background px-3 py-3 text-[15px] leading-6 outline-none transition placeholder:text-muted-foreground focus:border-foreground"
        />
      </label>

      <div className="flex flex-col gap-3 bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] leading-5 text-muted-foreground">
          We reply from {CONTACT_EMAIL}.
        </p>
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center gap-2 border border-primary bg-primary px-4 text-[15px] text-primary-foreground transition hover:bg-primary/90"
        >
          Apply now
          <ArrowRight className="size-4" />
        </button>
      </div>

      {status ? (
        <p className="bg-card px-5 pb-5 text-[13px] text-muted-foreground">
          {status}
        </p>
      ) : null}
    </form>
  )
}

function BenefitSection() {
  return (
    <section className="border-border border-b bg-[#101310] px-5 py-8 text-white sm:px-8 lg:px-12 lg:py-10">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="grid gap-px border border-white/15 bg-white/15 lg:grid-cols-[1fr_1.25fr]">
          <div className="bg-[#101310] p-5 sm:p-6">
            <p className="font-mono text-[12px] text-white/45">
              Startup ecosystem
            </p>
            <h2 className="mt-4 max-w-[440px] text-[30px] leading-[1.04] sm:text-[38px]">
              Build near the teams already shaping private AI.
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-px bg-white/15 sm:grid-cols-3">
            {partnerLogos.map((partner) => (
              <div
                key={partner.name}
                className="flex min-h-24 items-center justify-center bg-[#f7f8f3] p-5"
              >
                {/** biome-ignore lint/performance/noImgElement: static partner logo */}
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  className="max-h-9 max-w-32 object-contain opacity-78 grayscale"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-px grid gap-px border border-white/15 bg-white/15 lg:grid-cols-3">
          {benefitLanes.map((benefit) => (
            <div key={benefit.label} className="bg-[#101310] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[12px] text-white/45">
                  {benefit.label}
                </p>
                <CheckCircle2 className="size-5 text-primary" />
              </div>
              <h2 className="mt-4 text-[27px] leading-none sm:text-[32px]">
                {benefit.value}
              </h2>
              <p className="mt-3 text-[14px] leading-6 text-white/68">
                {benefit.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FitSection() {
  return (
    <section className="border-border border-b px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-8 lg:grid-cols-[340px_1fr] lg:items-start">
        <div>
          <p className="exa-kicker font-mono">Best fit</p>
          <h2 className="exa-section-title mt-4">
            Teams building around private data or verifiable execution.
          </h2>
        </div>
        <div className="grid gap-px border border-border bg-border md:grid-cols-2">
          {fitRows.map(([title, text]) => (
            <div key={title} className="bg-card p-5">
              <CircleCheck className="size-5 text-primary" />
              <h3 className="mt-5 text-[22px] leading-tight">{title}</h3>
              <p className="mt-3 text-[15px] leading-6 text-muted-foreground">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessSection() {
  return (
    <section className="border-border border-b bg-[#f7f8f3] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="exa-kicker font-mono">Program path</p>
            <h2 className="exa-section-title mt-4">
              Three steps. One clear decision.
            </h2>
          </div>
          <div className="flex items-center gap-2 font-mono text-[13px] text-muted-foreground">
            <Clock3 className="size-4 text-primary" />
            48-hour review target
          </div>
        </div>

        <div className="mt-8 grid gap-px border border-border bg-border lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <div key={step.title} className="bg-background p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[13px] text-muted-foreground">
                  0{index + 1}
                </p>
                <div className="h-px flex-1 bg-border" />
              </div>
              <h3 className="mt-6 text-[28px] leading-tight">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-6 text-muted-foreground">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function StoriesSection() {
  return (
    <section className="border-border border-b px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
      <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 gap-8 lg:grid-cols-[340px_1fr] lg:items-start">
        <div>
          <p className="exa-kicker font-mono">Proof points</p>
          <h2 className="exa-section-title mt-4">
            Startup support for teams already shipping.
          </h2>
        </div>
        <div className="grid gap-px border border-border bg-border md:grid-cols-3">
          {storyRows.map((story) => (
            <div key={story.name} className="grid bg-card p-5">
              <div className="flex size-12 items-center justify-center border border-border bg-background font-mono text-[18px]">
                {story.mark}
              </div>
              <p className="mt-6 text-[24px] leading-tight">{story.name}</p>
              <p className="mt-2 font-mono text-[12px] text-muted-foreground">
                {story.category}
              </p>
              <p className="mt-5 border-border border-t pt-4 text-[15px] leading-6">
                {story.result}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FaqSection() {
  const translate = useT()
  const items = faqs.map(([question, answer], index) => [
    translate(`startupProgram.faq.items.${index}.question`, question),
    translate(`startupProgram.faq.items.${index}.answer`, answer),
  ])

  return (
    <section className="px-5 py-10 sm:px-8 lg:px-12 lg:py-12">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="grid gap-px border border-border bg-border md:grid-cols-2">
          {items.map(([question, answer]) => (
            <div key={question} className="bg-card p-5">
              <h2 className="text-[24px] leading-tight">{question}</h2>
              <p className="mt-3 text-[15px] leading-6 text-muted-foreground">
                {answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = 'text',
  autoComplete,
  required,
}: {
  label: string
  name: string
  type?: string
  autoComplete?: string
  required?: boolean
}) {
  return (
    <label className="grid gap-3 bg-card p-4">
      <span className="font-mono text-[11px] text-muted-foreground">
        {label}
      </span>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        className="h-10 w-full border border-border bg-background px-3 text-[15px] outline-none transition focus:border-foreground"
      />
    </label>
  )
}
