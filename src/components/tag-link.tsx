import Link, { type LinkProps } from 'next/link'
import type { ReactNode } from 'react'

import { Badge } from '@/components/ui/badge'

export default function TagLink({
  children,
  ...props
}: LinkProps & { children: ReactNode; className?: string }) {
  return (
    <Badge
      asChild
      className="rounded-none border border-border bg-[#f7f8f3] font-mono text-[11px] uppercase tracking-[.08em] text-foreground shadow-none transition hover:border-foreground hover:bg-primary"
    >
      <Link {...props}>{children}</Link>
    </Badge>
  )
}
