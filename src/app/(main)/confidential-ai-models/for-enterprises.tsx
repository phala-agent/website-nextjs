'use client'

import {
  ArrowRight,
  Bot,
  Database,
  Dna,
  MessageSquareCode,
} from 'lucide-react'
import Link from 'next/link'
import { useEffect, useRef } from 'react'

import { useSourceT } from '@/i18n/client'

const solutionRows = [
  {
    title: 'Private AI inference',
    href: '/solutions/private-ai-inference',
    icon: MessageSquareCode,
    text: 'Serve OpenAI-compatible model calls where prompts, outputs, and customer context need encrypted-in-use protection.',
    tag: 'LLM API',
    mockup: 'models',
  },
  {
    title: 'Private AI agents',
    href: '/solutions/ai-agents',
    icon: Bot,
    text: 'Run agents with keys, tools, memory, and actions inside a verified runtime instead of a visible automation cloud.',
    tag: 'Agents',
    mockup: 'agents',
  },
  {
    title: 'Private model training',
    href: '/solutions/private-training',
    icon: Dna,
    text: 'Adapt models on proprietary data while keeping datasets, gradients, checkpoints, and evaluation traces inside the boundary.',
    tag: 'Training',
    mockup: 'training',
  },
  {
    title: 'Private AI data',
    href: '/solutions/private-ai-data',
    icon: Database,
    text: 'Move models to sensitive records and return approved outputs without exposing raw data to the model operator.',
    tag: 'Data',
    mockup: 'data',
  },
] as const

function ModelsMockup() {
  const models = [
    [
      'DeepSeek V3.1',
      '$0.27/M',
      '128K',
      '/confidential-ai-models/deepseek.svg',
    ],
    ['Qwen3 Coder', '$0.40/M', '256K', '/confidential-ai-models/qwen.svg'],
    ['Llama 3.3 70B', '$0.15/M', '128K', '/confidential-ai-models/meta.svg'],
    ['GPT OSS 120B', '$0.10/M', '128K', '/confidential-ai-models/openai.svg'],
    [
      'Claude Sonnet 4.5',
      '$3.00/M',
      '200K',
      '/confidential-ai-models/claude.svg',
    ],
    ['Gemini 2.5 Pro', '$1.25/M', '1M', '/confidential-ai-models/google.svg'],
  ]

  return (
    <div className="grid h-full grid-cols-2 gap-px border border-black/10 bg-black/10 sm:grid-cols-3">
      {models.map(([name, price, context, icon]) => (
        <div
          key={name}
          className="group flex min-h-[138px] flex-col bg-[#fbfcf8] p-3 transition-colors duration-300 hover:bg-primary sm:min-h-[160px] sm:p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex size-8 items-center justify-center border border-black/10 bg-white p-1.5 sm:size-9 sm:p-2">
              <img src={icon} alt="" className="h-full w-full object-contain" />
            </div>
            <span className="bg-[#edffad] px-1.5 py-0.5 text-[10px] font-medium text-[#111412] group-hover:bg-white/70 sm:px-2 sm:py-1 sm:text-[11px]">
              encrypted
            </span>
          </div>
          <h4 className="mt-auto line-clamp-2 text-[14px] font-semibold leading-tight text-[#111412] sm:text-[18px]">
            {name}
          </h4>
          <p className="mt-2 text-[12px] leading-4 text-[#5c6059] sm:mt-3 sm:text-sm sm:leading-5">
            {context}
          </p>
          <p className="text-[12px] leading-4 text-[#5c6059] sm:text-sm sm:leading-5">
            {price} input
          </p>
        </div>
      ))}
    </div>
  )
}

function AgentsMockup() {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLDivElement | null>(null)
  const agents = [
    {
      src: '/confidential-ai-models/solution-assets/clawdi-agent/claude-logo.png',
      bg: '#000000',
      border: 'none',
      apps: ['google', 'gmail', 'telegram', 'whatsapp', 'linkedin'],
    },
    {
      src: '/confidential-ai-models/solution-assets/clawdi-agent/openclaw-logo.png',
      bg: '#ffffff',
      border: '4px solid #dc2626',
      apps: ['github', 'notion', 'slack', 'uniswap', 'outlook'],
    },
    {
      src: '/confidential-ai-models/solution-assets/clawdi-agent/hermes-logo.png',
      bg: '#8b8b84',
      border: 'none',
      apps: ['google', 'telegram', 'linkedin', 'github', 'salesforce'],
    },
    {
      src: '/confidential-ai-models/solution-assets/clawdi-agent/codex-new.png',
      bg: '#f7f8f3',
      border: 'none',
      apps: ['gmail', 'whatsapp', 'x_twitter', 'outlook', 'hackernews'],
    },
  ]

  useEffect(() => {
    const wrapper = wrapperRef.current
    const canvas = canvasRef.current
    if (!wrapper || !canvas) return

    const canvasSize = 1080
    const applyScale = () => {
      const scale = Math.max(
        0.05,
        Math.min(
          wrapper.clientWidth / canvasSize,
          wrapper.clientHeight / canvasSize,
        ),
      )
      canvas.style.transform = `translate(-50%, -50%) scale(${scale})`
    }

    applyScale()
    const resizeObserver = new ResizeObserver(applyScale)
    resizeObserver.observe(wrapper)

    return () => resizeObserver.disconnect()
  }, [agents.length])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const appLogos: Record<string, string> = {
      google:
        '/confidential-ai-models/solution-assets/clawdi-agent/logos/google.png',
      gmail:
        '/confidential-ai-models/solution-assets/clawdi-agent/logos/gmail.png',
      telegram:
        '/confidential-ai-models/solution-assets/clawdi-agent/logos/telegram.png',
      whatsapp:
        '/confidential-ai-models/solution-assets/clawdi-agent/logos/whatsapp.png',
      linkedin:
        '/confidential-ai-models/solution-assets/clawdi-agent/logos/linkedin.png',
      x_twitter:
        '/confidential-ai-models/solution-assets/clawdi-agent/logos/x_twitter.png',
      salesforce:
        '/confidential-ai-models/solution-assets/clawdi-agent/logos/salesforce.png',
      github:
        '/confidential-ai-models/solution-assets/clawdi-agent/logos/github.png',
      notion:
        '/confidential-ai-models/solution-assets/clawdi-agent/logos/notion.png',
      slack:
        '/confidential-ai-models/solution-assets/clawdi-agent/logos/slack.png',
      uniswap:
        '/confidential-ai-models/solution-assets/clawdi-agent/logos/uniswap.png',
      outlook:
        '/confidential-ai-models/solution-assets/clawdi-agent/logos/outlook.png',
      hackernews:
        '/confidential-ai-models/solution-assets/clawdi-agent/logos/hackernews.png',
    }

    const cx = 540
    const cy = 540
    const agentSize = 432
    const appSize = 132
    const orbitRadius = 320
    const cloudSize = 660
    const steps = {
      init: 0,
      showCenter: 1,
      revealIcons: 2,
      orbit: 3,
      breatheCollapse: 4,
      hideCenter: 5,
      showCloud: 6,
      hideCloud: 7,
      cleanup: 8,
    } as const

    let centerEl: HTMLDivElement | null = null
    let appEls: HTMLDivElement[] = []
    let cloudEl: HTMLDivElement | null = null
    let orbitAngle = 0
    let agentIndex = 0
    let step: number = steps.init
    let stepTimer = 0
    let iconRevealIndex = 0
    let iconCollapseIndex = 0
    let rafId = 0
    let cancelled = false

    const removeScene = () => {
      centerEl?.remove()
      appEls.forEach((el) => el.remove())
      cloudEl?.remove()
      centerEl = null
      appEls = []
      cloudEl = null
    }

    const buildCenter = (agent: (typeof agents)[number]) => {
      centerEl?.remove()
      centerEl = document.createElement('div')
      Object.assign(centerEl.style, {
        position: 'absolute',
        left: `${cx}px`,
        top: `${cy}px`,
        width: `${agentSize}px`,
        height: `${agentSize}px`,
        marginLeft: `${-agentSize / 2}px`,
        marginTop: `${-agentSize / 2}px`,
        borderRadius: '50%',
        background: agent.bg,
        border: agent.border,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
        zIndex: '10',
        transform: 'scale(0)',
        transition: 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)',
      })
      centerEl.innerHTML = `<img src="${agent.src}" alt="" style="width:70%;height:70%;object-fit:contain;border-radius:50%">`
      canvas.appendChild(centerEl)
    }

    const buildApps = (agent: (typeof agents)[number]) => {
      appEls.forEach((el) => el.remove())
      appEls = []
      agent.apps.forEach((appKey) => {
        const el = document.createElement('div')
        Object.assign(el.style, {
          position: 'absolute',
          width: `${appSize}px`,
          height: `${appSize}px`,
          borderRadius: '50%',
          background: '#fff',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: '5',
          transform: 'scale(0)',
          transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)',
          left: `${cx}px`,
          top: `${cy}px`,
          marginLeft: `${-appSize / 2}px`,
          marginTop: `${-appSize / 2}px`,
          overflow: 'hidden',
          opacity: '1',
        })
        el.innerHTML = `<img src="${appLogos[appKey]}" alt="" style="width:80%;height:80%;object-fit:contain">`
        canvas.appendChild(el)
        appEls.push(el)
      })
    }

    const buildCloud = () => {
      cloudEl?.remove()
      cloudEl = document.createElement('div')
      Object.assign(cloudEl.style, {
        position: 'absolute',
        left: `${cx}px`,
        top: `${cy}px`,
        width: `${cloudSize}px`,
        height: `${cloudSize}px`,
        marginLeft: `${-cloudSize / 2}px`,
        marginTop: `${-cloudSize / 2}px`,
        zIndex: '20',
        transform: 'scale(0)',
        transition: 'transform 0.6s cubic-bezier(0.34,1.56,0.64,1)',
      })
      cloudEl.innerHTML =
        '<img src="/confidential-ai-models/solution-assets/clawdi-agent/cloud2.png" alt="" style="width:100%;height:100%;object-fit:contain">'
      canvas.appendChild(cloudEl)
    }

    const updateOrbit = () => {
      const count = appEls.length
      appEls.forEach((el, index) => {
        const angle = (((360 / count) * index + orbitAngle) * Math.PI) / 180
        el.style.left = `${cx + Math.cos(angle) * orbitRadius}px`
        el.style.top = `${cy + Math.sin(angle) * orbitRadius}px`
      })
    }

    const tick = () => {
      if (cancelled) return
      stepTimer += 1

      switch (step) {
        case steps.init:
          buildCenter(agents[agentIndex])
          buildApps(agents[agentIndex])
          buildCloud()
          step = steps.showCenter
          stepTimer = 0
          break
        case steps.showCenter:
          if (stepTimer === 1 && centerEl) {
            centerEl.style.transform = 'scale(1)'
          }
          if (stepTimer > 15) {
            step = steps.revealIcons
            stepTimer = 0
            iconRevealIndex = 0
            updateOrbit()
          }
          break
        case steps.revealIcons:
          if (stepTimer % 5 === 1 && iconRevealIndex < appEls.length) {
            appEls[iconRevealIndex].style.transform = 'scale(1)'
            iconRevealIndex += 1
          }
          if (
            iconRevealIndex >= appEls.length &&
            stepTimer > iconRevealIndex * 5 + 10
          ) {
            step = steps.orbit
            stepTimer = 0
          }
          break
        case steps.orbit:
          orbitAngle += 0.4
          updateOrbit()
          if (stepTimer > 180) {
            step = steps.breatheCollapse
            stepTimer = 0
            iconCollapseIndex = 0
          }
          break
        case steps.breatheCollapse:
          if (centerEl) {
            const breathe = 1 - Math.sin(stepTimer * 0.15) * 0.12
            centerEl.style.transform = `scale(${breathe})`
          }
          if (stepTimer % 6 === 1 && iconCollapseIndex < appEls.length) {
            const el = appEls[iconCollapseIndex]
            el.style.transition = 'all 0.5s cubic-bezier(0.4,0,0.2,1)'
            el.style.left = `${cx}px`
            el.style.top = `${cy}px`
            el.style.transform = 'scale(0)'
            el.style.opacity = '0'
            iconCollapseIndex += 1
          }
          if (
            iconCollapseIndex >= appEls.length &&
            stepTimer > iconCollapseIndex * 6 + 30
          ) {
            step = steps.hideCenter
            stepTimer = 0
          }
          break
        case steps.hideCenter:
          if (stepTimer === 1 && centerEl) {
            centerEl.style.transition = 'transform 0.4s ease-in'
            centerEl.style.transform = 'scale(0)'
          }
          if (stepTimer > 30) {
            step = steps.showCloud
            stepTimer = 0
          }
          break
        case steps.showCloud:
          if (stepTimer === 1 && cloudEl) {
            cloudEl.style.transform = 'scale(1)'
          }
          if (stepTimer > 70) {
            step = steps.hideCloud
            stepTimer = 0
          }
          break
        case steps.hideCloud:
          if (stepTimer === 1 && cloudEl) {
            cloudEl.style.transition = 'transform 0.4s ease-in'
            cloudEl.style.transform = 'scale(0)'
          }
          if (stepTimer > 30) {
            step = steps.cleanup
            stepTimer = 0
          }
          break
        case steps.cleanup:
          removeScene()
          agentIndex = (agentIndex + 1) % agents.length
          step = steps.init
          stepTimer = 0
          break
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      removeScene()
    }
  }, [agents])

  return (
    <div className="relative h-full overflow-hidden border border-black/10 bg-white">
      <div ref={wrapperRef} className="absolute inset-0" aria-hidden>
        <div
          ref={canvasRef}
          className="absolute top-1/2 left-1/2"
          style={{
            width: '1080px',
            height: '1080px',
            transformOrigin: 'center',
          }}
        />
      </div>
    </div>
  )
}

function TrainingMockup() {
  const stages = [
    ['dataset', 'sealed'],
    ['fine-tune', 'running'],
    ['eval', 'private'],
    ['checkpoint', 'verified'],
  ]

  return (
    <div className="relative h-full overflow-hidden border border-black/10 bg-[#fbfcf8] p-5">
      <style>{`
        @keyframes trainFlow {
          0% { transform: translateX(-8%); opacity: .2; }
          45% { opacity: 1; }
          100% { transform: translateX(108%); opacity: .2; }
        }
        @keyframes trainGrow {
          0%, 100% { transform: scaleY(.42); }
          50% { transform: scaleY(1); }
        }
      `}</style>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(17,20,18,.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.035)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <div className="relative z-10 grid h-full grid-rows-[auto_1fr_auto] gap-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[#686b63]">
              private training run
            </p>
            <h4 className="mt-2 text-3xl leading-none text-[#111412]">
              Observe without exposing weights.
            </h4>
          </div>
          <span className="bg-primary px-3 py-2 font-mono text-xs text-black">
            H100 CC
          </span>
        </div>

        <div className="relative grid items-center gap-3 md:grid-cols-4">
          <div className="absolute top-1/2 right-8 left-8 hidden h-px bg-black/15 md:block">
            <span
              className="absolute top-1/2 h-1 w-16 -translate-y-1/2 bg-primary"
              style={{ animation: 'trainFlow 3.2s ease-in-out infinite' }}
            />
          </div>
          {stages.map(([title, state], index) => (
            <div
              key={title}
              className="relative z-10 border border-black/10 bg-white p-4 shadow-none"
            >
              <p className="font-mono text-[11px] text-[#686b63]">
                0{index + 1}
              </p>
              <h5 className="mt-8 text-xl leading-tight text-[#111412]">
                {title}
              </h5>
              <p className="mt-2 font-mono text-xs text-emerald-700">{state}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-3 md:grid-cols-[1.15fr_.85fr]">
          <div className="border border-black/10 bg-white p-4">
            <p className="font-mono text-xs text-[#686b63]">loss curve</p>
            <div className="mt-4 flex h-24 items-end gap-2">
              {[42, 58, 72, 54, 84, 76, 92, 66, 88].map((height, index) => (
                <span
                  key={index}
                  className="block flex-1 origin-bottom bg-[#6b80cc]"
                  style={{
                    height: `${height}%`,
                    animation: `trainGrow ${1.9 + index * 0.12}s ease-in-out infinite`,
                  }}
                />
              ))}
            </div>
          </div>
          <div className="grid content-between border border-black/10 bg-[#111412] p-4 text-white">
            <p className="font-mono text-xs text-white/55">proof attached</p>
            <p className="font-mono text-xl text-primary">attestation.json</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function DataMockup() {
  return (
    <div className="relative h-full overflow-hidden border border-black/10 bg-[#fbfcf8] p-5">
      <style>{`
        @keyframes dataPacket {
          0% { offset-distance: 0%; opacity: 0; }
          12% { opacity: 1; }
          88% { opacity: 1; }
          100% { offset-distance: 100%; opacity: 0; }
        }
        @keyframes dataPulse {
          0%, 100% { transform: scale(.96); opacity: .75; }
          50% { transform: scale(1.04); opacity: 1; }
        }
      `}</style>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(17,20,18,.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(17,20,18,.035)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 720 430"
        aria-hidden="true"
      >
        <path
          id="data-flow-path"
          d="M120 118 C245 92 265 190 358 208 C470 230 496 142 610 164"
          fill="none"
          stroke="#111412"
          strokeDasharray="6 7"
          strokeWidth="1.5"
          opacity=".32"
        />
        <path
          d="M120 292 C250 322 282 238 360 220 C472 194 495 284 610 264"
          fill="none"
          stroke="#111412"
          strokeDasharray="6 7"
          strokeWidth="1.5"
          opacity=".32"
        />
      </svg>
      <span
        className="absolute size-3 rounded-full bg-primary"
        style={{
          offsetPath:
            'path("M120 118 C245 92 265 190 358 208 C470 230 496 142 610 164")',
          animation: 'dataPacket 3.4s linear infinite',
        }}
      />
      <span
        className="absolute size-3 rounded-full bg-[#6b80cc]"
        style={{
          offsetPath:
            'path("M120 292 C250 322 282 238 360 220 C472 194 495 284 610 264")',
          animation: 'dataPacket 3.8s linear infinite .6s',
        }}
      />

      <div className="relative z-10 grid h-full grid-cols-[1fr_1.15fr_1fr] items-center gap-4">
        <div className="grid gap-3">
          {['EHR data', 'Customer records', 'Internal docs'].map((item) => (
            <div
              key={item}
              className="border border-black/10 bg-white px-4 py-3"
            >
              <p className="font-mono text-xs text-[#686b63]">source</p>
              <p className="mt-1 text-lg leading-tight">{item}</p>
            </div>
          ))}
        </div>
        <div
          className="relative grid aspect-square place-items-center border border-primary/70 bg-primary/20"
          style={{ animation: 'dataPulse 2.6s ease-in-out infinite' }}
        >
          <div className="absolute inset-5 border border-primary/60" />
          <div className="text-center">
            <p className="font-mono text-xs text-[#7aaa00]">TEE clean room</p>
            <h4 className="mt-3 text-3xl leading-none">
              query without raw access
            </h4>
          </div>
        </div>
        <div className="border border-black/10 bg-white p-4">
          <p className="font-mono text-xs text-[#686b63]">approved output</p>
          <h5 className="mt-8 text-2xl leading-none">aggregate only</h5>
          <div className="mt-5 grid gap-2 font-mono text-xs">
            <span className="bg-[#f7f8f3] px-2 py-1">no row export</span>
            <span className="bg-[#f7f8f3] px-2 py-1">proof linked</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function SolutionMockup({
  type,
}: {
  type: (typeof solutionRows)[number]['mockup']
}) {
  if (type === 'models') return <ModelsMockup />
  if (type === 'agents') return <AgentsMockup />
  if (type === 'training') return <TrainingMockup />
  return <DataMockup />
}

const ForEnterprises = ({
  compact = false,
  excludeHref,
}: {
  compact?: boolean
  /** Hide the row whose `href` matches this — used on solution pages so the
   *  cross-link grid doesn't repeat the page you're already on. */
  excludeHref?: string
}) => {
  const translateSource = useSourceT()
  const visibleRows = excludeHref
    ? solutionRows.filter((row) => row.href !== excludeHref)
    : solutionRows
  return (
    <section
      className={
        compact ? 'bg-[#f7f8f3] py-10 md:py-12' : 'bg-[#f7f8f3] py-12 md:py-16'
      }
    >
      <div className="container">
        <div
          className={
            compact
              ? 'mb-6 grid gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:items-center'
              : 'mb-8 grid gap-6 lg:grid-cols-[0.78fr_1.22fr] lg:items-center'
          }
        >
          <div>
            <p className="mb-5 text-sm font-medium text-muted-foreground">
              {translateSource('AI solution paths')}
            </p>
            <h2
              className={
                compact
                  ? 'font-display max-w-3xl text-[32px] leading-[1.04] md:text-[40px] lg:text-[46px]'
                  : 'font-display max-w-3xl text-[34px] leading-[1.02] md:text-[44px] lg:text-[50px]'
              }
            >
              {translateSource('Use private models where AI touches secrets.')}
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            {translateSource(
              'The private model endpoint is the first entry point. The same privacy primitive extends to agents, data workflows, and training.',
            )}
          </p>
        </div>

        <div className="grid gap-5">
          {visibleRows.map((solution, index) => {
            const Icon = solution.icon
            const reverse = index % 2 === 1

            return (
              <div
                key={solution.href}
                className={`grid overflow-hidden border border-black/10 bg-[#f7f8f3] ${compact ? 'min-h-[380px]' : 'min-h-[460px]'} ${
                  reverse
                    ? 'lg:grid-cols-[minmax(0,0.62fr)_minmax(0,0.38fr)]'
                    : 'lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)]'
                }`}
              >
                <div
                  className={`flex flex-col justify-between p-5 md:p-6 lg:p-7 ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <div>
                    <div className="mb-8 flex items-start justify-between gap-4">
                      <Icon className="size-10 shrink-0 text-primary-700 dark:text-primary" />
                      <span className="font-mono text-xs text-muted-foreground">
                        {translateSource(solution.tag)}
                      </span>
                    </div>
                    <h3 className="font-display text-[34px] leading-[0.98] md:text-[40px] lg:text-[44px]">
                      {translateSource(solution.title)}
                    </h3>
                    <p className="mt-4 max-w-md text-[15px] leading-6 text-muted-foreground">
                      {translateSource(solution.text)}
                    </p>
                  </div>
                  <Link
                    href={solution.href}
                    className="mt-7 inline-flex w-fit items-center gap-2 border border-black bg-black px-5 py-3 text-sm font-semibold text-white"
                  >
                    {translateSource('Open solution')}
                    <ArrowRight className="size-4" />
                  </Link>
                </div>

                <div className="bg-[#070908] p-3 md:p-5">
                  <div className="h-full min-h-[300px] overflow-hidden md:min-h-[380px]">
                    <SolutionMockup type={solution.mockup} />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ForEnterprises
