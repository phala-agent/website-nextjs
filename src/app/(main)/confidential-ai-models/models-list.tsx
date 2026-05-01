'use client'

import { ChevronRight, Lock } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  getModelProviderIcon,
  iconMap,
  type Icon,
  type Model,
} from '@/lib/ai-models'

const thumbnails: Icon[] = ['openai', 'google', 'deepseek', 'meta', 'qwen']

const formatContextLength = (length: number) => {
  if (length >= 1000000) {
    return `${Number.isInteger(length / 1000000) ? length / 1000000 : (length / 1000000).toFixed(1)}M`
  }
  if (length >= 1000) {
    return `${(length / 1000).toFixed(0)}K`
  }
  return length.toString()
}

const formatPrice = (price: string) => {
  if (!price || price === '0' || price === '0.0' || price === '0.00') {
    return 'Free'
  }
  const numPrice = parseFloat(price)
  if (Number.isNaN(numPrice)) return price
  return `$${(numPrice * 1000000).toFixed(2)}/M input`
}

function modelCurlCommand(model: Model) {
  return `curl -s -X POST 'https://api.redpill.ai/v1/chat/completions' \\
  -H 'Authorization: Bearer <API_KEY>' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "model": "${model.slug}",
    "messages": [
      {"role": "user", "content": "Run this privately and return a short answer."}
    ]
  }'`
}

function CopyModelApiButton({ model }: { model: Model }) {
  const [copied, setCopied] = useState(false)

  return (
    <button
      className="inline-flex h-10 min-w-0 items-center justify-center rounded-[4px] bg-base-1000 px-3 font-mono text-[12px] font-medium text-base-50 transition group-hover:bg-[#083fd1] group-hover:text-base-50"
      onClick={async () => {
        await navigator.clipboard.writeText(modelCurlCommand(model))
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1400)
      }}
      type="button"
    >
      <span className="mr-2 text-primary">$</span>
      <span>{copied ? 'copied' : 'Copy API'}</span>
    </button>
  )
}

function ModelGridCard({ model }: { model: Model }) {
  const providerKey = model.slug.split('/')[0] || model.provider

  return (
    <div className="group min-h-[260px] border-border border-r border-b bg-background p-5 transition-colors hover:bg-[#e8eeff]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex size-14 items-center justify-center border border-border bg-card transition group-hover:bg-white">
          <Avatar className="size-8 rounded-none">
            <AvatarImage
              src={getModelProviderIcon(providerKey)}
              alt={model.name}
            />
            <AvatarFallback>
              {model.provider.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </div>

        <span className="bg-primary px-3 py-1.5 text-[13px] font-medium text-primary-foreground transition group-hover:bg-[#083fd1] group-hover:text-white">
          encrypted
        </span>
      </div>

      <p className="mt-9 text-[20px] font-medium leading-6 transition-colors group-hover:text-base-1000">
        {model.name}
      </p>
      <div className="mt-5 grid gap-1 text-[14px] leading-5 text-muted-foreground transition-colors group-hover:text-base-700">
        <p>{formatContextLength(model.contextLength)} context</p>
        <p>{formatPrice(model.promptPrice)}</p>
      </div>

      <div className="mt-7 grid grid-cols-[minmax(0,1fr)_112px] gap-2">
        <Link
          className="inline-flex h-10 items-center justify-center rounded-[4px] border border-border bg-card px-3 text-[13px] font-medium text-foreground transition group-hover:border-[#083fd1]/30 group-hover:bg-white group-hover:text-base-1000"
          href={`https://redpill.ai/models/${model.slug}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Check detail
        </Link>
        <CopyModelApiButton model={model} />
      </div>
    </div>
  )
}

interface ModelsListProps {
  models: Model[]
}

const ModelsList = ({ models }: ModelsListProps) => {
  return (
    <section id="models" className="py-20 md:py-24">
      <div className="container">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-5 text-sm font-medium text-muted-foreground">
              Private LLM catalog
            </p>
            <h2 className="font-display max-w-3xl text-4xl leading-[0.96] text-foreground md:text-5xl lg:text-6xl">
              Frontier models with private runtime.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            OpenAI-compatible models with hardware-backed privacy and
            verification. Keep your SDK flow, change the endpoint, and copy the
            real call when you need it.
          </p>
        </div>

        <div className="grid overflow-hidden border border-border bg-card lg:grid-cols-[27rem_1fr]">
          <div className="flex flex-col justify-between border-border border-b p-8 lg:border-r lg:border-b-0 lg:p-10 xl:p-12">
            <div>
              <div className="mb-4 text-muted-foreground text-xs leading-4 lg:text-base lg:leading-6">
                Private LLM models
              </div>
              <h3 className="font-display mb-3 text-2xl font-medium leading-none lg:text-4xl">
                Same model API. Private runtime.
              </h3>
              <p className="text-muted-foreground text-sm leading-5 lg:text-base lg:leading-7">
                Call frontier and open models through a confidential endpoint.
                The card action copies the full request; the UI stays short for
                scanning.
              </p>
              <div className="mt-6 flex flex-wrap -space-x-2">
                {thumbnails.map((icon) => (
                  <Avatar
                    key={icon}
                    className="size-9 rounded-none border-2 border-card bg-background p-1"
                  >
                    <AvatarImage src={iconMap.get(icon)} alt={icon} />
                    <AvatarFallback>{icon.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
            </div>
            <Link
              className="mt-8 inline-flex h-10 w-fit items-center justify-center rounded-[4px] border border-border bg-background px-4 text-sm font-medium transition hover:bg-white"
              href="https://redpill.ai/models"
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore all models
              <ChevronRight className="ml-1 size-4" />
            </Link>
          </div>

          {models.length === 0 ? (
            <div className="flex min-h-[480px] items-center justify-center bg-background p-8 text-muted-foreground">
              No models available
            </div>
          ) : (
            <div className="grid bg-border sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {models.slice(0, 12).map((model) => (
                <ModelGridCard key={model.id} model={model} />
              ))}
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <Lock className="size-4 text-primary" />
          Model requests are routed through confidential AI providers with TEE
          support.
        </div>
      </div>
    </section>
  )
}

export default ModelsList
