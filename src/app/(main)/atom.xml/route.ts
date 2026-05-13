import { getBlogFeed } from '@/lib/rss_feed'

// Skip build-time generation; render on request so Notion outages do not fail deploys.
export const dynamic = 'force-dynamic'
export const revalidate = 7200

export async function GET() {
  const feed = await getBlogFeed()
  return new Response(feed.atom1(), {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=60',
      'CDN-Cache-Control': 'public, s-maxage=600',
      'Vercel-CDN-Cache-Control': 'public, s-maxage=7200',
    },
  })
}
