import type { Metadata } from 'next'
import { makeMetadata } from '@/lib/metadata'
import { productSchema } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  return makeMetadata('confidentialVm', {
    title: 'Confidential VM - Private Cloud Computing with TEE',
    description:
      'Deploy confidential virtual machines with Intel TDX and AMD SEV. Hardware-secured cloud computing with memory encryption and remote attestation.',
    keywords: [
      'CVM',
      'confidential VM',
      'private cloud compute',
      'Intel TDX',
      'AMD SEV',
    ],
  })
}

export default function ConfidentialVMLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // SEO: JSON-LD Product Schema
  const productJsonLd = productSchema(
    'Confidential VM (CVM)',
    'Hardware-secured confidential virtual machines with Intel TDX and AMD SEV. Deploy Docker containers with TEE protection, memory encryption, and cryptographic attestation.',
    'https://phala.com/confidential-vm',
  )

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      {children}
    </>
  )
}
