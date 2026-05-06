import { GpuComparisonSection } from './comparison'
import { GpuMarketplaceHero } from './hero'
import { InstanceTypesSection } from './instance-types'
import { GpuInventorySection } from './inventory'
import { GpuProofPathSection } from './proof-path'
import { GpuPageShell } from './shared'
import { WorkloadsSection } from './workloads'

export function GpuTeeContent() {
  return (
    <GpuPageShell>
      <GpuMarketplaceHero />
      <GpuInventorySection />
      <GpuComparisonSection />
      <GpuProofPathSection />
      <InstanceTypesSection />
      <WorkloadsSection />
    </GpuPageShell>
  )
}
