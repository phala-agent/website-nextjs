'use client'

import dynamic from 'next/dynamic'

const ComputeGenomeHero = dynamic(
  () =>
    import('../../art-direction-demo/compute-genome-hero').then(
      (module) => module.ComputeGenomeHero,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#f7f8f3]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_73%_43%,rgba(197,255,46,.16),transparent_31%),linear-gradient(90deg,#f7f8f3_0%,#f7f8f3_43%,rgba(247,248,243,.72)_60%,rgba(247,248,243,.08)_100%)]" />
      </div>
    ),
  },
)

export function ComputeGenomeHeroLoader({
  backgroundColor = '#f7f8f3',
}: {
  backgroundColor?: string
}) {
  return <ComputeGenomeHero backgroundColor={backgroundColor} />
}
