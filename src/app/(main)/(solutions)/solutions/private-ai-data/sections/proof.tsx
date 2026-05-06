// Bespoke proof section for private-ai-data. Three live consortia rendered
// as numbered case-study cards with a cohort summary, a metric bar, and a
// short quote — all in the same Exa cream/foreground tokens as the rest of
// the page (mono kickers, ABCArizonaFlare display, sharp borders).

const CASES = [
  {
    n: '01',
    domain: 'healthcare · live',
    name: 'Cardio-renal cohort',
    org: '4 hospitals · EU + US + CH',
    metric: '1.6M records',
    sub: 'zero rows leave silos · DP-aggregate out',
    quote:
      'Multi-jurisdiction cohort study with on-chain co-approval. The aggregate is signed; the rows are not.',
  },
  {
    n: '02',
    domain: 'financial · live',
    name: 'Cross-bank fraud signals',
    org: '6 banks · US + UK + SG + DE',
    metric: '78M transactions',
    sub: 'k-of-n quorum · Sign-RPC envelope',
    quote:
      'Joint AML model trained without any bank seeing another bank’s ledger. The model file IS the receipt.',
  },
  {
    n: '03',
    domain: 'B2B · forming',
    name: 'Supply-chain risk benchmark',
    org: '8 vendors · US + EU + APAC',
    metric: '12M records',
    sub: 'output type bound to compose-hash',
    quote:
      'Federated benchmark whose output type is locked to the registered compose. No back-channel exfiltration.',
  },
]

export function DataProof() {
  return (
    <section className="overflow-hidden border-border border-y bg-background py-16 md:py-24">
      <div className="container max-w-7xl">
        <div className="mb-12 grid gap-8 border-border border-b pb-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-center">
          <div>
            <p className="exa-kicker mb-4">
              in production today · 3 live consortia
            </p>
            <h2 className="exa-section-title max-w-2xl text-foreground">
              Compute-to-data, in production.
            </h2>
          </div>
          <p className="max-w-xl text-muted-foreground text-base leading-7 lg:pt-10">
            Cohorts where one breach used to mean everyone’s breach. Now: sealed
            at source, approved on-chain, signed aggregate out.
          </p>
        </div>

        {/* Three numbered case cards, sharp panels with the cream paper idiom */}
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
                <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-700">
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
                  <p className="font-display text-[26px] leading-none text-foreground">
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

        {/* Compliance / commitment strip */}
        <div className="mt-10 grid gap-3 border border-border bg-card p-5 text-[13px] sm:grid-cols-2 md:grid-cols-4">
          {[
            { k: 'HIPAA-grade', v: 'sealed clinical cohorts' },
            { k: 'GDPR / UK GDPR', v: 'data residency preserved' },
            { k: 'PCI / FFIEC', v: 'cross-bank joins on-chain gated' },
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
