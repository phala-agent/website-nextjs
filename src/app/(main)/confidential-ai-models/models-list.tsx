import { Lock } from 'lucide-react'
import Link from 'next/link'

import { ModelCatalogGrid } from '@/components/product/model-card'
import { Button } from '@/components/ui/button'
import type { Model } from '@/lib/ai-models'

interface ModelsListProps {
  models: Model[]
}

const ModelsList = ({ models }: ModelsListProps) => {
  return (
    <section id="models" className="bg-[#f7f8f3] py-12 md:py-16">
      <div className="container">
        <div className="mb-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-medium text-muted-foreground">
              Private LLM catalog
            </p>
            <h2 className="font-display max-w-3xl text-[34px] leading-[1.02] text-foreground md:text-[44px] lg:text-[50px]">
              Frontier models with private runtime.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            OpenAI-compatible models with hardware-backed privacy and ACI
            verification. Keep your SDK flow, change the endpoint, and copy the
            real call when you need it.
          </p>
        </div>

        <div className="overflow-hidden border border-border bg-card">
          {models.length === 0 ? (
            <div className="flex min-h-[460px] items-center justify-center bg-background p-8 text-muted-foreground">
              No models available
            </div>
          ) : (
            <ModelCatalogGrid models={models.slice(0, 12)} />
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Lock className="size-4 text-primary" />
            Model requests are routed through confidential AI providers with TEE
            support.
          </div>
          <Button asChild className="rounded-none" size="sm" variant="outline">
            <Link href="/models">Check all</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export default ModelsList
