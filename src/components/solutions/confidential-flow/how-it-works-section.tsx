import type { ReactNode } from 'react'

import { Badge } from '@/components/ui/badge'
import { getRequestLocale, getSourceT } from '@/i18n/server'

interface HowItWorksSectionProps {
  badge?: string
  title: string
  subtitle: string
  children: ReactNode
}

export async function HowItWorksSection({
  badge = 'How it works',
  title,
  subtitle,
  children,
}: HowItWorksSectionProps) {
  const locale = await getRequestLocale()
  const translateSource = getSourceT(locale)
  const translatedBadge =
    badge === 'How it works' ? translateSource('How it works') : translateSource(badge)

  return (
    <section className="py-32">
      <div className="container">
        <div className="flex flex-col items-center gap-6 text-center">
          <Badge variant="outline" className="rounded-full">
            {translatedBadge}
          </Badge>
          <h2 className="font-display font-semibold text-foreground text-3xl leading-tight md:text-4xl lg:text-5xl">
            {translateSource(title)}
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground">
            {translateSource(subtitle)}
          </p>
        </div>
        <div className="mt-16 mx-auto max-w-7xl">{children}</div>
      </div>
    </section>
  )
}
