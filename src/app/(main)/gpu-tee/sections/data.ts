export const gpuSkus = [
  {
    id: 'h100',
    name: 'NVIDIA H100',
    shortName: 'H100',
    href: '/gpu-tee/h100',
    chip: '/chips_final_webp/nvidia_h100.webp',
    memory: '80GB HBM3',
    bandwidth: '3.35 TB/s',
    onDemand: '$3.08',
    entryLabel: 'On-demand',
    entrySub: '24h minimum',
    reserved: '$2.38',
    region: 'US-West',
    cluster: '1-2 GPUs',
    availability: 'Trial ready',
    note: 'Proven confidential inference and fine-tuning capacity.',
    bestFor: [
      'Private inference trials',
      'Agent GPU tools',
      'Proof generation',
    ],
    access: '24-hour trial machines',
    commitment: 'Reserved H100 slots',
    enterprise: 'Small protected clusters',
  },
  {
    id: 'h200',
    name: 'NVIDIA H200',
    shortName: 'H200',
    href: '/gpu-tee/h200',
    chip: '/chips_final_webp/nvidia_h200.webp',
    memory: '141GB HBM3e',
    bandwidth: '4.8 TB/s',
    onDemand: '$4.80',
    entryLabel: 'On-demand',
    entrySub: '24h minimum',
    reserved: '$3.20',
    region: 'US-West / India',
    cluster: '1-8 GPUs',
    availability: 'Slot ready',
    note: 'High-memory runtime for larger private model jobs.',
    bestFor: [
      'Large LLM serving',
      'Fine-tuning windows',
      'High-memory batch jobs',
    ],
    access: '1-8 GPU slots',
    commitment: 'Reserved H200 capacity',
    enterprise: 'Multi-node private model clusters',
  },
  {
    id: 'b300',
    name: 'NVIDIA B300',
    shortName: 'B300',
    href: '/gpu-tee/b300',
    chip: '/chips_final_webp/nvidia_b300.webp',
    memory: '288GB HBM3e',
    bandwidth: '8 TB/s',
    onDemand: '$6.50',
    entryLabel: '1-month',
    entrySub: '30d minimum',
    reserved: '$5.60',
    region: 'US-East / US-West',
    cluster: '1-8 GPUs',
    availability: 'Quote now',
    note: 'Blackwell Ultra confidential capacity for frontier inference.',
    bestFor: [
      'Frontier inference',
      'Enterprise GPU clusters',
      'Blackwell Ultra evaluation',
    ],
    access: 'Quoted availability',
    commitment: 'Reserved B300 slots',
    enterprise: 'Dedicated Blackwell Ultra clusters',
  },
] as const

export const skuBuyerRows = [
  [
    'Capacity',
    'GPU memory, bandwidth, region, and scale are visible before the sales call.',
  ],
  [
    'Cloud path',
    'Run through confidential VMs, bare metal paths, or enterprise deployments.',
  ],
  [
    'TEE readiness',
    'Intel TDX, NVIDIA confidential computing, drivers, BIOS, and verifier readiness are handled by Phala.',
  ],
  [
    'Buying motion',
    'Start with a 24-hour trial, reserve a slot, or quote a dedicated cluster.',
  ],
] as const

export const skuProfiles = {
  h100: {
    headline: 'Use H100 when the workload needs a fast private test path.',
    copy: 'H100 is the practical starting point for private inference trials, agent GPU tools, and proof pipelines where a 24-hour machine is enough to validate the workload before reserving larger capacity.',
    rows: [
      [
        'Memory',
        '80GB HBM3 for private inference, proof jobs, and small fine-tuning windows.',
      ],
      [
        'Performance',
        'A proven Hopper path for teams that need reliable confidential GPU access now.',
      ],
      [
        'Scale',
        'Start with 1-2 GPUs, then move to H200 or B300 when memory or cluster size becomes the constraint.',
      ],
      [
        'TEE layer',
        'CVM runtime, NVIDIA CC mode, attestation, and firmware readiness are handled together.',
      ],
    ],
  },
  h200: {
    headline: 'Use H200 when memory is the bottleneck.',
    copy: 'H200 is the better fit for larger LLM serving, long-context inference, protected batch jobs, and tuning runs that need more model or KV-cache memory without immediately moving to a Blackwell cluster.',
    rows: [
      [
        'Memory',
        '141GB HBM3e gives larger models and longer contexts more room before sharding.',
      ],
      [
        'Bandwidth',
        '4.8TB/s memory bandwidth helps keep high-memory inference and tuning jobs fed.',
      ],
      [
        'Scale',
        'Use 1-8 GPU slots for reserved runs, benchmark windows, or production private model serving.',
      ],
      [
        'TEE layer',
        'Phala pairs GPU capacity with CVM isolation, dual evidence, and TEE-aware operations.',
      ],
    ],
  },
  b300: {
    headline: 'Use B300 when the cluster is the product.',
    copy: 'B300 is for frontier inference, Blackwell Ultra evaluation, and enterprise clusters where protected GPU memory, model throughput, and a clean evidence path matter as much as raw capacity.',
    rows: [
      [
        'Memory',
        '288GB HBM3e for frontier inference, larger batches, and high-memory model serving.',
      ],
      [
        'Bandwidth',
        '8TB/s memory bandwidth for Blackwell Ultra inference and training pipelines.',
      ],
      [
        'Scale',
        'Quoted 1-8 GPU slots and dedicated cluster paths for production infrastructure.',
      ],
      [
        'TEE layer',
        'Bring Blackwell Ultra capacity into a confidential VM path with runtime proof and operator controls.',
      ],
    ],
  },
} as const

export const marketplaceRows = [
  ['H100 trial', '1 GPU', '24h min', 'Intel TDX + NVIDIA CC', 'ready'],
  ['H200 slot', '1-8 GPUs', 'reserved', 'dual attestation', 'quoting'],
  ['B300 cluster', '1-8 GPUs', 'enterprise', 'TEE DevOps included', 'limited'],
] as const

export const proofRows = [
  ['CVM runtime', 'Docker workloads run in confidential VMs with GPU access.'],
  [
    'GPU CC mode',
    'NVIDIA confidential computing keeps model data protected in GPU memory.',
  ],
  [
    'Dual attestation',
    'Intel TDX and NVIDIA evidence are collected for verification.',
  ],
  [
    'TEE operations',
    'Phala handles firmware, BIOS, driver, and verifier readiness.',
  ],
] as const

export const comparisonRows = [
  ['TEE-ready GPUs', 'manual / rare', 'hardware primitive', 'ready to launch'],
  ['CVM runtime', 'none', 'build yourself', 'included'],
  ['Intel + NVIDIA attestation', 'manual', 'manual', 'included'],
  ['TEE DevOps', 'your team', 'your team', 'Phala experts'],
  ['Quick trial', 'usually sales-led', 'cloud setup first', '24h minimum'],
] as const

export const instanceTypes = [
  {
    label: 'On-demand',
    title: 'Trial a confidential GPU in 24 hours.',
    copy: 'Short test windows for builders validating private inference, model serving, or proof generation.',
    cta: 'Trial now',
  },
  {
    label: 'Slot',
    title: 'Reserve capacity before the next run.',
    copy: 'Predictable GPU access for sustained training, fine-tuning, and benchmark windows.',
    cta: 'Quote price',
  },
  {
    label: 'Enterprise',
    title: 'Dedicated clusters with TEE operations.',
    copy: 'Custom H100, H200, or B300 deals with TEE-aware infrastructure support and deployment planning.',
    cta: 'Talk to sales',
  },
] as const

export const workloadPaths = [
  [
    'Private inference',
    'Serve model endpoints without exposing prompts, weights, or memory state.',
  ],
  [
    'Fine-tuning',
    'Run training jobs on protected datasets and keep runtime evidence.',
  ],
  [
    'Agent sandboxes',
    'Give coding or trading agents GPU tools inside a verifiable boundary.',
  ],
  [
    'Proof generation',
    'Accelerate zk, FHE, and cryptographic workloads with attestable hardware.',
  ],
] as const
