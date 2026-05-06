// Use-cases for Private Training. Two stacked panels matching the actual
// training-stack phases ML teams ship:
//   (1) Training pipelines — every post-training method on a sealed dataset
//       (SFT, DPO, RLHF, LoRA/QLoRA/PEFT, continued pre-training, multimodal).
//   (2) Cross-silo consortia — joint runs where multi-sig DstackApp is the
//       gate. We keep the consortium metaphor but tag each row with the
//       method actually being run.
// Both rendered in the same Notion-mockup idiom on a phala-green wrapper.

import { Dna } from 'lucide-react'

import { cn } from '@/lib/utils'

const PIPELINES = [
  {
    name: 'Instruction-tuned assistant',
    phase: 'SFT',
    base: 'Llama 3.1 8B',
    method: 'TRL · full SFT',
    hardware: 'H200 ×1',
    status: 'ready',
  },
  {
    name: 'Helpfulness preference align',
    phase: 'DPO',
    base: 'Llama 3.1 8B-SFT',
    method: 'TRL DPOTrainer',
    hardware: 'H200 ×1',
    status: 'ready',
  },
  {
    name: 'Safety reward + PPO',
    phase: 'RLHF',
    base: 'Mistral 7B-SFT',
    method: 'reward model + PPO',
    hardware: 'H200 ×2',
    status: 'busy',
  },
  {
    name: 'Domain coding copilot',
    phase: 'LoRA',
    base: 'Qwen2.5-Coder 14B',
    method: 'PEFT · LoRA r=32',
    hardware: 'H200 ×2',
    status: 'ready',
  },
  {
    name: 'Medical chat (memory-fit)',
    phase: 'QLoRA',
    base: 'Llama 3.1 70B',
    method: 'QLoRA 4-bit',
    hardware: 'H200 ×4',
    status: 'busy',
  },
  {
    name: 'Legal corpus adapter',
    phase: 'Continued PT',
    base: 'Llama 3.1 8B',
    method: 'unsloth · 1.2B tokens',
    hardware: 'H100 ×4',
    status: 'ready',
  },
  {
    name: 'Domain RAG embedder',
    phase: 'SFT',
    base: 'BGE-m3',
    method: 'contrastive · in-batch',
    hardware: 'H100 ×1',
    status: 'ready',
  },
  {
    name: 'Vision-language adapter',
    phase: 'Multimodal',
    base: 'Llama 3.2 11B-V',
    method: 'projector + SFT',
    hardware: 'H200 ×2',
    status: 'forming',
  },
] as const

const CONSORTIA = [
  {
    name: 'Cardio-renal cohort',
    org: '4 hospitals · EU + US',
    records: '1.6M rows',
    method: 'SFT · risk classifier',
    status: 'live',
  },
  {
    name: 'Cross-bank fraud signals',
    org: '6 banks · US + UK + SG',
    records: '78M tx',
    method: 'RLHF preference · joint',
    status: 'live',
  },
  {
    name: 'Rare-disease genomics',
    org: '3 research consortiums',
    records: '54k samples',
    method: 'continued PT · embedder',
    status: 'live',
  },
  {
    name: 'Supply-chain risk benchmark',
    org: '8 vendors · global',
    records: '12M records',
    method: 'DPO · ranked outcomes',
    status: 'forming',
  },
] as const

export function PrivateTrainingUseCases() {
  return (
    <section className="overflow-hidden border-border border-b bg-background py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="mb-8 grid gap-6 border-border border-b pb-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-center">
          <h2 className="exa-section-title max-w-2xl text-foreground">
            Every phase of your training stack — sealed.
          </h2>
          <p className="max-w-xl text-muted-foreground text-[15px] leading-7 lg:pt-1">
            SFT, DPO, RLHF, LoRA / QLoRA / PEFT, continued pre-training, and
            multimodal extension. Run the pipeline you already use with TRL,
            Unsloth, and HuggingFace — on data that never leaves the silo.
          </p>
        </div>

        {/* Phala-green panel matching landing "carry proof" idiom */}
        <div className="relative overflow-hidden border border-primary/40 bg-primary/80 p-5 md:p-7">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.14)_1px,transparent_1px)] bg-[size:64px_64px] opacity-35" />
          <div className="relative grid gap-5 md:grid-cols-2">
            {/* Pipelines panel */}
            <div className="border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-2.5">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-foreground">
                  <Dna className="size-3.5" />
                  training pipelines · single-tenant
                </p>
                <p className="font-mono text-[10px] text-muted-foreground">
                  fork · register · seal
                </p>
              </div>
              <div className="overflow-x-auto">
                <div className="grid min-w-[560px] grid-cols-[110px_minmax(170px,1.4fr)_minmax(170px,1.3fr)_minmax(90px,0.8fr)_90px] items-stretch border-b border-border bg-muted/20">
                  {[
                    'phase',
                    'pipeline',
                    'base · method',
                    'hardware',
                    'status',
                  ].map((h) => (
                    <div
                      key={h}
                      className="border-l border-border first:border-l-0 px-3 py-2"
                    >
                      <p className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                        {h}
                      </p>
                    </div>
                  ))}
                </div>
                {PIPELINES.map((r, i) => (
                  <div
                    key={r.name}
                    className={cn(
                      'grid min-w-[560px] grid-cols-[110px_minmax(170px,1.4fr)_minmax(170px,1.3fr)_minmax(90px,0.8fr)_90px] items-stretch transition hover:bg-muted/30',
                      i < PIPELINES.length - 1 && 'border-b border-border',
                    )}
                  >
                    <div className="px-3 py-2.5">
                      <PhasePill phase={r.phase} />
                    </div>
                    <div className="border-l border-border px-3 py-2.5 text-[12px] font-medium text-foreground leading-tight">
                      {r.name}
                    </div>
                    <div className="border-l border-border px-3 py-2.5 font-mono text-[10px] text-muted-foreground">
                      {r.base}
                      <br />
                      <span className="text-foreground">{r.method}</span>
                    </div>
                    <div className="border-l border-border px-3 py-2.5 font-mono text-[11px] text-foreground">
                      {r.hardware}
                    </div>
                    <div className="border-l border-border px-3 py-2.5">
                      <StatusPill status={r.status} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Consortia panel */}
            <div className="border border-border bg-card">
              <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-2.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-foreground">
                  cross-silo consortia · multi-party
                </p>
                <p className="font-mono text-[10px] text-muted-foreground">
                  multi-sig · k-of-n unwrap
                </p>
              </div>
              <div className="overflow-x-auto">
                <div className="grid min-w-[560px] grid-cols-[minmax(180px,1.4fr)_minmax(110px,1fr)_minmax(160px,1.4fr)_90px] items-stretch border-b border-border bg-muted/20">
                  {['consortium', 'records', 'training method', 'status'].map(
                    (h) => (
                      <div
                        key={h}
                        className="border-l border-border first:border-l-0 px-3 py-2"
                      >
                        <p className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                          {h}
                        </p>
                      </div>
                    ),
                  )}
                </div>
                {CONSORTIA.map((c, i) => (
                  <div
                    key={c.name}
                    className={cn(
                      'grid min-w-[560px] grid-cols-[minmax(180px,1.4fr)_minmax(110px,1fr)_minmax(160px,1.4fr)_90px] items-stretch transition hover:bg-muted/30',
                      i < CONSORTIA.length - 1 && 'border-b border-border',
                    )}
                  >
                    <div className="px-3 py-2.5">
                      <p className="text-[12px] font-medium text-foreground leading-tight">
                        {c.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-muted-foreground">
                        {c.org}
                      </p>
                    </div>
                    <div className="border-l border-border px-3 py-2.5 font-mono text-[11px] text-foreground">
                      {c.records}
                    </div>
                    <div className="border-l border-border px-3 py-2.5 font-mono text-[10px] text-muted-foreground">
                      {c.method}
                    </div>
                    <div className="border-l border-border px-3 py-2.5">
                      <StatusPill status={c.status} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Colour-code the training phase so the table reads at a glance: SFT/DPO/
// RLHF/etc. each get their own tone aligned with the stack progression.
function PhasePill({ phase }: { phase: string }) {
  const tone = (() => {
    switch (phase) {
      case 'SFT':
        return 'border-phala-blue-300/50 bg-phala-blue-300/15 text-phala-blue-500'
      case 'DPO':
        return 'border-violet-500/40 bg-violet-500/10 text-violet-700'
      case 'RLHF':
        return 'border-amber-500/40 bg-amber-500/10 text-amber-700'
      case 'LoRA':
      case 'QLoRA':
        return 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700'
      case 'Continued PT':
        return 'border-foreground/40 bg-foreground/5 text-foreground'
      case 'Multimodal':
        return 'border-pink-500/40 bg-pink-500/10 text-pink-700'
      default:
        return 'border-border bg-muted/40 text-muted-foreground'
    }
  })()
  return (
    <span
      className={cn(
        'inline-flex items-center border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider',
        tone,
      )}
    >
      {phase}
    </span>
  )
}

function StatusPill({ status }: { status: string }) {
  const live = status === 'live' || status === 'ready'
  const busy = status === 'busy'
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider',
        live && 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700',
        busy && 'border-cyan-500/40 bg-cyan-500/10 text-cyan-700',
        !live && !busy && 'border-amber-500/40 bg-amber-500/10 text-amber-700',
      )}
    >
      <span
        className={cn(
          'size-1.5 rounded-full',
          live &&
            'bg-emerald-500 animate-[exa-status-blink_1.4s_ease-in-out_infinite]',
          busy &&
            'bg-cyan-500 animate-[exa-status-blink_1s_ease-in-out_infinite]',
          !live && !busy && 'bg-amber-500',
        )}
      />
      {status}
    </span>
  )
}
