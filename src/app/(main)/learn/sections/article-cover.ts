import { buildCoverUrl } from '@/lib/image-url'
import type { ParsedListPage } from '@/lib/notion-client'

const fallbackCovers = [
  '/home/story-1.png',
  '/home/story-2.png',
  '/home/story-3.png',
  '/home/story-4.png',
  '/home/story-5.png',
]

export function getLearnArticleCover(article: ParsedListPage): string {
  if (article.id.startsWith('fallback-')) {
    const index = Number.parseInt(article.id.replace('fallback-', ''), 10)
    return fallbackCovers[index % fallbackCovers.length]
  }

  return buildCoverUrl(article.id, article.lastEditedTime)
}
