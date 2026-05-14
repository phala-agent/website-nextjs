import { getGitHubStars } from '@/lib/github-stars'
import { DstackPageContent } from '../(main)/dstack/sections/content'

export const revalidate = 3600

export default async function DstackStandalonePage() {
  const starCount = await getGitHubStars()

  return <DstackPageContent starCount={starCount} isStandalone />
}
