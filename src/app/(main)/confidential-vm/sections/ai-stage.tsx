'use client'

import { DnaManifestSnake } from '@/components/product/dna-manifest-snake'

export function AiStageSection() {
  return (
    <section className="overflow-hidden border-border border-b bg-background py-14 md:py-20">
      <div className="container max-w-7xl">
        <DnaManifestSnake snakeHome={{ x: 76, y: 48 }} variant="tee" />
      </div>
    </section>
  )
}
