import type { ReactNode } from 'react'

import { Badge } from '@/components/ui/badge'

interface HowItWorksSectionProps {
  badge?: string
  title: string
  subtitle: string
  children: ReactNode
}

export function HowItWorksSection({
  badge = 'How it works',
  title,
  subtitle,
  children,
}: HowItWorksSectionProps) {
  return (
    <section className="py-32">
      <div className="container">
        <div className="flex flex-col items-center gap-6 text-center">
          <Badge variant="outline" className="rounded-full">
            {badge}
          </Badge>
          <h2 className="font-display font-semibold text-foreground text-3xl leading-tight md:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground">{subtitle}</p>
        </div>
        <div className="mt-16 mx-auto max-w-7xl">{children}</div>
      </div>
    </section>
  )
}
