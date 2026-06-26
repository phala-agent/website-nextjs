'use client'

import { Download, ExternalLink, Loader2 } from 'lucide-react'
import { useState } from 'react'

import { useT } from '@/i18n/client'
import { cn } from '@/lib/utils'

interface PdfViewerProps {
  /** Same-origin PDF path, e.g. /research/papers/2509.11555.pdf */
  src: string
  /** arXiv abstract URL for the "open on arXiv" fallback. */
  arxivUrl: string
  title: string
  className?: string
}

/**
 * Embeds a same-origin PDF in an <iframe>. Local hosting avoids the framing
 * headers arXiv sets on its own PDFs. Falls back to a download/open prompt if
 * the browser refuses inline rendering (older mobile Safari, etc.).
 */
export function PdfViewer({ src, arxivUrl, title, className }: PdfViewerProps) {
  const [loaded, setLoaded] = useState(false)
  const t = useT()

  return (
    <div
      className={cn(
        'relative flex flex-col overflow-hidden border border-border bg-base-100',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-border border-b bg-card px-3 py-2">
        <span className="truncate font-mono text-[11px] uppercase tracking-[.08em] text-muted-foreground">
          {title}.pdf
        </span>
        <div className="flex shrink-0 items-center gap-1.5">
          <a
            href={src}
            download
            className="inline-flex items-center gap-1.5 border border-border bg-background px-2.5 py-1 font-mono text-[11px] uppercase tracking-[.06em] text-foreground transition hover:border-primary hover:bg-primary"
          >
            <Download className="size-3.5" />
            {t('research.download', 'Download')}
          </a>
          <a
            href={arxivUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-border bg-background px-2.5 py-1 font-mono text-[11px] uppercase tracking-[.06em] text-foreground transition hover:border-primary hover:bg-primary"
          >
            <ExternalLink className="size-3.5" />
            arXiv
          </a>
        </div>
      </div>

      <div className="relative aspect-[1/1.3] w-full bg-base-200 sm:aspect-[1/1.25] lg:aspect-[1/1.35]">
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground">
            <Loader2 className="size-6 animate-spin" />
            <span className="font-mono text-[11px] uppercase tracking-[.08em]">
              {t('research.loadingPaper', 'Loading paper…')}
            </span>
          </div>
        )}
        <iframe
          src={`${src}#view=FitH`}
          title={title}
          className="absolute inset-0 size-full"
          onLoad={() => setLoaded(true)}
        />
      </div>

      <noscript>
        <a href={src} className="block px-3 py-2 text-sm underline">
          View PDF
        </a>
      </noscript>
    </div>
  )
}
