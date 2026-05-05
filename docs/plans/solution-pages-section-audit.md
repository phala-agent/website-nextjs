# Solution-pages section audit — what's still templated, what to build instead

Audit done 2026-05-04. Five solution pages compared section-by-section against five
polished references (`/`, `/confidential-vm`, `/confidential-ai-models`, `/dstack`,
`/gpu-tee`). Screenshots: `/tmp/redesign-survey/audit/refs/*` and
`/tmp/redesign-survey/audit/sols/*`.

## The pattern

Every solution page follows the same skeleton below the hero:

```
hero → signature block (page-specific) → architecture pipeline (5 numbered icon
cells) → CodeTabPanel (3 tabs) → MetricCallout (3 stats + sparklines) →
UseCaseGrid (3 cards w/ identical mini-schematic) → TrustPanel (black band, 4 row
items) → HowItWorksSection (interactive dstack flow) → ComplianceStrip → FaqList
→ FinalCta
```

The signature block (models catalog, training jobs, recipe table, agent gallery,
consortium directory) is the only thing visually unique on each page. Everything
after it is the same six components in the same order — only text changes.

The references prove this is wrong. CVM has a black "WHAT IS TEE?" editorial
band with overlaid hardware lockups, then a "Phala Cloud" managed product mock,
then a worldwide map + node table, then a terminal recording, then a 6+1 mosaic
of capability tiles. Models has named frontier model cards, a per-page
architecture diagram, and a verifier-style trust card. dstack has comparison
tables everywhere. GPU has a real SKU pricing matrix and a perf bar chart.
Landing has irregular case-study cards with different sized bento-style images.
None of them share a templated skeleton.

## The 5 templated sections, ranked by how off-brand they feel

| Rank | Section | Why it's off-brand |
|------|---------|--------------------|
| 1 | **Architecture pipeline** (5 numbered cells with abstract glyph + 3-line copy) | Identical layout, identical icons-in-square-frame, on every page. The reference equivalent (CVM "What is TEE?", Models "AI calls carry more than prompt", dstack "Why Dstack" 5-tile mosaic) all look completely different from each other. |
| 2 | **UseCaseGrid** (3 cards, each with the same cyan/purple/orange mini-schematic of two boxes → dark center → two boxes) | The schematic literally repeats across all 5 pages. Landing's "Real-World Success Stories" uses irregular bento case-study tiles with photography/abstract imagery. CVM uses 6+1 capability mosaic with a featured "Phala Cloud" product card. |
| 3 | **MetricCallout** (3 stacked stat cards w/ tiny sparkline) | Same shape on every page. Landing "Proven at Scale" uses a more interesting layout — three top stats over progress bars + a real bar-chart panel + a node table. Solution pages flatten this to a single right-rail of identical stat tiles. |
| 4 | **CodeTabPanel** (3-tab dark code window) | Identical chrome on every page. Reference equivalents (CVM "Vibe-code a CVM" terminal recording with two-pane Claude/yaml; Models "Same SDK, change endpoint" diagram + small inline CLI) are bespoke per-page product surfaces. |
| 5 | **TrustPanel** (black band, label/tagline rows) | The black band's job (visual rhythm break) is wasted on a four-row text list. CVM's black band is the editorial "What is TEE?" with chip-stack lockups and orange/lime word highlights — a completely different idiom. |

## Page-by-page punch list

For each page: the **3 sections that feel most templated**, the closest
**reference idiom** to aspire to, and a concrete **bespoke replacement brief**.

---

### 1. `/solutions/private-ai-inference`

**Page-specific signature** (keep): Frontier-models catalog. Already strong;
extends the Models page idiom.

**Worst section #1 — architecture pipeline**
("From request to receipt, every hop is attested" — 5 numbered icon cells)
- Closest ref: **CVM "What is TEE?"** black band (editorial sentence with
  highlighted phrases + chip-stack illustration + 3 numbered columns).
- Replacement: **"Two-hop RA-TLS. One Sign-RPC receipt." black band.** Big
  editorial sentence: "Every prompt makes _two_ TLS handshakes inside _two_ TDX
  quotes — and returns one signed `x-phala-receipt`." with `Two-hop`,
  `TDX quotes`, `Sign-RPC` highlighted in lime/orange like CVM. Right side: a
  visual lockup of a stylized "envelope → TDX die → H100 die → sealed receipt"
  diagram (not generic icons). Below: 3 numbered columns with the actual
  forensics — `client → gateway`, `gateway → model`, `model → response` —
  showing the X.509 cert content per hop in code-mono.

**Worst section #2 — CodeTabPanel** ("Same SDK. Same endpoints.")
- Closest ref: **Models "Same SDK, Change Endpoint, Verify E2EE."** — a real
  product mock of `redpill.ai` gateway showing third-party-API vs Private-LLM
  toggle next to a small CLI.
- Replacement: **Toggleable endpoint comparator.** Left side: live-ish UI
  panel mocking the OpenAI SDK call site, with a toggle "OpenAI ↔ api.redpill.ai".
  Toggling the comparator highlights the one-line diff (`base_url=`) and
  surfaces a `x-phala-receipt-sig` row that appears only on the redpill side.
  Right side: small terminal showing `redpill verify <receipt>` succeeding.
  No generic 3-tab code panel.

**Worst section #3 — UseCaseGrid** ("Drop-in confidential serving for the
workloads that need it most." — 3 cards w/ identical schematic)
- Closest ref: **Landing "Real-World Success Stories"** (4 irregular case-study
  cards with photography/imagery).
- Replacement: **Live OpenRouter routing wall.** Real screenshot crop of the
  OpenRouter "Phala provider" tier (already mentioned in the metric callout
  above), then 3 customer logos as cards with a one-paragraph quote and a
  per-customer metric ("OODA AI · 12M confidential tokens/day", "NEAR AI · 100%
  receipts verified", "OpenRouter enterprise tier"). Photographic or
  product-screenshot imagery, not abstract schematics.

---

### 2. `/solutions/confidential-training`

**Page-specific signature** (keep, but expand): "Six pre-built training jobs"
catalog (currently 6 rows in a comparison table — already a dstack-style
comparison-table idiom; good).

**Worst section #1 — architecture pipeline**
("Five mechanisms turn a training run into a regulator artifact." — 5 numbered
icon cells)
- Closest ref: **dstack "Why Dstack"** (5 large tiles, each tile is its own
  bespoke composition: comparison table, terminal mock, schematic, etc.) +
  **GPU "H100 vs H200 vs B300"** for the perf-bar idiom.
- Replacement: **Vertical 6-hour training timeline.** Single tall tile
  occupying the section. Left gutter: vertical timeline with 5 named phases
  (`00:00 multi-owner sealing` → `00:12 KMS quote-gated unwrap` →
  `00:18 training start` → `04:52 mid-run attestation` → `06:00 manifest
  signing`). Each phase is a card with the actual log line and the named
  on-chain artifact it produces. Right gutter: a real loss curve over the run
  with attestation checkpoints overlaid as lime tick marks. This is the
  thing a training buyer wants to see, not 5 icon squares.

**Worst section #2 — TrustPanel** (black band, "The Training Manifest is the
regulatory artifact.")
- Closest ref: **CVM black band** (heavy editorial typography with hardware
  lockups) + **dstack "Inspectable proof graph"** (the second tile in Why Dstack).
- Replacement: **Manifest viewer mock.** Black band, but the right side is a
  realistic mock of the actual `training-manifest.json` with collapsible
  sections (`dataset_hashes[]`, `code_compose_hash`, `hyperparams`,
  `model_checksum`, `tdx_root`, `dstack_app_sol`). Lime hash strings on a
  dark background. The left side stays text but is one editorial sentence with
  highlighted phrases ("Hand a regulator the **manifest**, not the
  **model file**.") — CVM-style.

**Worst section #3 — UseCaseGrid** ("Multi-party training where one breach
used to mean every breach.")
- Closest ref: **dstack "Confidential computing for AI" instance table** in
  the "Why Dstack" section (a real-feeling resource table).
- Replacement: **Cross-silo cohort table.** Same idiom as the
  `/solutions/private-ai-data` consortium table, but for training:
  cohort name | participating orgs | rows trained on | jurisdiction badges |
  status (Live / Forming). 5 rows of real cohorts (2 banks, 3 hospitals, etc).
  Replaces the abstract three-card schematic with a directory that scans like
  a deal pipeline.

---

### 3. `/solutions/fine-tuned-models`

**Page-specific signature** (keep): "Pick a recipe, change the dataset"
6-row recipe table. Already great — is the GPU-pricing-table idiom for
fine-tuning.

**Worst section #1 — architecture pipeline**
("Sealing weights to a recipe, not a server." — 5 numbered icon cells)
- Closest ref: **dstack "Why Dstack"** 5-tile bespoke mosaic.
- Replacement: **"The compose-hash IS the recipe." compose viewer.** A
  mocked-up `docker-compose.yml` panel (lime keys, white values) on the left
  showing the recipe. To the right, a 4-row hash-derivation chain:
  `compose.yml` → `compose_hash` → `kms_root_pubkey + app_id` → `wrap_key`. As
  the user hovers/scrolls, a single value in the compose changes color (e.g.
  the dataset url) and the resulting hash changes — making it visceral that
  the recipe binds to the hash. Below, 3 short narrow columns: `attestation
  re-derive`, `KMS quote-gate`, `on-chain revoke`. Less than 5 cells, more
  weight on the hash chain.

**Worst section #2 — CodeTabPanel** ("Reproducible build → register → seal.")
- Closest ref: **Landing "Built for private AI work"** (the multi-pane
  product mock with iTerm-style terminal recording on the right and a
  numbered Easy/Open/Private rail on the left).
- Replacement: **3-pane "fork → register → seal" flow.** Three small panels
  side-by-side, each is a real product surface: (1) a `git diff` style view
  showing the dataset url change in the compose, (2) a terminal showing
  `phala recipes register` returning the new compose-hash and on-chain tx,
  (3) the same recipe table from the section above with the new fork
  appearing as a row with status `sealed`. No tabs, no monolithic code window.

**Worst section #3 — MetricCallout** ("Stolen weights are useless. The
compose-hash is the contract.")
- Closest ref: **Landing "Proven at Scale"** (3 stats over progress bars +
  a live OpenRouter bar-chart panel).
- Replacement: **BYOVE attack panel.** Two-column. Left: editorial — "Stolen
  weights are useless" + a single hero stat: `0 successful BYOVE attacks · ∞
  KMS unwrap denials`. Right: a real-feeling timeline of attempted operator
  forks, each row showing `compose_hash`, `kms_response: denied`, `time-to-revoke`.
  Five rows of attempted attacks. Demonstrates the model in motion, not a
  static stat.

---

### 4. `/solutions/ai-agents`

**Page-specific signature** (keep): "Six compose-hashes you can fork today"
agent gallery. Already great.

**Worst section #1 — architecture pipeline**
("Permission is identity. Identity is the compose-hash." — 5 numbered icon
cells)
- Closest ref: **CVM black band** + **Landing "Built for private AI work"**
  multi-state product UI.
- Replacement: **Agent permission-derivation viewer.** Editorial section
  title with "Permission" and "compose-hash" highlighted in lime/orange.
  Below: a single big tile that mocks an agent's permission card —
  `agent: support-bot-v3.2` → tools list (`gmail.read`, `crm.write`,
  `stripe.read`) with each tool tagged by which compose-hash hash byte
  authorizes it. To the right: a lime "scope graph" showing how
  `compose_hash` derives `app_id` derives `wrap_key` derives `oauth_token`.
  When the user hovers a tool, the matching scope segment lights up. This is
  the agent equivalent of CVM's "verified runtime" diagram.

**Worst section #2 — UseCaseGrid** ("From email triage to payment automation,
every action is signed." — 3 cards w/ identical schematic)
- Closest ref: **dstack "Confidential computing for AI" instance table.**
- Replacement: **Live agent action log.** Single tall card looking like a
  log viewer: each row is a real-shaped Sign-RPC log entry — `agent_id`,
  `tool`, `args_hash`, `signature: 0x...`, `verified: ✓`. 12-15 rows of
  live-feeling traffic across multiple agents. Filter chips on top: `email
  triage · payment · CRM · DevOps · research`. Replaces the abstract
  3-card schematic with a real audit-trail view, which is what a
  compliance buyer wants to see.

**Worst section #3 — MetricCallout** ("Permission is identity. Identity is
the compose-hash." — same heading as section #1)
- Closest ref: **GPU "H100 vs H200 vs B300" perf bar chart** for the side
  panel idiom + landing's 3-stat-over-progress-bars block.
- Replacement: **"Sign-RPC volume in production" panel.** Real-feeling stat
  block: `Σ signed tool calls today: 412k`, `Σ KMS unwrap requests: 38k`,
  `Σ scope-violation denials: 0`. Right rail: a small bar chart of signed
  calls per hour for the last 24h (mirrors landing's OpenRouter bar chart).
  Below: a 5-row "top agents by Sign-RPC volume" leaderboard. This makes the
  number feel like a live system and removes the heading repetition with
  section #1.

---

### 5. `/solutions/private-ai-data`

**Page-specific signature** (keep): "Cross-silo cohorts running today"
consortium directory table. Already great — is the dstack-comparison-table
idiom for cohorts.

**Worst section #1 — architecture pipeline**
("Each owner seals once. KMS only unlocks for the approved compose." — 5
numbered icon cells)
- Closest ref: **dstack "Why Dstack" 5-tile mosaic** + **CVM 3-band
  "What is TEE?"** for the editorial framing.
- Replacement: **Compute-to-data sequence diagram.** Single wide tile.
  Two columns of "owner silos" on the far left (Hospital A, Hospital B,
  Bank C — with their data icons), one "analyst" column on the far right,
  and a vertical "Phala dstack" rail in the middle. Animated arrows /
  lines: data goes UP and stays inside silos; the compose-hash + signed
  approvals travel DOWN to KMS; only the aggregate result travels back to
  the analyst. Below the diagram, a thin rail showing the on-chain
  approval signatures as they occur (`hospital-A: signed @ block 19204821`).
  This is the actual product story, not 5 icon cells.

**Worst section #2 — CodeTabPanel** ("Each owner seals once. KMS only unlocks
for the approved compose.")
- Closest ref: **CVM "Vibe-code a CVM"** dual-pane terminal + generated
  compose mock.
- Replacement: **Multi-owner approval flow.** Three side-by-side terminal
  panels representing three different owners running `phala data seal --owner
  hospital-A` simultaneously, each producing their own ciphertext file.
  Below them, a fourth panel showing the multi-sig DstackApp contract on a
  block explorer with all three owner signatures attached. The thing that
  looks novel about compute-to-data is that three separate parties act
  independently and the contract glues them together — show that visually,
  don't hide it inside a 3-tab code window.

**Worst section #3 — TrustPanel** (black band, "Multi-party governance, in
code instead of email.")
- Closest ref: **CVM black band hero** (editorial typography + chip-stack
  lockup).
- Replacement: **"Email vs code" black band.** Editorial sentence:
  "Cross-silo studies used to require **NDAs**, **DPAs**, and a **central
  pipeline operator**. Now they require **one compose-hash** and
  **k-of-n signatures**." Highlighted phrases in lime/orange like CVM. Right
  side: a side-by-side mock — "Email path" (a redacted-looking PDF DPA + a
  bullet list of legal steps) vs "Code path" (a single docker-compose.yml
  + a multi-sig wallet). Visceral side-by-side replaces the 4-row label list.

---

## Cross-cutting recommendations

1. **Kill the architecture pipeline component.** It's the single biggest
   tell. The 5 cells, the numbered glyphs, the squared-icon frames — all of
   it should be deleted as a shared component. Each page's "how it works"
   section should be hand-built. References do not share a "how it works"
   component; CVM's `02 What is TEE`, Models' `02 AI calls carry more`,
   dstack's `02 Architecture guarantees`, and GPU's `02 Capacity with proof`
   are completely different compositions.

2. **Use signature-block-as-page-anchor.** The model catalog, recipe table,
   agent gallery, and consortium table are the strongest per-page assets and
   should appear higher (right under the hero) and again in another section
   variation lower down (e.g. "live cohorts" reused as the use-case section).
   Reference idiom: dstack repeats its instance table both as a "Why Dstack"
   tile and (implicitly) as the basis for its comparison table.

3. **Replace UseCaseGrid globally.** The cyan/purple/orange schematic with
   the dark center block is the second-biggest tell — it's identical on all
   5 pages and obviously a placeholder. Each page should swap it for its
   page-specific live-data idiom (a real log viewer for agents, a customer
   logo wall for inference, a cohort directory for training, etc.).

4. **Demote the HowItWorksSection.** The interactive 5-step dstack flow is
   bespoke, but it's the same component on every page and dilutes the
   page-specific architecture section. Consider making it a single shared
   page (e.g. `/dstack/walkthrough`) linked from each solution page rather
   than embedding the same widget five times.

5. **Vary the rhythm.** Every solution page is `cream → cream → cream →
   black → cream → cream → cream → black-ish → cream`. References vary
   contrast, content density, and aspect ratio. Inject a wider tile, a
   black band with a chip-stack illustration, a worldwide-network map,
   or a comparison matrix — anything that breaks the same-shape-and-size
   rhythm of consecutive `border border-border bg-card` blocks.
