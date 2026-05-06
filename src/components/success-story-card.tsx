'use client'

import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link, { type LinkProps } from 'next/link'

import type { SuccessStory } from '@/data/success-stories-data'
import { cn } from '@/lib/utils'

interface SuccessStoryCardProps
  extends Omit<LinkProps, 'href'>,
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  story: SuccessStory
  className?: string
}

export const SuccessStoryCard = ({
  story,
  className,
  ...props
}: SuccessStoryCardProps) => {
  const category = story.category.replace('\n', ' / ')
  const visibleStats = story.stats
    .slice(0, 2)
    .map((stat) => stat.replace('• ', ''))

  return (
    <Link
      href={`/success-stories/${story.slug}`}
      className={cn(
        'group grid h-full min-h-[330px] grid-rows-[150px_1fr] overflow-hidden bg-background text-foreground transition duration-300 hover:bg-[#fbfff3]',
        className,
      )}
      {...props}
    >
      <div className={cn('relative overflow-hidden', story.bgColor)}>
        <Image
          src={story.bgImage}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-center transition duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070908]/30 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 bg-[#070908]/86 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[.08em] text-primary">
          {category}
        </div>
      </div>

      <div className="flex min-h-0 flex-col border-border border-t p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="max-w-[18rem] text-[22px] leading-[1.08] text-foreground">
            {story.title}
          </h3>
          <div className="flex size-9 shrink-0 items-center justify-center border border-border bg-background text-foreground transition group-hover:border-primary group-hover:bg-primary">
            <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>

        <p className="mt-3 line-clamp-3 text-[14px] leading-6 text-muted-foreground">
          {story.description}
        </p>

        <div className="mt-auto grid gap-px border border-border bg-border">
          {visibleStats.map((stat, index) => (
            <div
              key={`${story.id}-stat-${index}`}
              className="bg-background px-3 py-2 font-mono text-[11px] uppercase leading-snug tracking-[.04em] text-muted-foreground transition group-hover:bg-[#f7f8f3]"
            >
              {stat}
            </div>
          ))}
        </div>
      </div>
    </Link>
  )
}
