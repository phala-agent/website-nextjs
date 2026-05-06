import type { Metadata } from 'next'

import About from './about'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Meet the team building Phala Cloud, dstack, GPU TEE, and verifiable private AI infrastructure.',
}

export default function AboutPage() {
  return <About />
}
