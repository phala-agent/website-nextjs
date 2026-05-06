// Bespoke proof section for private-ai-inference. Three live partners as
// numbered case-study cards, in the same Exa cream/foreground tokens as
// the rest of the page. Compliance strip below.

const CASES = [
  {
    n: '01',
    domain: 'enterprise · live',
    name: 'OpenRouter',
    org: 'enterprise tier · drop-in',
    metric: '18B+ tokens',
    sub: 'no-log · verified routing',
    quote:
      'Drop-in OpenAI-compatible endpoint with verifiable, no-log routing. The receipt is the audit trail.',
  },
  {
    n: '02',
    domain: 'web3 · live',
    name: 'NEAR AI',
    org: 'verifiable agent inference',
    metric: '100% receipts',
    sub: 'on-chain verified · zk inference',
    quote:
      'Verifiable agent inference for autonomous, on-chain workflows. Every model call lands on-chain with proof.',
  },
  {
    n: '03',
    domain: 'public-co · live',
    name: 'OODA AI',
    org: 'NASDAQ-listed · decentralized GPUs',
    metric: '12M tokens / day',
    sub: 'TDX + H100 · hardware-attested',
    quote:
      'Decentralized GPUs with hardware attestation guarantees. No host root, no off-band access, no policy promises.',
  },
]

export function InferenceProof() {
  return (
    <section className="overflow-hidden border-border border-y bg-background py-16 md:py-24">
      <div className="container max-w-7xl">
        <div className="mb-12 grid gap-8 border-border border-b pb-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,0.55fr)] lg:items-center">
          <div>
            <p className="exa-kicker mb-4">
              in production today · 3 live partners
            </p>
            <h2 className="exa-section-title max-w-2xl text-foreground">
              Confidential inference, in production.
            </h2>
          </div>
          <p className="max-w-xl text-muted-foreground text-base leading-7 lg:pt-10">
            OpenRouter routes its enterprise tier through Phala. NEAR AI ships
            verifiable agent inference. OODA AI runs decentralized GPU TEE.
          </p>
        </div>

        {/* Three numbered case cards */}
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
            { k: 'OpenAI-compatible', v: 'drop-in /v1 surface' },
            { k: 'TDX + H100/H200/B300', v: 'CPU + GPU TEE' },
            { k: '5–15% overhead', v: 'vs bare-metal' },
            { k: 'No host root', v: 'compose-hash IS the policy' },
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
