'use client'
import Lottie from 'lottie-react'
import { Globe, Shield, Zap } from 'lucide-react'
import { getImageProps } from 'next/image'
import Link from 'next/link'

import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from '@/components/magicui/terminal'
import { ProofPanel } from '@/components/product/marketing'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getBackgroundImage } from '@/lib/image'
import { cn } from '@/lib/utils'
import animationData from './deploy-animation.json'

const tabsData = [
  {
    id: 'easy',
    label: 'Easy',
    description: 'Build in minutes',
    icon: Zap,
    bg: 'bg-primary',
    activeBg: 'data-[state=active]:bg-primary/90',
  },
  {
    id: 'open',
    label: 'Open',
    description: 'Audit everything',
    icon: Globe,
    bg: 'bg-phala-blue-300',
    activeBg: 'data-[state=active]:bg-phala-blue-300/90',
  },
  {
    id: 'private',
    label: 'Private',
    description: 'Hardware-level security',
    icon: Shield,
    bg: 'bg-[#bfc8f0]',
    activeBg: 'data-[state=active]:bg-[#bfc8f0]/90',
  },
]

export default function PrivateCloudCompute() {
  // Get optimized background images
  const templatesImage = getImageProps({
    alt: '',
    width: 762,
    height: 433,
    src: '/home/templates.png',
  })
  const trustCenterImage = getImageProps({
    alt: '',
    width: 535,
    height: 434,
    src: '/home/trust-center.png',
  })
  const dstackBgImage = getImageProps({
    alt: '',
    width: 530,
    height: 490,
    src: '/home/dstack-bg.png',
  })

  const templatesBackgroundImage = getBackgroundImage(
    templatesImage.props.srcSet,
  )
  const trustCenterBackgroundImage = getBackgroundImage(
    trustCenterImage.props.srcSet,
  )
  const dstackBackgroundImage = getBackgroundImage(dstackBgImage.props.srcSet)
  return (
    <section className="container py-12 md:py-16">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <p className="text-center font-medium text-muted-foreground text-lg md:text-xl">
          All-in-one confidential compute platform for AI workloads.
        </p>
      </div>

      {/* Main Content Grid - Phala Cloud Intro */}
      <div className="mt-6 grid min-h-[320px] grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Left Column - Green Card with Animation */}
        <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-[2px] bg-primary">
          {/* Ellipse background */}
          <div className="pointer-events-none absolute top-[88px] left-1/2 h-[420px] w-[420px] -translate-x-1/2 opacity-25">
            <div className="h-full w-full rounded-full bg-gradient-radial from-white/40 to-transparent" />
          </div>

          {/* Browser Window */}
          <div className="relative z-10 mx-auto w-full max-w-[430px] px-4 translate-y-[18px]">
            <div className="overflow-hidden rounded-[2px] border-[8px] border-white/50 bg-white shadow-none">
              <div className="h-full w-full overflow-hidden rounded-[2px]">
                {/* Browser Header */}
                <div className="flex h-8 items-center border-border border-b bg-white px-4">
                  <p className="font-display font-medium text-sm tracking-tight">
                    Phala Cloud
                  </p>
                </div>
                {/* Animation Content */}
                <div className="bg-white p-2">
                  <Lottie animationData={animationData} loop={true} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - White Card with Info */}
        <div className="flex min-h-[320px] flex-col justify-between rounded-[2px] bg-white p-6 lg:p-8">
          {/* Top Section */}
          <div className="flex flex-col gap-4 max-w-[280px]">
            <h3 className="font-display font-semibold text-2xl leading-none tracking-tight md:text-3xl">
              Phala Cloud
            </h3>
            <p className="text-muted-foreground text-base leading-relaxed tracking-tight md:text-lg">
              All-in-one confidential compute platform for AI workloads
            </p>
          </div>

          {/* Bottom Section */}
          <div className="mt-6 flex flex-col gap-5">
            {/* Pricing */}
            <div className="flex flex-col gap-3">
              <p className="font-display font-medium text-base leading-none tracking-tight md:text-lg">
                Starting at
              </p>
              <p className="font-display font-semibold text-lg leading-none tracking-tight md:text-xl">
                $50.37/month
              </p>
            </div>

            {/* CTA Button */}
            <Button
              asChild
              className="bg-background text-foreground hover:bg-muted h-10 w-fit px-6 rounded-full shadow-none border border-border"
            >
              <Link href="/confidential-vm">
                <span className="font-display font-semibold text-sm tracking-tight">
                  Start Building
                </span>
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mt-5">
        <Tabs defaultValue="easy" className="gap-5">
          <TabsList className="flex h-auto w-full bg-card">
            {tabsData.map((tab) => {
              const IconComponent = tab.icon
              return (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className={cn(
                    'flex h-[76px] w-full gap-1 rounded-[4px] p-2 text-left group transition cursor-pointer md:p-4',
                    'hover:border border-none',
                    tab.activeBg,
                    'bg-radial-[at_top_center] from-white/60 to-transparent',
                  )}
                >
                  <div className="flex items-center gap-2 lg:gap-4">
                    <span
                      className={cn(
                        'flex size-8 items-center justify-center rounded-full lg:size-10 group-data-[state=active]:bg-muted/70 shrink-0 transition',
                        tab.bg,
                      )}
                    >
                      <IconComponent className="size-4 text-white group-data-[state=active]:text-foreground transition" />
                    </span>
                    <div>
                      <h3 className="md:text-lg font-semibold xl:text-xl">
                        {tab.label}
                      </h3>
                      <p className="font-normal text-muted-foreground max-lg:hidden">
                        {tab.description}
                      </p>
                    </div>
                  </div>
                </TabsTrigger>
              )
            })}
          </TabsList>
          <TabsContent value="easy">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              <a
                href="https://docs.phala.com/phala-cloud/phala-cloud-cli/overview"
                target="_blank"
                rel="noopener noreferrer"
                className="relative block h-[300px] overflow-hidden rounded-[2px] bg-card px-5 py-6 md:col-span-2"
              >
                <div className="flex flex-col items-center gap-3">
                  <h4 className="text-lg font-medium text-muted-foreground max-w-xs text-center xl:text-xl">
                    <span className="text-foreground">
                      Write code, dockerize,
                    </span>{' '}
                    <br />
                    and deploy it as trustless TEE apps.
                  </h4>
                  <div className="flex items-center gap-4 shrink-0">
                    {/** biome-ignore lint/performance/noImgElement: svg */}
                    <img
                      src="/home/docker-mark-blue.svg"
                      alt="docker"
                      className="w-8 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition"
                    />
                    {/** biome-ignore lint/performance/noImgElement: svg */}
                    <img
                      src="/home/kubernetes.svg"
                      alt="kubernetes"
                      className="w-8 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition"
                    />
                  </div>
                </div>

                <div className="absolute top-[116px] bottom-4 left-1/2 w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 rounded-[2px] bg-primary/50 p-2">
                  <Terminal className="h-full max-h-none max-w-none" startOnView>
                    <TypingAnimation>
                      &gt; phala deploy -c docker-compose.yml -n app
                    </TypingAnimation>
                    <AnimatedSpan>Name for the CVM: app</AnimatedSpan>
                    <AnimatedSpan className="text-muted-foreground">
                      Creating CVM...
                    </AnimatedSpan>
                    <AnimatedSpan className="text-green-500">
                      CVM created successfully! ✓
                    </AnimatedSpan>
                  </Terminal>
                </div>
              </a>
              <div className="relative h-[300px] overflow-hidden rounded-[2px] bg-card px-5 py-6 xl:px-6">
                <h4 className="text-lg font-medium text-muted-foreground text-balance xl:text-xl">
                  We deal with{' '}
                  <span className="text-foreground">
                    the pain of hardware maintenance.
                  </span>
                </h4>
                <div className="absolute top-[128px] right-0 left-0 px-5 xl:px-6">
                  <div className="flex items-center gap-2">
                    <div className="size-12 rounded-full bg-background flex items-center justify-center border">
                      {/** biome-ignore lint/performance/noImgElement: svg */}
                      <img src="/home/intel.svg" alt="intel" className="w-8" />
                    </div>
                    <div className="size-12 rounded-full bg-background flex items-center justify-center border">
                      {/** biome-ignore lint/performance/noImgElement: svg */}
                      <img src="/home/amd.svg" alt="amd" className="w-8" />
                    </div>
                    <div className="size-12 rounded-full bg-background flex items-center justify-center border">
                      {/** biome-ignore lint/performance/noImgElement: svg */}
                      <img
                        src="/home/nvidia.svg"
                        alt="nvidia"
                        className="w-7"
                      />
                    </div>
                  </div>
                  <p className="text-muted-foreground mt-4 text-sm">
                    Too many TEE secured chip variants—Phala support all TEE
                    chip types with one API.
                  </p>
                </div>
              </div>
              <a
                href="https://cloud.phala.com/templates"
                target="_blank"
                rel="noopener noreferrer"
                className="relative block h-[300px] overflow-hidden rounded-[2px] bg-card px-5 py-6 xl:px-6"
              >
                <h4 className="text-lg font-medium text-muted-foreground text-balance xl:text-xl">
                  Deploy{' '}
                  <span className="text-foreground">
                    production-grade TEE workloads
                  </span>{' '}
                  in minutes.
                </h4>

                <div className="absolute top-[116px] bottom-4 left-5 rounded-[2px] bg-primary/50 p-2 xl:left-6">
                  <div
                    className="bg-background h-full rounded-[2px] aspect-video bg-contain bg-no-repeat bg-top-left border"
                    style={{ backgroundImage: templatesBackgroundImage }}
                  ></div>
                </div>
              </a>
            </div>
          </TabsContent>
          <TabsContent value="open">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              <a
                href="https://trust.phala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="relative block h-[300px] overflow-hidden rounded-[2px] bg-card px-5 py-6 md:col-span-2"
              >
                <h4 className="mt-2 text-center font-medium text-lg text-muted-foreground xl:text-xl">
                  Explore{' '}
                  <span className="text-foreground">the chain of trust</span>{' '}
                  <br />
                  in TEE trust center.
                </h4>
                <div className="absolute top-[116px] bottom-4 left-1/2 w-[calc(100%-2.5rem)] max-w-md -translate-x-1/2 rounded-[2px] bg-phala-blue-300/50 p-2">
                  <div
                    className="bg-background w-full h-full rounded-[2px] bg-contain bg-no-repeat bg-top-left border"
                    style={{ backgroundImage: trustCenterBackgroundImage }}
                  ></div>
                </div>
              </a>
              <a
                href="https://proof.t16z.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative block h-[300px] overflow-hidden rounded-[2px] bg-card px-5 py-6 xl:px-6"
              >
                <h4 className="text-lg font-medium text-muted-foreground text-balance xl:text-xl">
                  <span className="text-foreground">
                    Live attestation and verification
                  </span>{' '}
                  for every running workload.
                </h4>
                <div className="absolute top-[116px] right-4 bottom-4 left-5 rounded-[2px] bg-phala-blue-300/50 p-2 xl:left-6">
                  <div className="h-full w-full rounded-[2px] bg-phala-blue-400/90 bg-contain bg-top-left bg-no-repeat p-4 text-white">
                    <div className="max-w-[180px]">
                      <p className="text-lg font-semibold">
                        Real-time Transparency
                      </p>
                      <p className="text-sm font-medium mt-4">
                        Live attestation and verification
                      </p>
                    </div>
                  </div>
                </div>
              </a>
              <Link
                href="/dstack"
                className="relative block h-[300px] overflow-hidden rounded-[2px] bg-card bg-[length:180px_auto] bg-bottom-right bg-no-repeat px-5 py-6"
                style={{ backgroundImage: dstackBackgroundImage }}
              >
                <h4 className="text-lg font-medium text-muted-foreground text-balance xl:text-xl">
                  <span className="text-foreground">
                    Fully open-source infrastructure
                  </span>{' '}
                  you can audit, fork, and customize.
                </h4>
              </Link>
            </div>
          </TabsContent>
          <TabsContent value="private">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="relative h-[300px] overflow-hidden rounded-[2px] bg-card px-5 py-6 xl:px-6">
                <h4 className="text-lg font-medium text-muted-foreground text-balance xl:text-xl">
                  <span className="text-foreground">
                    Hardware-level isolation
                  </span>{' '}
                  using Trusted Execution Environments.
                </h4>
                <div className="absolute top-[116px] right-4 bottom-4 left-5 rounded-[2px] border bg-[#bfc8f0]/50 p-2 xl:left-6">
                  <div className="h-full w-full rounded-[2px] bg-[#8b9fe0] bg-contain bg-top-left bg-no-repeat p-5 text-white">
                    <p className="text-lg font-semibold">TEE Protection</p>
                    <p className="text-sm font-medium mt-4">
                      Hardware-level isolation
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative h-[300px] overflow-hidden rounded-[2px] bg-card px-5 py-6 xl:px-6">
                <h4 className="text-lg font-medium text-muted-foreground text-balance xl:text-xl">
                  <span className="text-foreground">
                    Only you can access your data
                  </span>{' '}
                  — no one else, not even us.
                </h4>
                <div className="absolute top-[116px] right-0 bottom-4 left-0 p-4">
                  <ProofPanel
                    className="h-full rounded-[2px]"
                    title="Access proof"
                    items={[
                      { label: 'operator', value: 'blocked' },
                      { label: 'secrets', value: 'sealed' },
                      { label: 'workload', value: 'attested' },
                    ]}
                  />
                </div>
              </div>
              <div className="relative h-[300px] overflow-hidden rounded-[2px] bg-card px-5 py-6 xl:px-6">
                <h4 className="text-lg font-medium text-muted-foreground text-balance xl:text-xl">
                  Cloud convenience with{' '}
                  <span className="text-foreground">
                    on-premise privacy guarantees.
                  </span>
                </h4>
                <div className="absolute top-[116px] right-5 bottom-4 left-4 rounded-[2px] bg-[#bfc8f0]/50 p-2 xl:right-6">
                  <div className="h-full w-full rounded-[2px] bg-[#8b9fe0] bg-contain bg-top-left bg-no-repeat p-5 text-white">
                    <p className="text-lg font-semibold">
                      Private as On-Premise
                    </p>
                    <p className="text-sm font-medium mt-4">
                      Enterprise-grade privacy
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
