'use client'

import { format } from 'date-fns'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import TagLink from '@/components/tag-link'
import { CdnImage } from '@/components/ui/cdn-image'
import { useLocalizedHref } from '@/i18n/client'
import { buildCoverUrl } from '@/lib/image-url'
import type { ParsedListPage } from '@/lib/notion-client'

export default function PostCard({
  page,
  basePath = '/posts',
  prefetch,
}: {
  page: ParsedListPage
  basePath?: string
  prefetch?: boolean
}) {
  const hrefFor = useLocalizedHref()

  if (!page) {
    return null
  }
  const tagBasePath = basePath === '/learn' ? '/learn/tags' : '/tags'
  const postHref = hrefFor(`${basePath}/${page.slug}`)

  return (
    <article className="group relative flex h-full flex-col bg-background transition">
      <Link
        href={postHref}
        prefetch={prefetch}
        className="absolute inset-0 z-10"
        aria-label={`Read ${page.title}`}
      />
      <div className="pointer-events-none overflow-hidden rounded-[4px] border border-border bg-[#f7f8f3]">
        {page.cover ? (
          <CdnImage
            className="aspect-[1200/630] w-full object-cover transition duration-300 group-hover:scale-[1.025]"
            width={824}
            height={433}
            alt={page.title}
            src={buildCoverUrl(page.id, page.lastEditedTime)}
            sizes="(min-width: 1280px) 370px, (min-width: 768px) 50vw, 100vw"
          />
        ) : (
          <Image
            className="aspect-[1200/630] h-full w-full object-cover transition duration-300 group-hover:scale-[1.025]"
            width={824}
            height={433}
            alt={page.title}
            src="/blog/default_cover.jpg"
          />
        )}
      </div>
      <div className="pointer-events-none flex grow flex-col justify-between gap-y-5 pt-4">
        <div className="flex flex-col gap-y-3">
          <div className="pointer-events-auto relative z-20 flex flex-wrap items-center gap-2">
            {page.tags.slice(0, 3).map((tag, i) => (
              <div key={`${page.id}-${tag}-${i}`}>
                <TagLink
                  href={hrefFor(`${tagBasePath}/${encodeURIComponent(tag)}`)}
                >
                  {tag}
                </TagLink>
              </div>
            ))}
          </div>
          <h2 className="exa-blog-card-title line-clamp-2 min-h-[49px] text-pretty transition group-hover:text-muted-foreground">
            {page.title}
          </h2>
        </div>
        {page.publishedDate && (
          <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
            <p suppressHydrationWarning>
              {format(new Date(page.publishedDate), 'MMM dd, yyyy')}
            </p>
            <ArrowRight className="size-4 transition group-hover:translate-x-1 group-hover:text-foreground" />
          </div>
        )}
      </div>
    </article>
  )
}
