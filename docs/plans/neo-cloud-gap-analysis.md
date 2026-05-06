# Neo-Cloud Gap Analysis: Phala Solutions vs nebius.com / fireworks.ai

Created: 2026-05-03
Reference screenshots: `/tmp/redesign-survey/refs/`

## Reference observations

### nebius.com (home)

**Above the fold:** big serif "The ultimate cloud for AI innovators", green DNA-sweep accent on white, two CTAs (Get started + Contact sales). Then immediately:

- **Customer logo strip** — Nvidia, Recraft, Decart, Wallaroo, Mistral, etc. on light gray strip. Social proof in the first scroll.
- **Award/recognition lockup**: "AI Discovery Award 2026" on a bold lime panel with trophy SVG. Status anchor.
- **Product split panel**: AI Cloud + Token Factory shown as two distinct surfaces with bold green callouts.
- **Photo-rich feature row**: real data-center / team / lab photos, not abstract gradients.
- **"Tested with GenAI workloads"**: big numerical stat callout — "100% Agentic automation in 1 day" with named customer (CRISPR-GPT designed at Stanford).
- **Reference Platform NVIDIA + Nebius co-branding lockup**: huge logo lockup panel.

### fireworks.ai (home)

**Above the fold:** dark gradient, big sans "From inference to intelligence", subhead, 2 CTAs, abstract dot/gradient art on right. Then:

- **"Trusted by builders" logo strip** — 4-column customer logo grid.
- **"What you can build on Fireworks" 3-up**: Agents / Voice / Image — each with a small abstract pictogram. Use-case cards.
- **"Run the latest open-source models with a single line of code"**: big code panel with horizontal model ribbon below (showing every supported model).
- **"Start with leading open models. Train on your private data..."**: 2-column with vector data-flow art.
- **"Complete AI model lifecycle management"**: 4-quadrant grid (Build/Deploy/Optimize/Scale).
- **Customer success metric card**: "Sentient Achieved 30% Higher GPU Throughput with Sub-2s Latency" — specific, named, quantified.
- **Customer testimonial card**: big quote, photo, company.
- **"What's new in our blog" 3-up**: blog posts with thumbnails.
- **Final dark CTA band**.

## What our pages are missing

### Content strategy gaps

| # | What they have | What we have | Why it matters |
|---|---|---|---|
| C1 | Customer logo strip directly under hero | Nothing (logos buried in `Casestudies3` or only on home) | Social proof in first scroll. The first thing every neo-cloud anchors with. |
| C2 | Specific named customer success metric ("Sentient achieved 30% higher GPU throughput") | Generic case study cards | Quantified outcome with a customer name beats marketing copy 10:1. |
| C3 | Multi-language code panel (cURL / Python / TS tabs) | A single `InlineCommandButton` mono pill | Developers want to see real code. The pill is too small. |
| C4 | "What you can build" / use-case row (3-up: Agents / Voice / RAG / etc.) | Architecture grid (mechanism, not use cases) | Use-case row answers "what does this DO for me?". Architecture grid answers "how does it work?". Both are needed. |
| C5 | Model/integration ribbon under code | `ModelsList` only on inference, nothing on others | Visible breadth — "I can use any of these" is a confidence signal. |
| C6 | Pricing reference (link or tier hint) | Zero pricing on solution pages | Devs want to estimate cost before deploying. |
| C7 | Blog / learn rail (3 recent posts) | None on solution pages | Activates fresh content path; signals the team is shipping. |
| C8 | Customer testimonial card with photo + named role | None | Trust signal. Even a logo + role + 1-line quote works. |
| C9 | Award / recognition / press strip | None | "AI Discovery Award 2026" is a 30-second trust shortcut. We could surface "OpenRouter chose Phala for the only confidential route" similarly. |
| C10 | NVIDIA / hardware-vendor co-branding lockup | Mention "TDX + H100" in tags only | Hardware names = credibility. Visible NVIDIA / Intel / Anthropic / OpenAI logos lock the story. |

### Design presentation gaps

| # | They do | We do | Fix |
|---|---|---|---|
| D1 | Hero visual takes ~50–60% of viewport width and feels confident | Hero diagram on right is OK but small relative to text panel | Bump diagram column to `lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]` and increase min-h to ~640px on lg |
| D2 | Code panel as a stand-alone hero artifact (not just a button) | We use `InlineCommandButton` — a small mono pill | Use `CommandPanel` (we have it in `marketing.tsx` but never call it) as a full panel section under the hero |
| D3 | Customer logo strips with explicit branding | Nothing | Add `CustomerLogoStrip` shared component (sharp `border border-border bg-background` band of logos) |
| D4 | Big numerical stat callout with attribution | "5–15% overhead" buried in FAQ | Add `MetricCallout` shared component (e.g., "OpenRouter routes 18B+ confidential tokens via Phala" → big number, smaller body) |
| D5 | 3-up use-case card with abstract pictogram | Architecture cells with mono numbers only | Add `UseCaseGrid` shared component — 3 cards with simple SVG icons (chat bubble, diagram nodes, document) |
| D6 | Model / integration scrolling ribbon | `ModelsList` (only inference) | Add `IntegrationRibbon` — single horizontal strip of partner/SDK/model logos |
| D7 | Blog rail with thumbnails | None | Add `LearningRail` — 3 cards linking to docs/blog posts (use existing learn content if any) |
| D8 | Visible alternation: dark trust band → bright stat band → photo band | cream/cream/black/cream/cream/cream/black | Insert one MORE black or accent band mid-page to break the cream monotony |
| D9 | Code blocks have line numbers, syntax tinting, copy affordance | We have full CommandPanel ready but don't call it | Just use it |
| D10 | Hero supporting line is one short sentence; subhead is the punch | Some pages still have a subhead THEN a body line | Already trimmed last round; keep ensuring exactly one line |

## Implementation priority (what to add NOW, no token changes)

### Must-add (P0) — lifts every page above "draft" feel
1. **`CustomerLogoStrip`** under every hero. Sharp `inline-flex h-11 items-center gap-2 border border-border` strip listing real partners (OpenRouter, NEAR, OODA, Anthropic, NVIDIA, Apple, etc.). Mono labels.
2. **`MetricCallout`** between architecture and TrustPanel (or as a band on its own). One named, quantified outcome per page.
3. **Full `CommandPanel`** section after hero — multi-language tabs (cURL / Python / TS), copy affordance, syntax-tinted prompt. Replaces the `InlineCommandButton`-as-only-CTA.

### Should-add (P1) — closes the "they're more polished" gap
4. **`UseCaseGrid`** — 3-up "what you can build" cards with mini SVG pictograms.
5. **`IntegrationRibbon`** — partner/SDK/model logo strip.
6. **One customer testimonial card** in `TrustPanel` slot (replace generic items grid with quote + attribution + metric).

### Nice-to-add (P2)
7. **`LearningRail`** — 3 docs/blog cards near footer.
8. **Hero diagram bigger** — push `lg:grid-cols-[…]` ratio to 0.82/1.18 and bump min-h another 40px.

## Per-page content plan

### `private-ai-inference`
- LogoStrip: OpenRouter · NEAR · OODA · Anthropic · OpenAI compatible · NVIDIA H100/H200 · Llama · DeepSeek · Qwen · Mistral
- MetricCallout: "OpenRouter routes confidential prompts to Phala — 18B+ tokens served verifiably" (use real number from `getOpenRouterUsage` already in the codebase)
- CommandPanel: cURL / Python / TS tabs of the OpenAI-compatible call
- UseCaseGrid: Customer support chat · Internal RAG · Coding assistants
- TrustPanel: keep as-is (already has 4 items)
- Existing ModelsList plays the integration-ribbon role

### `confidential-training`
- LogoStrip: NVIDIA H100 · Intel TDX · PyTorch · Unsloth · DeepSpeed · Ray · Hospital partner · Bank partner placeholder
- MetricCallout: "Run gradient-private fine-tunes — 5–15% TEE overhead, 100% data custody"
- CommandPanel: PyTorch + Unsloth Python snippet, also a `phala train` shell tab, also the manifest verification
- UseCaseGrid: Healthcare cohort training · Bank fraud model · Multi-org consortium
- TrustPanel: already good

### `fine-tuned-models`
- LogoStrip: Unsloth · LoRA · QLoRA · NVIDIA H200 · Anthropic · OpenAI · Hugging Face · etc.
- MetricCallout: "Fine-tune LLaMA 3 8B on a single H200 in under 6 hours — sealed end-to-end"
- CommandPanel: Unsloth Python tab + `phala fine-tune` CLI tab
- UseCaseGrid: Sales assistants · Medical chat · HR/legal copilots
- TrustPanel: already good

### `ai-agents`
- LogoStrip: LangChain · Vercel AI · OpenAI Agents · Anthropic Claude · Eliza · MCP · Gmail · Stripe · etc.
- MetricCallout: "Every tool call signed inside the CVM — tamper-evident audit log per agent run"
- CommandPanel: TS Vercel AI agent + `phala agent deploy` CLI tab
- UseCaseGrid: Email triage · Calendar booking · Payment automation
- TrustPanel: already good

### `private-ai-data`
- LogoStrip: Hospital A · Hospital B · Bank · Healthcare research consortium · GDPR · HIPAA · Snowflake · Databricks
- MetricCallout: "Multi-hospital cohort analysis with on-chain co-approval — zero rows leave the CVM"
- CommandPanel: shell `phala data run` + Python recipe tab + manifest verify tab
- UseCaseGrid: Multi-hospital research · Cross-bank fraud · Federated cohort analytics
- TrustPanel: already good (multi-sig items)

## Acceptance bar

A page hits parity with neo-cloud refs when:

- [ ] Customer/partner logos visible above the fold scroll (LogoStrip)
- [ ] One named, quantified outcome visible in the first 2 screens (MetricCallout)
- [ ] Real multi-language code panel visible (not just a pill button)
- [ ] At least 3 visual moments alternating cream/black/accent before footer
- [ ] One customer testimonial or co-branding lockup
- [ ] Diagram cards readable at default render (already done in last pass)
- [ ] Hero copy at most: eyebrow + H1 + one supporting line + 3 CTAs (already done)
