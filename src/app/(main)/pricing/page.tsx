import type { Metadata } from 'next'

import { makeMetadata } from '@/lib/metadata'
import PricingClient from './pricing-client'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('pricing', {
    title: 'Phala Cloud Pricing — Pay-As-You-Go GPU TEE',
    description:
      'Transparent pricing for confidential GPU TEE compute. NVIDIA H100, H200, and B300 GPU capacity with on-demand and commitment plans where available.',
    keywords: [
      'Phala Cloud pricing',
      'GPU TEE pricing',
      'H100 price',
      'H200 price',
      'B300 price',
      'confidential GPU cost',
      'TEE compute pricing',
      'pay as you go GPU',
      'private AI pricing',
    ],
  })
}

export default function PricingPage() {
  return <PricingClient />
}
