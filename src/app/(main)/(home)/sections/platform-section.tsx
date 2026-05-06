import { PlatformFeatureSwitch } from '../../art-direction-demo/demo-interactions'
import { platformCards } from './data'

export function PlatformSection() {
  return (
    <section className="border-border border-b bg-card py-12 md:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="mb-6 max-w-3xl">
          <h2 className="demo-heading demo-section-title">
            All-in-one confidential compute platform for AI workloads.
          </h2>
        </div>

        <PlatformFeatureSwitch cards={platformCards} />
      </div>
    </section>
  )
}
