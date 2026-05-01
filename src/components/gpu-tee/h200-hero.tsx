import { GpuSkuHero } from './gpu-sku-hero'

export function H200Hero() {
  return (
    <GpuSkuHero
      name="H200"
      headline="H200 capacity for private models."
      description="Scale from single-GPU inference to larger confidential AI jobs with high-memory H200 capacity and verifiable execution."
      metrics={[
        { label: 'Memory', value: '141GB HBM3e' },
        { label: 'Bandwidth', value: '4.8 TB/s' },
        { label: 'Performance', value: '2x vs H100' },
        { label: 'Protection', value: 'Full TEE' },
      ]}
      price="$3.50"
      reservedPrice="$2.56"
      savings="27%"
    />
  )
}
