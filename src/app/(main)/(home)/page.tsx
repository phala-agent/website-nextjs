import type { Metadata } from 'next'

import ArtDirectionDemoPage from '../art-direction-demo/page'
import { organizationSchema, productSchema } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Phala Cloud - Verifiable Private Compute for AI',
  description:
    'Run agents, private LLM models, and GPU jobs inside hardware-backed TEEs. Keep secrets private, and prove what ran.',
}

export default function HomePage() {
  const organizationJsonLd = organizationSchema()
  const productJsonLd = productSchema(
    'Phala Cloud - Verifiable Private Compute for AI',
    'Run agents, private LLM models, and GPU jobs inside hardware-backed TEEs. Keep secrets private, and prove what ran.',
    'https://phala.com',
    'https://phala.com/opengraph-image.png',
    50.37,
  )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ArtDirectionDemoPage />
    </>
  )
}
