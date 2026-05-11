import type { Metadata } from 'next'

import { makeMetadata } from '@/lib/metadata'
import { productSchema } from '@/lib/seo'

import { GpuSkuPage } from '../sections/sku-page'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('gpuTeeH100', {
    title: 'H100 GPU TEE — Confidential AI on 80GB HBM3',
    description:
      'NVIDIA H100 in a TEE: 80GB HBM3, Intel TDX + NVIDIA Confidential Computing. Hardware-attested H100 GPUs for private LLM inference and training at enterprise scale.',
    keywords: [
      'H100 GPU TEE',
      'NVIDIA H100 confidential computing',
      'H100 private AI',
      'H100 secure inference',
      'confidential H100',
      'attested H100',
      'H100 TDX',
      'H100 confidential cloud',
    ],
  })
}

export default function H100Page() {
  // SEO: JSON-LD Product Schema
  const productJsonLd = productSchema(
    'NVIDIA H100 GPU TEE',
    'Enterprise-grade confidential computing with NVIDIA H100 Tensor Core GPUs. 80GB HBM3 memory, Intel TDX protection, and NVIDIA Confidential Computing for private AI training and secure inference.',
    'https://phala.com/gpu-tee/h100',
  )

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <GpuSkuPage skuId="h100" />
    </>
  )
}
