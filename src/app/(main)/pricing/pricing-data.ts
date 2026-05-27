import { Clock, HardDrive, ShieldCheck } from 'lucide-react'

export const HOURS_PER_MONTH = 730

export type BillingMode = 'hourly' | 'monthly'
export type ProductTab = 'cvm' | 'gpu'

export type CvmInstance = {
  name: string
  cpu: string
  ram: string
  storage: string
  price: number
  note: string
  featured?: boolean
}

export type GpuInstance = {
  name: string
  gpu: string
  vram: string
  region: string
  price: number
  note: string
  href: string
  featured?: boolean
}

export const fallbackCvmInstances: CvmInstance[] = [
  {
    name: 'tdx.small',
    cpu: '1 vCPU',
    ram: '2 GB',
    storage: '20 GB',
    price: 0.058,
    note: 'Small TDX Instance',
  },
  {
    name: 'tdx.medium',
    cpu: '2 vCPU',
    ram: '4 GB',
    storage: '20 GB',
    price: 0.116,
    note: 'Medium TDX Instance',
    featured: true,
  },
  {
    name: 'tdx.large',
    cpu: '4 vCPU',
    ram: '8 GB',
    storage: '20 GB',
    price: 0.232,
    note: 'Large TDX Instance',
  },
]

export const fallbackGpuInstances: GpuInstance[] = [
  {
    name: 'H200-GPU1-US',
    gpu: '1x H200',
    vram: '141 GB',
    region: 'US',
    price: 3.8,
    note: '180-day commitment',
    href: '/gpu-tee/h200',
    featured: true,
  },
  {
    name: 'B300-GPU1-US',
    gpu: '1x B300',
    vram: '288 GB',
    region: 'US',
    price: 6.2,
    note: '180-day commitment',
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
