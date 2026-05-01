'use client'

import { ArrowLeft, ArrowRight, ChevronRight, Lock } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel'
import {
  getModelProviderIcon,
  iconMap,
  type Icon,
  type Model,
} from '@/lib/ai-models'

interface ModelCardProps {
  model: Model
}

const thumbnails: Icon[] = ['openai', 'google', 'deepseek', 'meta', 'qwen']

const formatContextLength = (length: number) => {
  if (length >= 1000000) {
    return `${(length / 1000000).toFixed(1)}M`
  } else if (length >= 1000) {
    return `${(length / 1000).toFixed(0)}K`
  }
  return length.toString()
}

const formatPrice = (price: string) => {
  if (!price || price === '0' || price === '0.0' || price === '0.00')
    return 'Free'
  const numPrice = parseFloat(price)
  if (Number.isNaN(numPrice)) return price
  return `${(numPrice * 1000000).toFixed(2)}/M`
}

const ModelCard = ({ model }: ModelCardProps) => {
  return (
    <a
      href={`https://redpill.ai/models/${model.slug}`}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <div className="relative flex h-[430px] w-[310px] shrink-0 flex-col overflow-hidden rounded-sm bg-background p-7">
        <div className="relative mb-14 flex size-18 shrink-0 items-center justify-center rounded-full border bg-background xl:mb-20">
          <Avatar className="size-11">
            <AvatarImage
              src={getModelProviderIcon(model.slug.split('/')[0] || model.provider)}
              alt={model.name}
            />
            <AvatarFallback>
              {model.provider.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="-right-0.5 -bottom-0.5 absolute rounded-full border bg-card p-1">
            <Lock className="size-3 text-primary" />
          </div>
        </div>

        <div className="flex flex-1 flex-col">
          <div className="mb-3 text-xl font-semibold leading-7">
            {model.name}
          </div>
          <div className="mb-3 text-sm font-medium leading-5">
            {formatContextLength(model.contextLength)} context
          </div>
          <div className="mb-6 space-y-1">
            {model.promptPrice && model.promptPrice !== '0' && (
              <div className="text-muted-foreground text-sm leading-5">
                ${formatPrice(model.promptPrice)} input tokens
              </div>
            )}
            {model.completionPrice && model.completionPrice !== '0' && (
              <div className="text-muted-foreground text-sm leading-5">
                ${formatPrice(model.completionPrice)} output tokens
              </div>
            )}
          </div>

          {model.verifiable && (
            <div className="mt-auto">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-2 py-1 font-medium text-green-700 text-xs leading-4">
                <Lock className="size-3" />
                Encrypted
              </div>
            </div>
          )}
        </div>
      </div>
    </a>
  )
}

interface ModelsListProps {
  models: Model[]
}

const ModelsList = ({ models }: ModelsListProps) => {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  useEffect(() => {
    if (!carouselApi) return
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev())
      setCanScrollNext(carouselApi.canScrollNext())
    }
    updateSelection()
    carouselApi.on('select', updateSelection)
    return () => {
      carouselApi.off('select', updateSelection)
    }
  }, [carouselApi])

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
            The catalog keeps the landing-page model language, but gives it more
            room for comparison and scanning.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-lg bg-card sm:grid-cols-2 lg:grid-cols-[32rem_1fr]">
          <div className="flex flex-col justify-between p-8 lg:p-12">
            <div>
              <div className="mb-4 text-muted-foreground text-xs leading-4 lg:text-base lg:leading-6">
                CONFIDENTIAL AI MODELS
              </div>
              <h3 className="font-display mb-2 text-xl font-semibold leading-7 lg:text-3xl lg:leading-none">
                <span className="text-muted-foreground">
                  Private LLM models
                </span>{' '}
                ready to call
              </h3>
              <p className="text-muted-foreground text-sm leading-5 lg:text-base lg:leading-6 xl:text-lg xl:leading-7">
                OpenAI-compatible models with hardware-backed privacy and
                verification.
              </p>
              <div className="mt-4 flex flex-wrap -space-x-2">
                {thumbnails.map((icon) => (
                  <Avatar
                    key={icon}
                    className="size-8 border-2 bg-background p-1"
                  >
                    <AvatarImage src={iconMap.get(icon)} alt={icon} />
                  </Avatar>
                ))}
              </div>
            </div>
            <div className="mt-6 sm:mt-8">
              <Button variant="outline" asChild>
                <Link href="https://redpill.ai/models">
                  Explore models
                  <ChevronRight className="ml-1 h-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative order-first overflow-hidden bg-gradient-to-r from-blue-300 to-blue-400 py-5 sm:order-last">
            {models.length === 0 ? (
              <div className="flex h-72 items-center justify-center">
                <div className="text-lg text-white">No models available</div>
              </div>
            ) : (
              <Carousel
                setApi={setCarouselApi}
                opts={{
                  align: 'start',
                  dragFree: true,
                }}
              >
                <CarouselContent className="ml-0">
                  {models.map((model) => (
                    <CarouselItem
                      key={model.id}
                      className="basis-auto pl-5 last:pr-5"
                    >
                      <ModelCard model={model} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            )}

            {models.length > 0 && (
              <div className="absolute right-5 bottom-8 flex gap-2">
                <Button
                  size="icon"
                  variant="secondary"
                  onClick={(event) => {
                    event.preventDefault()
                    event.stopPropagation()
                    carouselApi?.scrollPrev()
                  }}
                  disabled={!canScrollPrev}
                  className="h-8 w-8 bg-white/90 shadow-sm hover:bg-white disabled:opacity-30"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="secondary"
                  onClick={(event) => {
                    event.preventDefault()
                    event.stopPropagation()
                    carouselApi?.scrollNext()
                  }}
                  disabled={!canScrollNext}
                  className="h-8 w-8 bg-white/90 shadow-sm hover:bg-white disabled:opacity-30"
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ModelsList
