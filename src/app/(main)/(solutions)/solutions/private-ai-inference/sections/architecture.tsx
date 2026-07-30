// Bespoke "How it works" for inference. Editorial black band in the
// /confidential-vm "What is TEE?" idiom — big sentence with highlighted
// phrases, a stylized envelope→TDX→H100→receipt lockup on the right, and
// three forensics columns below showing the actual X.509 cert per RA-TLS hop.

import { CvmIcon } from '@/components/icons/cvm'
import { GpuTeeIcon } from '@/components/icons/gpu-tee'
import { RaTlsIcon } from '@/components/icons/ra-tls'
import { SignRpcIcon } from '@/components/icons/sign-rpc'

const HERO_CHIPS = [
  { label: 'gateway: TDX CVM', Icon: CvmIcon },
  { label: 'model: TDX + H100', Icon: GpuTeeIcon },
  { label: 'cert: RA-TLS (X.509 + quote ext)', Icon: RaTlsIcon },
  { label: 'receipt: ACI', Icon: SignRpcIcon },
] as const

const HOPS = [
  {
    label: 'hop 01 · client → gateway',
    cert: 'CN=phala-gateway · TDX-quote ext (1.3.6.1.4.1.…)',
    payload: 'opaque ciphertext (AES-GCM)',
    note: 'gateway’s X.509 embeds its live TDX quote — TLS session and CVM are the same entity.',
  },
  {
    label: 'hop 02 · gateway → model CVM',
    cert: 'CN=vllm-llama-3.1-70b · TDX+H100 quote ext',
    payload: 'opaque ciphertext (AES-GCM)',
    note: 'the gateway verifies the selected upstream and records that attested session in upstream.verified.',
  },
  {
    label: 'hop 03 · response + receipt',
    cert: 'application/json · x-receipt-id: rcpt-e0eefe…',
    payload:
      '{ receipt_id, workload_id, request_hash, response_hash, session_id }',
    note: 'Receipt signature chains to the gateway keyset published in the attestation report.',
  },
]

function HardwareLockup() {
  return (
    <div className="relative h-[260px] w-full">
      <svg
        viewBox="0 0 600 260"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        {/* envelope (encrypted prompt) */}
        <g>
          <rect
            x="20"
            y="100"
            width="100"
            height="60"
            stroke="rgb(197,255,46)"
            strokeWidth="1.4"
            fill="rgba(255,255,255,0.04)"
          />
          <path
            d="M 20 100 L 70 138 L 120 100"
            stroke="rgb(197,255,46)"
            strokeWidth="1.4"
            fill="none"
          />
          <text
            x="70"
            y="180"
            textAnchor="middle"
            fontFamily="var(--v3-mono)"
            fontSize="9"
            fill="rgba(255,255,255,0.55)"
          >
            encrypted prompt
          </text>
          <text
            x="70"
            y="194"
            textAnchor="middle"
            fontFamily="var(--v3-mono)"
            fontSize="8"
            fill="rgba(255,255,255,0.4)"
          >
            client RA-TLS
          </text>
        </g>

        {/* arrow 1 */}
        <line
          x1="124"
          y1="130"
          x2="186"
          y2="130"
          stroke="rgba(197,255,46,0.7)"
          strokeWidth="1.2"
        />
        <polyline
          points="180,124 186,130 180,136"
          fill="none"
          stroke="rgba(197,255,46,0.7)"
          strokeWidth="1.2"
        />

        {/* TDX die (gateway) */}
        <g>
          <rect
            x="190"
            y="80"
            width="120"
            height="100"
            stroke="rgb(197,255,46)"
            strokeWidth="1.4"
            fill="rgba(197,255,46,0.04)"
          />
          <rect
            x="200"
            y="90"
            width="100"
            height="80"
            stroke="rgba(197,255,46,0.4)"
            strokeWidth="0.8"
            fill="none"
          />
          {/* die pins */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line
              key={`tt-${i}`}
              x1={210 + i * 16}
              y1="80"
              x2={210 + i * 16}
              y2="74"
              stroke="rgba(197,255,46,0.5)"
              strokeWidth="1"
            />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line
              key={`tb-${i}`}
              x1={210 + i * 16}
              y1="180"
              x2={210 + i * 16}
              y2="186"
              stroke="rgba(197,255,46,0.5)"
              strokeWidth="1"
            />
          ))}
          <text
            x="250"
            y="124"
            textAnchor="middle"
            fontFamily="var(--v3-mono)"
            fontSize="11"
            fill="rgb(197,255,46)"
            fontWeight="600"
          >
            TDX
          </text>
          <text
            x="250"
            y="140"
            textAnchor="middle"
            fontFamily="var(--v3-mono)"
            fontSize="9"
            fill="rgba(255,255,255,0.7)"
          >
            gateway CVM
          </text>
          <text
            x="250"
            y="200"
            textAnchor="middle"
            fontFamily="var(--v3-mono)"
            fontSize="8"
            fill="rgba(255,255,255,0.45)"
          >
            no-log compose
          </text>
        </g>

        {/* arrow 2 */}
        <line
          x1="314"
          y1="130"
          x2="376"
          y2="130"
          stroke="rgba(197,255,46,0.7)"
          strokeWidth="1.2"
        />
        <polyline
          points="370,124 376,130 370,136"
          fill="none"
          stroke="rgba(197,255,46,0.7)"
          strokeWidth="1.2"
        />

        {/* H100 die (model CVM) */}
        <g>
          <rect
            x="380"
            y="60"
            width="140"
            height="140"
            stroke="rgb(197,255,46)"
            strokeWidth="1.4"
            fill="rgba(197,255,46,0.04)"
          />
          <rect
            x="392"
            y="72"
            width="116"
            height="116"
            stroke="rgba(197,255,46,0.4)"
            strokeWidth="0.8"
            fill="none"
          />
          {/* GPU memory strips */}
          {[80, 92, 104, 116, 128, 140, 152, 164].map((y) => (
            <rect
              key={`m-${y}`}
              x="400"
              y={y}
              width="100"
              height="3"
              fill="rgba(197,255,46,0.35)"
            />
          ))}
          <text
            x="450"
            y="186"
            textAnchor="middle"
            fontFamily="var(--v3-mono)"
            fontSize="11"
            fill="rgb(197,255,46)"
            fontWeight="600"
          >
            H100
          </text>
          <text
            x="450"
            y="220"
            textAnchor="middle"
            fontFamily="var(--v3-mono)"
            fontSize="9"
            fill="rgba(255,255,255,0.7)"
          >
            model CVM
          </text>
          <text
            x="450"
            y="234"
            textAnchor="middle"
            fontFamily="var(--v3-mono)"
            fontSize="8"
            fill="rgba(255,255,255,0.45)"
          >
            confidential mode
          </text>
        </g>

        {/* return arrow (receipt) */}
        <path
          d="M 460 60 C 460 30, 70 30, 70 100"
          stroke="rgba(245,158,11,0.7)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          fill="none"
        />
        <text
          x="265"
          y="22"
          textAnchor="middle"
          fontFamily="var(--v3-mono)"
          fontSize="9"
          fill="rgba(245,158,11,0.85)"
        >
          x-receipt-id rcpt-e0eefe…
        </text>
      </svg>
    </div>
  )
}

export function InferenceArchitecture() {
  return (
    <section className="overflow-hidden border-border border-y bg-[#090b0a] text-white py-16 md:py-24">
      <div className="container max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(420px,0.95fr)] lg:gap-16">
          {/* Editorial sentence */}
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[.18em] text-primary mb-6">
              how every prompt actually moves
            </p>
            <h2 className="font-display text-[40px] leading-[1.05] text-white md:text-[56px] lg:text-[64px] tracking-tight">
              Every prompt makes{' '}
              <span className="text-primary">two TLS handshakes</span> inside{' '}
              <span className="text-primary">two TDX quotes</span> — and returns
              one signed <span className="text-amber-400">receipt</span>.
            </h2>
            <p className="mt-7 max-w-xl text-base text-white/65 leading-7 md:text-lg">
              No proxy can sit in front of the gateway. No operator can read the
              CVM. The receipt verifies under the gateway keyset published in
              the fresh ACI attestation report, and its upstream.verified event
              links to the model session evidence.
            </p>
            <div className="mt-7 flex flex-wrap gap-2 font-mono text-[11px]">
              {HERO_CHIPS.map(({ label, Icon }) => (
                <span
                  key={label}
                  className="inline-flex h-7 items-center gap-1.5 border border-white/15 bg-white/[0.04] px-2.5"
                >
                  <Icon size={12} />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Hardware lockup */}
          <div className="relative">
            <HardwareLockup />
            <div className="mt-2 h-px bg-primary/40 relative overflow-hidden">
              <div className="absolute inset-y-0 left-0 w-[40%] bg-primary animate-[exa-proof-pulse_3.6s_ease-in-out_infinite] origin-left" />
            </div>
          </div>
        </div>

        {/* 3-column hop forensics */}
        <div className="mt-12 grid grid-cols-1 gap-px border border-white/10 bg-white/10 md:grid-cols-3">
          {HOPS.map((hop) => (
            <div key={hop.label} className="bg-[#090b0a] p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                {hop.label}
              </p>
              <div className="mt-4 space-y-2 font-mono text-[11px] leading-5">
                <div>
                  <p className="text-white/45">cert</p>
                  <p className="text-white/85 break-words">{hop.cert}</p>
                </div>
                <div>
                  <p className="text-white/45">payload</p>
                  <p className="text-white/85 break-words">{hop.payload}</p>
                </div>
              </div>
              <p className="mt-4 text-[12px] leading-5 text-white/55 border-t border-white/10 pt-3">
                {hop.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
