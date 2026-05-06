'use client'

import { ArrowRight, Terminal } from 'lucide-react'
import Lottie from 'lottie-react'

import chatAnimationData from './chat-animation.json'

const Hero = () => {
  return (
    <section className="border-black/10 border-b pt-8 pb-12 md:pt-12 md:pb-16">
      <div className="container">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(480px,1fr)]">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-medium text-muted-foreground">
              Confidential AI Models
            </p>
            <h1 className="font-display max-w-3xl text-[42px] leading-[0.96] text-foreground md:text-[56px] lg:text-[64px]">
              Private LLMs.
              <br />
              Verified results.
            </h1>
            <p className="mt-5 max-w-xl text-xl leading-7 text-foreground md:text-2xl md:leading-8">
              Frontier inference without exposing prompts, tools, or memory.
            </p>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              OpenAI-compatible APIs run inside hardware-backed TEEs and return
              proof of the runtime that handled the request.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="https://docs.phala.com/phala-cloud/confidential-ai/confidential-model/confidential-ai-api"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 bg-primary px-5 text-sm font-semibold text-black"
              >
                <Terminal className="size-4" />
                Call a private LLM
              </a>
              <a
                href="#models"
                className="inline-flex h-11 items-center justify-center gap-2 border border-black/15 bg-white px-5 text-sm font-semibold text-foreground"
              >
                View models
                <ArrowRight className="size-4" />
              </a>
              <a
                href="/contact"
                className="inline-flex h-11 items-center justify-center px-3 text-sm font-semibold text-foreground"
              >
                Talk to sales
              </a>
            </div>
          </div>

          <div className="ai-flat-panel relative overflow-hidden bg-[#fbfcf8] p-0">
            <div className="absolute inset-x-0 top-0 h-12 border-black/10 border-b bg-white/70" />
            <div className="absolute top-4 left-5 flex gap-2">
              <span className="size-2 rounded-full bg-red-400" />
              <span className="size-2 rounded-full bg-yellow-300" />
              <span className="size-2 rounded-full bg-green-400" />
            </div>
            <div className="overflow-hidden p-0 pt-12">
              <div className="aspect-[1.524/1] w-full bg-[linear-gradient(to_right,rgba(17,20,18,.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.04)_1px,transparent_1px)] bg-[size:22px_22px]">
                <Lottie
                  animationData={chatAnimationData}
                  loop={true}
                  rendererSettings={{
                    preserveAspectRatio: 'xMidYMid meet',
                  }}
                  className="h-full w-full"
                />
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(197,255,46,.22),transparent_32%)]" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
