'use client'

import { format } from 'date-fns'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import TagLink from '@/components/tag-link'
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel'
import { CdnImage } from '@/components/ui/cdn-image'
import { buildCoverUrl } from '@/lib/image-url'
import type { ParsedListPage } from '@/lib/notion-client'
import { cn } from '@/lib/utils'

export default function Banners({ pages }: { pages: ParsedListPage[] }) {
  const [api, setApi] = useState<CarouselApi>()
  const [selectedIndex, setSelectedIndex] = useState(0)

  useEffect(() => {
    if (!api) return

    const onSelect = () => {
      setSelectedIndex(api.selectedScrollSnap())
    }

    onSelect()
    api.on('select', onSelect)

    return () => {
      api.off('select', onSelect)
    }
  }, [api])

  const scrollTo = (index: number) => {
    api?.scrollTo(index)
  }

  if (!pages) {
    return null
  }

  return (
    <div className="h-full w-full">
      <Carousel setApi={setApi}>
        <CarouselContent>
          {pages.map((page) => (
            <CarouselItem key={page.id}>
              <article className="grid w-full gap-px border border-border bg-border lg:grid-cols-[minmax(0,1fr)_420px]">
                <Link
                  href={`/posts/${page.slug}`}
                  className="block overflow-hidden bg-background"
                >
                  <CdnImage
                    className="aspect-872/487 w-full object-cover transition duration-300 hover:scale-[1.025]"
                    width={1744}
                    height={974}
                    src={buildCoverUrl(page.id, page.lastEditedTime)}
                    alt={page.title}
                  />
                </Link>
                <div
                  className={cn(
                    'flex min-h-60 flex-col justify-between bg-[#070908] text-white',
                    'p-6 sm:p-8',
                  )}
                >
                  <div className="flex flex-col gap-y-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {page.tags.map((tag, i) => (
                        <div key={`tag-${page.id}-${i}`}>
                          <TagLink href={`/tags/${tag}`}>{tag}</TagLink>
                        </div>
                      ))}
                    </div>
                    <h2 className="text-pretty text-3xl font-semibold leading-tight">
                      <Link
                        href={`/posts/${page.slug}`}
                        className="transition hover:text-[#c5ff2e]"
                      >
                        {page.title}
                      </Link>
                    </h2>
                  </div>
                  {page.publishedDate && (
                    <div className="font-mono text-xs uppercase tracking-[.08em] text-white/58">
                      <p suppressHydrationWarning>
                        {format(new Date(page.publishedDate), 'MMM dd, yyyy')}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="py-4 text-center">
        <div className="flex justify-center gap-2">
          {pages.map((_, index) => (
            <button
              key={`pagination-${
                // biome-ignore lint/suspicious/noArrayIndexKey: static
                index
              }`}
              type="button"
              onClick={() => scrollTo(index)}
              className={cn(
                'h-2.5 w-8 border border-border transition-colors',
                index === selectedIndex ? 'bg-[#c5ff2e]' : 'bg-background',
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
