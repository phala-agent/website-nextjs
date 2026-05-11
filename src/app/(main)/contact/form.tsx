'use client'

import { ArrowRight } from 'lucide-react'
import { type FormEvent, useState } from 'react'

import { useT } from '@/i18n/client'

const CONTACT_EMAIL = 'cloud@phala.network'

export default function Form() {
  const translate = useT()
  const [status, setStatus] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '')
    const email = String(form.get('email') || '')
    const company = String(form.get('company') || '')
    const interest = String(form.get('interest') || '')
    const message = String(form.get('message') || '')

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${company || '-'}`,
      `Interest: ${interest || '-'}`,
      '',
      'Context:',
      message,
    ].join('\n')

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(translate(
      'contact.subject',
      'Phala contact request',
    ))}&body=${encodeURIComponent(body)}`

    window.location.href = mailto
    setStatus(translate('contact.opening', 'Opening your email client...'))
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-px bg-border">
      <div className="bg-card p-4 sm:p-5">
        <p className="exa-kicker font-mono">
          {translate('contact.formEyebrow', 'Start here')}
        </p>
        <h2 className="mt-2 text-[24px] leading-[1.04] [overflow-wrap:anywhere] sm:text-[32px]">
          {translate('contact.formTitle', 'Tell us what you are building.')}
        </h2>
      </div>

      <div className="grid gap-px bg-border md:grid-cols-2">
        <Field
          label={translate('contact.name', 'Your name')}
          name="name"
          autoComplete="name"
          required
        />
        <Field
          label={translate('contact.email', 'Work email')}
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </div>

      <div className="grid gap-px bg-border md:grid-cols-2">
        <Field
          label={translate('contact.company', 'Company')}
          name="company"
          autoComplete="organization"
        />
        <label className="grid gap-2 bg-card p-4">
          <span className="font-mono text-[11px] text-muted-foreground">
            {translate('contact.interest', 'Interest')}
          </span>
          <select
            name="interest"
            className="h-10 w-full border border-border bg-background px-3 text-[15px] outline-none transition focus:border-foreground"
            defaultValue=""
          >
            <option value="" disabled>
              {translate('contact.selectOne', 'Select one')}
            </option>
            <option>{translate('contact.interestPrivateAI', 'Private AI')}</option>
            <option>{translate('contact.interestGpu', 'GPU TEE capacity')}</option>
            <option>{translate('contact.interestDstack', 'dstack')}</option>
            <option>
              {translate('contact.interestSecurity', 'Security / compliance')}
            </option>
            <option>{translate('contact.interestOther', 'Other')}</option>
          </select>
        </label>
      </div>

      <label className="grid gap-2 bg-card p-4">
        <span className="font-mono text-[11px] text-muted-foreground">
          {translate('contact.context', 'Context')}
        </span>
        <textarea
          name="message"
          required
          rows={4}
          placeholder={translate(
            'contact.placeholder',
            'What needs to stay private? What needs to be proven?',
          )}
          className="w-full resize-y border border-border bg-background px-3 py-2 text-[15px] leading-6 outline-none transition placeholder:text-muted-foreground focus:border-foreground"
        />
      </label>

      <div className="flex flex-col gap-3 bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] leading-5 text-muted-foreground">
          {translate('contact.reply', `We usually reply from ${CONTACT_EMAIL}.`).replace(
            '{email}',
            CONTACT_EMAIL,
          )}
        </p>
        <button
          type="submit"
          className="inline-flex h-10 items-center justify-center gap-2 border border-primary bg-primary px-4 text-[15px] text-primary-foreground transition hover:bg-primary/90"
        >
          {translate('contact.send', 'Send request')}
          <ArrowRight className="size-4" />
        </button>
      </div>

      {status ? (
        <p className="bg-card px-4 pb-4 text-[13px] text-muted-foreground">
          {status}
        </p>
      ) : null}
    </form>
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
    <label className="grid gap-2 bg-card p-4">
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
