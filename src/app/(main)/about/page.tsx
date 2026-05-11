import type { Metadata } from 'next'

import { makeMetadata } from '@/lib/metadata'
import About from './about'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('about', {
    title: 'About Phala — Building Verifiable Private AI',
    description:
      "Meet the team building Phala Cloud, dstack, and GPU TEE. We're building verifiable private AI infrastructure so people can trust AI by default, not by promise.",
    keywords: [
      'about Phala',
      'Phala Network team',
      'confidential computing company',
      'Phala founders',
      'TEE startup',
      'verifiable AI company',
      'private AI infrastructure',
    ],
  })
}

export default function AboutPage() {
  return <About />
}
