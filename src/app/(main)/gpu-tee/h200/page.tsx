import type { Metadata } from 'next'

import { makeDescription, makeTitle, productSchema } from '@/lib/seo'

import { GpuSkuPage } from '../sections/sku-page'

export const metadata: Metadata = {
  title: makeTitle('NVIDIA H200 GPU TEE - Flagship Confidential AI'),
  description: makeDescription(
    'Deploy NVIDIA H200 Tensor Core GPUs with TEE protection. 141GB HBM3e memory, 4.8 TB/s bandwidth, Intel TDX + NVIDIA Confidential Computing. Most powerful confidential AI GPU available.',
  ),
  keywords: [
    'H200 GPU TEE',
    'NVIDIA H200 confidential computing',
    'H200 private AI',
    'H200 secure training',
    'confidential H200',
  ],
}

export default function H200Page() {
  // SEO: JSON-LD Product Schema
  const productJsonLd = productSchema(
    'NVIDIA H200 GPU TEE',
    'Flagship confidential computing with NVIDIA H200 Tensor Core GPUs. 141GB HBM3e memory, 4.8 TB/s bandwidth, Intel TDX protection, and NVIDIA Confidential Computing for the most demanding private AI workloads.',
    'https://phala.com/gpu-tee/h200',
  )

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <GpuSkuPage skuId="h200" />
    </>
  )
}
