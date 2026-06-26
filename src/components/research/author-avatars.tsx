import { Github } from 'lucide-react'
import Image from 'next/image'

import {
  type AuthorInfo,
  authorInitials,
  getAuthors,
} from '@/data/research-authors'
import { cn } from '@/lib/utils'

const SIZE: Record<'sm' | 'md', string> = {
  sm: 'size-6 text-[9px]',
  md: 'size-8 text-[11px]',
}

function Avatar({
  author,
  size,
  className,
}: {
  author: AuthorInfo
  size: 'sm' | 'md'
  className?: string
}) {
  const px = size === 'sm' ? 24 : 32
  if (author.avatar) {
    return (
      <Image
        src={author.avatar}
        alt={author.name}
        width={px}
        height={px}
        title={author.name}
        className={cn(
          'rounded-full object-cover ring-2 ring-card',
          SIZE[size],
          className,
        )}
      />
    )
  }
  // External co-author: initials monogram.
  return (
    <span
      title={author.name}
      className={cn(
        'inline-flex items-center justify-center rounded-full bg-base-200 font-mono font-medium text-muted-foreground uppercase ring-2 ring-card',
        SIZE[size],
        className,
      )}
    >
      {authorInitials(author.name)}
    </span>
  )
}

/** Overlapping avatar stack with a +N overflow chip, for cards. */
export function AuthorAvatars({
  authors,
  max = 4,
  size = 'sm',
  className,
}: {
  authors: string[]
  max?: number
  size?: 'sm' | 'md'
  className?: string
}) {
  const list = getAuthors(authors)
  const shown = list.slice(0, max)
  const overflow = list.length - shown.length

  return (
    <div className={cn('flex items-center', className)}>
      {shown.map((author, i) => (
        <Avatar
          key={author.name}
          author={author}
          size={size}
          className={i > 0 ? '-ml-2' : undefined}
        />
      ))}
      {overflow > 0 && (
        <span
          className={cn(
            '-ml-2 inline-flex items-center justify-center rounded-full bg-foreground font-mono text-background ring-2 ring-card',
            SIZE[size],
          )}
        >
          +{overflow}
        </span>
      )}
    </div>
  )
}

/** Author chips with avatar + name; Phala members link to GitHub. Detail page. */
export function AuthorList({
  authors,
  className,
}: {
  authors: string[]
  className?: string
}) {
  const list = getAuthors(authors)
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {list.map((author) => {
        const inner = (
          <>
            <Avatar author={author} size="md" className="ring-0" />
            <span className="text-[13px] text-foreground">{author.name}</span>
            {author.github && (
              <Github className="size-3.5 text-muted-foreground transition group-hover/author:text-foreground" />
            )}
          </>
        )
        const base =
          'inline-flex items-center gap-2 rounded-full border border-border bg-card py-1 pr-3 pl-1'
        if (author.github) {
          return (
            <a
              key={author.name}
              href={`https://github.com/${author.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                base,
                'group/author transition hover:border-foreground/30 hover:bg-[#f4ffd8]',
              )}
            >
              {inner}
            </a>
          )
        }
        return (
          <span key={author.name} className={base}>
            {inner}
          </span>
        )
      })}
    </div>
  )
}
