// Deploy modes section — two-tier layout:
// (1) Group headline at top, then a 2-row "outside-text · mockup · mockup ·
// outside-text" grid for the four modes (CLI / Owner UI / API / SDK), matching
// the agents-anywhere reference.
// (2) Two-column major-feature panels (mockup on top, heading + paragraph
// below) for sealed-at-source + quorum-gated unwrap, matching the
// sandbox/permissions reference.

import { Check } from 'lucide-react'

import { getRequestLocale, getSourceT } from '@/i18n/server'
import { cn } from '@/lib/utils'

export async function DataDeployModes() {
  const locale = await getRequestLocale()
  const translateSource = getSourceT(locale)

  return (
    <section className="overflow-hidden border-border border-b bg-background py-16 md:py-24">
      <div className="container max-w-7xl">
        {/* Tier 1: 4 modes — single headline, mockups in the middle, descriptions on outside */}
        <div className="mb-16">
          <h2 className="exa-section-title mb-12 max-w-3xl text-foreground">
            {translateSource(
              'Run multi-party studies anywhere your data lives.',
            )}
          </h2>

          <div className="grid items-center gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(240px,300px)_minmax(240px,300px)_minmax(0,0.85fr)]">
            {/* Row 1 */}
            <FeatureBlurb
              title="CLI · sealing"
              body="Each owner runs the local sealing script (HKDF-derived wrap-key bound to the analysis compose-hash). Plaintext never leaves the silo; only ciphertext + a recipe-bound envelope is published."
              align="right"
              translateSource={translateSource}
            />
            <ModeChip tag="CLI" mockup={<CliMockup />} />
            <ModeChip tag="OWNER UI" mockup={<OwnerUiMockup />} />
            <FeatureBlurb
              title="Approval console"
              body="Owners review the public compose-hash, then sign the multi-sig that owns DstackApp. Threshold-of-N before any key is released."
              align="left"
              translateSource={translateSource}
            />

            {/* Row 2 */}
            <FeatureBlurb
              title="REST + Sign-RPC"
              body="Submit the analysis compose, fetch the signed aggregate. Every response carries a Sign-RPC envelope chained to TDX root + on-chain DstackApp."
              align="right"
              translateSource={translateSource}
            />
            <ModeChip tag="API" mockup={<ApiMockup />} />
            <ModeChip tag="SDK" mockup={<SdkMockup />} />
            <FeatureBlurb
              title="Python in the CVM"
              body="Inside the analysis CVM, unwrap_dataset() asks dstack-guest-agent for per-owner keys. Joins, embeddings, and model passes — all in TDX-encrypted memory."
              align="left"
              translateSource={translateSource}
            />
          </div>
        </div>

        {/* Tier 2: two major features — large mockup, heading, paragraph */}
        <div className="grid gap-10 border-t border-border pt-16 lg:grid-cols-2 lg:gap-12">
          <MajorFeature
            mockup={<SealedDatasetMockup />}
            title="Sealed at source, key derived only on quote-match"
            body="Each owner's wrap key is HKDF(kms_root, app_id, compose_hash, owner_id). Change the recipe and the key changes — old ciphertext is permanently locked out. The wrap key itself only re-derives inside an attested CVM whose compose-hash matches."
            translateSource={translateSource}
          />
          <MajorFeature
            mockup={<MultiSigMockup />}
            title="Quorum-gated unwrap, on-chain"
            body="DstackApp.sol holds the compose-hash. KMS only releases per-owner keys when every required owner has signed off through the multi-sig. Any single owner can revoke globally with one on-chain transaction — no coordination needed."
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

function ModeChip({ tag, mockup }: { tag: string; mockup: React.ReactNode }) {
  return (
    <div className="border border-border bg-card p-4 shadow-none">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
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

function CliMockup() {
  return (
    <div className="flex h-full flex-col gap-1.5 bg-[#0c0d09] p-3 font-mono text-[11px] leading-relaxed text-emerald-300">
      <span className="text-white/60">$ python seal-dataset.py \</span>
      <span className="pl-2 text-white/85">--owner hospital-A \</span>
      <span className="pl-2 text-white/85">--in cohort-A.parquet</span>
      <span className="text-amber-300">→ HKDF wrap-key derived</span>
      <span className="text-white/60">→ ./sealed/cohort-A.tar</span>
      <span className="text-white/40">5.8M rows · 1.2 GB</span>
    </div>
  )
}

function OwnerUiMockup() {
  return (
    <div className="flex h-full flex-col gap-1.5 bg-card p-3 text-[11px]">
      <div className="flex items-center justify-between border-b border-border pb-1.5">
        <span className="font-mono text-foreground">compose-hash</span>
        <span className="font-mono text-muted-foreground">0xa42…d1f</span>
      </div>
      <ApprovalRow name="Hospital A" approved tx="0x91d…0c4" />
      <ApprovalRow name="Hospital B" approved tx="0x4ef…7a2" />
      <ApprovalRow name="Hospital C" pending />
      <div className="mt-auto flex items-center justify-between border-t border-border pt-1.5 font-mono text-[11px]">
        <span className="text-muted-foreground">2 / 4 quorum</span>
        <span className="text-amber-700">awaiting</span>
      </div>
    </div>
  )
}

function ApiMockup() {
  return (
    <div className="flex h-full flex-col gap-1.5 bg-[#0c0d09] p-3 font-mono text-[11px] leading-relaxed text-cyan-300">
      <div className="flex items-center gap-1.5 text-white/85">
        <span className="bg-emerald-500/20 px-1.5 text-emerald-300">POST</span>
        <span>/v1/runs</span>
      </div>
      <span className="text-white/60">{'{ compose, owners }'}</span>
      <div className="mt-1 flex items-center gap-1.5 text-white/85">
        <span className="bg-cyan-500/20 px-1.5 text-cyan-300">GET</span>
        <span>/v1/runs/&#123;id&#125;</span>
      </div>
      <span className="text-emerald-300">200 · sig + payload</span>
      <span className="text-white/40">verifies on-chain</span>
    </div>
  )
}

function SdkMockup() {
  return (
    <div className="flex h-full flex-col gap-1.5 bg-card p-3 font-mono text-[11px] leading-relaxed">
      <div>
        <span className="text-violet-700">from</span>{' '}
        <span className="text-foreground">phala.dstack</span>
      </div>
      <span className="text-muted-foreground">
        a = unwrap(
        <span className="text-emerald-700">&quot;A/cohort.tar&quot;</span>)
      </span>
      <span className="text-muted-foreground">
        b = unwrap(
        <span className="text-emerald-700">&quot;B/cohort.tar&quot;</span>)
      </span>
      <span className="text-muted-foreground">
        m = train(pd.concat([a, b]))
      </span>
      <span className="text-muted-foreground">
        phala.emit_signed(m.summary())
      </span>
      <span className="text-foreground/70"># DP · ε = 1.5</span>
    </div>
  )
}

function ApprovalRow({
  name,
  approved,
  pending,
  tx,
}: {
  name: string
  approved?: boolean
  pending?: boolean
  tx?: string
}) {
  return (
    <div className="flex items-center justify-between font-mono text-[11px]">
      <span className="text-foreground">{name}</span>
      <span
        className={cn(
          'flex items-center gap-1',
          approved && 'text-emerald-700',
          pending && 'text-muted-foreground/70',
        )}
      >
        {approved ? (
          <>
            <Check className="size-3" />
            {tx}
          </>
        ) : (
          'awaiting'
        )}
      </span>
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

function SealedDatasetMockup() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between border-b border-border pb-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-700">
          sealed dataset · cohort-A.tar
        </p>
        <p className="font-mono text-[10px] text-muted-foreground">1.6M rows</p>
      </div>
      <div className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1.5 font-mono text-[11px]">
        <span className="text-muted-foreground">owner</span>
        <span className="text-foreground">hospital-A</span>
        <span className="text-muted-foreground">analysis-app-id</span>
        <span className="text-foreground">0x4f6a…91c0</span>
        <span className="text-muted-foreground">analysis-compose-hash</span>
        <span className="text-foreground">0xa42b…d1f3</span>
        <span className="text-muted-foreground">wrap-key</span>
        <span className="text-amber-700">HKDF(kms, app, compose, owner)</span>
        <span className="text-muted-foreground">algo</span>
        <span className="text-foreground">AES-256-GCM</span>
      </div>
      <div className="flex flex-wrap gap-1 border-t border-border pt-2">
        {['Sealed', 'HIPAA', 'GDPR', 'never-exits-silo', 'recipe-bound'].map(
          (t) => (
            <span
              key={t}
              className="border border-cyan-500/40 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[10px] text-cyan-700"
            >
              {t}
            </span>
          ),
        )}
      </div>
    </div>
  )
}

function MultiSigMockup() {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between border-b border-border pb-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-amber-700">
          DstackApp.sol · 0x73c2…be09
        </p>
        <span className="border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-700">
          multi-sig
        </span>
      </div>
      <div className="space-y-1.5 font-mono text-[11px]">
        {[
          { o: 'Hospital A', s: 'signed', tx: '0x91d…0c4' },
          { o: 'Hospital B', s: 'signed', tx: '0x4ef…7a2' },
          { o: 'Hospital C', s: 'signed', tx: '0xab1…d56' },
          { o: 'Hospital D', s: 'pending', tx: '—' },
        ].map((r) => (
          <div
            key={r.o}
            className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border-b border-border/60 pb-1 last:border-b-0"
          >
            <span className="text-foreground">{r.o}</span>
            <span
              className={cn(
                'border px-1.5 py-0.5',
                r.s === 'signed'
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700'
                  : 'border-amber-500/40 bg-amber-500/10 text-amber-700',
              )}
            >
              {r.s}
            </span>
            <span className="text-muted-foreground">{r.tx}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-border pt-2 font-mono text-[10px]">
        <span className="text-muted-foreground">3 / 4 quorum</span>
        <span className="text-amber-700">key release · waiting</span>
      </div>
    </div>
  )
}
