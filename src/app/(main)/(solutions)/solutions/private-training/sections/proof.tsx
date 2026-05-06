// Combined proof section — three cases spanning fine-tune (single customer)
// and multi-party training. Same numbered-card idiom as data + inference
// pages.

const CASES = [
  {
    n: '01',
    domain: 'fine-tune · live',
    name: 'Health tech · medical chat',
    org: 'HIPAA-grade · 13B QLoRA',
    metric: 'medical-chat v3',
    sub: 'TDX + H200 · weights sealed',
    quote:
      'Patient-conversation fine-tune in TDX + H200. Weights never touch our cloud or theirs — sealed to the recipe, KMS re-derives only inside an attested CVM.',
  },
  {
    n: '02',
    domain: 'multi-party · live',
    name: 'Cardio-renal cohort study',
    org: '4 hospitals · EU + US + CH',
    metric: '1.6M records',
    sub: 'multi-sig DstackApp · DP-aggregate out',
    quote:
      'Each hospital seals their dataset; KMS only unlocks for the approved compose. Out the other side: a signed manifest that binds code, datasets, and model checksum.',
  },
  {
    n: '03',
    domain: 'multi-party · live',
    name: 'Cross-bank fraud signals',
    org: '6 banks · global',
    metric: '78M tx records',
    sub: 'k-of-n quorum · sign-rpc manifest',
    quote:
      "Joint AML model trained without any bank seeing another bank's ledger. Hand the regulator the manifest, not the model file.",
  },
]

export function PrivateTrainingProof() {
  return (
    <section className="overflow-hidden border-border border-y bg-background py-12 md:py-16">
      <div className="container max-w-7xl">
        <div className="mb-10 grid gap-6 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-start">
          <div>
            <p className="exa-kicker mb-3">in production today</p>
            <h2 className="exa-section-title max-w-2xl text-foreground">
              Sealed training, in production.
            </h2>
          </div>
          <p className="max-w-xl text-muted-foreground text-[15px] leading-7 lg:pt-8">
            Recipe-bound fine-tunes that ship a sealed model. Cross-silo
            training where the manifest, not the model file, is the regulator
            artifact.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {CASES.map((c) => (
            <article
              key={c.n}
              className="flex flex-col border border-border bg-[#fbfcf8] p-6 shadow-none transition hover:bg-card"
            >
              <div className="flex items-center justify-between border-b border-border/70 pb-3">
                <span className="font-display text-[28px] leading-none text-foreground">
                  {c.n}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-phala-blue-500">
                  {c.domain}
                </span>
              </div>

              <h3 className="mt-4 font-display text-[22px] font-medium leading-tight text-foreground md:text-[26px]">
                {c.name}
              </h3>
              <p className="mt-1 font-mono text-[12px] text-muted-foreground">
                {c.org}
              </p>

              <p className="mt-6 text-[14px] leading-7 text-muted-foreground">
                “{c.quote}”
              </p>

              <div className="mt-auto pt-6">
                <div className="border-t border-border/70 pt-4">
                  <p className="font-display text-[24px] leading-none text-foreground">
                    {c.metric}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-amber-700">
                    {c.sub}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Compliance strip */}
        <div className="mt-8 grid gap-3 border border-border bg-card p-5 text-[13px] sm:grid-cols-2 md:grid-cols-4">
          {[
            { k: 'HIPAA-grade', v: 'patient data sealed' },
            { k: 'GDPR / UK GDPR', v: 'data residency preserved' },
            { k: 'PCI / FFIEC', v: 'cross-bank joins gated' },
            { k: 'SOC 2 Type II', v: 'attested run history' },
          ].map((row) => (
            <div
              key={row.k}
              className="border-l border-border/70 pl-3 first:border-l-0 first:pl-0"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-foreground">
                {row.k}
              </p>
              <p className="mt-1 text-muted-foreground">{row.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
