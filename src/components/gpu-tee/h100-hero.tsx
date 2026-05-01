import { GpuSkuHero } from './gpu-sku-hero'

export function H100Hero() {
  return (
    <GpuSkuHero
      name="H100"
      headline="H100 compute for private AI."
      description="Run H100 inference, training, and fine-tuning workloads with Intel TDX and NVIDIA Confidential Computing protection."
      metrics={[
        { label: 'Memory', value: '80GB HBM3' },
        { label: 'Bandwidth', value: '3.35 TB/s' },
        { label: 'Performance', value: '9x vs A100' },
        { label: 'Protection', value: 'Full TEE' },
      ]}
      price="$3.08"
      reservedPrice="$2.38"
      savings="23%"
    />
  )
}
