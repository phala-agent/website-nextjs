import { getGitHubStars } from '@/lib/github-stars'
import { DstackClient } from '../(main)/dstack/dstack-client'

export const revalidate = 3600 // Cache for 1 hour

export default async function DstackStandalonePage() {
  const starCount = await getGitHubStars()

  return <DstackClient starCount={starCount} isStandalone />
}
