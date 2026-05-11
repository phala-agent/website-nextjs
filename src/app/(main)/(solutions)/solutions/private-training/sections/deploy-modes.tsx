'use client'

// Deploy modes for private-training. Two tiers, written for ML teams who
// already know the stack:
// (1) 4 modes — one per training phase: SFT (TRL/Unsloth), DPO/RLHF
//     (preference + reward-model), PEFT (LoRA/QLoRA), continued pre-training.
// (2) 2 architectural features — sealed-at-source HKDF and signed training
//     manifest.

import { Check } from 'lucide-react'

import { useSourceT } from '@/i18n/client'
import { cn } from '@/lib/utils'

export function PrivateTrainingDeployModes() {
  const translateSource = useSourceT()

  return (
    <section className="overflow-hidden border-border border-b bg-background py-12 md:py-16">
      <div className="container max-w-7xl">
        {/* Tier 1: 4 modes */}
        <div className="mb-12">
          <h2 className="exa-section-title mb-10 max-w-3xl text-foreground">
            {translateSource(
              'One pipeline per training phase. Same stack you already use.',
            )}
          </h2>

          <div className="grid items-center gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(240px,300px)_minmax(240px,300px)_minmax(0,0.85fr)]">
            {/* Row 1 — alignment: SFT + DPO/RLHF */}
            <FeatureBlurb
              title={translateSource('Supervised fine-tuning')}
              body={translateSource(
                'TRL SFTTrainer or Unsloth. unwrap_dataset() pulls per-owner keys via dstack-guest-agent — your training loop is unchanged. Out: a sealed checkpoint plus a signed manifest.',
              )}
              align="right"
            />
            <ModeChip tag="SFT" mockup={<SftMockup />} />
            <ModeChip tag="DPO · RLHF" mockup={<DpoMockup />} />
            <FeatureBlurb
              title={translateSource('Preference / RL alignment')}
              body={translateSource(
                'DPOTrainer / IPOTrainer for preference-pair optimization, or full RLHF with a reward model + PPO. Sealed prompts, sealed preference data, attested reward model.',
              )}
              align="left"
            />

            {/* Row 2 — adaptation: PEFT + continued PT */}
            <FeatureBlurb
              title={translateSource('PEFT · LoRA / QLoRA')}
              body={translateSource(
                'HuggingFace PEFT. Train low-rank adapters against a frozen base; the LoRA weights are sealed to the compose-hash and merged on attested re-derive. 4-bit QLoRA for memory-bound runs.',
              )}
              align="right"
            />
            <ModeChip tag="LoRA · QLoRA" mockup={<LoraMockup />} />
            <ModeChip tag="CONTINUED PT" mockup={<ContinuedPtMockup />} />
            <FeatureBlurb
              title={translateSource('Continued pre-training')}
              body={translateSource(
                'Domain-adapt a base model on sealed token corpora. Streaming dataloader unwraps shards in TDX memory; the run emits one signed manifest covering token-hashes, hyperparameters, and final checkpoint.',
              )}
              align="left"
            />
          </div>
        </div>

        {/* Tier 2: 2 architectural features */}
        <div className="grid gap-10 border-t border-border pt-12 lg:grid-cols-2 lg:gap-12">
          <MajorFeature
            mockup={<SealedDatasetMockup />}
            title={translateSource('Sealed at source · per-owner HKDF')}
            body={translateSource(
              "Each owner's wrap key is HKDF(kms_root, app_id, compose_hash, owner_id). Change the recipe → key changes, old ciphertext is permanently locked out. The wrap key only re-derives inside an attested CVM whose compose-hash matches.",
            )}
          />
          <MajorFeature
            mockup={<ManifestMockup />}
            title={translateSource('Signed training manifest = audit artifact')}
            body={translateSource(
              'Out of every run: a Sign-RPC manifest binding code, datasets, hyperparameters, and model checksum to the on-chain compose-hash. Hand the regulator the manifest, not the model file.',
            )}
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
}: {
  title: string
  body: string
  align: 'left' | 'right'
}) {
  const translateSource = useSourceT()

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

function SftMockup() {
  return (
    <div className="flex h-full flex-col gap-1 bg-card p-3 font-mono text-[11px] leading-relaxed">
      <span>
        <span className="text-violet-700">from</span>{' '}
        <span className="text-foreground">trl import</span>{' '}
        <span className="text-foreground">SFTTrainer</span>
      </span>
      <span className="text-muted-foreground">
        ds = unwrap_dataset(
        <span className="text-emerald-700">&quot;sealed/sft.tar&quot;</span>)
      </span>
      <span className="text-muted-foreground">
        tr = SFTTrainer(model, tokenizer,
      </span>
      <span className="pl-3 text-muted-foreground">train_dataset=ds, ...)</span>
      <span className="text-muted-foreground">tr.train()</span>
      <span className="text-foreground/80">phala.sign_manifest(tr.state)</span>
    </div>
  )
}

function DpoMockup() {
  return (
    <div className="flex h-full flex-col gap-1 bg-card p-3 font-mono text-[11px] leading-relaxed">
      <span>
        <span className="text-violet-700">from</span>{' '}
        <span className="text-foreground">trl import</span>{' '}
        <span className="text-foreground">DPOTrainer</span>
      </span>
      <span className="text-muted-foreground">
        prefs = unwrap_dataset(
        <span className="text-emerald-700">&quot;sealed/prefs&quot;</span>)
      </span>
      <span className="text-muted-foreground">
        tr = DPOTrainer(policy, ref,
      </span>
      <span className="pl-3 text-muted-foreground">
        beta=<span className="text-amber-700">0.1</span>, train=prefs)
      </span>
      <span className="text-muted-foreground">tr.train()</span>
      <span className="text-foreground/80"># → aligned policy + manifest</span>
    </div>
  )
}

function LoraMockup() {
  return (
    <div className="flex h-full flex-col gap-1 bg-card p-3 font-mono text-[11px] leading-relaxed">
      <span>
        <span className="text-violet-700">from</span>{' '}
        <span className="text-foreground">peft import</span>{' '}
        <span className="text-foreground">LoraConfig</span>
      </span>
      <span className="text-muted-foreground">
        cfg = LoraConfig(r=<span className="text-amber-700">32</span>,
      </span>
      <span className="pl-3 text-muted-foreground">
        target_modules=
        <span className="text-emerald-700">&quot;q,k,v,o&quot;</span>)
      </span>
      <span className="text-muted-foreground">
        model = get_peft_model(base, cfg)
      </span>
      <span className="text-muted-foreground">trainer.train()</span>
      <span className="text-foreground/80">
        # sealed adapters · 0.4% params
      </span>
    </div>
  )
}

function ContinuedPtMockup() {
  return (
    <div className="flex h-full flex-col gap-1.5 bg-[#0c0d09] p-3 font-mono text-[11px] leading-relaxed text-emerald-300">
      <span className="text-white/60">$ phala deploy \</span>
      <span className="pl-2 text-white/85">-c docker-compose.yml \</span>
      <span className="pl-2 text-white/85">-n llama-cpt \</span>
      <span className="pl-2 text-white/85">-t h200.small --kms phala</span>
      <span className="text-amber-300">→ stream-unwrap in TDX memory</span>
      <span className="text-cyan-300">✓ manifest · token-hashes signed</span>
    </div>
  )
}

function MajorFeature({
  mockup,
  title,
  body,
}: {
  mockup: React.ReactNode
  title: string
  body: string
}) {
  const translateSource = useSourceT()

  return (
    <div>
      <div className="border border-border bg-card p-5 shadow-none">
        {mockup}
      </div>
      <h3 className="mt-6 font-display text-[24px] font-medium leading-tight text-foreground md:text-[28px]">
        {translateSource(title)}
      </h3>
      <p className="mt-3 max-w-md text-[14px] leading-7 text-muted-foreground">
        {translateSource(body)}
      </p>
    </div>
  )
}

function SealedDatasetMockup() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between border-b border-border pb-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-phala-blue-500">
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
              className="border border-phala-blue-300/40 bg-phala-blue-300/15 px-1.5 py-0.5 font-mono text-[10px] text-phala-blue-500"
            >
              {t}
            </span>
          ),
        )}
      </div>
    </div>
  )
}

function ManifestMockup() {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between border-b border-border pb-2">
        <p className="font-mono text-[10px] uppercase tracking-wider text-amber-700">
          training manifest · sign-rpc
        </p>
        <span className="border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald-700">
          signed
        </span>
      </div>
      <div className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 font-mono text-[11px]">
        <span className="text-muted-foreground">model</span>
        <span className="text-foreground">llama-3.1-8b · LoRA r=16</span>
        <span className="text-muted-foreground">datasets</span>
        <span className="text-foreground">2 sealed · 1.23M rows</span>
        <span className="text-muted-foreground">dataset_hashes</span>
        <span className="text-foreground">0xab12…d5, 0x4ef3…21</span>
        <span className="text-muted-foreground">compose_hash</span>
        <span className="text-foreground">0xa1b2…d1f3</span>
        <span className="text-muted-foreground">model_checksum</span>
        <span className="text-foreground">0x9c1a…f7e2</span>
        <span className="text-muted-foreground">sig</span>
        <span className="text-amber-700">chains TDX root + on-chain</span>
      </div>
      <div className="flex items-center justify-between border-t border-border pt-2 font-mono text-[10px]">
        <span className="text-muted-foreground">verify offline</span>
        <span className="flex items-center gap-1 text-emerald-700">
          <Check className="size-3" />
          regulator-grade artifact
        </span>
      </div>
    </div>
  )
}
