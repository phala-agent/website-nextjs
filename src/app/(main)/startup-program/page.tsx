import type { Metadata } from 'next'

import StartupProgramClient from './startup-program-client'

export const metadata: Metadata = {
  title: 'Startup Program',
  description:
    'Cloud credits and engineering support for startups building private, verifiable AI with Phala.',
}

export default function StartupProgramPage() {
  return <StartupProgramClient />
}
