import type { CSSProperties } from 'react'

export interface DstackClientProps {
  starCount: number
  isStandalone?: boolean
}

export const DSTACK_GITHUB = 'https://github.com/Dstack-TEE/dstack'
export const DSTACK_CLOUD = 'https://github.com/Phala-Network/dstack-cloud'
export const DSTACK_NITRO =
  'https://github.com/Phala-Network/dstack-cloud-with-nitro-enclave-support'
export const DEEPWIKI = 'https://deepwiki.com/Dstack-TEE/dstack'
export const DOCS = 'https://docs.phala.com/dstack/overview'
export const DESIGN_DOCS = 'https://docs.phala.com/dstack/design-documents'
export const TRUST_CENTER = 'https://trust.phala.com'

export const dstackPageStyle = {
  fontFamily: 'var(--dstack-body)',
  '--dstack-heading': '"ABCArizonaFlare", Georgia, "Times New Roman", Times, serif',
  '--dstack-body': '"ABCDiatype", "Trebuchet MS", "Helvetica Neue", Arial, sans-serif',
  '--dstack-ui': '"ABCDiatype", "Trebuchet MS", "Helvetica Neue", Arial, sans-serif',
  '--dstack-mono':
    '"SuisseIntlMono", "SFMono-Regular", Consolas, "Liberation Mono", monospace',
} as CSSProperties

export const architectureNodes = [
  {
    title: 'Control plane',
    subtitle: 'dstack-cloud / operator',
    body: 'Own cluster policy, workload registry, and deployment workflow across BYOH, AWS Nitro, and Google Confidential VMs.',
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
    body: 'Lets apps request quotes, keys, and certificates without learning TEE internals.',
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
    'Docker-first',
    'Bring a compose file. dstack handles CVM launch, quote, app key, and endpoint plumbing.',
  ],
  [
    'TEE without ceremony',
    'Call an SDK or local socket instead of implementing attestation, KMS, and certificate flows from scratch.',
  ],
  [
    'Portable ownership',
    'Run your confidential cloud on BYOH, AWS Nitro Enclaves, or Google Cloud Confidential Computing.',
  ],
  [
    'CPU and GPU paths',
    'Use CPU TEEs for services and GPU TEEs for private AI workloads under the same proof language.',
  ],
  [
    'Public proof',
    'Expose source, image hashes, event logs, hardware, and runtime measurements through Trust Center.',
  ],
  [
    'Open-source base',
    'dstack is an audited Linux Foundation project and one of the most visible open TEE developer stacks.',
  ],
]

export const heroFlow = [
  ['compose', 'compose file'],
  ['boot', 'CVM boot'],
  ['attest', 'runtime quote'],
  ['release', 'app key'],
]
