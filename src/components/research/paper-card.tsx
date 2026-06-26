import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { paperCoverPath, type ResearchPaper } from '@/data/research-papers'
import { cn } from '@/lib/utils'
import { AuthorAvatars } from './author-avatars'

function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })
}

function formatAuthors(authors: string[]): string {
  if (authors.length <= 3) return authors.join(', ')
  return `${authors.slice(0, 2).join(', ')}, +${authors.length - 2}`
}

/** The rendered first page sitting on a soft mat — the paperswithcode "cover". */
function Cover({
  paper,
  priority,
  className,
}: {
  paper: ResearchPaper
  priority?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden bg-[#eceee6] ring-1 ring-border/70',
        className,
      )}
    >
      <Image
        src={paperCoverPath(paper)}
        alt={`First page of ${paper.title}`}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
        className="object-cover object-top transition duration-500 ease-out group-hover:scale-[1.035]"
      />
      {/* top sheen + bottom fade so the white page reads as a physical sheet */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-black/[0.06]" />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/[0.04]" />
    </div>
  )
}

interface PaperCardProps {
  paper: ResearchPaper
  href: string
  featured?: boolean
  priority?: boolean
  /** Localized "Read paper" CTA (featured variant only). */
  readPaperLabel?: string
  className?: string
}

export function PaperCard({
  paper,
  href,
  featured,
  priority,
  readPaperLabel = 'Read paper',
  className,
}: PaperCardProps) {
  if (featured) {
    return (
      <Link
        href={href}
        className={cn(
          'group grid items-stretch overflow-hidden rounded-[8px] border border-border bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition duration-300 hover:border-foreground/20 hover:shadow-[0_22px_48px_-28px_rgba(0,0,0,0.38)] sm:grid-cols-[200px_1fr] lg:grid-cols-[248px_1fr]',
          className,
        )}
      >
        <div className="p-4 sm:p-5">
          <Cover
            paper={paper}
            priority={priority}
            className="aspect-[1/1.3] w-full rounded-[4px] shadow-[0_12px_32px_-20px_rgba(0,0,0,0.5)]"
          />
        </div>
        <div className="flex flex-col justify-center p-5 pt-0 sm:p-6 sm:pl-1 lg:p-8 lg:pl-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-block size-1.5 rounded-full bg-primary" />
            <span className="font-mono text-[11px] uppercase tracking-[.1em] text-muted-foreground">
              {paper.category} · {formatDate(paper.date)}
            </span>
          </div>
          <h3 className="font-display mt-3 text-balance text-[24px] leading-[1.1] text-foreground lg:text-[30px]">
            {paper.title}
          </h3>
          <p className="mt-4 line-clamp-3 max-w-2xl text-[15px] leading-7 text-muted-foreground">
            {paper.summary}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <AuthorAvatars authors={paper.authors} size="md" max={5} />
            <span className="truncate font-mono text-[12px] text-muted-foreground">
              {formatAuthors(paper.authors)}
            </span>
            <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[.08em] text-foreground">
              {readPaperLabel}
              <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={href}
      className={cn(
        'group flex flex-col rounded-[6px] border border-border bg-card p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.4)]',
        className,
      )}
    >
      <Cover
        paper={paper}
        priority={priority}
        className="aspect-[1/1.31] w-full rounded-[3px] shadow-[0_8px_22px_-16px_rgba(0,0,0,0.55)]"
      />

      <div className="flex min-h-0 flex-1 flex-col px-1.5 pt-4 pb-1">
        <div className="flex items-center gap-2">
          <span className="inline-block size-1.5 rounded-full bg-primary" />
          <span className="truncate font-mono text-[10px] uppercase tracking-[.1em] text-muted-foreground">
            {paper.category}
          </span>
        </div>

        <h3 className="font-display mt-2.5 line-clamp-2 text-balance text-[17px] leading-[1.18] text-foreground">
          {paper.title}
        </h3>

        <div className="mt-auto flex items-center gap-2.5 pt-4 font-mono text-[11px] text-muted-foreground">
          <AuthorAvatars authors={paper.authors} size="sm" max={4} />
          <span className="truncate">{formatAuthors(paper.authors)}</span>
          <span className="ml-auto shrink-0 tabular-nums">
            {formatDate(paper.date)}
          </span>
        </div>
      </div>
    </Link>
  )
}
