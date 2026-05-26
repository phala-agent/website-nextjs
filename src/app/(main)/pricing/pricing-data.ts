import { Clock, HardDrive, ShieldCheck } from 'lucide-react'

export const HOURS_PER_MONTH = 730

export type BillingMode = 'hourly' | 'monthly'
export type ProductTab = 'cvm' | 'gpu'

export const cvmInstances = [
  {
    name: 'tdx.medium',
    cpu: '1 vCPU',
    ram: '2 GB',
    storage: '40 GB',
    price: 0.069,
    note: 'small services',
  },
  {
    name: 'tdx.large',
    cpu: '2 vCPU',
    ram: '4 GB',
    storage: '80 GB',
    price: 0.139,
    note: 'default app CVM',
    featured: true,
  },
  {
    name: 'tdx.2xlarge',
    cpu: '4 vCPU',
    ram: '8 GB',
    storage: '160 GB',
    price: 0.279,
    note: 'larger API workers',
  },
]

export const gpuInstances = [
  {
    name: 'H100',
    memory: '80 GB HBM3',
    bandwidth: '3.35 TB/s',
    priceOnDemand: 3.08,
    priceEntryLabel: 'On-demand',
    priceReserved: 2.38,
    savings: '23%',
    href: '/gpu-tee/h100',
  },
  {
    name: 'H200',
    memory: '141 GB HBM3e',
    bandwidth: '4.8 TB/s',
    priceOnDemand: 4.8,
    priceEntryLabel: 'On-demand',
    priceReserved: 3.2,
    savings: '33%',
    href: '/gpu-tee/h200',
    featured: true,
  },
  {
    name: 'B300',
    memory: '288 GB HBM3e',
    bandwidth: '8 TB/s class',
    priceOnDemand: 6.5,
    priceEntryLabel: '1-month commitment',
    priceReserved: 5.6,
    savings: '14%',
    href: '/gpu-tee/b300',
  },
]

export const billingFacts = [
  {
    icon: Clock,
    title: 'Per-minute billing',
    body: 'Compute is measured by active runtime. Stop the workload and compute billing stops.',
  },
  {
    icon: HardDrive,
    title: 'Storage remains separate',
    body: '$0.10/GB/month while the CVM disk exists. Delete the CVM to stop storage billing.',
  },
  {
    icon: ShieldCheck,
    title: 'GPU minimums apply',
    body: 'On-demand GPU TEE capacity has a 24-hour minimum. Reserved GPU prices are shown as starting prices and vary by region, GPU count, and commitment.',
  },
]

export const faqItems = [
  {
    question: 'If I use a CVM for one week, do I pay the full month?',
    answer:
      'No. Compute is usage based. One week is billed for the active minutes used, and storage is prorated while the disk exists.',
  },
  {
    question: 'What happens when I stop a CVM?',
    answer:
      'Compute charges stop immediately. Storage charges continue so the disk can be preserved. Delete the CVM to stop both.',
  },
  {
    question: 'Do free credits apply to GPU TEE?',
    answer:
      '$20 free credits apply to CVM usage after account verification. GPU capacity is priced separately because inventory is reserved and availability based.',
  },
  {
    question: 'What payment methods are supported?',
    answer:
      'Credit card through Stripe, crypto through Coinbase Commerce, and wire transfer for enterprise accounts.',
  },
]

export const formatPrice = (price: number, mode: BillingMode) => {
  const value = mode === 'monthly' ? price * HOURS_PER_MONTH : price

  return value.toLocaleString('en-US', {
    minimumFractionDigits: value >= 1000 ? 0 : 2,
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  })
}
