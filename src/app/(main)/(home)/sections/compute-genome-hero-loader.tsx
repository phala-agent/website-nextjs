'use client'

import { ComputeGenomeHero } from '../../art-direction-demo/compute-genome-hero'

export function ComputeGenomeHeroLoader({
  backgroundColor = '#f7f8f3',
}: {
  backgroundColor?: string
}) {
  return <ComputeGenomeHero backgroundColor={backgroundColor} />
}
