import type { Metadata } from 'next'

import { getGitHubStars } from '@/lib/github-stars'
import { makeMetadata } from '@/lib/metadata'
import { DstackClient } from './dstack-client'

export const revalidate = 3600 // Cache for 1 hour

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('dstack', {
    title: 'dstack — Open-Source Runtime for Confidential AI',
    description:
      'Open-source TEE runtime for Confidential AI and private inference: TDX, SEV-SNP, attested deployments, and verifiable compute.',
    keywords: [
      'dstack',
      'TEE open source',
      'TDX SDK',
      'AMD SEV-SNP',
      'AWS Nitro Enclaves',
      'GCP TDX TPM',
      'NVIDIA Confidential Computing',
      'Confidential AI',
      'private inference',
      'TDX containers',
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
