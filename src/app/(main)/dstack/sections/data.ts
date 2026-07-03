import type { CSSProperties } from 'react'

export interface DstackClientProps {
  starCount: number
  isStandalone?: boolean
}

export const DSTACK_GITHUB = 'https://github.com/Dstack-TEE/dstack'
export const DSTACK_NITRO =
  'https://github.com/Phala-Network/dstack-cloud-with-nitro-enclave-support'
export const DEEPWIKI = 'https://deepwiki.com/Dstack-TEE/dstack'
export const DOCS = 'https://docs.phala.com/dstack'
export const DESIGN_DOCS = 'https://docs.phala.com/dstack/design-documents'
export const ONBOARDING =
  'https://github.com/Dstack-TEE/dstack/blob/master/docs/onboarding.md'
export const TRUST_CENTER = 'https://trust.phala.com'

export const dstackPageStyle = {
  fontFamily: 'var(--dstack-body)',
  '--dstack-heading': 'var(--v3-heading)',
  '--dstack-body': 'var(--v3-body)',
  '--dstack-ui': 'var(--v3-ui)',
  '--dstack-mono': 'var(--v3-mono)',
} as CSSProperties

export const architectureNodes = [
  {
    title: 'Control plane',
    subtitle: 'dstack operator',
    body: 'Own cluster policy, workload registry, and deployment workflow for self-hosted machines, GCP confidential VMs, and AWS Nitro paths.',
    tone: 'light',
  },
  {
    title: 'VMM',
    subtitle: 'confidential VM launcher',
    body: 'Starts the TEE VM, passes app metadata, and keeps the machine tied to measured boot state.',
    tone: 'green',
  },
  {
    title: 'Guest Agent',
    subtitle: 'inside the CVM',
    body: 'Lets apps request quotes, keys, and certificates through the dstack API without learning TEE internals.',
    tone: 'light',
  },
  {
    title: 'KMS',
    subtitle: 'secret release',
    body: 'Releases app keys only after attestation proves code, image, and runtime match policy.',
    tone: 'dark',
  },
  {
    title: 'Gateway',
    subtitle: 'RA-HTTPS',
    body: 'Turns attested runtime state into a user-facing HTTPS endpoint and Trust Center proof surface.',
    tone: 'light',
  },
]

export const featureRows = [
  [
    'Container-first',
    'Bring a compose file. dstack handles CVM launch, quote, app key, and endpoint plumbing.',
  ],
  [
    'TEE without ceremony',
    'Call an SDK or local socket instead of implementing attestation, KMS, and certificate flows from scratch.',
  ],
  [
    'Portable ownership',
    'Run your confidential cloud without locking it to a single provider.',
  ],
  [
    'CPU and GPU paths',
    'Use CPU TEEs for services and GPU TEEs for private AI workloads under the same proof path.',
  ],
  [
    'Public proof',
    'Expose source, image hashes, event logs, hardware, and runtime measurements through Trust Center.',
  ],
  [
    'Open-source base',
    'dstack is an audited Linux Foundation project with public source, design docs, and runtime evidence.',
  ],
]

export const heroFlow = [
  ['compose', 'compose file'],
  ['boot', 'CVM boot'],
  ['attest', 'runtime quote'],
  ['release', 'app key'],
]
