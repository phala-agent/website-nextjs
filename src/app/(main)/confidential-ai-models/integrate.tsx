'use client'

import { ExternalLink, ShieldCheck } from 'lucide-react'
import Lottie from 'lottie-react'
import { useRef, useState, type PointerEvent } from 'react'

import traditionalAiAnimation from './traditional-ai-animation.json'

const evidenceNodes = [
  {
    id: 'gateway',
    title: 'Private LLM Gateway',
    proof: 'tls_endpoint',
    detail:
      'The OpenAI-compatible endpoint terminates inside the verified gateway boundary.',
    receipt: 'gateway_app_id',
    fields: ['app_id', 'endpoint', 'policy', 'app_cert'],
    color: '#77bfff',
    x: 16,
    y: 48,
  },
  {
    id: 'gateway-code',
    title: 'Gateway Code',
    proof: 'compose_hash',
    detail:
      'The gateway service is linked to a source repo, compose file, version, and commit.',
    receipt: 'git_commit',
    fields: ['compose_file', 'github_repo', 'git_commit', 'version'],
    color: '#77bfff',
    x: 16,
    y: 80,
  },
  {
    id: 'gateway-report',
    title: 'Gateway Attestation',
    proof: 'reportdata',
    detail:
      'The gateway attestation binds TCB, measurements, runtime config, and RTMR logs.',
    receipt: 'quote_valid',
    fields: ['tee_tcb_svn', 'mrtd', 'rtmr0', 'rtmr1', 'rtmr2', 'rtmr3'],
    color: '#77bfff',
    x: 44,
    y: 60,
  },
  {
    id: 'rtmr',
    title: 'Event Logs for RTMRs',
    proof: 'event_log_0..12',
    detail:
      'Measured boot logs explain how each runtime register reached its final value.',
    receipt: 'rtmr_digest',
    fields: ['event_log_0', 'event_log_1', 'event_log_2', 'event_log_3', 'rtmr0'],
    color: '#8f79ff',
    x: 44,
    y: 24,
  },
  {
    id: 'kms',
    title: 'Key Management Service',
    proof: 'intel_attestation_report',
    detail:
      'KMS controls encryption keys inside a TEE and only releases them to verified workloads.',
    receipt: 'key_policy_ok',
    fields: ['blockchain', 'cert_pubkey', 'gateway_app_id', 'wallet_pubkey'],
    color: '#57dc8a',
    x: 74,
    y: 42,
  },
  {
    id: 'kms-code',
    title: 'KMS Code',
    proof: 'compose_hash',
    detail:
      'The KMS runtime is linked to source, compose hash, version, and build artifacts.',
    receipt: 'version_lock',
    fields: ['compose_file', 'github_repo', 'git_commit', 'version'],
    color: '#57dc8a',
    x: 76,
    y: 76,
  },
  {
    id: 'model-runtime',
    title: 'Model Runtime',
    proof: 'gpu_quote',
    detail:
      'The model worker runs on confidential CPU and GPU resources with verifiable hardware state.',
    receipt: 'H100_CC_ON',
    fields: ['model_slug', 'gpu_quote', 'image_hash', 'policy_id'],
    color: '#d7a2ff',
    x: 58,
    y: 83,
  },
  {
    id: 'receipt',
    title: 'Response Receipt',
    proof: 'attestation.json',
    detail:
      'The final model response can carry the proof chain needed by downstream systems.',
    receipt: 'result_verified',
    fields: ['request_id', 'model_slug', 'runtime_hash', 'proof_url'],
    color: '#c5ff2e',
    x: 90,
    y: 63,
  },
]

function TrustEvidenceGraph() {
  const [selected, setSelected] = useState(evidenceNodes[0])
  const [zoom, setZoom] = useState(0.9)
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
      <div className="relative z-10 grid min-h-[430px] lg:grid-cols-[238px_1fr]">
        <div className="border-black/10 bg-white p-4 lg:border-r">
          <p className="font-mono text-xs text-muted-foreground">Audit trail</p>
          <h3 className="mt-2 text-2xl leading-tight">
            Inspectable proof graph.
          </h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Click a node to inspect the evidence object. Drag and zoom the
            canvas like a Trust Center workspace.
          </p>

          <div className="mt-5 grid max-h-[150px] gap-px overflow-y-auto border border-black/10 bg-black/10">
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
                  <span
                    className="size-2 rounded-full"
                    style={{ backgroundColor: node.color }}
                  />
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

          <div className="mt-4 border-black/10 border-t pt-4">
            <p className="font-mono text-xs text-muted-foreground">
              selected proof
            </p>
            <h4 className="mt-2 text-xl leading-tight">{selected.title}</h4>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {selected.detail}
            </p>
            <div className="mt-3 grid grid-cols-[68px_1fr] gap-y-2 font-mono text-xs">
              <span className="text-muted-foreground">report</span>
              <span>{selected.proof}</span>
              <span className="text-muted-foreground">receipt</span>
              <span>{selected.receipt}</span>
              <span className="text-muted-foreground">status</span>
              <span className="text-emerald-700">verified</span>
            </div>
            <div className="mt-3 border border-black/10 bg-[#fbfcf8] p-3 font-mono text-[11px] leading-5">
              {selected.fields.slice(0, 4).map((field) => (
                <div key={field} className="flex justify-between gap-3">
                  <span className="text-muted-foreground">{field}</span>
                  <span>linked</span>
                </div>
              ))}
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
          <div className="absolute inset-0 [background-image:radial-gradient(rgba(17,20,18,.22)_1px,transparent_1px)] [background-size:18px_18px]" />
          <div className="absolute top-4 left-4 z-30 bg-white/90 px-3 py-2 font-mono text-[11px] text-muted-foreground">
            drag canvas · click proof · zoom
          </div>
          <div className="absolute top-4 right-4 z-30 flex border border-black/10 bg-white">
            {[
              ['-', () => setZoom((value) => Math.max(0.82, value - 0.12))],
              ['reset', () => {
                setZoom(0.9)
                setPan({ x: 0, y: 0 })
              }],
              ['+', () => setZoom((value) => Math.min(1.32, value + 0.12))],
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
                d="M16 48 C 24 48, 32 42, 44 60"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.32)"
                strokeDasharray="3 4"
                strokeWidth="0.7"
              />
              <path
                d="M16 80 C 26 76, 34 70, 44 60"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.32)"
                strokeDasharray="3 4"
                strokeWidth="0.7"
              />
              <path
                d="M44 24 C 44 36, 44 48, 44 60"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.32)"
                strokeDasharray="3 4"
                strokeWidth="0.7"
              />
              <path
                d="M44 60 C 55 52, 64 46, 74 42"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.32)"
                strokeDasharray="3 4"
                strokeWidth="0.7"
              />
              <path
                d="M74 42 C 73 58, 73 67, 76 76"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.32)"
                strokeDasharray="3 4"
                strokeWidth="0.7"
              />
              <path
                d="M76 76 C 67 80, 61 82, 58 83"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.32)"
                strokeDasharray="3 4"
                strokeWidth="0.7"
              />
              <path
                d="M58 83 C 70 82, 82 75, 90 63"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.32)"
                strokeDasharray="3 4"
                strokeWidth="0.7"
              />
              <path
                d="M16 48 C 31 44, 36 52, 44 60 C 56 68, 64 56, 74 42 C 82 35, 88 47, 90 63"
                fill="none"
                stroke="rgba(197,255,46,.75)"
                strokeDasharray="7 8"
                strokeWidth="0.5"
              />
            </svg>

          {evidenceNodes.map((node) => (
            <button
              key={node.title}
              type="button"
              onClick={() => setSelected(node)}
              className="absolute w-[132px] border bg-white p-2.5 text-left shadow-[0_8px_22px_rgba(17,20,18,.07)] transition-colors hover:bg-[#fbfcf8]"
              style={{
                borderColor:
                  selected.id === node.id ? node.color : 'rgba(17,20,18,.14)',
                boxShadow:
                  selected.id === node.id
                    ? `0 0 0 1px ${node.color}, 0 14px 32px rgba(17,20,18,.12)`
                    : undefined,
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <span
                className="absolute top-1/2 -left-1 size-2 -translate-y-1/2 rounded-full border border-white"
                style={{ backgroundColor: node.color }}
              />
              <span
                className="absolute top-1/2 -right-1 size-2 -translate-y-1/2 rounded-full border border-white"
                style={{ backgroundColor: node.color }}
              />
              <div className="mb-2 flex items-start justify-between gap-2 border-black/10 border-b pb-2">
                <h4 className="text-xs font-semibold leading-tight">
                  {node.title}
                </h4>
                <span
                  className="mt-1 size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: node.color }}
                />
              </div>
              <div className="space-y-1 font-mono text-[10px] leading-4">
                {node.fields.slice(0, 4).map((field) => (
                  <p key={field} className="truncate">
                    {field}
                  </p>
                ))}
              </div>
              <p className="mt-2 border-black/10 border-t pt-2 font-mono text-[10px] text-muted-foreground">
                {node.proof}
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
    <section className="border-y border-black/10 py-12 md:py-14">
      <div className="container">
        <div className="mb-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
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

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.74fr)_minmax(0,1.26fr)]">
          <div className="ai-flat-panel grid min-h-[430px] overflow-hidden bg-[#fbfcf8] p-0">
            <div className="relative min-h-[220px] overflow-hidden border-black/10 border-b bg-[#e6e7e0]">
              <div className="absolute -inset-x-10 -top-24 flex h-[400px] items-center justify-center opacity-95">
                <Lottie
                  animationData={traditionalAiAnimation}
                  loop={true}
                  rendererSettings={{ preserveAspectRatio: 'xMidYMid slice' }}
                  style={{
                    height: '100%',
                    width: '100%',
                    transform: 'scale(1.32)',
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
            <div className="mt-4 flex flex-wrap gap-3">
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
