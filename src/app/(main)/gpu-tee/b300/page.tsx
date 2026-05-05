import type { Metadata } from 'next'

import { makeDescription, makeTitle, productSchema } from '@/lib/seo'

import { GpuSkuPage } from '../sections/sku-page'

export const metadata: Metadata = {
  title: makeTitle('NVIDIA B300 Blackwell Ultra GPU TEE - Confidential AI'),
  description: makeDescription(
    'Deploy NVIDIA B300 Blackwell Ultra GPUs with TEE protection. 288GB HBM3e memory, high-bandwidth confidential GPU capacity, Intel TDX, and NVIDIA Confidential Computing for frontier private AI.',
  ),
  keywords: [
    'B300 GPU TEE',
    'NVIDIA B300 confidential computing',
    'Blackwell Ultra private AI',
    'B300 TEE',
    'confidential B300',
  ],
}

export default function B300Page() {
  const productJsonLd = productSchema(
    'NVIDIA B300 Blackwell Ultra GPU TEE',
    'Confidential computing with NVIDIA B300 Blackwell Ultra GPUs. 288GB HBM3e memory, protected GPU memory, Intel TDX runtime, and NVIDIA Confidential Computing for frontier private AI workloads.',
    'https://phala.com/gpu-tee/b300',
  )

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <GpuSkuPage skuId="b300" />
    </>
  )
}
