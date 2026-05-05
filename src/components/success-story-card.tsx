'use client'

import { ArrowUpRight } from 'lucide-react'
import { getImageProps } from 'next/image'
import Link, { type LinkProps } from 'next/link'

import type { SuccessStory } from '@/data/success-stories-data'
import { getBackgroundImage } from '@/lib/image'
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
  const {
    props: { srcSet },
  } = getImageProps({
    alt: '',
    width: 640,
    height: 800,
    src: story.bgImage,
  })
  const backgroundImage = `${story.isDark ? 'linear-gradient(180deg, rgba(7,9,8,.18) 0%, rgba(7,9,8,.22) 42%, rgba(7,9,8,.78) 100%)' : 'linear-gradient(180deg, rgba(247,248,243,.9) 0%, rgba(247,248,243,.45) 42%, rgba(7,9,8,.72) 100%)'}, ${getBackgroundImage(srcSet)}`

  return (
    <Link
      href={`/success-stories/${story.slug}`}
      className={cn(
        'group relative flex aspect-[4/5] min-h-[400px] overflow-hidden bg-muted bg-cover bg-left-bottom p-5 text-white transition duration-300 hover:brightness-105',
        story.bgColor,
        className,
      )}
      style={{ backgroundImage }}
      {...props}
    >
      <div className="flex min-h-full flex-1 flex-col">
        <div className="flex items-start gap-4">
          <div className="flex-1 whitespace-pre-line font-mono text-xs uppercase tracking-[.08em] text-primary">
            {story.category}
          </div>
          <div className="flex size-10 shrink-0 items-center justify-center border border-white/35 bg-white/12 text-white transition group-hover:border-primary group-hover:bg-primary group-hover:text-[#070908]">
            <ArrowUpRight className="size-4" />
          </div>
        </div>

        <div className="mt-auto">
          <div className="mb-3 text-2xl leading-tight text-white">
            {story.title}
          </div>
          <div className="line-clamp-4 text-sm leading-relaxed text-white/78">
            {story.description}
          </div>
        </div>

        <div className="mt-5 border-white/22 border-t pt-4">
          {story.stats.map((stat, index) => (
            <div
              key={`${story.id}-stat-${index}`}
              className="border-white/16 border-b py-2 font-mono text-[11px] uppercase tracking-[.04em] text-white/74 last:border-b-0"
            >
              {stat.replace('• ', '')}
            </div>
          ))}
        </div>
      </div>
    </Link>
  )
}
