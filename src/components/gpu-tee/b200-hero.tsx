import { GpuSkuHero } from './gpu-sku-hero'

export function B200Hero() {
  return (
    <GpuSkuHero
      name="B200"
      headline="B200 Blackwell for private AI."
      description="Run next-generation confidential inference and training on B200 GPUs with protected memory and attested execution."
      metrics={[
        { label: 'Memory', value: '192GB HBM3e' },
        { label: 'Bandwidth', value: '8 TB/s' },
        { label: 'Inference', value: '15x vs H100' },
        { label: 'Protection', value: 'Full TEE' },
      ]}
      price="$7.99"
      reservedPrice="$5.63"
      savings="29%"
    />
  )
}
