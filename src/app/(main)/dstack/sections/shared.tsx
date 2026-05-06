import type { ReactNode } from 'react'

export function PageContainer({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
      {children}
    </div>
  )
}

const buttonBase =
  'inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border px-4 text-[15px] leading-none transition'

export function PrimaryLink({
  href,
  children,
  dark = false,
}: {
  href: string
  children: ReactNode
  dark?: boolean
}) {
  return (
    <a
      className={`${buttonBase} ${
        dark
          ? 'border-[#070908] bg-[#070908] text-white hover:border-primary'
          : 'border-primary bg-primary text-primary-foreground hover:bg-primary/85'
      }`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  )
}

export function SecondaryLink({
  href,
  children,
  dark = false,
}: {
  href: string
  children: ReactNode
  dark?: boolean
}) {
  return (
    <a
      className={`${buttonBase} ${
        dark
          ? 'border-white/15 bg-white/5 text-white hover:border-primary'
          : 'border-border bg-[#fbfcf8] text-foreground hover:bg-muted'
      }`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  )
}

export function QuietLink({
  href,
  children,
  dark = false,
}: {
  href: string
  children: ReactNode
  dark?: boolean
}) {
  return (
    <a
      className={`${buttonBase} ${
        dark
          ? 'border-white/12 bg-transparent text-white/75 hover:border-white/35 hover:text-white'
          : 'border-transparent bg-transparent text-foreground hover:border-border hover:bg-[#fbfcf8]'
      }`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string
  title: string
  copy: string
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.76fr_1fr] lg:items-center">
      <div>
        <p className="mb-4 text-[13px] text-muted-foreground">{eyebrow}</p>
        <h2 className="dstack-section-title max-w-3xl text-foreground">
          {title}
        </h2>
      </div>
      <p className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end">
        {copy}
      </p>
    </div>
  )
}
