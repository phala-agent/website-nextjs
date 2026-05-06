// Bespoke "How it works" for private-ai-data. A compute-to-data sequence
// diagram: 3 owner silos on the left, dstack rail in the middle, analyst on
// the right. Data goes UP (stays inside silos); compose-hash + signed
// approvals travel DOWN to KMS; only the aggregate result travels back to
// the analyst. Below: a thin chain of on-chain approval signatures.

const OWNERS = [
  { id: 'A', name: 'Hospital A', loc: 'EU-West', records: '820k EHR' },
  { id: 'B', name: 'Hospital B', loc: 'EU-North', records: '410k imaging' },
  { id: 'C', name: 'Bank C', loc: 'US-East', records: '12M txns' },
]

const SIGNATURES = [
  {
    actor: 'hospital-A',
    block: '19204821',
    ts: '14:00:01',
    kind: 'approve compose-hash 0xa1b2…',
  },
  {
    actor: 'hospital-B',
    block: '19204844',
    ts: '14:00:09',
    kind: 'approve compose-hash 0xa1b2…',
  },
  {
    actor: 'bank-C',
    block: '19204867',
    ts: '14:00:18',
    kind: 'approve compose-hash 0xa1b2…',
  },
  {
    actor: 'dstack-kms',
    block: '19204881',
    ts: '14:00:23',
    kind: 'release per-dataset wrap keys',
  },
  {
    actor: 'analysis-cvm',
    block: '19205132',
    ts: '14:08:47',
    kind: 'emit signed dp-aggregate',
  },
]

export function DataArchitecture() {
  return (
    <section className="overflow-hidden border-border border-y bg-background py-16 md:py-24">
      <div className="container max-w-7xl">
        <div className="mb-10 grid gap-8 border-border border-b pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-start">
          <div>
            <p className="exa-kicker mb-4">
              data has gravity · compute travels
            </p>
            <h2 className="exa-section-title max-w-2xl text-foreground">
              Data stays inside its silo. Only signatures travel.
            </h2>
          </div>
          <p className="max-w-xl text-muted-foreground text-base leading-7 lg:pt-12">
            Owners co-approve a single compose-hash on-chain. KMS releases per-
            dataset keys to a single Analysis CVM. Joins, embeddings, and
            aggregates happen inside the CVM. Only the contract-allowed output
            ever leaves.
          </p>
        </div>

        {/* Sequence diagram */}
        <div className="relative overflow-hidden border border-border bg-[#f7f8f3] p-5 md:p-8">
          {/* Column headers */}
          <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-6 border-b border-border pb-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-700">
              owner silos
            </p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-primary text-center">
              dstack rail
            </p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-amber-700 text-right">
              analyst
            </p>
          </div>

          {/* Three lanes */}
          <div className="relative grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] items-stretch gap-6 pt-6">
            {/* Owners column */}
            <div className="space-y-3">
              {OWNERS.map((o) => (
                <div
                  key={o.id}
                  className="border border-border bg-card p-4 shadow-none"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-700">
                      sealed · stays put
                    </p>
                    <span className="size-1.5 rounded-full bg-cyan-500 animate-[exa-status-blink_1.4s_ease-in-out_infinite]" />
                  </div>
                  <p className="mt-2 text-[14px] font-medium text-foreground">
                    {o.name}
                  </p>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {o.loc} · {o.records}
                  </p>
                  <div className="mt-2 h-px bg-cyan-500/30" />
                </div>
              ))}
              <p className="pt-1 font-mono text-[10px] text-muted-foreground">
                ↑ rows never leave home
              </p>
            </div>

            {/* dstack rail (center column) */}
            <div className="relative flex flex-col items-center">
              <div className="border border-primary/40 bg-[#090b0a] text-white p-4 w-full text-center shadow-none">
                <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                  dstack-kms
                </p>
                <p className="mt-2 text-[13px] text-white/85">
                  re-derive on quote
                </p>
              </div>
              <div className="my-3 h-12 w-px bg-primary/40 relative overflow-hidden">
                <span className="absolute inset-x-0 top-0 h-3 bg-primary animate-[exa-proof-pulse_2.4s_ease-in-out_infinite] origin-top" />
              </div>
              <div className="border border-primary/60 bg-[#090b0a] text-white p-5 w-full text-center exa-active-node shadow-none">
                <p className="font-mono text-[10px] uppercase tracking-wider text-primary">
                  Analysis CVM
                </p>
                <p className="mt-2 text-[15px] font-medium">TDX + H100</p>
                <p className="text-white/55 text-[11px]">cohort risk model</p>
                <div className="mt-3 grid grid-cols-3 gap-1">
                  {[60, 88, 64].map((v, i) => (
                    <div key={i} className="space-y-1">
                      <div className="h-1 bg-white/15 overflow-hidden">
                        <div
                          className="h-full bg-primary"
                          style={{ width: `${v}%` }}
                        />
                      </div>
                      <p className="font-mono text-[9px] text-white/55">
                        {['cpu', 'gpu', 'mem'][i]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="my-3 h-8 w-px bg-amber-500/40 relative overflow-hidden">
                <span className="absolute inset-x-0 top-0 h-3 bg-amber-500 animate-[exa-proof-pulse_2.4s_ease-in-out_infinite_1s] origin-top" />
              </div>
              <div className="border border-amber-500/40 bg-amber-500/10 p-4 w-full text-center">
                <p className="font-mono text-[10px] uppercase tracking-wider text-amber-700">
                  multi-sig · DstackApp.sol
                </p>
                <p className="mt-2 text-[13px] text-foreground">3/3 approved</p>
              </div>
            </div>

            {/* Analyst column */}
            <div className="flex flex-col items-end">
              <div className="border border-border bg-card p-4 w-full max-w-[280px] shadow-none">
                <p className="font-mono text-[10px] uppercase tracking-wider text-amber-700">
                  signed output
                </p>
                <p className="mt-2 text-[14px] font-medium text-foreground">
                  dp-aggregate · cohort risk
                </p>
                <p className="font-mono text-[11px] text-muted-foreground">
                  ε = 1.5 · receivers: analyst
                </p>
                <pre className="mt-3 font-mono text-[10px] leading-5 bg-[#070908] text-white/85 p-2 whitespace-pre-wrap">
                  {`{
  cohort_size: 1.6M,
  ARR_30d: 0.142 ± 0.011,
  sig: 0x9c1a…f7e2 ✓
}`}
                </pre>
              </div>
              <p className="mt-3 font-mono text-[10px] text-muted-foreground">
                ← signed aggregate only
              </p>
            </div>
          </div>

          {/* Connecting strands (decorative) */}
          <svg
            aria-hidden
            viewBox="0 0 600 240"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-5 inset-y-32 h-[calc(100%-12rem)] w-[calc(100%-2.5rem)] hidden md:block"
          >
            {/* Left curves: owners → kms */}
            <path
              d="M 100 30 C 200 30, 240 60, 290 60"
              stroke="rgba(34,211,238,0.55)"
              strokeWidth="1.2"
              fill="none"
              strokeDasharray="2.5 2.5"
            />
            <path
              d="M 100 100 C 200 100, 240 60, 290 60"
              stroke="rgba(34,211,238,0.55)"
              strokeWidth="1.2"
              fill="none"
              strokeDasharray="2.5 2.5"
            />
            <path
              d="M 100 170 C 200 170, 240 60, 290 60"
              stroke="rgba(34,211,238,0.55)"
              strokeWidth="1.2"
              fill="none"
              strokeDasharray="2.5 2.5"
            />
            {/* Right curve: cvm → analyst */}
            <path
              d="M 320 130 C 420 130, 460 60, 540 60"
              stroke="rgba(245,158,11,0.7)"
              strokeWidth="1.4"
              fill="none"
            />
          </svg>
        </div>

        {/* On-chain signature chain */}
        <div className="mt-10">
          <p className="exa-kicker mb-4">
            on-chain signature chain · same compose-hash
          </p>
          <div className="overflow-x-auto border border-border">
            <div className="grid grid-cols-[110px_minmax(180px,1fr)_120px_minmax(0,2fr)] items-stretch border-b border-border bg-muted/30">
              {['block', 'actor', 'time', 'event'].map((h) => (
                <div
                  key={h}
                  className="border-l border-border first:border-l-0 px-4 py-2.5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {h}
                  </p>
                </div>
              ))}
            </div>
            {SIGNATURES.map((s, i) => (
              <div
                key={s.block}
                className={`grid grid-cols-[110px_minmax(180px,1fr)_120px_minmax(0,2fr)] items-stretch ${i < SIGNATURES.length - 1 ? 'border-b border-border' : ''}`}
              >
                <div className="border-l border-border first:border-l-0 px-4 py-3 font-mono text-[12px] text-amber-700">
                  #{s.block}
                </div>
                <div className="border-l border-border px-4 py-3 font-mono text-[12px] text-foreground">
                  {s.actor}
                </div>
                <div className="border-l border-border px-4 py-3 font-mono text-[12px] text-muted-foreground">
                  {s.ts}
                </div>
                <div className="border-l border-border px-4 py-3 text-[13px] text-foreground/85">
                  {s.kind}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
