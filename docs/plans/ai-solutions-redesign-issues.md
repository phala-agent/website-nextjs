# AI Solutions Pages — Redesign Issue List

Created: 2026-05-03
Survey screenshots: `/tmp/redesign-survey/` (5 solution pages + 1 reference)
Reference design: `/confidential-vm`, `/confidential-ai-models`, `/gpu-tee`, `/`

## Scope

Five solution pages live under `src/app/(main)/(solutions)/solutions/`:

1. `private-ai-inference`
2. `confidential-training` *(currently throws a runtime error — see issue T-1)*
3. `fine-tuned-models`
4. `ai-agents`
5. `private-ai-data`

The new design tokens (Exa typography, DNA proof rails, sharp `border border-border bg-card` panels, lime green accent, mono labels) are already in production on the home/CVM/models/GPU pages. The solutions pages still run on V2 components (Hero225/Hero74/Hero216/Hero219/Hero230, Feature206/282/284/22/44/64/76/245/251/280/95, Codeexample1/3/5/5-finetune, Casestudies3/1-agents, Compliance5, Cta4, Faq14, SolutionsCTA).

The cards I added (`HowItWorksSection` + per-solution flow card) are the only V3-aligned blocks on these pages today, and they look out of place sandwiched between V2 components.

## Executive Summary

| Page | Status | Severity |
|---|---|---|
| confidential-training | **Crashes on load** (Globe/WebGL in Hero216) | P0 |
| private-ai-inference | Works but visually V2 (orbiting-circles hero, gradient feature cards) | P1 |
| fine-tuned-models | Works but visually V2 (Hero74 pink/orange gradient + 3D box) | P1 |
| ai-agents | Works but visually V2 (Hero230 purple-orange agent character art) | P1 |
| private-ai-data | Works but visually V2 (Hero219 pink/orange gradient + marketing cards) | P1 |

## Global Issues (apply to all 5 pages)

### G-1. Hero pattern doesn't match
**What**: each page uses a unique decorative hero (orbiting circles, 3D boxes, character art, globe) on top of pink/orange/purple gradient backgrounds.
**Target**: `/confidential-vm`-style hero — `bg-[#f7f8f3]`, two-column grid, editorial serif headline (clamp 38–76px), supporting line, three-button CTA group (command + docs + sales), platform/integration strip, single Lottie or static product visual on the right inside `border border-border bg-[#f7f8f3]` with subtle grid.
**Action**: replace each route's existing `Hero*` import with a route-local `hero.tsx` that follows the CVM pattern.

### G-2. CTAs aren't command-first
**What**: all five pages bottom out at "Deploy on Phala" / "Talk to Sales" buttons with an arrow icon. No CLI/API copy affordance.
**Target**: `CopyCommandButton` (the `$ phala …` mono-pill from `confidential-vm/sections/shared`) as the primary CTA, "Read X docs" as secondary, "Talk to sales" as text-link tertiary.
**Standard CTA labels per page**:
- Inference: `Copy OpenAI-compatible request` · `Read inference docs` · `Talk to experts`
- Fine-tuning: `Copy fine-tune command` · `Read fine-tune docs` · `Talk to sales`
- Training: `Copy training launch` · `Read training docs` · `Talk to sales`
- Agents: `Copy agent deploy` · `Read agent docs` · `Talk to sales`
- Data: `Copy compute-to-data recipe` · `Read data docs` · `Talk to sales`

### G-3. Feature blocks use V2 marketing pattern
**What**: Feature206 (Why-it-matters), Feature282 (encryption showcase), Feature245/251 (deeper feature), Feature280/284 (use cases) all use rounded panels, decorative images, generic copy.
**Target**: editorial section pattern from `confidential-vm/sections/benefits.tsx`:
- Section title in `cvm-section-title` (clamp 30–46px)
- 2-col grid: title left, lead paragraph right
- Below: `grid gap-px border border-border bg-border` of square benefit cells
- Numbered (`font-mono text-primary`), short claim, 2-line body, optional small icon
- Black/lime trust panels for proof-heavy content; off-white for everything else
**Action**: per page, build 2–3 route-local section files (`why.tsx`, `architecture.tsx`, `code.tsx`, etc.) and retire the imported V2 features.

### G-4. Code examples should be the hero artifact
**What**: `Codeexample1/3/5/5-finetune` are tucked mid-page in styled cards; the page never makes the API call the headline visual.
**Target**: a `CommandPanel` (terminal-style, square border, black fill, mono text, copy affordance) prominently in the hero or right after it — per the design plan: "Code and proof are art assets". Real cURL / TypeScript / Python tabs with one tab visible at a time, clean prompt characters.
**Action**: extract a reusable `<CommandPanel>` to `src/components/product/` and use it on all five pages.

### G-5. Case studies / compliance / FAQ wrappers are V2
**What**: Casestudies3 and Casestudies1Agents render large image hero + side cards; Compliance5 is a colored badge grid; Faq14 uses rounded cards.
**Target**: thinner editorial bands.
- Case studies: one featured row + 2-up cells, square borders, no hero image stretch.
- Compliance: a single horizontal `inline-flex h-11 items-center gap-2 border border-border` strip of badges (matches CVM platform strip style).
- FAQ: `<dl>` style, square dividers, no card chrome.
**Action**: build `<EvidenceRow>`, `<ComplianceStrip>`, `<FaqList>` shared components, retire the V2 imports.

### G-6. Animation idiom is decorative, not explanatory
**What**: the existing motion (orbiting circles, globe, character art) doesn't explain the product mechanism.
**Target**: each hero should have ONE motion that explains the recipe-specific flow (see per-page motion ideas below). Lottie aspect ratio respected per layout. Reduced-motion fallback.

### G-7. Solution pages don't lead with the dstack mechanism
**What**: Phala-cloud-marketing copy ("zero trust", "compliance grade", "enterprise") leads. The dstack technical primitives (compose-hash, RA-TLS, dstack-kms re-derivation, on-chain DstackApp.sol, signed receipt, Sign RPC manifest) appear only inside my `HowItWorksSection` card.
**Target**: the section above the fold should already reference at least one technical primitive — e.g., the hero supporting line should include "OpenAI-compatible API · TDX + H100 · signed receipt".

### G-8. SEO content is fine but page architecture isn't V3
**What**: SEO metadata / keywords are reasonable on all 5 pages. The H1/H2 tree is okay. But the "thin route-local section" composition rule (`page.tsx` is composition only; sections live next to the page) is not followed — every page imports legacy `src/components/solutions/*` blobs.
**Target**: per-route `sections/` folders with `hero.tsx`, `why.tsx`, `architecture.tsx`, `code.tsx`, `evidence.tsx`, `faq.tsx`, `cta.tsx`. The legacy imports retire as each page is migrated.

## Per-Page Issues

### Page 1: `/solutions/private-ai-inference`

**Components in use**: `Hero225`, `Feature206`, `Feature282`, `HowItWorksSection`+`PrivateInferenceCard`, `ModelsList`, `SuccessStoriesSection`, `UnifiedInterfacePhala`, `ApiCodeExamplesPhala`, `SolutionsPhala`, `Casestudies3`, `Compliance5`, `SolutionsCTA`, `Faq14`, `Cta4`.

**P-1.1** Hero225 is OrbitingCircles of vendor logos centered on a white bg. No serif headline, no command CTA, no dstack mention. — **Replace with route-local `hero.tsx` modeled on `confidential-vm/sections/hero.tsx`**: editorial headline ("Serve LLMs without exposing prompts or weights"), supporting line ("OpenAI-compatible API. Two-hop RA-TLS. Signed receipts."), `CopyCommandButton` ($ curl https://api.redpill.ai/v1/chat/completions …), provider strip (OpenAI-compat · vLLM · TDX + H100), Lottie of `ModelApiFlow` on the right.

**P-1.2** Feature282 ("Confidential Serving / Zero-Trust Inference / OpenAI-Compatible API") is a marketing 2-col card with image and bullet list. — **Replace with route-local `architecture.tsx`**: editorial title left + lead right, then 4-cell sharp grid (Two-hop RA-TLS · Combined CPU+GPU TEE · Signed receipt · On-chain no-log compose-hash), each cell mono numbered.

**P-1.3** `UnifiedInterfacePhala`, `ApiCodeExamplesPhala`, `SolutionsPhala` are three separate marketing cards. — **Consolidate**: the API examples become a `CommandPanel` (cURL / TS / Python tabs); the "unified interface" claim becomes one line in the hero subhead; "Phala solutions" pillar grid retires.

**P-1.4** `ModelsList` works fine (it's already a clean grid from `/confidential-ai-models`) — **Keep, but render below the new `architecture.tsx`** so the user sees the API + flow first, models second.

**P-1.5** `Casestudies3` shows OODA AI / NEAR AI / OpenRouter — keep partners, retire the wrapper. **Replace with route-local `evidence.tsx`** in CVM evidence-row style.

**P-1.6** `Compliance5` is unchanged across all pages. — **One shared `ComplianceStrip` component** consumed by every solution page.

**P-1.7** `Faq14` and `Cta4` both work but use V2 chrome. — **Replace with `FaqList` + a single `FinalCta` that opens with the same `CopyCommandButton`**.

**Motion idea (hero)**: `ModelApiFlow` Lottie — encrypted prompt particle leaves client → enters gateway CVM → splits into 3 model CVMs → particle returns + signed-receipt token emerges with green proof pulse.

**SEO**: keep current keywords (private AI inference, confidential LLM API, secure AI predictions, encrypted inference, zero trust AI). Add to body: "TDX + H100", "RA-TLS", "OpenAI-compatible", "no-log compose-hash", "vLLM".

---

### Page 2: `/solutions/confidential-training` 🔥 **P0 BLOCKER**

**Components in use**: `Hero216`, `Feature206`, `Feature95Training`, `HowItWorksSection`+`PrivateTrainingCard`, `Feature251Training`, `Codeexample3`, `Compliance5`, `SolutionsCTA`, `Faq14`, `Cta4`.

**T-1** **Page crashes on load**: `TypeError: Cannot read properties of null (reading 'enable')` in `Globe.useEffect` at `src/components/magicui/globe.tsx:87`, called from `Hero216.tsx:31`. The Cobe globe initializes before WebGL context is ready (or fails when GL ctx returns null in some envs). — **Block**. Either fix the globe (null-guard `gl.enable(...)`) OR replace Hero216 with a route-local `hero.tsx` that doesn't render a globe. Recommend the latter, since we're redesigning the hero anyway.

**T-2** Hero216 design is a globe-centric "global confidential training" hero — off-target for the dstack story. — **Replace** with editorial training hero: H1 "Train on regulated data without giving it up", supporting line "Sealed datasets · TDX + H100 training CVM · signed Training Manifest", `CopyCommandButton` ($ phala train …), Lottie `SealedTrainingFlow` on right.

**T-3** Feature95Training and Feature251Training are V2 feature blocks — **Replace** with `architecture.tsx` (4-cell grid: Multi-owner sealing · Training CVM attestation · Co-approval gate · Signed manifest) and `provenance.tsx` (deep-dive on the manifest).

**T-4** `Codeexample3` ("Deploy Multi-GPU Training" code panel) — repurpose as a `CommandPanel` with PyTorch + Unsloth tabs, sealed-disk env vars, and `dstack quote` invocation.

**Motion idea (hero)**: `SealedTrainingFlow` — two encrypted dataset chips slide into a TDX+GPU CVM, training-loop dots cycle inside the boundary, signed manifest token emerges right with green pulse.

**SEO**: keep keywords (confidential AI training, private model training, safe fine-tuning, HIPAA AI training). Add: "Training Manifest", "Sign RPC", "multi-owner sealing", "compose-hash".

---

### Page 3: `/solutions/fine-tuned-models`

**Components in use**: `Hero74`, `Feature206`, `Feature245Finetune`, `HowItWorksSection`+`ModelWeightsCard`, `Codeexample5Finetune`, `Casestudies3`, `Compliance5`, `SolutionsCTA`, `Faq14`, `Cta4`.

**F-1** Hero74 is a pink/orange gradient hero with a 3D-box visual — completely off-system. **Replace** with `hero.tsx` editorial: H1 "Fine-tune on private data. Keep the weights yours.", supporting line "LoRA + Unsloth · TDX + H100 · weights sealed to your compose-hash", `CopyCommandButton` ($ phala fine-tune …), Lottie `LoRASealFlow` right.

**F-2** Feature245Finetune is a styled marketing block — **Replace** with `architecture.tsx`: 4-cell grid (Reproducible build · Recipe-bound seal · Attestation-gated re-derive · On-chain revocation).

**F-3** `Codeexample5Finetune` exists — **Repurpose** as a `CommandPanel` with Python (Unsloth) + JSON-config tabs, then a small `AttestationProofPanel` showing the resulting attested artifact.

**F-4** Casestudies3 (Medical / SaaS Sales / HR) — keep evidence, retire wrapper, use `EvidenceRow`.

**Motion idea (hero)**: `LoRASealFlow` — base model + LoRA delta enter a TDX-GPU CVM, sealing animation produces a fine-tuned model artifact with a tiny on-chain compose-hash badge. Green proof pulse.

**SEO**: keep keywords (private fine tune, customize model data, safe AI tuning, on prem fine-tuning, secure data AI). Add: "LoRA", "Unsloth", "QLoRA", "weight sealing", "BYOVE revocation".

---

### Page 4: `/solutions/ai-agents`

**Components in use**: `Hero230`, `Feature76Agents`, `HowItWorksSection`+`AIAgentsCard`, `Feature3Frameworks`, `Feature64`, `Feature22`, `Feature44`, `Casestudies1Agents`, `Feature206`, `Compliance5`, `AIAgentsFAQ`, `SolutionsCTA`.

**A-1** Hero230 features a purple/orange gradient with a 3D agent character ("ELIZA AI"-style). Off-system AND off-brand for a confidential-compute story. **Replace** with `hero.tsx` editorial: H1 "Confidential AI Agents · scopes that change requires a new build", supporting line "Mutual RA-TLS between agent CVMs · sealed credentials · signed action log", `CopyCommandButton` ($ phala agent deploy …), Lottie `AgentSandboxFlow` right.

**A-2** Feature76Agents, Feature3Frameworks, Feature64, Feature22, Feature44 — five separate V2 feature cards stacked vertically. **Consolidate** into:
- `architecture.tsx` (5-cell grid: Attested launch · Sealed credentials · Mutual RA-TLS · Compose-hash IS scope · Signed action log)
- `frameworks.tsx` (LangChain / Vercel AI / OpenAI Agents / Eliza … as a sharp `border border-border bg-card` chip strip, mono labeled)

**A-3** Casestudies1Agents (Eliza, autonomous agents, finance agents) — keep evidence, retire wrapper.

**A-4** `AIAgentsFAQ` is its own custom FAQ — fold into the shared `FaqList`.

**Motion idea (hero)**: `AgentSandboxFlow` — agent CVM gets a task, briefly handshakes with a delegate CVM (RA-TLS lock icon), calls an external tool (drawn outside the trust boundary), emits a signed action log entry. Two agent CVMs side by side with mutual-attestation pulse on the link.

**SEO**: keep keywords (private AI agents, payment AI agents, autonomous agents, TEE agents, private LangChain). Add: "mutual RA-TLS", "compose-hash scope", "Sign RPC action log", "outbound tool boundary".

---

### Page 5: `/solutions/private-ai-data`

**Components in use**: `Hero219`, `Feature206`, `Feature282`, `HowItWorksSection`+`PrivateAIDataCard`, `Codeexample5`, `Feature284`, `Feature280`, `Casestudies3`, `Codeexample1`, `Compliance5`, `Faq14`, `SolutionsCTA`, `Cta4`. Plus a `content.ts` data file.

**D-1** Hero219 is a pink/orange gradient + marketing image — **Replace** with `hero.tsx` editorial: H1 "Compute travels. Data stays.", supporting line "Sealed datasets · multi-owner approval on-chain · only the agreed aggregate leaves", `CopyCommandButton` ($ phala data run …), Lottie `ComputeToDataFlow` right.

**D-2** Feature282 reused here for "Encryption Showcase" — **Replace** with `architecture.tsx`: 5-cell grid (Sealing at source · Compute-to-data · Multi-owner co-approval · Sealed computation · Signed aggregate + revocation).

**D-3** Feature284 ("use cases") + Feature280 ("additional use cases") — two redundant marketing blocks. **Consolidate** into a single `usecases.tsx` (3-up sharp cell grid: Healthcare / Finance / Cross-org analytics, each with a brief recipe).

**D-4** `Codeexample1` + `Codeexample5` — two separate code blocks. **Consolidate** to one `CommandPanel` with shell / Python / TypeScript tabs.

**D-5** `content.ts` exists with structured copy — **Keep** as the source of truth for copy; the new sections consume from it.

**Motion idea (hero)**: `ComputeToDataFlow` — two sealed dataset blocks on the left stay put, a small "Analysis CVM" image arrives from the right, lands between them, runs briefly, and a tiny aggregate token leaves toward the analyst. Green pulse on multi-sig contract below.

**SEO**: keep keywords (private AI data processing, confidential data analytics, encrypted AI data, GDPR AI). Add: "compute-to-data", "DstackApp multi-sig", "sealed aggregate", "owner co-approval".

---

## Reusable V3 Components Needed (build before page work)

| Component | Used by | Notes |
|---|---|---|
| `CommandPanel` | all 5 hero + code sections | Black panel, square border, mono, copy affordance, language tabs (cURL / TS / Python / shell) |
| `CopyCommandButton` | already exists in cvm/sections/shared.tsx | Hoist to `src/components/product/` and reuse |
| `EvidenceRow` | inference, fine-tune, agents, data | Replaces Casestudies3 + Casestudies1Agents |
| `ComplianceStrip` | all 5 | Replaces Compliance5 |
| `FaqList` | all 5 | Replaces Faq14 + AIAgentsFAQ |
| `FinalCta` | all 5 | Replaces Cta4, leads with CopyCommandButton |
| `ArchitectureCellGrid` | all 5 | The `grid gap-px border border-border bg-border` pattern from CVM benefits |
| `LottieMotion` wrapper | all 5 hero | Aspect-ratio + reduced-motion handling |

Lottie assets to source/build (one each, ~6–8 sec loop):
- `ModelApiFlow` — for inference
- `LoRASealFlow` — for fine-tuning
- `SealedTrainingFlow` — for training
- `AgentSandboxFlow` — for agents
- `ComputeToDataFlow` — for data

If Lottie production is a blocker, each can ship in iteration 1 with a static `ArchitectureDiagram` SVG and upgrade to Lottie in iteration 2.

## Recommended Redesign Order

1. **`/solutions/confidential-training`** — P0, must fix the crash. Even a minimal hero replacement (route-local `hero.tsx` that doesn't import Hero216/Globe) unblocks the page. Do this first to get back to a 5-of-5 working state.
2. **`/solutions/private-ai-inference`** — highest-traffic, most-mentioned solution. Treat as the template page; the components built here (CommandPanel, ArchitectureCellGrid, EvidenceRow, etc.) are reused by the others.
3. **`/solutions/fine-tuned-models`** — close cousin of inference; reuse most components.
4. **`/solutions/ai-agents`** — uses more bespoke components (Frameworks chip strip), slightly more work.
5. **`/solutions/private-ai-data`** — content.ts already exists, so once shared components are built this is mostly composition.

Build the shared `src/components/product/*` components alongside #2 (inference), then #3–#5 are mostly composition.

## Acceptance Criteria (per page)

A page is "done" when:

- [ ] Loads without runtime errors (console clean, including React Flow warnings on the inline cards)
- [ ] Hero matches `/confidential-vm` rhythm: serif H1, supporting line, command CTA, single Lottie/static product visual, optional integration strip
- [ ] No rounded panels (`rounded-2xl`/`rounded-xl`); panels are sharp `border border-border bg-card` (or `bg-[#f7f8f3]` / `bg-[#090b0a]` for trust panels)
- [ ] Primary CTA copies an actual CLI/API command via `CopyCommandButton`
- [ ] At least one section explains the dstack mechanism with technical primitives (compose-hash, RA-TLS, KMS, signed receipt/manifest, on-chain revocation)
- [ ] One motion explaining the recipe (Lottie or static `ArchitectureDiagram` v1)
- [ ] Existing `HowItWorksSection` + per-solution flow card sits visually inside the page rhythm, not as a black box
- [ ] Visual diff vs `/confidential-vm` looks consistent: same typography, same border/shadow language, same accent usage

## Design Tokens Audit

The previous sections are about content + structure. This section is about the **actual design tokens** — type scale, color, corner radii, panel patterns, spacing — and which solution-page elements are violating them.

### Current Token Landscape

The site has three layers of "design tokens" today:

**Layer 1 — Theme CSS vars (global, already correct everywhere):**
- `src/app/theme/colors.css`: `--background`, `--foreground`, `--card`, `--border`, `--muted`, `--primary` (lime ≈ `oklch(0.8962 0.1971 123.29)` ≈ `#aabbff`-ish lime green when rendered, surfaced as `#c5ff2e` in CVM panels), base scale `--base-50…--base-1000`, brand accents `--phala-blue/purple/orange-*`. All flow into Tailwind via `@theme inline`.
- `src/app/theme/typography.css`: `--font-display: var(--font-sans)` (Montserrat). Plus the Tailwind `font-mono` default.
- These are the only **truly shared** tokens.

**Layer 2 — Per-page Exa typography scopes (duplicated, not yet shared):**
| Page | Class scope | Class names | Fonts loaded where |
|---|---|---|---|
| `/` (landing + art-direction-demo) | `<main>` element | `demo-heading`, `demo-section-title`, `demo-mono`, `demo-sans`, `demo-copy`, `demo-mono-next` (Geist Mono fallback) | `(home)/sections/content.tsx` inline `<style>` |
| `/confidential-vm` | `cvm-exa` class | `cvm-heading`, `cvm-section-title`, `cvm-kicker`, `cvm-panel`, `cvm-mono` | `confidential-vm/sections/styles.tsx` `CvmFontStyles` |
| `/confidential-ai-models` | inline `<style>` in `page.tsx` | (anonymous, applied via `font-display` etc.) | `confidential-ai-models/page.tsx` |
| `/dstack` | `dstack-*` classes | similar idiom | `dstack/sections/styles.tsx` |
| `/gpu-tee` and SKU pages | (own scope, similar) | similar | own page |

All three fonts (`ABCArizonaFlare`, `ABCDiatype`, `SuisseIntlMono`) are loaded **separately** in each page via `@font-face`. Same files, repeated declarations.

**Layer 3 — Inline class-string patterns (the de-facto component tokens, repeated by hand):**
These aren't extracted — they're hard-coded inline in section files and copied page to page.
| Pattern | Class string |
|---|---|
| Sharp surface (default) | `border border-border bg-card` |
| Sharp surface (cream) | `border border-border bg-[#f7f8f3]` |
| Sharp surface (trust panel, dark) | `border border-border bg-[#090b0a] text-white` |
| Cell-grid divider trick | `grid gap-px border border-border bg-border` (children get their own bg) |
| Button primary (CTA) | `inline-flex h-11 items-center justify-center rounded-[4px] bg-primary px-4 text-[14px] font-medium text-primary-foreground transition hover:opacity-90` |
| Button secondary | `inline-flex h-11 items-center justify-center gap-2 rounded-[4px] border border-border bg-card px-4 text-[15px] text-foreground transition hover:bg-muted` |
| Button tertiary (text) | `inline-flex h-11 items-center justify-center rounded-[4px] px-3 text-[15px] text-foreground transition hover:bg-muted` |
| Mono chip / integration tile | `inline-flex h-7 items-center gap-1.5 border border-border bg-card px-2` with `font-mono text-[10px]` body |
| Hero claim | `text-[38px] leading-[.98] sm:text-[68px] lg:text-[76px]` + `font-display`/`cvm-heading` |
| Section title | `cvm-section-title` (= `clamp(30px, 2.8vw, 46px)`, line-height 1.08) — capped to ~46px |
| Eyebrow / kicker | `cvm-kicker` (= `text-[14px] text-muted-foreground`, line-height 1.2) — sometimes uppercase mono |
| Section vertical rhythm | `py-16 md:py-24` standard; `py-32` only for hero/landing-band sections |
| Container | `container max-w-7xl` or `container max-w-[1440px]` |
| Proof accent rail | `h-px bg-primary/70 shadow-[0_0_24px_rgba(197,255,46,.8)]` |
| Subtle grid backdrop | `bg-[linear-gradient(to_right,rgba(10,12,8,.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,12,8,.06)_1px,transparent_1px)] bg-[size:34px_34px] opacity-35` |
| Lime radial accent | `bg-[radial-gradient(circle_at_50%_28%,rgba(197,255,46,.18),transparent_34%)]` |

### Token Violations on Each Solution Page

The current solution-page files violate Layer 2 (no Exa fonts) and Layer 3 (V2 patterns) almost universally. Itemized:

| Solution page section | What it uses today (violation) | What it should use (token) |
|---|---|---|
| **Inference / Hero225** | `font-display font-semibold text-3xl sm:text-5xl md:text-6xl` — V2 heading scale, no serif Exa | Hero claim 38/68/76px + `font-display`/Exa serif via shared tokens |
| **Inference / Hero225** | `OrbitingCircles` decorative SVG with arrow CTA, no command | `CopyCommandButton` mono-pill, V3 button trio |
| **Fine-tuned / Hero74** | Tailwind hex gradient `bg-gradient-to-br` and 3D box visual | `bg-[#f7f8f3]` cream surface + Lottie/static product visual |
| **Training / Hero216** | Cobe globe (crashes) + V2 heading | replace globe; cream surface + Lottie |
| **Agents / Hero230** | Purple/orange gradient + character art `<img>` | `bg-[#f7f8f3]` + `AgentSandboxFlow` motion |
| **Data / Hero219** | Pink/orange gradient + marketing `<img>` | cream surface + `ComputeToDataFlow` motion |
| **All / Feature206** | Rounded `rounded-2xl` image-card grid with image swaps | sharp `grid gap-px border border-border bg-border` cell grid + numbered mono labels |
| **All / Feature282/284/280/245/251/76/22/44/64/95** | Rounded panels, gradient cards, hero-sized H2s | `cvm-section-title` H2 + cell grid pattern |
| **All / Codeexample1/3/5/5-finetune** | Rounded card with single language, decorative chrome | sharp `<CommandPanel>` with cURL/TS/Python/shell tabs, `font-mono`, copy affordance |
| **All / Casestudies3/1Agents** | Featured-image hero card + rounded mini-cards | EvidenceRow: square borders, partner logo strip, no oversized image |
| **All / Compliance5** | Colored badge grid in styled card | `ComplianceStrip` — single horizontal `inline-flex h-11 items-center gap-2 border border-border` chip strip |
| **All / Faq14, AIAgentsFAQ** | `rounded-2xl` accordion cards | `FaqList` `<dl>` with sharp dividers and `font-mono` question numbers |
| **All / Cta4, SolutionsCTA** | Rounded gradient panel, V2 buttons | `FinalCta` sharp band, leading with `CopyCommandButton`, optional dark trust panel variant |
| **All / `HowItWorksSection` cards** | Already V3-aligned (after the prior round of fixes) | Keep as-is, but they need to sit inside V3 chrome to read consistently |

Most of the violation is the **first three rows on every page** (hero + first feature + second feature). If we fix those, the rest of the page can follow in a second pass.

### Color Application Rules (V3)

- **Backgrounds**: page bg is `bg-background` (off-white). Hero/proof bands use `bg-[#f7f8f3]` (cream). Trust/proof panels use `bg-[#090b0a]` (near-black) with white type.
- **Surfaces inside a band**: always `border border-border bg-card` (sharp; no shadow).
- **Accent**: `--primary` lime is **only** for verified/private/running states, proof rails, and primary CTA fill. Never as a decorative gradient. One panel per section may show the lime radial accent backdrop.
- **Cool blue / phala-blue**: reserved for GPU/network/compute states (e.g., GPU TEE pages). Not used decoratively on solutions.
- **Brand purple/orange**: do not use in V3 product pages. They survive only on legacy V2 pages.

### Typography Application Rules (V3)

- **Hero H1**: `font-display`/Exa serif, `text-[38px] leading-[.98] sm:text-[68px] lg:text-[76px]`, optional `text-balance`.
- **Hero supporting line**: `text-[23px] sm:text-[28px] leading-[1.16]` `text-foreground` (NOT muted).
- **Hero body**: `text-base md:text-lg leading-7 text-muted-foreground`.
- **Section title (H2)**: `cvm-section-title` (clamp 30–46px) — never larger.
- **Kicker / eyebrow**: `cvm-kicker` (`text-[14px] text-muted-foreground`, line-height 1.2). Uppercase + `font-mono` only when scoping a code section.
- **Body** under H2: `text-base md:text-lg leading-7 text-muted-foreground`, max 60ch.
- **Mono / technical labels**: `font-mono` + `text-primary` for accent labels (e.g., section number `01.`, terminal prompt). Plain `font-mono` for code, `text-foreground` for inline.
- **Buttons**: `text-[14px]` (primary CTA) or `text-[15px]` (secondary/tertiary), `font-medium`. Never `font-bold`.
- **Caption**: `text-xs md:text-sm text-muted-foreground`.

### Spacing & Layout Rules (V3)

- **Section vertical**: `py-16 md:py-24` standard. Hero: `pt-10 pb-16 md:pt-14 md:pb-24`. Landing-band: `py-32` (only when section IS the band, not sub-section).
- **Container**: `container max-w-7xl` for product pages; `max-w-[1440px]` only for full-bleed landing.
- **Section borders**: prefer `border-b border-border` between bands. No outer card chrome around the band itself.
- **Grid gutters**: `gap-px` for cell grids (the `grid gap-px border bg-border` trick); `gap-6` / `gap-8` for editorial 2-up. Never page-wide gradient transitions between sections.
- **Corner radii**: `rounded-[2px]` on panels, `rounded-[4px]` on buttons. **No** `rounded-md / rounded-lg / rounded-xl / rounded-2xl` anywhere.

### Motion Rules (V3, from `dna-visual-system.md`)

- Slow, structural, restrained. 6–8s loop. Reduced-motion fallback shows a still that still explains the concept.
- DNA body = compute cells (chips). Green strands = proof paths. Pulse = verification propagation.
- No random floating particles, no rotating orbs, no character art.
- One motion per section maximum. The hero gets one; other sections may use a static `ArchitectureDiagram`.

### Proposed Shared Token Module

Building per-solution-page `cvm-exa`-clone class scopes is duplication. Instead:

**Create `src/components/product/design-tokens.tsx`** with:
- Single `<ExaFontStyles />` component that loads `ABCArizonaFlare`, `ABCDiatype`, `SuisseIntlMono` via @font-face once. Imports the Geist Mono fallback via `next/font/google`. Sets `--exa-heading`, `--exa-body`, `--exa-ui`, `--exa-mono` CSS variables.
- An `ExaSurface` wrapper component (`<div className="exa-surface" style={typeVars}>`) that scopes the typography classes to a subtree.
- Class definitions (in the same `<style>` block):
  - `.exa-heading` = ABCArizonaFlare, weight 400, line-height 1.125, letter-spacing 0
  - `.exa-section-title` = clamp(30px, 2.8vw, 46px), line-height 1.08
  - `.exa-kicker` = text-[14px], text-muted-foreground, line-height 1.2
  - `.exa-panel` = `border 1px solid hsl(var(--border)); background: hsl(var(--background)); box-shadow: none`
  - `.exa-mono` = SuisseIntlMono / Geist mono fallback
  - `.exa-copy` = ABCDiatype, weight 400, line-height 1.4

**Migration path for existing pages:**
- Keep `cvm-exa` and `demo-*` classes for backwards compat (alias them to `.exa-*` definitions).
- New solution pages import `ExaSurface` directly. Eventually consolidate the two existing scopes.

If shared-module work is out of scope, **fallback**: scope solution pages with their own `solutions-exa` class set, copying the CVM idiom verbatim. Worse for maintainability but unblocks the redesign.

### Acceptance Criteria — Token Compliance (per page)

A solution page passes the design-token bar when:

- [ ] Loads `ABCArizonaFlare`, `ABCDiatype`, `SuisseIntlMono` (via shared `<ExaFontStyles />` or local clone)
- [ ] Hero H1 uses Exa serif via `font-display`/`exa-heading` class — visually verifiable (serif glyph)
- [ ] Section titles cap at `clamp(30px, 2.8vw, 46px)` — no hero-sized H2s mid-page
- [ ] No `rounded-md/lg/xl/2xl` anywhere; only `rounded-[2px]` panels and `rounded-[4px]` buttons
- [ ] No gradient backgrounds (`bg-gradient-*`) on panels; cream `#f7f8f3` and trust black `#090b0a` instead
- [ ] No decorative `<img>` larger than 200×200 unless it's a real product visual or partner logo
- [ ] Primary CTA is a `CopyCommandButton` (mono pill with copy affordance) carrying a real CLI/API command
- [ ] Mono labels (`font-mono`) appear at least in: section eyebrow, code panel, integration chip, terminal artifact
- [ ] At least one Phala-green proof element (rail / pulse / signed receipt color) per page; otherwise green appears only on the primary CTA fill
- [ ] Section vertical rhythm is `py-16 md:py-24` (or hero rhythm) — not `py-32` mid-page
- [ ] Page passes `bunx tsc --noEmit` and renders without console errors / React Flow warnings

## Open Questions / Out of Scope

- **Lottie sourcing**: are the 5 Lottie assets coming from a designer or are we generating SVG-first? If self-built, recommend starting with vector animation in Framer Motion / SVG `<animateMotion>` and skipping Lottie until designs are approved.
- **`/dstack` page**: not in scope for this issue list. The redesign plan in `sitewide-dna-exa-refactor-delegation.md` covers it separately.
- **Solutions index page** (`/solutions`): also out of scope — but should be redesigned in a follow-up to match the per-solution heroes.
- **Globe component**: the crash in `magicui/globe.tsx:87` will be fixed implicitly when we replace Hero216. If the Globe is used elsewhere, file a separate ticket to null-guard the `gl.enable(...)` call.
