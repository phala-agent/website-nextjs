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
    x: 23,
    y: 46,
  },
  {
    id: 'hardware',
    title: 'TEE hardware',
    proof: 'gpu_quote',
    detail: 'NVIDIA GPU TEE and CPU TEE measurements identify the secure hardware path.',
    x: 38,
    y: 24,
  },
  {
    id: 'runtime',
    title: 'Runtime image',
    proof: 'image_hash',
    detail: 'Container image, OS, runtime flags, and dependency measurements are linked.',
    x: 58,
    y: 50,
  },
  {
    id: 'output',
    title: 'Output receipt',
    proof: 'attestation.json',
    detail: 'The response can carry the runtime receipt so downstream systems can inspect it.',
    x: 80,
    y: 32,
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
    <div className="ai-flat-panel relative min-h-[620px] overflow-hidden bg-[#fbfcf8]">
      <div className="relative z-10 grid h-full min-h-[620px] grid-cols-[0.48fr_1fr]">
        <div className="border-black/10 border-r bg-white p-6">
          <p className="text-sm text-muted-foreground">Audit trail</p>
          <h3 className="mt-2 text-3xl leading-tight">
            Proof trail, not trust copy.
          </h3>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">
            Click a proof node to inspect the evidence. Drag the canvas to
            follow the chain from request to runtime receipt.
          </p>

          <div className="mt-8 grid gap-px border border-black/10 bg-black/10">
            {evidenceNodes.map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelected(node)}
                className={`bg-white p-4 text-left transition-colors ${
                  selected.id === node.id ? 'bg-primary/20' : 'hover:bg-black/5'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-semibold">{node.title}</span>
                  <span className="font-mono text-[11px] text-emerald-700">
                    verified
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  {node.proof}
                </p>
              </button>
            ))}
          </div>

          <div className="mt-6 border-black/10 border-t pt-6">
            <p className="font-mono text-xs text-muted-foreground">
              selected proof
            </p>
            <h4 className="mt-3 text-2xl leading-tight">{selected.title}</h4>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {selected.detail}
            </p>
            <div className="mt-5 grid grid-cols-[92px_1fr] gap-y-3 font-mono text-xs">
              <span className="text-muted-foreground">report</span>
              <span>{selected.proof}</span>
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
              <path
                d="M18 52 C 26 35, 32 30, 42 31 C 50 31, 52 44, 58 51 C 65 60, 72 45, 82 39"
                fill="none"
                stroke="rgba(17,20,18,.24)"
                strokeDasharray="4 4"
                strokeWidth="0.8"
              />
              <path
                d="M18 52 C 30 42, 41 39, 58 51 C 68 58, 76 47, 82 39"
                fill="none"
                stroke="rgba(197,255,46,.95)"
                strokeWidth="0.65"
              />
            </svg>

          {evidenceNodes.map((node, index) => (
            <button
              key={node.title}
              type="button"
              onClick={() => setSelected(node)}
              className={`absolute w-[190px] border bg-white p-4 text-left shadow-[0_8px_30px_rgba(17,20,18,.08)] transition-colors ${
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
              <div className="mb-4 flex items-start justify-between gap-3">
                <h4 className="text-lg font-semibold leading-tight">
                  {node.title}
                </h4>
                <span className="mt-1 size-2 rounded-full bg-primary" />
              </div>
              <p className="border-black/10 border-t pt-3 font-mono text-xs">
                {node.proof}
              </p>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">
                {node.detail}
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
    <section className="border-y border-black/10 py-20 md:py-24">
      <div className="container">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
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

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div className="ai-flat-panel relative min-h-[620px] overflow-hidden bg-[#fbfcf8] p-0">
            <div className="absolute inset-0 flex items-center justify-center opacity-90">
              <div className="h-[560px] w-full">
                <Lottie
                  animationData={traditionalAiAnimation}
                  loop={true}
                  rendererSettings={{ preserveAspectRatio: 'xMidYMid meet' }}
                  style={{
                    height: '100%',
                    width: '100%',
                    transform: 'scale(1.12)',
                  }}
                />
              </div>
            </div>

            <div className="absolute inset-x-6 bottom-6 overflow-hidden border border-white/10 bg-[#070908] text-white shadow-[0_22px_55px_rgba(17,20,18,.24)]">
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
