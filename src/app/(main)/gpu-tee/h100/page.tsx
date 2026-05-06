import type { Metadata } from 'next'

import { makeDescription, makeTitle, productSchema } from '@/lib/seo'

import { GpuSkuPage } from '../sections/sku-page'

export const metadata: Metadata = {
  title: makeTitle('NVIDIA H100 GPU TEE - Confidential AI Computing'),
  description: makeDescription(
    'Deploy NVIDIA H100 Tensor Core GPUs with TEE protection. 80GB HBM3 memory, Intel TDX + NVIDIA Confidential Computing. Enterprise-grade confidential AI training and inference.',
  ),
  keywords: [
    'H100 GPU TEE',
    'NVIDIA H100 confidential computing',
    'H100 private AI',
    'H100 secure inference',
    'confidential H100',
  ],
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
