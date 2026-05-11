import type { Metadata } from 'next'

import { makeMetadata } from '@/lib/metadata'
import { productSchema } from '@/lib/seo'

import { GpuSkuPage } from '../sections/sku-page'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('gpuTeeB300', {
    title: 'B300 Blackwell Ultra TEE — Confidential AI',
    description:
      'NVIDIA B300 Blackwell Ultra in a TEE: 288GB HBM3e, frontier-scale confidential GPU capacity, Intel TDX + NVIDIA Confidential Computing for private AI at scale.',
    keywords: [
      'B300 GPU TEE',
      'NVIDIA B300 confidential computing',
      'Blackwell Ultra private AI',
      'B300 TEE',
      'confidential B300',
      'attested B300',
      'Blackwell Ultra confidential compute',
      'frontier confidential AI',
    ],
  })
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
