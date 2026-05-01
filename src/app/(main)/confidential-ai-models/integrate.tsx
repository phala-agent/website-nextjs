'use client'

import { ExternalLink, ShieldCheck } from 'lucide-react'
import Lottie from 'lottie-react'
import { useRef, useState, type PointerEvent } from 'react'

import traditionalAiAnimation from './traditional-ai-animation.json'

const evidenceNodes = [
  {
    id: 'request',
    title: 'Model request',
    proof: 'request_id',
    detail: 'The SDK request is bound to the model slug, timestamp, and customer policy.',
    receipt: 'req_9c2a',
    x: 18,
    y: 68,
  },
  {
    id: 'hardware',
    title: 'TEE hardware',
    proof: 'gpu_quote',
    detail: 'NVIDIA GPU TEE and CPU TEE measurements identify the secure hardware path.',
    receipt: 'H100_CC_ON',
    x: 40,
    y: 34,
  },
  {
    id: 'runtime',
    title: 'Runtime image',
    proof: 'image_hash',
    detail: 'Container image, OS, runtime flags, and dependency measurements are linked.',
    receipt: 'sha256:7fd9',
    x: 60,
    y: 70,
  },
  {
    id: 'output',
    title: 'Output receipt',
    proof: 'attestation.json',
    detail: 'The response can carry the runtime receipt so downstream systems can inspect it.',
    receipt: 'valid',
    x: 82,
    y: 36,
  },
]

function TrustEvidenceGraph() {
  const [selected, setSelected] = useState(evidenceNodes[0])
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const dragRef = useRef<{
    startX: number
    startY: number
    panX: number
    panY: number
  } | null>(null)

  const beginDrag = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      panX: pan.x,
      panY: pan.y,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const moveDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return
    setPan({
      x: dragRef.current.panX + event.clientX - dragRef.current.startX,
      y: dragRef.current.panY + event.clientY - dragRef.current.startY,
    })
  }

  const endDrag = () => {
    dragRef.current = null
  }

  return (
    <div className="ai-flat-panel relative overflow-hidden bg-[#fbfcf8]">
      <div className="relative z-10 grid min-h-[500px] lg:grid-cols-[280px_1fr]">
        <div className="border-black/10 bg-white p-5 lg:border-r">
          <p className="font-mono text-xs text-muted-foreground">Audit trail</p>
          <h3 className="mt-2 text-2xl leading-tight">
            Connected runtime proof.
          </h3>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Each receipt points to the next evidence item, from model request to
            hardware-backed output.
          </p>

          <div className="mt-6 grid gap-px border border-black/10 bg-black/10">
            {evidenceNodes.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelected(node)}
                className={`bg-white p-3 text-left transition-colors ${
                  selected.id === node.id ? 'bg-primary/20' : 'hover:bg-black/5'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold">{node.title}</span>
                  <span className="size-2 rounded-full bg-primary" />
                </div>
                <div className="mt-2 flex items-center justify-between gap-3 font-mono text-[11px]">
                  <span className="text-muted-foreground">{node.proof}</span>
                  <span className="text-emerald-700">
                    {node.receipt}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-5 border-black/10 border-t pt-5">
            <p className="font-mono text-xs text-muted-foreground">
              selected proof
            </p>
            <h4 className="mt-2 text-xl leading-tight">{selected.title}</h4>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {selected.detail}
            </p>
            <div className="mt-4 grid grid-cols-[72px_1fr] gap-y-2 font-mono text-xs">
              <span className="text-muted-foreground">report</span>
              <span>{selected.proof}</span>
              <span className="text-muted-foreground">receipt</span>
              <span>{selected.receipt}</span>
              <span className="text-muted-foreground">status</span>
              <span className="text-emerald-700">verified</span>
            </div>
          </div>
        </div>

        <div
          className="relative cursor-grab overflow-hidden active:cursor-grabbing"
          onPointerDown={beginDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div className="absolute inset-0 [background-image:radial-gradient(rgba(17,20,18,.18)_1px,transparent_1px)] [background-size:22px_22px]" />
          <div className="absolute top-4 left-4 z-30 bg-white/90 px-3 py-2 font-mono text-[11px] text-muted-foreground">
            drag canvas · click proof · zoom
          </div>
          <div className="absolute top-4 right-4 z-30 flex border border-black/10 bg-white">
            {[
              ['-', () => setZoom((value) => Math.max(0.82, value - 0.12))],
              ['reset', () => {
                setZoom(1)
                setPan({ x: 0, y: 0 })
              }],
              ['+', () => setZoom((value) => Math.min(1.35, value + 0.12))],
            ].map(([label, action]) => (
              <button
                key={label as string}
                type="button"
                onClick={action as () => void}
                className="h-9 border-black/10 border-r px-3 font-mono text-xs last:border-r-0 hover:bg-black/5"
              >
                {label as string}
              </button>
            ))}
          </div>

          <div
            className="absolute inset-0 origin-center transition-transform duration-100"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            }}
          >
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <marker
                  id="trust-arrow"
                  markerHeight="6"
                  markerWidth="6"
                  orient="auto"
                  refX="5"
                  refY="3"
                >
                  <path d="M0,0 L6,3 L0,6 Z" fill="rgba(17,20,18,.38)" />
                </marker>
              </defs>
              <path
                d="M18 68 L40 34"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.38)"
                strokeWidth="0.7"
              />
              <path
                d="M40 34 L60 70"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.38)"
                strokeWidth="0.7"
              />
              <path
                d="M60 70 L82 36"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.38)"
                strokeWidth="0.7"
              />
              <path
                d="M18 68 L40 34 L60 70 L82 36"
                fill="none"
                stroke="rgba(197,255,46,.95)"
                strokeDasharray="6 8"
                strokeWidth="0.55"
              />
              <path
                d="M40 34 C 48 25, 59 25, 68 35 C 72 39, 76 39, 82 36"
                fill="none"
                stroke="rgba(17,20,18,.18)"
                strokeDasharray="2 3"
                strokeWidth="0.45"
              />
            </svg>

          {evidenceNodes.map((node, index) => (
            <button
              key={node.title}
              type="button"
              onClick={() => setSelected(node)}
              className={`absolute w-[154px] border bg-white p-3 text-left shadow-[0_8px_24px_rgba(17,20,18,.08)] transition-colors ${
                selected.id === node.id
                  ? 'border-primary bg-primary/15'
                  : 'border-black/15 hover:border-primary'
              }`}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <h4 className="text-sm font-semibold leading-tight">
                  {node.title}
                </h4>
                <span className="mt-1 size-2 rounded-full bg-primary" />
              </div>
              <p className="border-black/10 border-t pt-2 font-mono text-[11px] text-muted-foreground">
                {node.proof}
              </p>
              <p className="mt-2 truncate font-mono text-[11px] text-emerald-700">
                {node.receipt}
              </p>
            </button>
          ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const Integrate = () => {
  return (
    <section className="border-y border-black/10 py-14 md:py-16">
      <div className="container">
        <div className="mb-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-5 text-sm font-medium text-muted-foreground">
              Integrate in minutes
            </p>
            <h2 className="font-display max-w-3xl text-4xl leading-[0.96] md:text-5xl lg:text-6xl">
              Same SDK. Change endpoint.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground lg:justify-self-end">
            Keep your OpenAI-compatible client. Point it at the private
            endpoint, choose a Phala model slug, and read the proof when the
            output needs an audit trail.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)]">
          <div className="ai-flat-panel grid min-h-[500px] overflow-hidden bg-[#fbfcf8] p-0">
            <div className="relative min-h-[260px] overflow-hidden border-black/10 border-b">
              <div className="absolute inset-x-0 top-[-70px] flex h-[370px] items-center justify-center opacity-90">
                <Lottie
                  animationData={traditionalAiAnimation}
                  loop={true}
                  rendererSettings={{ preserveAspectRatio: 'xMidYMid meet' }}
                  style={{
                    height: '100%',
                    width: '100%',
                    transform: 'scale(1.08)',
                  }}
                />
              </div>
            </div>

            <div className="m-4 mt-0 overflow-hidden border border-white/10 bg-[#070908] text-white shadow-[0_18px_40px_rgba(17,20,18,.18)]">
              <div className="flex items-center justify-between border-white/10 border-b px-5 py-4 font-mono text-sm text-white/55">
                <span>private-llm.ts</span>
                <span className="text-primary">OpenAI-compatible</span>
              </div>
              <div className="space-y-3 p-5 font-mono text-sm leading-6">
                <p>
                  <span className="text-primary">$</span> export
                  OPENAI_BASE_URL=https://api.redpill.ai/v1
                </p>
                <p>
                  <span className="text-primary">$</span> export
                  OPENAI_API_KEY=&lt;redpill-key&gt;
                </p>
                <p>
                  <span className="text-primary">$</span> model
                  phala/deepseek-chat-v3-0324
                </p>
                <p className="text-white/55">
                  Same SDK shape. Private endpoint. Verifiable response path.
                </p>
              </div>
            </div>
          </div>

          <div>
            <TrustEvidenceGraph />
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="https://trust.phala.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border border-black bg-black px-5 text-sm font-medium text-white"
              >
                View Trust Center <ExternalLink className="size-4" />
              </a>
              <a
                href="https://docs.phala.com/phala-cloud/confidential-ai/confidential-model/confidential-ai-api"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 border border-black/15 bg-white px-5 text-sm font-medium"
              >
                Read model docs <ShieldCheck className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Integrate
