import type { Metadata } from 'next'

import { getGitHubStars } from '@/lib/github-stars'
import { makeMetadata } from '@/lib/metadata'
import { DstackClient } from './dstack-client'

export const revalidate = 3600 // Cache for 1 hour

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('dstack', {
    title: 'dstack — Open-Source TEE Runtime for Confidential AI',
    description:
      'Open-source TEE runtime for confidential AI: TDX SDK, Docker on TEE, attested deployments, verifiable compute. Build private AI without trusting Phala or the cloud.',
    keywords: [
      'dstack',
      'TEE open source',
      'TDX SDK',
      'TDX docker',
      'open source private cloud',
      'TEE runtime',
      'confidential VM open source',
      'confidential computing SDK',
      'attested deployment',
      'open source confidential AI',
    ],
  })
}

export default async function DstackPage() {
  const starCount = await getGitHubStars()

  return <DstackClient starCount={starCount} />
}
