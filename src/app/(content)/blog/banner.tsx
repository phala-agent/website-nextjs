import { format } from 'date-fns'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { CdnImage } from '@/components/ui/cdn-image'
import { type Locale, localizeHref } from '@/i18n/config'
import { buildCoverUrl } from '@/lib/image-url'
import type { ParsedListPage } from '@/lib/notion-client'

function ArticleImage({
  page,
  priority = false,
}: {
  page: ParsedListPage
  priority?: boolean
}) {
  return (
    <div className="overflow-hidden rounded-[4px] border border-border bg-[#f7f8f3]">
      <CdnImage
        className="aspect-[1200/630] w-full object-cover transition duration-300 group-hover:scale-[1.025]"
        width={priority ? 1200 : 824}
        height={priority ? 630 : 433}
        src={buildCoverUrl(page.id, page.lastEditedTime)}
        alt={page.title}
        sizes={
          priority
            ? '(min-width: 1024px) 760px, 100vw'
            : '(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw'
        }
      />
    </div>
  )
}

function ArticleMeta({ page }: { page: ParsedListPage }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {page.tags.slice(0, 2).map((tag, i) => (
        <span
          key={`tag-${page.id}-${tag}-${i}`}
          className="border border-border bg-background px-2.5 py-1 font-mono text-[11px] uppercase tracking-[.08em] text-muted-foreground"
        >
          {tag}
        </span>
      ))}
    </div>
  )
}

function ArticleDate({ page }: { page: ParsedListPage }) {
  if (!page.publishedDate) return null

  return (
    <p
      className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground"
      suppressHydrationWarning
    >
      {format(new Date(page.publishedDate), 'MMM dd, yyyy')}
    </p>
  )
}

export default function Banners({
  pages,
  locale,
}: {
  pages: ParsedListPage[]
  locale: Locale
}) {
  const hrefFor = (href: string) => localizeHref(href, locale)

  if (!pages || pages.length === 0) {
    return null
  }

  const [major, ...secondary] = pages.slice(0, 3)

  return (
    <section className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,.65fr)]">
      <Link
        href={hrefFor(`/posts/${major.slug}`)}
        prefetch={false}
        className="group block space-y-4"
        aria-label={`Read ${major.title}`}
      >
        <ArticleImage page={major} priority />
        <div className="space-y-3">
          <ArticleMeta page={major} />
          <h2 className="exa-blog-feature-title max-w-[780px] text-pretty transition group-hover:text-muted-foreground">
            {major.title}
          </h2>
          <div className="flex items-center gap-3">
            <ArticleDate page={major} />
            <ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-foreground" />
          </div>
        </div>
      </Link>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
        {secondary.map((page) => (
          <Link
            key={page.id}
            href={hrefFor(`/posts/${page.slug}`)}
            prefetch={false}
            className="group block space-y-3"
            aria-label={`Read ${page.title}`}
          >
            <ArticleImage page={page} />
            <div className="space-y-2">
              <ArticleMeta page={page} />
              <h3 className="exa-blog-card-title line-clamp-2 min-h-[49px] text-pretty transition group-hover:text-muted-foreground">
                {page.title}
              </h3>
              <ArticleDate page={page} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
