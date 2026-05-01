'use client'

import Lottie from 'lottie-react'
import {
  Check,
  Cloud,
  Copy,
  Cpu,
  ExternalLink,
  KeyRound,
  Lock,
  Package,
  Server,
  Shield,
} from 'lucide-react'
import { type CSSProperties, useEffect, useId, useRef, useState } from 'react'

import { PhalaNodeMap } from '@/components/phala-node-map'
import { DnaManifestSnake } from '@/components/product/dna-manifest-snake'
import { PhalaCloudMockup } from '@/components/product/phala-cloud-mockup'
import cvmArchitectureAnimation from './cvm-architecture-animation.json'
import cvmHeroAnimation from './cvm-hero-animation.json'

const HERO_DEPLOY_COMMAND = 'phala deploy -c docker-compose.yml -n ai-agent'
const HERO_VERIFY_COMMAND = 'phala cvms attestation ai-agent --json'
const DSTACK_GITHUB_URL = 'https://github.com/Dstack-TEE/dstack'
const DSTACK_CLOUD_URL = 'https://github.com/Phala-Network/dstack-cloud'

const cvmTypeVars = {
  fontFamily: 'var(--cvm-body)',
  '--cvm-heading': '"ABCArizonaFlare", Georgia, serif',
  '--cvm-body': '"ABCDiatype", "Trebuchet MS", sans-serif',
  '--cvm-ui': '"ABCDiatype", "Trebuchet MS", sans-serif',
  '--cvm-mono': '"SuisseIntlMono", "SFMono-Regular", Consolas, monospace',
} as CSSProperties

const DEPLOYMENT_STEPS = [
  {
    id: 'compose',
    title: 'Bring your compose file',
    description:
      'Use the Docker Compose file you already ship with: images, ports, volumes, private registries, and multi-service apps.',
    link: 'https://docs.phala.com/phala-cloud/cvm/create-with-docker-compose',
    code: `# Build your Docker image
docker build -t myapp:latest .

# Deploy to a confidential VM
phala deploy -c docker-compose.yml -n ai-agent`,
  },
  {
    id: 'secrets',
    title: 'Seal secrets before upload',
    description:
      'Encrypted secrets are encrypted locally before they are sent to Phala Cloud. Only the CVM TEE can decrypt them at boot.',
    link: 'https://docs.phala.com/phala-cloud/cvm/set-secure-environment-variables',
    code: `# Pass secrets at deploy time
phala deploy -c docker-compose.yml -n ai-agent \\
  -e OPENAI_API_KEY=sk-... \\
  -e DATABASE_URL=postgres://...

✓ secrets encrypted locally
✓ plaintext never reaches Phala Cloud
✓ CVM decrypts inside TEE at boot`,
  },
  {
    id: 'attestation',
    title: 'Return proof for users and agents',
    description:
      'Attestation proves genuine TEE hardware, expected runtime state, and the exact app configuration that ran.',
    link: 'https://docs.phala.com/phala-cloud/attestation/overview',
    code: `# Inspect the CVM attestation
phala cvms attestation ai-agent --json

{
  "hardware": "Intel TDX",
  "compose_hash": "8df2...ad91",
  "app_id": "0x530f...7bd8",
  "verified": true
}`,
  },
]

const BENEFITS = [
  {
    title: 'Private runtime memory',
    description:
      'TEE hardware protects workload memory from the host, operator, and cloud layer.',
    icon: Lock,
  },
  {
    title: 'Existing Docker workflow',
    description:
      'Bring Docker Compose, ports, volumes, environment variables, and private registries.',
    icon: Package,
  },
  {
    title: 'Encrypted secrets',
    description:
      'Secrets are encrypted client-side and decrypted only by the CVM TEE at boot.',
    icon: KeyRound,
  },
  {
    title: 'Attestation proof',
    description:
      'Verify the hardware quote, runtime measurements, and compose hash.',
    icon: Shield,
  },
  {
    title: 'Cloud operations',
    description:
      'Public HTTPS endpoints, logs, updates, lifecycle controls, SDKs, and Terraform.',
    icon: Cloud,
  },
  {
    title: 'CPU and GPU TEEs',
    description:
      'One confidentiality story for agent services, APIs, inference workers, and GPU jobs.',
    icon: Cpu,
  },
]

const CHAIN_CHIPS = [
  '/dna-chips/nvidia-h100.png',
  '/dna-chips/nvidia-h200.png',
  '/dna-chips/nvidia-b300.png',
  '/dna-chips/amd-instinct.png',
  '/dna-chips/intel-xeon.png',
  '/dna-chips/amd-epyc.png',
  '/dna-chips/google-tpu.png',
  '/dna-chips/apple-m4.png',
]

const FAQ_QUESTIONS = [
  {
    question: "What's the difference between Intel TDX and NVIDIA GPU TEE?",
    answer:
      'Intel TDX provides VM-level CPU isolation while NVIDIA GPU TEE offers hardware-secured GPU memory and compute for AI workloads.',
  },
  {
    question: 'Do I need to modify my Docker containers for TEE deployment?',
    answer:
      'No modifications needed. Your existing containers work as-is with automatic TEE security applied at infrastructure level.',
  },
  {
    question: 'How do I verify my application is running in genuine TEE?',
    answer:
      'Use attestation endpoints to get cryptographic reports signed by Intel/NVIDIA hardware proving TEE genuineness and code integrity.',
  },
  {
    question: "What's the performance impact of memory encryption?",
    answer:
      'CPU workloads see 2-5% overhead, GPU AI/ML workloads see 5-7% overhead while maintaining hardware acceleration.',
  },
  {
    question: 'Can Phala operators access my running containers?',
    answer:
      'No. TEE hardware prevents any external access including from operators, cloud providers, or system administrators.',
  },
  {
    question: 'How does environment variable encryption work?',
    answer:
      'Variables are encrypted with TEE public keys during deployment. Only your running TEE instance can decrypt them.',
  },
  {
    question: 'What compliance standards does this meet?',
    answer:
      'SOC 2 Type I certified and HIPAA compliant, with ISO 27001 in progress. Supports GDPR and FedRAMP requirements with hardware-backed security guarantees and audit trails.',
  },
  {
    question: 'How do I debug applications running in TEE?',
    answer:
      'Standard debugging tools work through encrypted channels. Remote debugging, logging, and profiling maintain security.',
  },
]

function CvmFontStyles() {
  return (
    <style>{`
      @property --trust-progress {
        syntax: '<integer>';
        initial-value: 0;
        inherits: false;
      }

      @font-face {
        font-family: 'ABCArizonaFlare';
        src: url('/fonts/exa/ABCArizonaFlare-Regular.woff2') format('woff2');
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }

      @font-face {
        font-family: 'ABCDiatype';
        src: url('/fonts/exa/ABCDiatype-Regular.woff2') format('woff2');
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }

      @font-face {
        font-family: 'SuisseIntlMono';
        src: url('/fonts/exa/SuisseIntlMono-Regular-WebTrial.woff2') format('woff2');
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }

      .cvm-exa {
        font-family: var(--cvm-body);
        font-weight: 400;
        line-height: 1.4;
        overflow-x: hidden;
      }

      .cvm-exa * {
        min-width: 0;
      }

      .cvm-exa .container {
        width: 100%;
        max-width: min(100vw, 1440px);
        box-sizing: border-box;
      }

      .cvm-exa .container.max-w-7xl {
        max-width: min(100vw, 80rem);
      }

      .cvm-exa .font-display,
      .cvm-exa h1,
      .cvm-exa h2 {
        font-family: var(--cvm-heading);
        font-weight: 400;
        letter-spacing: 0;
      }

      .cvm-exa h3,
      .cvm-exa p,
      .cvm-exa a,
      .cvm-exa button {
        font-family: var(--cvm-ui);
        font-weight: 400;
        overflow-wrap: break-word;
      }

      .cvm-exa .cvm-kicker {
        color: hsl(var(--muted-foreground));
        font-size: 14px;
        line-height: 1.2;
      }

      .cvm-exa .cvm-section-title {
        font-family: var(--cvm-heading);
        font-size: clamp(32px, 3.6vw, 56px);
        line-height: 1.04;
        letter-spacing: 0;
      }

      .cvm-exa .cvm-panel {
        border: 1px solid hsl(var(--border));
        background: hsl(var(--background));
        box-shadow: none;
      }

      .cvm-exa .font-mono,
      .cvm-exa pre,
      .cvm-exa code {
        font-family: var(--cvm-mono);
        font-weight: 400;
      }

      .cvm-exa .trust-count {
        animation: trust-count 4.8s ease-in-out infinite;
        counter-reset: trust var(--trust-progress);
      }

      .cvm-exa .trust-count::after {
        content: counter(trust);
      }

      @keyframes trust-count {
        0%, 12% { --trust-progress: 0; }
        36%, 54% { --trust-progress: 38; }
        78%, 100% { --trust-progress: 100; }
      }

      .cvm-exa .terminal-line {
        opacity: 0;
        transform: translateY(4px);
        animation: terminal-line-reveal 12s linear infinite;
        animation-delay: calc(var(--line) * 720ms);
      }

      .cvm-exa .terminal-line .terminal-text {
        display: inline-block;
        max-width: calc(100% - 56px);
        overflow: hidden;
        vertical-align: top;
        white-space: nowrap;
        animation: terminal-type 12s steps(76, end) infinite;
        animation-delay: calc(var(--line) * 720ms);
      }

      @keyframes terminal-line-reveal {
        0%, 4% { opacity: 0; transform: translateY(4px); }
        7%, 82% { opacity: 1; transform: translateY(0); }
        92%, 100% { opacity: 0; transform: translateY(0); }
      }

      @keyframes terminal-type {
        0%, 5% { width: 0; }
        19%, 86% { width: 100%; }
        92%, 100% { width: 0; }
      }

      .cvm-exa .proof-pulse {
        animation: proof-pulse 4.8s ease-in-out infinite;
      }

      @keyframes proof-pulse {
        0%, 100% { transform: scaleX(.18); opacity: .42; }
        42%, 60% { transform: scaleX(1); opacity: 1; }
      }

      .cvm-exa .proof-flow-node {
        animation: proof-flow-node 5.6s ease-in-out infinite;
        animation-delay: calc(var(--i) * 720ms);
      }

      @keyframes proof-flow-node {
        0%, 100% { opacity: .42; transform: translateY(0); }
        36%, 58% { opacity: 1; transform: translateY(-2px); }
      }

      .cvm-exa .chip-chain-node {
        offset-path: path("M 8 170 C 120 40, 210 310, 334 168 S 560 34, 684 172");
        offset-rotate: 0deg;
        animation: chip-chain-flow 11s ease-in-out infinite;
        animation-delay: calc(var(--i) * -930ms);
      }

      @keyframes chip-chain-flow {
        0%, 100% { offset-distance: calc(var(--i) * 14%); transform: translate(-50%, -50%) rotate(var(--r)); }
        50% { offset-distance: calc(var(--i) * 14% + 8%); transform: translate(-50%, -50%) rotate(calc(var(--r) + 3deg)); }
      }

      .cvm-exa .proof-snake {
        stroke-dasharray: 18 18;
        animation: proof-snake 3.8s linear infinite;
      }

      @keyframes proof-snake {
        to { stroke-dashoffset: -72; }
      }

      .cvm-exa .pretext-chip-segment {
        transform: translate(-50%, -50%) rotate(var(--r)) scale(var(--s));
        transition: opacity 120ms ease-out;
        transform-origin: center;
        will-change: left, top, transform;
      }

      .cvm-exa .pretext-word-token {
        transform: translate3d(var(--tx), var(--ty), 0);
        transition: transform 120ms ease-out, opacity 120ms ease-out;
        white-space: nowrap;
      }

      .cvm-exa .pretext-highlight-token {
        -webkit-box-decoration-break: clone;
        box-decoration-break: clone;
      }

      .cvm-exa .pretext-manifest-word {
        transition: background 180ms ease, color 180ms ease, box-shadow 180ms ease;
      }

      .cvm-exa .pretext-ghost-line {
        animation: pretext-drift 11s ease-in-out infinite;
        animation-delay: calc(var(--i) * -820ms);
      }

      @keyframes pretext-drift {
        0%, 100% { transform: translate3d(0, 0, 0); opacity: .22; }
        50% { transform: translate3d(var(--x), var(--y), 0); opacity: .42; }
      }

      @media (max-width: 639px) {
        .cvm-exa .cvm-section-title {
          font-size: 30px;
          line-height: 1.04;
        }

        .cvm-exa h1 {
          font-size: 38px;
        }

        .cvm-exa h1,
        .cvm-exa h2,
        .cvm-exa h3,
        .cvm-exa p,
        .cvm-exa pre {
          width: min(100%, calc(100vw - 72px)) !important;
          max-width: calc(100vw - 72px) !important;
        }

        .cvm-exa img,
        .cvm-exa svg,
        .cvm-exa canvas {
          max-width: 100%;
        }
      }
    `}</style>
  )
}

function CopyCommandButton({
  command,
  label,
  variant = 'default',
}: {
  command: string
  label: string
  variant?: 'default' | 'outline' | 'secondary'
}) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <button
      type="button"
      className={[
        'inline-flex h-11 max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-[4px] px-4 font-mono text-[14px] transition sm:w-auto',
        variant === 'outline'
          ? 'border border-border bg-card text-foreground hover:bg-muted'
          : 'border border-foreground bg-foreground text-background hover:bg-foreground/90',
      ].join(' ')}
      onClick={copy}
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      {copied ? 'copied' : label}
    </button>
  )
}

function PlatformStrip() {
  return (
    <div className="mt-10 grid max-w-2xl grid-cols-1 border border-border bg-background sm:grid-cols-[0.8fr_1.2fr]">
      {[
        {
          name: 'Phala Cloud',
          src: '/home/logo.svg',
          note: 'managed network',
          iconOnly: true,
        },
        {
          name: 'dstack-cloud',
          src: '/dstack-icon.svg',
          note: 'deploy on AWS, GCP, or BYOH',
          href: DSTACK_CLOUD_URL,
          providers: [
            { name: 'AWS', src: '/aws-emblem.png' },
            { name: 'Google Cloud', src: '/confidential-ai-models/google.svg' },
            { name: 'BYOH', text: 'BYOH' },
          ],
        },
      ].map((item) => (
        <a
          key={item.name}
          href={item.href}
          target={item.href ? '_blank' : undefined}
          rel={item.href ? 'noopener noreferrer' : undefined}
          className="flex min-h-24 flex-col justify-between border-border border-b p-4 transition hover:bg-muted/50 last:border-b-0 sm:border-r sm:border-b-0 sm:last:border-r-0"
        >
          {item.src ? (
            item.iconOnly ? (
              <span className="block size-8 overflow-hidden">
                <img
                  src={item.src}
                  alt={item.name}
                  className="h-8 w-[92px] max-w-none object-left"
                />
              </span>
            ) : (
              <img
                src={item.src}
                alt={item.name}
                className="h-7 w-fit max-w-[120px] object-contain object-left"
              />
            )
          ) : (
            <span className="font-mono text-[13px] leading-tight">
              Nitro
              <br />
              TEE
            </span>
          )}
          <div className="mt-4">
            <p className="text-[13px] leading-tight">{item.name}</p>
            <p className="mt-1 text-muted-foreground text-xs">{item.note}</p>
            {item.providers ? (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {item.providers.map((provider) => (
                  <span
                    key={provider.name}
                    className="inline-flex h-7 items-center gap-1.5 border border-border bg-card px-2"
                  >
                    {provider.src ? (
                      <img
                        src={provider.src}
                        alt={provider.name}
                        className="max-h-4 max-w-8 object-contain"
                      />
                    ) : (
                      <span className="font-mono text-[10px]">{provider.text}</span>
                    )}
                    <span className="text-[11px] text-muted-foreground">
                      {provider.name === 'Google Cloud' ? 'GCP' : provider.name}
                    </span>
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </a>
      ))}
    </div>
  )
}

function HeroVisual() {
  return (
    <div className="relative isolate min-h-[360px] overflow-hidden border border-border bg-[#f7f8f3] md:min-h-[560px]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,12,8,.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,12,8,.06)_1px,transparent_1px)] bg-[size:52px_52px] opacity-35 md:bg-[size:64px_64px]" />
      <div className="absolute inset-[8%] bg-[radial-gradient(circle_at_50%_50%,rgba(197,255,46,.22),rgba(247,248,243,.52)_46%,rgba(247,248,243,0)_72%)]" />
      <div className="relative flex min-h-[360px] items-center justify-center p-4 md:min-h-[560px] md:p-8">
        <Lottie
          animationData={cvmHeroAnimation}
          loop={true}
          className="h-full max-h-[340px] w-full scale-110 md:max-h-[520px] md:scale-105"
        />
      </div>
    </div>
  )
}

function FastLottie({
  animationData,
  className,
  speed = 1.6,
}: {
  animationData: unknown
  className?: string
  speed?: number
}) {
  const lottieRef = useRef<any>(null)

  useEffect(() => {
    lottieRef.current?.setSpeed?.(speed)
  }, [speed])

  return (
    <Lottie
      animationData={animationData}
      className={className}
      loop={true}
      lottieRef={lottieRef}
    />
  )
}

function HeroSection() {
  return (
    <section className="overflow-hidden border-border border-b bg-[#f7f8f3] py-16 md:py-28">
      <div className="container max-w-[1440px]">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14">
          <div className="min-w-0">
            <p className="cvm-kicker mb-5">
              Confidential VM
            </p>
            <h1 className="max-w-4xl text-balance text-[38px] leading-[.98] text-foreground sm:text-[68px] lg:text-[76px]">
              Better Security.
              <br />
              Less complexity.
            </h1>
            <p className="mt-7 max-w-2xl text-balance text-[23px] leading-[1.16] text-foreground sm:text-[28px]">
              Run Docker in a confidential VM.
            </p>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-7 text-muted-foreground md:text-lg">
              Deploy existing containers into hardware-backed TEEs. Keep AI
              secrets private, and prove what ran.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CopyCommandButton
                command={HERO_DEPLOY_COMMAND}
                label="$ phala deploy"
              />
              <a
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-border bg-card px-4 text-[15px] text-foreground transition hover:bg-muted"
                href="https://docs.phala.com/phala-cloud/phala-cloud-cli/start-from-cloud-cli"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read CVM docs
                <ExternalLink className="size-4" />
              </a>
              <a
                className="inline-flex h-11 items-center justify-center rounded-[4px] px-3 text-[15px] text-foreground transition hover:bg-muted"
                href="/contact"
              >
                Contact sales
              </a>
            </div>
            <PlatformStrip />
          </div>
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}

function AiStageSection() {
  return (
    <section className="overflow-hidden border-border border-b bg-background py-14 md:py-20">
      <div className="container max-w-7xl">
        <DnaManifestSnake variant="tee" />
      </div>
    </section>
  )
}

function ChipTrustChain({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 700 340"
        preserveAspectRatio="none"
      >
        <path
          d="M 8 170 C 120 40, 210 310, 334 168 S 560 34, 684 172"
          fill="none"
          stroke="rgba(197,255,46,.92)"
          strokeLinecap="round"
          strokeWidth="5"
        />
        <path
          d="M 8 206 C 120 76, 210 346, 334 204 S 560 70, 684 208"
          fill="none"
          stroke="rgba(9,11,10,.22)"
          strokeLinecap="round"
          strokeWidth="2"
        />
      </svg>
      {CHAIN_CHIPS.map((src, index) => (
        <img
          key={src}
          src={src}
          alt=""
          className="chip-chain-node absolute left-0 top-0 w-28 drop-shadow-[0_18px_22px_rgba(0,0,0,.24)]"
          style={
            {
              '--i': index,
              '--r': `${[-12, 8, -4, 10, -9, 6][index]}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}

function ArchitectureTrustVisual() {
  return (
    <div className="relative overflow-hidden border border-border bg-[#f7f8f3] p-5 md:p-8">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(10,12,8,.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,12,8,.05)_1px,transparent_1px)] bg-[size:42px_42px]" />
      <div className="absolute inset-x-6 top-12 h-px bg-primary/70 shadow-[0_0_24px_rgba(197,255,46,.8)]" />
      <div className="relative z-10 aspect-[16/9] min-h-[420px] overflow-hidden bg-[#e9f4c8] md:min-h-0">
        <FastLottie
          animationData={cvmArchitectureAnimation}
          speed={2.5}
          className="absolute inset-0 h-full w-full scale-[1.08]"
        />
        <div className="absolute inset-x-6 bottom-6 grid gap-px border border-border bg-border sm:grid-cols-3">
          {['container enters TEE', 'memory stays private', 'attestation exits'].map(
            (item, index) => (
              <div key={item} className="bg-background/92 p-4 backdrop-blur">
                <p className="font-mono text-primary text-[11px]">0{index + 1}</p>
                <p className="mt-2 text-sm">{item}</p>
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  )
}

function HardwareProofRailBlock() {
  return (
    <div className="relative min-h-[520px] overflow-hidden border border-border bg-[#090b0a] p-5 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(197,255,46,.18),transparent_34%)]" />
      <ChipTrustChain className="absolute inset-x-4 top-6 h-56 opacity-95" />
      <div className="relative z-10 flex h-full flex-col justify-end">
        <p className="font-mono text-primary text-xs">hardware proof rail</p>
        <h3 className="mt-5 max-w-md text-4xl leading-[1.02] text-white">
          CPU, GPU, and runtime state stay on one verifiable path.
        </h3>
        <div className="mt-8 grid gap-px border border-white/10 bg-white/10">
          {[
            {
              name: 'Intel TDX',
              body: 'Confidential VM memory and CPU execution.',
              logo: '/intel-logo.png',
            },
            {
              name: 'NVIDIA GPU TEE',
              body: 'Private inference and GPU memory isolation.',
              logo: '/nvidia-logo.png',
            },
            {
              name: 'Phala attestation',
              body: 'Proof binds hardware, image, compose, and result.',
              logo: '/home/logo.svg',
            },
          ].map((item) => (
            <div key={item.name} className="grid grid-cols-[44px_1fr] gap-3 bg-[#090b0a] p-4">
              <span className="flex size-11 items-center justify-center overflow-hidden bg-white">
                <img
                  src={item.logo}
                  alt=""
                  className={item.logo === '/home/logo.svg' ? 'h-7 w-[78px] max-w-none object-left' : 'max-h-6 max-w-8 object-contain'}
                />
              </span>
              <span>
                <span className="block text-sm text-white">{item.name}</span>
                <span className="mt-1 block text-white/58 text-xs leading-5">
                  {item.body}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function MultiTEESection() {
  return (
    <section className="overflow-hidden bg-background py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-start">
          <div className="min-w-0">
            <p className="cvm-kicker mb-5 flex items-center gap-2">
              <Cpu className="size-4" />
              Secure hardware paths
            </p>
            <h2 className="cvm-section-title max-w-2xl text-foreground">
              One runtime for CPU and GPU TEEs.
            </h2>
          </div>
          <div className="flex flex-col items-start gap-6 lg:pt-8">
            <p className="max-w-xl text-muted-foreground text-base leading-7">
              Use the same Docker deployment path for agent services, private
              APIs, inference workers, and GPU jobs. Phala handles the secure
              hardware layer and exposes proof for verification.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <CopyCommandButton
                command={HERO_VERIFY_COMMAND}
                label="$ phala attest"
                variant="outline"
              />
              <a
                className="inline-flex h-11 items-center gap-2 rounded-[4px] px-3 text-[15px] transition hover:bg-muted"
                href="https://docs.phala.com/phala-cloud/attestation/overview"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read attestation docs
                <ExternalLink className="size-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <ArchitectureTrustVisual />
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <HardwareProofRailBlock />
          <PhalaCloudMockup view="cvm" className="min-h-[520px]" />
        </div>
      </div>
    </section>
  )
}

interface PlusSignsProps extends React.SVGProps<SVGSVGElement> {
  className?: string
}

function PlusSigns({ className, ...props }: PlusSignsProps) {
  const GAP = 16
  const STROKE_WIDTH = 1
  const PLUS_SIZE = 6
  const id = useId()
  const patternId = `plus-pattern-${id}`

  return (
    <svg width={GAP * 2} height={GAP * 2} className={className} {...props}>
      <defs>
        <pattern
          id={patternId}
          x="0"
          y="0"
          width={GAP}
          height={GAP}
          patternUnits="userSpaceOnUse"
        >
          <line
            x1={GAP / 2}
            y1={(GAP - PLUS_SIZE) / 2}
            x2={GAP / 2}
            y2={(GAP + PLUS_SIZE) / 2}
            stroke="currentColor"
            strokeWidth={STROKE_WIDTH}
          />
          <line
            x1={(GAP - PLUS_SIZE) / 2}
            y1={GAP / 2}
            x2={(GAP + PLUS_SIZE) / 2}
            y2={GAP / 2}
            stroke="currentColor"
            strokeWidth={STROKE_WIDTH}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  )
}

function BuilderTerminalMockup() {
  const transcript = [
    ['user', 'Deploy this agent as a confidential VM. Keep OPENAI_API_KEY private and return proof.'],
    ['claude', 'I found docker-compose.yml, added encrypted env handling, and will deploy with Phala CLI.'],
    ['tool', '$ phala deploy -c docker-compose.yml -n ai-agent'],
    ['out', '✓ sealed OPENAI_API_KEY locally'],
    ['out', '✓ CVM scheduled on Intel TDX node ams-tdx-02'],
    ['out', '✓ service endpoint ready: https://ai-agent.dstack.phala.network'],
    ['tool', '$ phala cvms attestation ai-agent --json'],
    ['out', '✓ quote verified · compose hash matches · runtime measurement ready'],
    ['claude', 'The VM is live. I attached attestation.json so users can verify what ran.'],
  ]

  return (
    <div className="overflow-hidden border border-white/10 bg-[#0d131b] text-white shadow-[0_30px_90px_rgba(0,0,0,.18)]">
      <div className="border-white/10 border-b bg-[#293442] px-4 py-4 md:px-5">
        <p className="truncate font-mono text-white/70 text-xs sm:text-sm">
          marvin@Mac ~/ai-agent % claude
        </p>
        <div className="mt-4 flex items-center gap-4">
          <img
            src="/pixel-crab-vector.svg"
            alt=""
            className="h-12 w-24 shrink-0 object-contain object-left"
          />
          <div>
            <p className="font-mono text-xl leading-none sm:text-2xl">
              Claude Code
            </p>
            <p className="mt-2 font-mono text-white/35 text-xs sm:text-sm">
              Opus 4.7 · xhigh effort · Phala CLI installed
            </p>
          </div>
        </div>
      </div>
      <div className="grid gap-px bg-white/10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-3 bg-[#0d131b] p-4 font-mono text-[15px] leading-7 sm:p-6 sm:text-[16px]">
          {transcript.map(([role, text], index) => (
            <p
              key={`${role}-${index}`}
              className={`terminal-line ${
                role === 'out'
                  ? 'text-white/58'
                  : role === 'tool'
                    ? 'text-white'
                    : role === 'claude'
                      ? 'text-white/78'
                  : 'text-white/86'
              }`}
              style={{ '--line': index } as CSSProperties}
            >
              <span className="text-primary">
                {role === 'tool' ? '$' : role}
              </span>{' '}
              <span className="terminal-text">
                {role === 'tool' ? text.replace('$ ', '') : text}
              </span>
            </p>
          ))}
        </div>
        <div className="bg-[#121a22] p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="font-mono text-white/48 text-xs">docker-compose.yml</p>
            <span className="bg-primary px-2 py-1 font-mono text-[#090b0a] text-[11px]">
              generated
            </span>
          </div>
          <pre className="overflow-x-auto font-mono text-[15px] leading-7 text-white/78">
            <code>{`services:
  agent:
    image: ghcr.io/team/agent:latest
    ports:
      - "8080:8080"
    environment:
      - OPENAI_API_KEY=\${OPENAI_API_KEY}
      - DATABASE_URL=\${DATABASE_URL}`}</code>
          </pre>
        </div>
      </div>
    </div>
  )
}

function DockerArtifact() {
  return (
    <div className="border border-border bg-[#f7f8f3] p-5">
      <div className="mb-5 flex items-center justify-between">
        <p className="font-mono text-muted-foreground text-xs">
          docker-compose.yml
        </p>
        <span className="bg-primary px-2 py-1 font-mono text-[11px] text-primary-foreground">
          input
        </span>
      </div>
      <pre className="overflow-x-auto font-mono text-[12px] leading-6 text-foreground sm:text-[13px]">
        <code>{`services:
  agent:
    image: ghcr.io/team/agent:latest
    ports:
      - "8080:8080"
    environment:
      - OPENAI_API_KEY=\${OPENAI_API_KEY}
      - DATABASE_URL=\${DATABASE_URL}
    volumes:
      - agent-data:/data`}</code>
      </pre>
    </div>
  )
}

function DashboardArtifact() {
  return (
    <div className="border border-border bg-background">
      <div className="grid sm:grid-cols-[0.85fr_1.15fr]">
        <div className="border-border border-b p-5 sm:border-r sm:border-b-0">
          <p className="text-muted-foreground text-sm">App</p>
          <h3 className="mt-3 text-3xl leading-none">ai-agent</h3>
          <div className="mt-8 space-y-4 font-mono text-sm">
            <div className="flex justify-between gap-6">
              <span className="text-muted-foreground">status</span>
              <span>running</span>
            </div>
            <div className="flex justify-between gap-6">
              <span className="text-muted-foreground">app id</span>
              <span>0x530f...7bd8</span>
            </div>
            <div className="flex justify-between gap-6">
              <span className="text-muted-foreground">report</span>
              <span>attestation.json</span>
            </div>
          </div>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {['Source code', 'Verified run', 'Hardware lock'].map((item) => (
              <div key={item} className="border border-[#8ee8dd] bg-[#eafbfb] p-3 sm:p-4">
                <Check className="mb-5 size-4 text-[#008a6e]" />
                <p className="text-sm leading-5">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 h-1 bg-border">
            <div className="proof-pulse h-full origin-left bg-primary" />
          </div>
          <p className="mt-4 text-muted-foreground text-sm">
            One CVM view for runtime state, public endpoint, logs, attestation,
            and compose hash.
          </p>
        </div>
      </div>
    </div>
  )
}

function DeploymentSection() {
  return (
    <section className="overflow-hidden border-border border-y bg-card py-16 md:py-24">
      <div className="container max-w-7xl">
        <div className="relative overflow-hidden border border-border bg-background p-5 md:p-8">
          <div className="absolute inset-0 z-0 opacity-60">
            <PlusSigns className="h-full w-full text-foreground/[0.04]" />
          </div>
          <div className="relative z-10 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-start">
            <div className="max-w-2xl">
              <p className="cvm-kicker mb-5">
                Easy to use
              </p>
              <h2 className="font-display text-[40px] leading-[1.02] text-foreground md:text-[52px] lg:text-[56px]">
                Vibe-code a CVM
              </h2>
            </div>
            <p className="max-w-xl text-muted-foreground text-lg leading-7 lg:pt-8">
              A developer or coding agent can generate a compose file, deploy it
              to a CVM, seal secrets, and fetch attestation without learning TEE
              provisioning.
            </p>
          </div>
          <div className="relative z-10 mt-10">
            <BuilderTerminalMockup />
          </div>
          <div className="relative z-10 mt-8 grid gap-px border border-border bg-border md:grid-cols-3">
            {DEPLOYMENT_STEPS.map((step, index) => (
              <a
                key={step.id}
                href={step.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-background p-5 transition hover:bg-[#f7f8f3]"
              >
                <p className="font-mono text-primary text-xs">0{index + 1}</p>
                <h3 className="mt-8 text-2xl leading-[1.12]">{step.title}</h3>
                <p className="mt-4 text-muted-foreground text-sm leading-6">
                  {step.description}
                </p>
                <p className="mt-6 inline-flex items-center gap-2 text-sm">
                  Read docs
                  <ExternalLink className="size-3 transition group-hover:translate-x-0.5" />
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

type IntegrationItem = { src?: string; text: string; mark?: string; className?: string }

const integrationsList1: IntegrationItem[] = [
  { text: 'GitHub', mark: 'GH' },
  { src: '/home/docker-mark-blue.svg', text: 'Docker' },
  { text: 'Supabase', mark: 'SB' },
  { src: '/home/openai.svg', text: 'OpenAI' },
  { src: '/confidential-ai-models/anthropic.svg', text: 'Anthropic' },
  { text: 'Jupyter', mark: 'JP' },
  { text: 'Databricks', mark: 'DB' },
]

const integrationsList2: IntegrationItem[] = [
  { text: 'TensorFlow', mark: 'TF' },
  { text: 'PyTorch', mark: 'PT' },
  { src: '/home/kubernetes.svg', text: 'Kubernetes' },
  { text: 'MongoDB', mark: 'MG' },
  { text: 'Ethereum', mark: 'ETH' },
  { text: 'Coinbase', mark: 'CB' },
  { text: 'Solana', mark: 'SOL' },
]

const integrationsList3: IntegrationItem[] = [
  { src: '/aws-emblem.png', text: 'AWS' },
  { src: '/confidential-ai-models/google.svg', text: 'Google Cloud' },
  { src: '/home/logo.svg', text: 'Phala Cloud' },
  { src: '/dstack-icon.svg', text: 'dstack' },
  { text: 'LangChain', mark: 'LC' },
  { text: 'Vercel', mark: '▲' },
  { text: 'Next.js', mark: 'N' },
]

const IntegrationList = ({ list }: { list: IntegrationItem[] }) => {
  return (
    <div className="flex gap-3 flex-wrap">
      {list.map((item, i) => (
        <div
          className="inline-flex h-11 shrink-0 items-center gap-2 border border-border bg-background px-3"
          key={`list-item-${i}`}
        >
          <span className="flex size-5 items-center justify-center overflow-hidden bg-white">
            {item.src ? (
              <img
                src={item.src}
                alt=""
                className="max-h-4 max-w-4 object-contain"
              />
            ) : (
              <span className="font-mono text-[9px] text-foreground">
                {item.mark ?? item.text.slice(0, 2)}
              </span>
            )}
          </span>
          <span className="font-mono text-primary text-xs">
            {String(i + 1).padStart(2, '0')}
          </span>
          <p className="text-sm">{item.text}</p>
        </div>
      ))}
    </div>
  )
}

function BenefitsSection() {
  return (
    <section className="overflow-hidden py-16 md:py-24">
      <div className="container max-w-7xl">
        <div className="mb-8 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-start">
          <h2 className="cvm-section-title max-w-2xl text-foreground">
            What Phala handles for the CVM path.
          </h2>
          <p className="max-w-xl text-muted-foreground text-lg leading-7 lg:pt-8">
            The point is not to make teams assemble TEE primitives by hand.
            Phala turns private runtime, proof, deployment, and operations
            into one product surface.
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:items-stretch">
          <div className="flex min-h-full flex-col">
            <div className="grid flex-1 w-full grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2">
              {BENEFITS.map((item, idx) => (
                <BenefitCard
                  key={idx}
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                />
              ))}
            </div>
          </div>
          <div className="grid h-full gap-px border border-border bg-border lg:grid-rows-2">
            <CvmPathCard
              mode="Quick Win Confidential VM"
              title="Phala Cloud"
              description="Managed CVM capacity, deployment workflow, endpoints, logs, updates, and attestation surfaced through one cloud dashboard."
              dark={false}
              action={
                <>
                  <CopyCommandButton
                    command={HERO_DEPLOY_COMMAND}
                    label="$ phala deploy"
                    variant="outline"
                  />
                  <a
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] px-3 text-sm transition hover:bg-muted"
                    href="https://docs.phala.com/phala-cloud/phala-cloud-cli/start-from-cloud-cli"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Cloud CLI docs
                    <ExternalLink className="size-4" />
                  </a>
                </>
              }
            />
            <CvmPathCard
              mode="Control Plane"
              title="Self-hosted dstack-cloud"
              description="Run the control plane on AWS, GCP, or bring-your-own hardware when the boundary, rack, or region must stay under your operation."
              dark
              action={
                <>
                  <a
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-white/15 bg-white px-3 text-[#090b0a] text-sm transition hover:bg-white/90"
                    href={DSTACK_CLOUD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    self hosted
                    <ExternalLink className="size-4" />
                  </a>
                  <a
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] px-3 text-sm transition hover:bg-white/10"
                    href="https://cloud.phala.network"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    phala cloud
                    <ExternalLink className="size-4" />
                  </a>
                </>
              }
            />
          </div>
        </div>
        <div className="mt-10 space-y-3 border-border border-t pt-6">
          <IntegrationList list={integrationsList1} />
          <div className="sm:ml-8">
            <IntegrationList list={integrationsList2} />
          </div>
          <IntegrationList list={integrationsList3} />
        </div>
      </div>
    </section>
  )
}

function CvmPathCard({
  mode,
  title,
  description,
  dark,
  action,
}: {
  mode: string
  title: string
  description: string
  dark: boolean
  action: React.ReactNode
}) {
  return (
    <div
      className={`grid min-h-[330px] gap-5 p-5 md:grid-cols-[1fr_1.08fr] md:items-stretch ${
        dark ? 'bg-[#090b0a] text-white' : 'bg-[#f7f8f3] text-foreground'
      }`}
    >
      <div className="flex flex-col">
        <p className={`font-mono text-[11px] ${dark ? 'text-primary' : 'text-primary'}`}>
          {mode}
        </p>
        <h3 className="mt-5 text-4xl leading-[.98]">{title}</h3>
        <p className={`mt-5 text-sm leading-6 ${dark ? 'text-white/62' : 'text-muted-foreground'}`}>
          {description}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-7">{action}</div>
      </div>
      <div className="min-h-[220px]">
        <SecureRackSketch dark={dark} />
      </div>
    </div>
  )
}

function SecureRackSketch({ dark }: { dark: boolean }) {
  return (
    <div
      className={`relative h-full min-h-[220px] overflow-hidden border ${
        dark ? 'border-white/15 bg-black' : 'border-border bg-white'
      }`}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 420 260"
        preserveAspectRatio="xMidYMid meet"
      >
        <g
          fill="none"
          stroke={dark ? 'rgba(255,255,255,.72)' : 'rgba(9,11,10,.62)'}
          strokeWidth="1.2"
        >
          <path d="M84 86 248 50 348 104 184 150Z" />
          <path d="M84 86v84l100 56V150" />
          <path d="M348 104v82l-164 40" />
          <path d="M122 103 286 68" strokeDasharray="5 7" opacity=".55" />
          <path d="M150 121 314 86" opacity=".55" />
          <path d="M112 144 212 198 320 172" opacity=".72" />
          <path d="M112 170 212 224 320 198" opacity=".45" />
          <path d="M132 74 248 104 304 92" opacity=".4" />
        </g>
        <g fill={dark ? '#c5ff2e' : '#090b0a'}>
          <rect x="116" y="116" width="50" height="28" />
          <rect x="174" y="104" width="50" height="28" opacity=".78" />
          <rect x="232" y="92" width="50" height="28" opacity=".6" />
        </g>
        <g fill={dark ? '#5fd7ff' : '#c5ff2e'}>
          <circle cx="102" cy="146" r="8" />
          <circle cx="336" cy="126" r="8" />
        </g>
      </svg>
      <div className="absolute left-4 top-4 font-mono text-[11px]">
        {dark ? 'BYOH / AWS / GCP' : 'Phala managed'}
      </div>
      <div
        className={`absolute bottom-4 right-4 px-3 py-2 font-mono text-[11px] ${
          dark ? 'bg-white text-[#090b0a]' : 'bg-primary text-primary-foreground'
        }`}
      >
        CVM
      </div>
    </div>
  )
}

const BenefitCard = ({
  title,
  description,
  icon: Icon,
}: {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
}) => {
  return (
    <div className="flex h-full min-h-36 flex-col gap-3 bg-background p-4 transition hover:bg-muted/50">
      <Icon className="text-muted-foreground size-5 stroke-1" />
      <h3 className="text-foreground text-lg leading-6">
        {title}
      </h3>
      <p className="text-muted-foreground text-xs leading-5">
        {description}
      </p>
    </div>
  )
}

function FAQSection() {
  return (
    <section className="mx-auto w-full max-w-7xl overflow-hidden py-20 md:py-28">
      <div className="container mx-auto">
        <div className="max-w-3xl">
          <p className="cvm-kicker mb-5">FAQ</p>
          <h2 className="cvm-section-title mt-4">
            Common questions
          </h2>
          <p className="mt-4 text-lg leading-7 text-muted-foreground">
            Everything you need to know about Confidential VM
          </p>
        </div>
        <div className="mx-auto mt-14 grid border-border md:grid-cols-2 md:border-l md:border-t">
          {FAQ_QUESTIONS.map((faq, index) => (
            <div
              key={faq.question}
              className="flex gap-4 border-border border-b p-5 md:border-r"
            >
              <span className="flex size-7 shrink-0 items-center justify-center bg-muted font-mono text-sm leading-5 text-muted-foreground">
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg leading-7">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground text-base leading-6">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function ConfidentialVmPage() {
  return (
    <main className="cvm-exa w-full overflow-hidden bg-background" style={cvmTypeVars}>
      <CvmFontStyles />
      <HeroSection />
      <AiStageSection />
      <MultiTEESection />
      <PhalaNodeMap />
      <DeploymentSection />
      <BenefitsSection />
      <FAQSection />
    </main>
  )
}
