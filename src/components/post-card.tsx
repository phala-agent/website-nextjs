import { format } from 'date-fns'
import Image from 'next/image'
import Link from 'next/link'

import TagLink from '@/components/tag-link'
import { CdnImage } from '@/components/ui/cdn-image'
import { buildCoverUrl } from '@/lib/image-url'
import type { ParsedListPage } from '@/lib/notion-client'

export default function PostCard({
  page,
  basePath = '/posts',
}: {
  page: ParsedListPage
  basePath?: string
}) {
  if (!page) {
    return null
  }
  const tagBasePath = basePath === '/learn' ? '/learn/tags' : '/tags'

  return (
    <article className="group flex h-full flex-col border-border border-r border-b bg-background transition hover:bg-[#fbfff0]">
      <div className="overflow-hidden border-border border-b">
        <Link href={`${basePath}/${page.slug}`}>
          {page.cover ? (
            <CdnImage
              className="aspect-412/230 w-full object-cover transition duration-300 group-hover:scale-[1.035]"
              width={824}
              height={460}
              alt={page.title}
              src={buildCoverUrl(page.id, page.lastEditedTime)}
            />
          ) : (
            <Image
              className="aspect-412/230 h-full w-full object-cover transition duration-300 group-hover:scale-[1.035]"
              width={824}
              height={460}
              alt={page.title}
              src="/blog/default_cover.jpg"
            />
          )}
        </Link>
      </div>
      <div className="flex grow flex-col justify-between gap-y-5 p-5">
        <div className="flex flex-col gap-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {page.tags.slice(0, 3).map((tag, i) => (
              <div key={`${page.id}-${tag}-${i}`}>
                <TagLink href={`${tagBasePath}/${tag}`}>{tag}</TagLink>
              </div>
            ))}
          </div>
          <h2 className="text-pretty text-xl font-semibold leading-tight">
            <Link
              href={`${basePath}/${page.slug}`}
              className="transition hover:text-[#6f9900]"
            >
              {page.title}
            </Link>
          </h2>
        </div>
        {page.publishedDate && (
          <div className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
            <p suppressHydrationWarning>
              {format(new Date(page.publishedDate), 'MMM dd, yyyy')}
            </p>
          </div>
        )}
      </div>
    </article>
  )
}
