import { GpuComparisonSection } from './comparison'
import { GpuMarketplaceHero } from './hero'
import { InstanceTypesSection } from './instance-types'
import { GpuInventorySection } from './inventory'
import { GpuPageShell } from './shared'
import { WorkloadsSection } from './workloads'

export function GpuTeeContent() {
  return (
    <GpuPageShell>
      <GpuMarketplaceHero />
      <GpuInventorySection />
      <GpuComparisonSection />
      <InstanceTypesSection />
      <WorkloadsSection />
    </GpuPageShell>
  )
}
