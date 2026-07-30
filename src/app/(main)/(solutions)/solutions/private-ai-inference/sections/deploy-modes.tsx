// Inference deploy modes section. Two tiers:
// (1) Single headline + 4 SDK modes in a [text · mockup · mockup · text] grid.
// (2) Four core feature panels — two-hop RA-TLS, signed receipt, unified TEE
//     proof across providers, no premium for privacy (live OpenRouter token
//     metric pulled server-side).

import { Check, Code2, Layers, Network, Terminal } from 'lucide-react'
import Image from 'next/image'

import {
  formatCompactNumber,
  getOpenRouterUsage,
} from '@/app/(main)/(home)/sections/data'
import { ComposeHashIcon } from '@/components/icons/compose-hash'
import { RaTlsIcon } from '@/components/icons/ra-tls'
import { getRequestLocale, getSourceT } from '@/i18n/server'
import { getModelProviderIcon } from '@/lib/ai-models'
import { cn } from '@/lib/utils'

export async function InferenceDeployModes() {
  const locale = await getRequestLocale()
  const translateSource = getSourceT(locale)
  const usage = await getOpenRouterUsage()
  return (
    <section className="overflow-hidden border-border border-b bg-background py-16 md:py-24">
      <div className="container max-w-7xl">
        {/* Tier 1: 4 request modes */}
        <div className="mb-16">
          <h2 className="exa-section-title mb-12 max-w-3xl text-foreground">
            {translateSource(
              'Same SDK. Same endpoints. Confidential by default.',
            )}
          </h2>

          <div className="grid items-center gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(240px,300px)_minmax(240px,300px)_minmax(0,0.85fr)]">
            {/* Row 1 — drop-in API ergonomics */}
            <FeatureBlurb
              title="cURL · drop-in"
              body="Hit inference.phala.com/v1/chat/completions with the OpenAI request shape. Receipt headers come back on every response — even from curl."
              align="right"
              translateSource={translateSource}
            />
            <ModeChip
              tag="cURL"
              icon={<Terminal className="size-3.5" />}
              mockup={<CurlMockup />}
            />
            <ModeChip
              tag="PYTHON"
              icon={<Code2 className="size-3.5" />}
              mockup={<PythonMockup />}
            />
            <FeatureBlurb
              title="OpenAI Python SDK"
              body="`base_url=&quot;https://inference.phala.com/v1&quot;` and you’re done. Existing code keeps working; capture x-receipt-id from the raw response when you need proof."
              align="left"
              translateSource={translateSource}
            />

            {/* Row 2 — core operating guarantees */}
            <FeatureBlurb
              title="One unified verifier"
              body="Every route returns the same ACI artifacts: a gateway attestation report, a signed receipt, and an attested-session reference for the serving upstream."
              align="right"
              translateSource={translateSource}
            />
            <ModeChip
              tag="UNIFIED PROOF"
              icon={<Layers className="size-3.5" />}
              mockup={<UnifiedProofChip />}
            />
            <ModeChip
              tag="OPENROUTER"
              icon={<Network className="size-3.5" />}
              mockup={<PriceChip usage={usage} />}
            />
            <FeatureBlurb
              title="No premium for privacy"
              body="Confidential routes through Phala on OpenRouter price the same as the open route. Privacy is no longer a procurement line item — just a header you opted into."
              align="left"
              translateSource={translateSource}
            />
          </div>
        </div>

        {/* Tier 2: 2 architectural features */}
        <div className="grid gap-10 border-t border-border pt-16 lg:grid-cols-2 lg:gap-12">
          <MajorFeature
            mockup={<TwoHopMockup />}
            title="Two-hop RA-TLS, all the way to the model"
            body="The first TLS hop terminates inside the dstack-gateway CVM (whose certificate carries its TDX quote). The second terminates inside the model CVM. There is no plaintext intermediary — just two confidential VMs whose X.509 certificates ARE their attestations."
            translateSource={translateSource}
          />
          <MajorFeature
            mockup={<ReceiptMockup />}
            title="Signed receipt + attested session, every response"
            body="Every response carries x-receipt-id. Fetch the ACI receipt, verify its signature and response hash against a fresh gateway attestation, then follow upstream.verified.session_id when you need deeper audit evidence."
            translateSource={translateSource}
          />
        </div>
      </div>
    </section>
  )
}
function FeatureBlurb({
  title,
  body,
  align,
  translateSource,
}: {
  title: string
  body: string
  align: 'left' | 'right'
  translateSource: (fallback: string) => string
}) {
  return (
    <div
      className={cn(
        'max-w-md',
        align === 'right' && 'lg:ml-auto lg:text-right',
      )}
    >
      <p className="font-display text-[20px] font-medium leading-tight text-foreground md:text-[22px]">
        {translateSource(title)}
      </p>
      <p className="mt-2 text-[14px] leading-7 text-muted-foreground">
        {translateSource(body)}
      </p>
    </div>
  )
}

function ModeChip({
  tag,
  icon,
  mockup,
}: {
  tag: string
  icon?: React.ReactNode
  mockup: React.ReactNode
}) {
  return (
    <div className="border border-border bg-card p-4 shadow-none">
      <div className="mb-3 flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {icon}
          {tag}
        </span>
        <span className="size-1.5 rounded-full bg-emerald-500 animate-[exa-status-blink_1.4s_ease-in-out_infinite]" />
      </div>
      <div className="aspect-[5/4] overflow-hidden border border-border">
        {mockup}
      </div>
    </div>
  )
}

function CurlMockup() {
  return (
    <div className="flex h-full flex-col gap-1 bg-[#0c0d09] p-3 font-mono text-[11px] leading-relaxed">
      <span className="text-emerald-300">
        $ curl https://inference.phala.com \
      </span>
      <span className="pl-2 text-white/85">/v1/chat/completions \</span>
      <span className="pl-2 text-white/85">
        -H &quot;Authorization: …&quot; \
      </span>
      <span className="pl-2 text-white/85">
        -d &apos;{'{"model":…,"provider":{"aci_verified":true}}'}&apos;
      </span>
      <span className="text-amber-300">x-receipt-id: rcpt-e0ee..</span>
      <span className="text-cyan-300">x-aci-keyset-digest: sha256:3eff..</span>
    </div>
  )
}

function PythonMockup() {
  return (
    <div className="flex h-full flex-col gap-1 bg-card p-3 font-mono text-[11px] leading-relaxed">
      <span className="text-violet-700">from</span>{' '}
      <span className="text-foreground">openai</span>{' '}
      <span className="text-violet-700">import</span>{' '}
      <span className="text-foreground">OpenAI</span>
      <span className="mt-1 text-muted-foreground">c = OpenAI(</span>
      <span className="pl-2 text-muted-foreground">
        base_url=
        <span className="text-emerald-700">&quot;…phala.com/v1&quot;</span>,
      </span>
      <span className="pl-2 text-muted-foreground">
        api_key=<span className="text-emerald-700">PHALA_KEY</span>)
      </span>
      <span className="text-muted-foreground">
        r = c.chat.completions.create(…)
      </span>
    </div>
  )
}

function UnifiedProofChip() {
  const ROWS = [
    { provider: 'phala', name: 'phala', model: 'Llama 3.1' },
    { provider: 'near-ai', name: 'near ai', model: 'DeepSeek V3' },
    { provider: 'secret-ai', name: 'secret ai', model: 'GPT-OSS' },
    { provider: 'tinfoil', name: 'tinfoil', model: 'Qwen2.5' },
    { provider: 'chutes', name: 'chutes', model: 'Mistral' },
  ]
  return (
    <div className="flex h-full flex-col gap-1 bg-card p-2.5 font-mono text-[11px]">
      <div className="flex items-center justify-between border-b border-border pb-1">
        <span className="text-foreground">unified verifier</span>
        <span className="text-emerald-700">all match</span>
      </div>
      {ROWS.map((r) => (
        <div
          key={r.name + r.model}
          className="flex items-center justify-between text-[10px]"
        >
          <span className="flex items-center gap-1.5 text-foreground">
            <Image
              src={getModelProviderIcon(r.provider)}
              alt=""
              className="size-3.5 shrink-0 rounded-[2px] object-contain"
              height={14}
              unoptimized
              width={14}
            />
            {r.name}
          </span>
          <span className="flex items-center gap-1 text-emerald-700">
            <Check className="size-2.5" />
            {r.model}
          </span>
        </div>
      ))}
      <div className="mt-auto border-t border-border pt-1 text-[10px] text-muted-foreground">
        one format · any provider
      </div>
    </div>
  )
}

function PriceChip({
  usage,
}: {
  usage: {
    latestDate: string | null
    latestTokens: number | null
    modelCount: number
  }
}) {
  const tokens = formatCompactNumber(usage.latestTokens)
  return (
    <div className="flex h-full flex-col gap-1.5 bg-[#0c0d09] p-2.5 font-mono text-[11px] text-white/85">
      <div className="flex items-center justify-between border-b border-white/10 pb-1">
        <span className="text-emerald-300">openrouter · phala</span>
        <span className="text-white/55">{usage.latestDate ?? 'live'}</span>
      </div>
      <div className="flex items-baseline justify-between">
        <span className="font-display text-[24px] leading-none text-primary">
          {tokens}
        </span>
        <span className="text-[9px] text-white/55">tokens / day</span>
      </div>
      <div className="space-y-0.5 text-[10px]">
        <div className="flex justify-between">
          <span className="text-white/55">Llama · open</span>
          <span>$0.40 / M</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/55">Llama · phala</span>
          <span className="text-primary">$0.40 / M</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/55">DeepSeek · open</span>
          <span>$0.27 / M</span>
        </div>
        <div className="flex justify-between">
          <span className="text-white/55">DeepSeek · phala</span>
          <span className="text-primary">$0.27 / M</span>
        </div>
      </div>
    </div>
  )
}

function MajorFeature({
  mockup,
  title,
  body,
  translateSource,
}: {
  mockup: React.ReactNode
  title: string
  body: string
  translateSource: (fallback: string) => string
}) {
  return (
    <div>
      <div className="border border-border bg-card p-5 shadow-none">
        {mockup}
      </div>
      <h3 className="mt-6 font-display text-[26px] font-medium leading-tight text-foreground md:text-[30px]">
        {translateSource(title)}
      </h3>
      <p className="mt-3 max-w-md text-[15px] leading-7 text-muted-foreground">
        {translateSource(body)}
      </p>
    </div>
  )
}

function TwoHopMockup() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between border-b border-border pb-2">
        <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-phala-blue-500">
          <RaTlsIcon size={14} />
          two-hop RA-TLS · X.509 with TDX-quote extension
        </p>
        <p className="font-mono text-[10px] text-muted-foreground">
          tunneled · no plaintext intermediary
        </p>
      </div>
      <div className="space-y-2 font-mono text-[11px]">
        <HopRow
          label="hop 01 · client → gateway"
          cert="CN=phala-gateway"
          ext="TDX-quote ext (1.3.6.1.4.1…)"
        />
        <HopRow
          label="hop 02 · gateway → model CVM"
          cert="CN=vllm-llama-3.1-70b"
          ext="TDX+H100 quote ext"
        />
      </div>
      <div className="flex flex-wrap gap-1 border-t border-border pt-2">
        {['RA-TLS', 'mTLS', 'X.509', 'tunneled'].map((t) => (
          <span
            key={t}
            className="border border-phala-blue-300/40 bg-phala-blue-300/15 px-1.5 py-0.5 font-mono text-[10px] text-phala-blue-500"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

function HopRow({
  label,
  cert,
  ext,
}: {
  label: string
  cert: string
  ext: string
}) {
  return (
    <div className="border-b border-border/60 pb-1.5 last:border-b-0">
      <p className="text-foreground">{label}</p>
      <div className="mt-0.5 flex items-center justify-between text-muted-foreground">
        <span>{cert}</span>
        <span className="text-phala-blue-500">{ext}</span>
      </div>
    </div>
  )
}

function ReceiptMockup() {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between border-b border-border pb-2">
        <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-amber-700">
          <ComposeHashIcon size={14} />
          response · /v1/chat/completions
        </p>
        <span className="border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald-700">
          200
        </span>
      </div>
      <div className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 font-mono text-[11px]">
        <span className="text-muted-foreground">x-receipt-id</span>
        <span className="text-amber-700">rcpt-e0eefe…</span>
        <span className="text-muted-foreground">x-aci-identity</span>
        <span className="text-foreground">sha256:3def…</span>
        <span className="text-muted-foreground">x-aci-keyset-digest</span>
        <span className="text-foreground">sha256:3eff…</span>
        <span className="text-muted-foreground">session</span>
        <span className="text-emerald-700">upstream.verified</span>
      </div>
      <div className="flex items-center justify-between border-t border-border pt-2 font-mono text-[10px]">
        <span className="text-muted-foreground">verify receipt</span>
        <span className="flex items-center gap-1 text-emerald-700">
          <Check className="size-3" />
          matches attestation
        </span>
      </div>
    </div>
  )
}
