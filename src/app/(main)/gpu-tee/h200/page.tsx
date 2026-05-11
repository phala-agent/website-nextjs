import type { Metadata } from 'next'

import { makeMetadata } from '@/lib/metadata'
import { productSchema } from '@/lib/seo'

import { GpuSkuPage } from '../sections/sku-page'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('gpuTeeH200', {
    title: 'H200 GPU TEE — 141GB HBM3e Confidential AI',
    description:
      'NVIDIA H200 in a TEE: 141GB HBM3e, 4.8 TB/s bandwidth, Intel TDX + NVIDIA Confidential Computing. The most powerful confidential AI GPU available today.',
    keywords: [
      'H200 GPU TEE',
      'NVIDIA H200 confidential computing',
      'H200 private AI',
      'H200 secure training',
      'confidential H200',
      'attested H200',
      'H200 TDX',
      'H200 HBM3e cloud',
    ],
  })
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
