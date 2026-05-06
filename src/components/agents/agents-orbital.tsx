'use client'

// Reusable agent-orbital animation. Cycles through a list of agent logos at
// the centre with their integrated apps orbiting around, then collapses into
// a "cloud" before swapping to the next agent. Lifted from the
// confidential-ai-models for-enterprises panel so the same visual is shared
// across the home page and the /solutions/ai-agents hero.

import { useEffect, useRef } from 'react'

type Agent = {
  src: string
  bg: string
  border: string
  apps: string[]
}

const DEFAULT_AGENTS: Agent[] = [
  {
    src: '/confidential-ai-models/solution-assets/clawdi-agent/claude-logo.png',
    bg: '#000000',
    border: 'none',
    apps: ['google', 'gmail', 'telegram', 'whatsapp', 'linkedin'],
  },
  {
    src: '/confidential-ai-models/solution-assets/clawdi-agent/openclaw-logo.png',
    bg: '#ffffff',
    border: '4px solid #E53935',
    apps: ['github', 'notion', 'slack', 'uniswap', 'outlook'],
  },
  {
    src: '/confidential-ai-models/solution-assets/clawdi-agent/hermes-logo.png',
    bg: '#b4b4b4',
    border: 'none',
    apps: ['google', 'telegram', 'linkedin', 'github', 'salesforce'],
  },
  {
    src: '/confidential-ai-models/solution-assets/clawdi-agent/codex-new.png',
    bg: '#fff5e2',
    border: 'none',
    apps: ['gmail', 'whatsapp', 'x_twitter', 'outlook', 'hackernews'],
  },
]

const APP_LOGOS: Record<string, string> = {
  google:
    '/confidential-ai-models/solution-assets/clawdi-agent/logos/google.png',
  gmail: '/confidential-ai-models/solution-assets/clawdi-agent/logos/gmail.png',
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
  slack: '/confidential-ai-models/solution-assets/clawdi-agent/logos/slack.png',
  uniswap:
    '/confidential-ai-models/solution-assets/clawdi-agent/logos/uniswap.png',
  outlook:
    '/confidential-ai-models/solution-assets/clawdi-agent/logos/outlook.png',
  hackernews:
    '/confidential-ai-models/solution-assets/clawdi-agent/logos/hackernews.png',
}

export function AgentsOrbital({
  agents = DEFAULT_AGENTS,
}: {
  agents?: Agent[]
}) {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLDivElement | null>(null)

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
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const cx = 540
    const cy = 540
    const agentSize = 432
    const appSize = 132
    const orbitRadius = 320
    const cloudSize = 660
    const STEPS = {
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
    let step: number = STEPS.init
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

    const buildCenter = (agent: Agent) => {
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

    const buildApps = (agent: Agent) => {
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
        el.innerHTML = `<img src="${APP_LOGOS[appKey]}" alt="" style="width:80%;height:80%;object-fit:contain">`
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
        case STEPS.init:
          buildCenter(agents[agentIndex])
          buildApps(agents[agentIndex])
          buildCloud()
          step = STEPS.showCenter
          stepTimer = 0
          break
        case STEPS.showCenter:
          if (stepTimer === 1 && centerEl) {
            centerEl.style.transform = 'scale(1)'
          }
          if (stepTimer > 15) {
            step = STEPS.revealIcons
            stepTimer = 0
            iconRevealIndex = 0
            updateOrbit()
          }
          break
        case STEPS.revealIcons:
          if (stepTimer % 5 === 1 && iconRevealIndex < appEls.length) {
            appEls[iconRevealIndex].style.transform = 'scale(1)'
            iconRevealIndex += 1
          }
          if (
            iconRevealIndex >= appEls.length &&
            stepTimer > iconRevealIndex * 5 + 10
          ) {
            step = STEPS.orbit
            stepTimer = 0
          }
          break
        case STEPS.orbit:
          orbitAngle += 0.4
          updateOrbit()
          if (stepTimer > 180) {
            step = STEPS.breatheCollapse
            stepTimer = 0
            iconCollapseIndex = 0
          }
          break
        case STEPS.breatheCollapse:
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
            step = STEPS.hideCenter
            stepTimer = 0
          }
          break
        case STEPS.hideCenter:
          if (stepTimer === 1 && centerEl) {
            centerEl.style.transition = 'transform 0.4s ease-in'
            centerEl.style.transform = 'scale(0)'
          }
          if (stepTimer > 30) {
            step = STEPS.showCloud
            stepTimer = 0
          }
          break
        case STEPS.showCloud:
          if (stepTimer === 1 && cloudEl) {
            cloudEl.style.transform = 'scale(1)'
          }
          if (stepTimer > 70) {
            step = STEPS.hideCloud
            stepTimer = 0
          }
          break
        case STEPS.hideCloud:
          if (stepTimer === 1 && cloudEl) {
            cloudEl.style.transition = 'transform 0.4s ease-in'
            cloudEl.style.transform = 'scale(0)'
          }
          if (stepTimer > 30) {
            step = STEPS.cleanup
            stepTimer = 0
          }
          break
        case STEPS.cleanup:
          removeScene()
          agentIndex = (agentIndex + 1) % agents.length
          step = STEPS.init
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
    <div className="relative h-full w-full overflow-hidden border border-black/10 bg-white">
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
