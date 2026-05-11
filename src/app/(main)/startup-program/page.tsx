import type { Metadata } from 'next'

import { makeMetadata } from '@/lib/metadata'
import StartupProgramClient from './startup-program-client'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('startupProgram', {
    title: 'Startup Program — Free GPU TEE Credits',
    description:
      "Phala's startup program: free cloud credits, engineering support, and GPU TEE access for early-stage teams building private, verifiable AI.",
    keywords: [
      'startup program',
      'AI startup credits',
      'GPU TEE startup',
      'free cloud credits',
      'Phala startups',
      'AI accelerator',
      'confidential AI startup',
      'YC GPU credits',
    ],
  })
}

export default function StartupProgramPage() {
  return <StartupProgramClient />
}
