import type { Metadata } from 'next'

import { makeMetadata } from '@/lib/metadata'
import { productSchema } from '@/lib/seo'

import { GpuTeeContent } from './sections/content'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('gpuTee', {
    title: 'GPU TEE Cloud — H100/H200/B300 Confidential AI',
    description:
      'Deploy NVIDIA H100, H200, and B300 GPUs with TEE protection. Hardware-attested confidential AI training and inference on Intel TDX + NVIDIA Confidential Computing.',
    keywords: [
      'GPU TEE',
      'NVIDIA confidential GPU',
      'H100 TEE',
      'H200 TEE',
      'B300 TEE',
      'Blackwell confidential compute',
      'attested GPU cloud',
      'private GPU compute',
      'confidential AI GPU',
      'TEE-protected GPU',
    ],
  })
}

export default function GpuTeePage() {
  // SEO: JSON-LD Product Schema
  const productJsonLd = productSchema(
    'GPU TEE - Confidential GPU Computing',
    'Hardware-secured GPU computing with NVIDIA H100/H200/B300 and Intel TDX. Deploy confidential AI training, private inference, and secure GPU workloads with end-to-end TEE protection.',
    'https://phala.com/gpu-tee',
  )

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <GpuTeeContent />
    </>
  )
}
