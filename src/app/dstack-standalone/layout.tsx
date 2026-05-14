import type { Metadata } from 'next'

import { DstackFooter } from '@/components/dstack/footer'
import { DstackNavbar } from '@/components/dstack/navbar'

export const metadata: Metadata = {
  title: {
    template: '%s | dstack',
    default: 'dstack — Open-Source TEE Runtime for Confidential AI',
  },
  description:
    'Open-source TEE runtime for confidential AI: TDX SDK, Docker on TEE, attested deployments, and verifiable compute.',
  keywords: [
    'dstack',
    'TEE open source',
    'TDX SDK',
    'TDX docker',
    'open source private cloud',
    'TEE runtime',
    'confidential VM open source',
    'confidential computing SDK',
    'attested deployment',
    'open source confidential AI',
  ],
  icons: {
    icon: '/dstack-icon.svg',
  },
  openGraph: {
    type: 'website',
    siteName: 'dstack',
    title: 'dstack — Open-Source TEE Runtime for Confidential AI',
    description:
      'Open-source TEE runtime for confidential AI: TDX SDK, Docker on TEE, attested deployments, and verifiable compute.',
    url: 'https://dstack.org',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'dstack — Open-Source TEE Runtime for Confidential AI',
    description:
      'Open-source TEE runtime for confidential AI: TDX SDK, Docker on TEE, attested deployments, and verifiable compute.',
  },
  metadataBase: new URL('https://dstack.org'),
}

export default function DstackStandaloneLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <DstackNavbar />
      <div className="pt-20">
        {children}
        <DstackFooter />
      </div>
    </>
  )
}
