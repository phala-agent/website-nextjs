'use client'

import type { BlockObjectResponse } from '@notionhq/client/build/src/api-endpoints'
import { format } from 'date-fns'
import { ArrowLeft, Calendar, Check, Clock, Copy } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'

import { renderBlocks } from '@/components/notion-render/Block'
import TagLink from '@/components/tag-link'
import { CdnImage } from '@/components/ui/cdn-image'
import { useLocalizedHref, useT } from '@/i18n/client'
import { buildCoverUrl } from '@/lib/image-url'
import type { ParsedPage } from '@/lib/notion-client'
import { isInternalTag } from '@/lib/notion-tags'
import { cn } from '@/lib/utils'

interface Heading {
  id: string
  text: string
  level: number
}

interface Props {
  url: string
  page: ParsedPage
  basePath?: string
  breadcrumbLabel?: string
}

const extractHeadings = (blocks: BlockObjectResponse[]) => {
  const extractedHeadings: Heading[] = []
  const idCounts = new Map<string, number>()

  for (const block of blocks) {
    if (block.type === 'heading_2') {
      const text = block.heading_2.rich_text
        .map((item) => item.plain_text)
        .join('')
      if (!text) continue

      let id = text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim()

      // Handle duplicate IDs by appending a counter
      const count = idCounts.get(id) || 0
      if (count > 0) {
        id = `${id}-${count}`
      }
      idCounts.set(id.replace(/-\d+$/, ''), count + 1)

      extractedHeadings.push({ id, text, level: 2 })
    }
  }

  return extractedHeadings
}

export default function Post({
  url,
  page,
  basePath = '/blog',
  breadcrumbLabel = 'Blog',
}: Props) {
  const hrefFor = useLocalizedHref()
  const translate = useT()
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [isCopyingForAI, setIsCopyingForAI] = useState(false)

  const headings = useMemo(() => extractHeadings(page.blocks), [page.blocks])

  // Table of Contents intersection observer with improved active section tracking
  useEffect(() => {
    if (headings.length === 0) return

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      const visibleEntries = entries.filter((entry) => entry.isIntersecting)

      if (visibleEntries.length === 0) return

      // If multiple sections are visible, prioritize the one closest to the top
      let activeEntry = visibleEntries[0]
      let minDistance = Math.abs(visibleEntries[0].boundingClientRect.top)

      for (const entry of visibleEntries) {
        const distance = Math.abs(entry.boundingClientRect.top)
        if (distance < minDistance) {
          minDistance = distance
          activeEntry = entry
        }
      }

      setActiveSection(activeEntry.target.id)
    }

    const observer = new IntersectionObserver(observerCallback, {})

    // Observe all heading elements
    headings.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [headings])

  // Copy content for AI function
  const copyForAI = useCallback(async () => {
    setIsCopyingForAI(true)
    try {
      const markdownContent = `# ${page.title}

**Published:** ${format(new Date(page.publishedTime), 'MMMM dd, yyyy')}
**Tags:** ${page.tags.join(', ')}
**URL:** ${url}${basePath}/${page.slug}

---

${page.markdown}`

      await navigator.clipboard.writeText(markdownContent)
      setTimeout(() => setIsCopyingForAI(false), 2000)
    } catch (err) {
      console.error('Failed to copy content for AI:', err)
      setIsCopyingForAI(false)
    }
  }, [
    page.title,
    page.publishedTime,
    page.tags,
    page.slug,
    page.markdown,
    url,
    basePath,
  ])

  // Get cover image URL
  const coverImageUrl = buildCoverUrl(page.id, page.lastEditedTime)
  const localizedBasePath = hrefFor(basePath)
  const tagBasePath = basePath === '/learn' ? '/learn/tags' : '/tags'

  // Render table of contents
  const renderTableOfContents = () => {
    if (headings.length === 0) return null

    return (
      <div className="border border-border bg-background p-4">
        <span className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
          {translate('content.post.onThisPage', 'On this page')}
        </span>
        <nav className="mt-4">
          <ul className="space-y-3">
            {headings.map((heading) => (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  className={cn(
                    'line-clamp-2 text-sm leading-snug text-muted-foreground transition hover:text-foreground',
                    activeSection === heading.id && 'text-foreground',
                  )}
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    )
  }

  return (
    <section>
      <header className="border-border border-b bg-[#f7f8f3] px-5 pt-8 pb-10 sm:px-8 lg:px-12 lg:pt-10">
        <div className="mx-auto grid w-full max-w-[1180px] gap-8 lg:grid-cols-[minmax(0,820px)_240px] lg:gap-20">
          <div>
            <a
              href={localizedBasePath}
              className="mb-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.08em] text-muted-foreground transition hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              {breadcrumbLabel}
            </a>
            <div className="flex flex-wrap gap-2">
              {page.tags
                .filter((tag) => !isInternalTag(tag))
                .slice(0, 4)
                .map((tag) => (
                  <TagLink
                    key={`hero-tag-${tag}`}
                    href={hrefFor(`${tagBasePath}/${encodeURIComponent(tag)}`)}
                  >
                    {tag}
                  </TagLink>
                ))}
            </div>
            <h1 className="exa-blog-detail-title mt-5 max-w-[820px] text-balance">
              {page.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[14px] text-muted-foreground">
              {page.publishedTime && (
                <span
                  className="inline-flex items-center gap-2"
                  suppressHydrationWarning
                >
                  <Calendar className="size-4" />
                  {format(new Date(page.publishedTime), 'MMM dd, yyyy')}
                </span>
              )}
              <span className="inline-flex items-center gap-2">
                <Clock className="size-4" />
                {translate('content.post.readTime', '5 min read')}
              </span>
              <button
                type="button"
                onClick={copyForAI}
                disabled={isCopyingForAI}
                title={translate(
                  'content.post.copyTitle',
                  'Copy article content in markdown format for AI',
                )}
                className="inline-flex h-9 items-center gap-2 border border-border bg-background px-3 text-[14px] text-foreground transition hover:bg-primary disabled:opacity-60"
              >
                {isCopyingForAI ? (
                  <>
                    <Check className="size-3.5" />
                    {translate('content.post.copied', 'Copied')}
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    {translate('content.post.copyForAi', 'Copy for AI')}
                  </>
                )}
              </button>
            </div>

            {page.cover && (
              <CdnImage
                src={coverImageUrl}
                alt={page.title}
                width={1744}
                height={974}
                className="mt-8 aspect-[21/9] w-full rounded-[4px] border border-border object-cover max-md:aspect-[16/9]"
                sizes="(min-width: 1024px) 820px, calc(100vw - 40px)"
              />
            )}
          </div>
          <div className="hidden lg:block" aria-hidden="true" />
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-[1180px] gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,820px)_240px] lg:gap-20 lg:px-12 lg:py-12">
        <article className="w-full">
          <div className="mb-8 flex flex-wrap gap-2 lg:hidden">
            {page.tags
              .filter((tag) => !isInternalTag(tag))
              .map((tag) => (
                <TagLink
                  key={`tag-${tag}`}
                  href={hrefFor(`${tagBasePath}/${encodeURIComponent(tag)}`)}
                >
                  {tag}
                </TagLink>
              ))}
          </div>

          <div className="exa-blog-prose prose max-w-[760px] prose-headings:font-display prose-headings:font-normal prose-headings:tracking-normal prose-h2:mt-12 prose-a:text-foreground prose-a:underline prose-img:rounded-[4px] prose-img:border prose-img:border-border">
            {renderBlocks(page.blocks)}
          </div>
        </article>

        <aside className="max-lg:hidden">
          <div className="sticky top-24 space-y-4">
            {renderTableOfContents()}
          </div>
        </aside>
      </div>
    </section>
  )
}
