'use client'

import { ExternalLink, ShieldCheck } from 'lucide-react'
import Lottie from 'lottie-react'
import { useRef, useState, type PointerEvent } from 'react'

import { TypingAnimation } from '@/components/magicui/terminal'
import traditionalAiAnimation from './traditional-ai-animation.json'

const privateLlmCommand =
  'curl https://api.redpill.ai/v1/chat/completions -d model=phala/deepseek-chat-v3'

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
    x: 12,
    y: 38,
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
    x: 12,
    y: 88,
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
    x: 42,
    y: 57,
  },
  {
    id: 'rtmr',
    title: 'Event Logs for RTMRs',
    proof: 'event_log_0..12',
    detail:
      'Measured boot logs explain how each runtime register reached its final value.',
    receipt: 'rtmr_digest',
    fields: [
      'event_log_0',
      'event_log_1',
      'event_log_2',
      'event_log_3',
      'rtmr0',
    ],
    color: '#8f79ff',
    x: 42,
    y: 12,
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
    x: 78,
    y: 27,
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
    x: 80,
    y: 88,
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
    y: 82,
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
    x: 94,
    y: 55,
  },
]

function TrustEvidenceGraph() {
  const [selected, setSelected] = useState(evidenceNodes[0])
  const [zoom, setZoom] = useState(0.8)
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
      <div className="relative z-10 grid min-h-[380px] lg:grid-cols-[170px_1fr]">
        <div className="flex flex-col border-black/10 bg-white p-3 lg:border-r">
          <div className="flex items-center justify-between gap-3 border-black/10 border-b pb-3">
            <div>
              <p className="font-mono text-[11px] text-muted-foreground">
                selected proof
              </p>
              <h3 className="mt-1 text-lg leading-tight">{selected.title}</h3>
            </div>
            <span
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: selected.color }}
            />
          </div>

          <div className="py-3">
            <p className="text-xs leading-5 text-muted-foreground">
              {selected.detail}
            </p>
            <div className="mt-3 grid grid-cols-[54px_1fr] gap-y-1.5 font-mono text-[11px]">
              <span className="text-muted-foreground">report</span>
              <span>{selected.proof}</span>
              <span className="text-muted-foreground">receipt</span>
              <span>{selected.receipt}</span>
              <span className="text-muted-foreground">status</span>
              <span className="text-emerald-700">verified</span>
            </div>
          </div>

          <div className="mt-auto border border-black/10 bg-[#fbfcf8] p-2.5 font-mono text-[10px] leading-5">
            {selected.fields.slice(0, 4).map((field) => (
              <div key={field} className="flex justify-between gap-3">
                <span className="text-muted-foreground">{field}</span>
                <span>linked</span>
              </div>
            ))}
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
          <div className="absolute top-3 left-3 z-30 bg-white/90 px-2.5 py-1.5 font-mono text-[10px] text-muted-foreground">
            drag · zoom · click node
          </div>
          <div className="absolute top-3 right-3 z-30 flex border border-black/10 bg-white">
            {[
              ['-', () => setZoom((value) => Math.max(0.72, value - 0.12))],
              [
                'reset',
                () => {
                  setZoom(0.8)
                  setPan({ x: 0, y: 0 })
                },
              ],
              ['+', () => setZoom((value) => Math.min(1.16, value + 0.12))],
            ].map(([label, action]) => (
              <button
                key={label as string}
                type="button"
                onClick={action as () => void}
                className="h-8 border-black/10 border-r px-2.5 font-mono text-[11px] last:border-r-0 hover:bg-black/5"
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
                d="M12 38 C 22 42, 31 45, 42 57"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.32)"
                strokeDasharray="3 4"
                strokeWidth="0.7"
              />
              <path
                d="M12 88 C 25 80, 33 68, 42 57"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.32)"
                strokeDasharray="3 4"
                strokeWidth="0.7"
              />
              <path
                d="M42 12 C 42 28, 42 44, 42 57"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.32)"
                strokeDasharray="3 4"
                strokeWidth="0.7"
              />
              <path
                d="M42 57 C 55 48, 66 36, 78 27"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.32)"
                strokeDasharray="3 4"
                strokeWidth="0.7"
              />
              <path
                d="M78 27 C 78 52, 79 70, 80 88"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.32)"
                strokeDasharray="3 4"
                strokeWidth="0.7"
              />
              <path
                d="M80 88 C 70 87, 63 84, 58 82"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.32)"
                strokeDasharray="3 4"
                strokeWidth="0.7"
              />
              <path
                d="M58 82 C 73 78, 86 68, 94 55"
                fill="none"
                markerEnd="url(#trust-arrow)"
                stroke="rgba(17,20,18,.32)"
                strokeDasharray="3 4"
                strokeWidth="0.7"
              />
              <path
                d="M12 38 C 30 35, 35 50, 42 57 C 56 70, 67 49, 78 27 C 88 17, 94 42, 94 55"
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
                className="absolute w-[116px] border bg-white p-2 text-left shadow-none transition-colors hover:bg-[#fbfcf8]"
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
                <div className="mb-1.5 flex items-start justify-between gap-2 border-black/10 border-b pb-1.5">
                  <h4 className="text-[11px] font-semibold leading-tight">
                    {node.title}
                  </h4>
                  <span
                    className="mt-1 size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: node.color }}
                  />
                </div>
                <div className="space-y-0.5 font-mono text-[9.5px] leading-[14px]">
                  {node.fields.slice(0, 3).map((field) => (
                    <p key={field} className="truncate">
                      {field}
                    </p>
                  ))}
                </div>
                <p className="mt-1.5 truncate border-black/10 border-t pt-1.5 font-mono text-[9px] text-muted-foreground">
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
    <section className="bg-[#eceee7] py-12 md:py-14">
      <div className="container">
        <div className="mb-6 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-5 text-sm font-medium text-muted-foreground">
              Integrate in minutes
            </p>
            <h2 className="font-display max-w-3xl text-4xl leading-[0.96] md:text-5xl lg:text-6xl">
              Same SDK, Change Endpoint, Verify E2EE.
            </h2>
          </div>
          <div className="max-w-2xl lg:justify-self-end">
            <p className="text-base leading-7 text-muted-foreground">
              Keep your OpenAI-compatible client. Point it at the private
              endpoint, choose a Phala model slug, and read the proof when the
              output needs an audit trail.
            </p>
            <button
              type="button"
              onClick={() => navigator.clipboard.writeText(privateLlmCommand)}
              className="mt-4 inline-flex max-w-full items-center gap-3 border border-black bg-[#070908] px-4 py-3 text-left font-mono text-[12px] leading-none text-white"
            >
              <span className="text-primary">$</span>
              <TypingAnimation
                as="span"
                className="truncate font-mono text-[12px] leading-none text-white"
                duration={14}
              >
                curl /v1/chat/completions
              </TypingAnimation>
              <span className="text-white/45">copy</span>
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.54fr)_minmax(0,1.46fr)]">
          <div className="ai-flat-panel aspect-square overflow-hidden bg-[#fbfcf8] p-0">
            <div className="relative size-full overflow-hidden bg-[#f1f2eb]">
              <div className="absolute inset-0 flex items-center justify-center opacity-95">
                <Lottie
                  animationData={traditionalAiAnimation}
                  loop={true}
                  rendererSettings={{ preserveAspectRatio: 'xMidYMid slice' }}
                  style={{
                    height: '132%',
                    width: '132%',
                  }}
                />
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
