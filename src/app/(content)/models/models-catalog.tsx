'use client'

import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'

import { ModelCatalogGrid } from '@/components/product/model-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useT } from '@/i18n/client'
import { type ServiceApiModel, serviceModelToModel } from '@/lib/ai-models'
import { cn } from '@/lib/utils'

type FilterMode = 'all' | 'embedding'

function providerName(model: ServiceApiModel) {
  return model.id.split('/')[0] || model.providers?.[0] || 'unknown'
}

function isEmbeddingModel(model: ServiceApiModel) {
  return (
    model.id.toLowerCase().includes('embed') ||
    model.name.toLowerCase().includes('embed') ||
    model.specs.output_modalities?.includes('embedding')
  )
}

export function ModelsCatalog({ models }: { models: ServiceApiModel[] }) {
  const translate = useT()
  const [query, setQuery] = useState('')
  const [mode, setMode] = useState<FilterMode>('all')
  const [provider, setProvider] = useState('all')

  const providers = useMemo(() => {
    const counts = new Map<string, number>()
    for (const model of models) {
      const name = providerName(model).toLowerCase()
      counts.set(name, (counts.get(name) || 0) + 1)
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 10)
  }, [models])

  const embeddingCount = useMemo(
    () => models.filter(isEmbeddingModel).length,
    [models],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return models
      .filter((model) => {
        if (mode === 'embedding') return isEmbeddingModel(model)
        return true
      })
      .filter((model) => {
        if (provider === 'all') return true
        return providerName(model).toLowerCase() === provider
      })
      .filter((model) => {
        if (!q) return true
        return (
          model.name.toLowerCase().includes(q) ||
          model.id.toLowerCase().includes(q) ||
          model.description?.toLowerCase().includes(q) ||
          model.providers.some((item) => item.toLowerCase().includes(q))
        )
      })
      .sort((a, b) => (b.created || 0) - (a.created || 0))
      .map(serviceModelToModel)
  }, [mode, models, provider, query])

  const filterItems: Array<[FilterMode, string, number]> = [
    [
      'all',
      translate('models.catalog.allTeeLlms', 'All TEE LLMs'),
      models.length,
    ],
    [
      'embedding',
      translate('models.catalog.embeddings', 'Embeddings'),
      embeddingCount,
    ],
  ]

  return (
    <section className="border-border border-t bg-[#f7f8f3]">
      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-3 lg:grid-cols-[minmax(260px,1fr)_auto] lg:items-center">
          <div className="relative">
            <Search className="-translate-y-1/2 pointer-events-none absolute left-3 top-1/2 size-4 text-muted-foreground" />
            <Input
              className="h-11 rounded-none border-border bg-card pl-9 text-[14px]"
              placeholder={translate(
                'models.catalog.searchPlaceholder',
                'Search model, provider, or capability',
              )}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {filterItems.map(([value, label, count]) => (
              <Button
                key={value}
                className={cn(
                  'h-11 rounded-none border-border px-3 text-[13px]',
                  mode === value
                    ? 'bg-foreground text-background hover:bg-foreground'
                    : 'bg-card text-foreground hover:bg-muted',
                )}
                variant="outline"
                onClick={() => setMode(value)}
              >
                {label} · {count}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            className={cn(
              'border border-border px-2.5 py-1.5 text-[12px] transition',
              provider === 'all'
                ? 'bg-primary text-primary-foreground'
                : 'bg-card text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
            type="button"
            onClick={() => setProvider('all')}
          >
            {translate('models.catalog.allProviders', 'all providers')}
          </button>
          {providers.map(([name, count]) => (
            <button
              className={cn(
                'border border-border px-2.5 py-1.5 text-[12px] transition',
                provider === name
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
              key={name}
              type="button"
              onClick={() => setProvider(name)}
            >
              {name} · {count}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-border border-y py-3 text-[13px] text-muted-foreground">
          <p>
            {translate('models.catalog.showing', 'Showing')}{' '}
            <span className="text-foreground">{filtered.length}</span>{' '}
            {translate('models.catalog.of', 'of')} {models.length}{' '}
            {translate('models.catalog.teeModels', 'TEE models')}
          </p>
          <p className="font-mono">service.redpill.ai/api/models</p>
        </div>

        <div className="mt-5">
          {filtered.length === 0 ? (
            <div className="border border-border bg-card p-10 text-center text-[14px] text-muted-foreground">
              {translate(
                'models.catalog.empty',
                'No models match this filter.',
              )}
            </div>
          ) : (
            <ModelCatalogGrid
              className="md:grid-cols-3 xl:grid-cols-4"
              models={filtered}
            />
          )}
        </div>
      </div>
    </section>
  )
}
