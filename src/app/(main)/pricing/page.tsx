import type { Metadata } from 'next'

import { makeMetadata } from '@/lib/metadata'
import PricingClient from './pricing-client'
import type { CvmInstance, GpuInstance } from './pricing-data'
import { fallbackCvmInstances, fallbackGpuInstances } from './pricing-data'

export const revalidate = 3600

const PHALA_CLOUD_API_BASE_URL =
  process.env.PHALA_CLOUD_API_PREFIX ?? 'https://cloud-api.phala.com/api/v1'
const FEATURED_GPU_SKU_CODES = new Set(['H200-GPU1-US', 'B300-GPU1-US'])

type InstanceTypeApiItem = {
  id: string
  name: string
  description: string
  vcpu: number
  memory_mb: number
  hourly_rate: string
  default_disk_size_gb: number
  family?: string | null
}

type InstanceTypeFamilyResponse = {
  name: string
  items: InstanceTypeApiItem[]
}

type InstanceTypesResponse = {
  result: InstanceTypeFamilyResponse[]
}

type GpuSkuPriceApiItem = {
  plan: 'on_demand' | 'commitment'
  hourly_rate: string
  commitment_days: number | null
}

type GpuSkuApiItem = {
  sku_code: string
  display_name: string
  gpu_model: string
  gpu_count: number
  region: string
  vram_gb: number
  prices: GpuSkuPriceApiItem[]
}

function formatMemory(memoryMb: number) {
  return `${Math.round(memoryMb / 1024)} GB`
}

function toCvmInstance(item: InstanceTypeApiItem): CvmInstance {
  return {
    name: item.id,
    cpu: `${item.vcpu} vCPU`,
    ram: formatMemory(item.memory_mb),
    storage: `${item.default_disk_size_gb} GB`,
    price: Number(item.hourly_rate),
    note: item.name,
    featured: item.id === 'tdx.medium',
  }
}

function getBestGpuPrice(item: GpuSkuApiItem): GpuSkuPriceApiItem | undefined {
  return item.prices
    .filter((price) => Number.isFinite(Number(price.hourly_rate)))
    .sort((a, b) => Number(a.hourly_rate) - Number(b.hourly_rate))[0]
}

function getGpuHref(gpuModel: string) {
  const model = gpuModel.toLowerCase()
  return model === 'b300' ? '/gpu-tee/b300' : '/gpu-tee/h200'
}

function toGpuInstance(item: GpuSkuApiItem): GpuInstance | null {
  const price = getBestGpuPrice(item)
  if (!price) {
    return null
  }

  return {
    name: item.display_name || item.sku_code,
    gpu: `${item.gpu_count}x ${item.gpu_model}`,
    vram: `${item.vram_gb} GB`,
    region: item.region,
    price: Number(price.hourly_rate),
    note:
      price.plan === 'on_demand'
        ? 'On-demand'
        : `${price.commitment_days}-day commitment`,
    href: getGpuHref(item.gpu_model),
    featured: item.gpu_model === 'H200' && item.gpu_count === 1,
  }
}

function getFamilyItems(data: InstanceTypesResponse, familyName: string) {
  return (
    data.result
      .find((family) => family.name === familyName)
      ?.items.filter((item) => Number.isFinite(Number(item.hourly_rate))) ?? []
  )
}

async function getCvmInstances(): Promise<CvmInstance[]> {
  try {
    const response = await fetch(`${PHALA_CLOUD_API_BASE_URL}/instance-types`, {
      headers: { Accept: 'application/json' },
      next: { revalidate },
    })

    if (!response.ok) {
      return fallbackCvmInstances
    }

    const data = (await response.json()) as InstanceTypesResponse
    const cvmInstances = getFamilyItems(data, 'cpu')
      .map(toCvmInstance)
      .slice(0, 3)

    return cvmInstances.length > 0 ? cvmInstances : fallbackCvmInstances
  } catch {
    return fallbackCvmInstances
  }
}

async function getGpuInstances(): Promise<GpuInstance[]> {
  try {
    const response = await fetch(
      `${PHALA_CLOUD_API_BASE_URL}/gpu-rental/skus`,
      {
        headers: { Accept: 'application/json' },
        next: { revalidate },
      },
    )

    if (!response.ok) {
      return fallbackGpuInstances
    }

    const data = (await response.json()) as GpuSkuApiItem[]
    const gpuInstances = data
      .filter((item) => FEATURED_GPU_SKU_CODES.has(item.sku_code))
      .map(toGpuInstance)
      .filter((item): item is GpuInstance => item !== null)

    return gpuInstances.length > 0 ? gpuInstances : fallbackGpuInstances
  } catch {
    return fallbackGpuInstances
  }
}

async function getPricingInstances(): Promise<{
  cvmInstances: CvmInstance[]
  gpuInstances: GpuInstance[]
}> {
  const [cvmInstances, gpuInstances] = await Promise.all([
    getCvmInstances(),
    getGpuInstances(),
  ])

  return { cvmInstances, gpuInstances }
}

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

export default async function PricingPage() {
  const { cvmInstances, gpuInstances } = await getPricingInstances()

  return (
    <PricingClient cvmInstances={cvmInstances} gpuInstances={gpuInstances} />
  )
}
