import type { Metadata } from 'next'

import { makeDescription, makeTitle, productSchema } from '@/lib/seo'

import { GpuTeeContent } from './sections/content'

export const metadata: Metadata = {
  title: makeTitle('GPU TEE - Confidential GPU Computing for Private AI'),
  description: makeDescription(
    'Deploy NVIDIA H100, H200, and B300 GPUs with TEE protection. Hardware-secured confidential AI training and inference with Intel TDX + NVIDIA Confidential Computing.',
  ),
  keywords: [
    'GPU TEE',
    'confidential AI GPU',
    'private GPU computing',
    'Nvidia confidential compute',
    'H200 TEE',
  ],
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
