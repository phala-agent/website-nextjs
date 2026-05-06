# Sitewide DNA + Exa Refactor Delegation Plan

Created: 2026-04-30

## Goal

Use the approved landing direction as the new source of truth, then refactor the rest of the public website around two design tokens:

1. **DNA token**: AI intelligence assembled from secure hardware; the line is the chain of trust connecting hardware proofs.
2. **Exa token**: editorial product clarity: large confident type, restrained sections, off-white/black contrast, sharp grids, few colors, product artifacts as visuals.

Important correction: DNA is not a reason to place chip images everywhere. Chip imagery should only appear where hardware is the subject. Most pages should express DNA through structure, sequencing, proof rails, lineage, paired panels, and motion timing.

## Global Rules

- Page architecture must follow the V3 composition rule:
  - `page.tsx` stays thin: metadata/data plus ordered section composition only.
  - Route-local sections live next to the page, for example `hero.tsx`, `benefits.tsx`, `integrate.tsx`, `faq.tsx`, or a `sections/` folder during larger migrations.
  - Reusable visual systems live under `src/components/product/` and are imported by pages instead of being redefined inside route files.
  - Avoid 1,000+ line route files. If a section needs complex motion, move that motion into a named component with a clear product meaning.
- Replace decorative visuals with product artifacts: CLI, API request, attestation report, GPU SKU state, verifier output, model endpoint, runtime status.
- Preserve existing useful assets and re-compose them before deleting anything:
  - Lottie/motion files should explain deploy, verification, or runtime state instead of acting as decoration.
  - Product images should stay where they prove hardware/platform context.
  - Earth/network models should stay where they explain distributed infrastructure or live network coverage.
- Use DNA as a system metaphor:
  - body = secure compute cells,
  - line = proof continuity,
  - pulse = verification propagation,
  - paired strands = private execution + verifiable result.
- Use Exa-style page rhythm:
  - short headline,
  - large editorial type,
  - one oversized hero claim followed by quieter section titles capped around `clamp(30px, 2.8vw, 46px)`,
  - one strong visual per section,
  - restrained off-white/black panels,
  - thin borders and dense but readable grids,
  - no decorative card piles.
- Avoid:
  - chip images as generic decoration,
  - random floating particles,
  - page-specific gradient themes,
  - oversized nested cards,
  - CTA boxes with inconsistent borders,
  - CLI commands that wrap awkwardly.

## Shared Components To Build First

Owner: Design System Worker

Files:
- `src/components/product/marketing.tsx`
- `src/components/product/motion-art.tsx`
- new shared components under `src/components/product/`

Tasks:
- `ProofRail`: thin green rail with one moving proof pulse.
- `ArtifactPanel`: unified surface for terminal/API/JSON proof.
- `MetricRail`: animated number + bar pattern for scale/performance.
- `ProductHero`: update spacing/type/button defaults to match landing demo.
- `CTAGroup`: standard order: CLI/deploy first, dashboard/pricing second, sales third.
- `CommandPanel`: the only full-width CLI/API terminal surface; square border, black fill, mono text, copy affordance, no separate verification card unless the section is explicitly about proof.
- `InlineCommandButton`: the only compact CLI/API copy CTA; square border, mono text, visible short label, copied full command.
- `ModelCommandButton`: use `InlineCommandButton` behavior; visible short label, copied full command.

Acceptance:
- Shared components work on light and black sections.
- No component requires chip imagery.
- CLI/API buttons and panels have consistent square radius, mono font, copy behavior, and command-first hierarchy across pages.

## Landing Reference Decisions

Status: reference accepted for direction, still subject to small component polish.

The landing page now sets the direction for the rest of the refactor:

- Typography follows the Exa reference: large serif display for the main claim, clean sans for product text, mono only for commands and technical artifacts.
- Primary CTA is developer-first. CLI/API copy buttons must copy the real command even when the visible label is short.
- Product final CTAs should show one immediately useful command by default. Avoid multi-line setup blocks unless the section is a docs/tutorial surface.
- DNA is only a hero-level brand system and proof-line metaphor. Do not spread chip art through unrelated components.
- Product visuals must answer one question: what does Phala let a developer run, verify, buy, or call?
- Motion is acceptable when it explains a process: vibe-coding deploy loop, attestation/verifier state, runtime performance, network scale.
- Lottie/motion panels should respect the asset's native aspect ratio and use layout to give it space. Do not make motions fit by arbitrary zoom/crop unless the source art was designed for that crop.

## Current Implementation Focus: Confidential VM

Status: in progress.

Implementation architecture update:
- `/confidential-ai-models` already follows the target pattern: a thin route page composes route-local section files.
- `/confidential-vm` now follows that pattern: the route entry composes exported section files, while `sections/content.tsx` is only a compatibility barrel.
- `/` now follows that pattern: the route entry imports home section composition, and the large landing implementation has been split into route-local section files.
- `/art-direction-demo` is now a wrapper around the production landing content, not the source of truth.
- Follow-up cleanup should move shared font/style wrappers into common product design-system components once more pages adopt the same tokens.

Confidential VM should become the product-page template for deployable infrastructure:

- Apply landing tokens directly, not approximately:
  - local Exa crawl fonts (`ABCArizonaFlare`, `ABCDiatype`, `SuisseIntlMono`),
  - square bordered artifact surfaces,
  - off-white backgrounds with selective black technical panels,
  - small human section labels instead of all-caps eyebrows,
  - `4px` CTA radius and command-copy buttons.
- Keep the current Lottie, architecture image, hardware images, and network/earth section, but reframe them as deploy/proof/runtime artifacts.
- Main message: existing Docker workloads can run inside hardware-backed TEEs and produce verifiable execution evidence.
- Primary CTA: CLI copy (`phala deploy ...`) rather than a generic docs button. Dashboard and sales remain secondary.
- Hero visual: use only the original CVM Lottie motion as the single hero object. Terminal/proof artifacts belong in later process sections, not inside the hero.
- Hardware section: keep Intel, AMD, NVIDIA, and ARM assets, but reduce card clutter and make CPU TEE vs GPU TEE differences clear.
- DNA expression: a proof rail from container -> CVM -> attestation report, not chip decoration.
- Copy style: avoid all-caps labels like `CONFIDENTIAL VM` and `ZERO-TRUST DEPLOYMENT`; use human section labels.

### Confidential VM Content Strategy Survey

Source notes:
- Phala Cloud positioning: confidential computing for AI applications with hardware-level privacy, verifiable execution, and easy Docker deployment.
- CVM docs positioning: standard Docker Compose runs inside a secure TEE environment; a single compose file can run multiple services in one CVM.
- Secrets positioning: encrypted secrets are encrypted client-side before upload; Phala Cloud never sees plaintext, and only the CVM's TEE decrypts them at boot.
- Attestation positioning: a CVM can prove genuine TEE hardware, expected OS/runtime state, and exact application configuration/code. Verification can cover only the app, the platform, or the complete chain.
- dstack positioning: Phala Cloud is managed dstack. The product value is not just "TEE exists"; it is Docker-to-CVM deployment, remote attestation, chain-of-trust visualization, RA-HTTPS/content-addressed service access, and portable trust rooted outside a single hardware instance.

Primary audience:
- Developers and AI builders with an existing Docker workload, agent service, internal tool, API, or worker.
- Their first question is practical: "Can I run my current app privately without learning TEE infrastructure?"
- Security/platform evaluators are secondary. Their question is: "What exactly can be verified, and what assumptions remain?"

Core promise:
- Use outcome-first language, then name the mechanism.
- Keep the current hero thesis if present: `Better Security. Less complexity.`
- Use `Run Docker in a confidential VM.` as the practical explanation directly under the hero promise, not necessarily the main H1.
- Supporting promise: `Deploy existing containers into hardware-backed TEEs. Keep secrets private, and prove what ran.`
- Avoid making `TEE`, `zero trust`, or `AI coding friendly` the main headline. Those are supporting mechanics, not the user's job-to-be-done.

What Phala Cloud adds on top of raw TEE:
- Familiar deployment path: Docker Compose, ports, volumes, private registries, and multi-service apps.
- Managed confidential runtime: the user does not provision Intel TDX/dstack hardware manually.
- Secret handling: local/client-side encryption before upload, TEE-only decryption at boot.
- Verification path: dashboard/CLI/SDK access to attestation, compose hash, quote verification, and platform/app proof levels.
- Runtime operations: public HTTPS endpoints, logs, updates/redeploys, persistent volumes, power/lifecycle operations, and Terraform/SDK paths for production teams.

Recommended page narrative:
1. Hero: CVM as a familiar deploy target, not a security lecture.
   - Copy: `Better Security. Less complexity.`
   - Subcopy: `Run Docker in a confidential VM. Deploy existing containers into hardware-backed TEEs. Keep secrets private, and prove what ran.`
   - CTA: command-copy first (`phala deploy -c docker-compose.yml -n my-app`), docs second, sales third.
   - Motion: original CVM Lottie only.
2. "Why AI needs CVMs": make the product logic explicit.
   - Message: AI services need private execution; AI money/agents need verifiable results before they can move value or act autonomously.
   - Bridge: Confidential VM is the runtime layer for this AI stage: private state, sealed secrets, auditable execution.
   - Visual: small proof/money/agent flow, not a generic security card.
3. "Built for every secure hardware path": explain CPU TEE, GPU TEE, and cloud/provider choice.
   - Message: support secure hardware across CPU and GPU paths, so agents, APIs, inference workers, and GPU jobs can share one confidential runtime story.
   - Visual: hardware tiles with real supported paths. Use existing Intel/AMD/NVIDIA/ARM/provider assets where they explain support, not as decoration.
4. "Bring your Compose file": show Docker Compose as the input artifact.
   - Message: use images, ports, env vars, volumes, and multiple services.
   - Visual: compose file -> CVM frame, plus sandbox/vibe-coding deploy mockup.
5. "Secrets stay sealed": explain encrypted secrets and TEE-only boot decryption.
   - Visual: `.env` values become encrypted variables before cloud upload.
6. "Every deploy can be verified": attestation should be the proof moment.
   - Message: verify app code/config, platform/runtime, or the complete chain.
   - Visual: attestation report / compose-hash / quote check / chain-of-trust rail.
7. "Deploy where it fits": explain Phala Global Network and self-hosting paths.
   - Message: use Phala Cloud for managed global capacity, or use dstack when the team needs self-hosting on its own server/cloud path such as Google Cloud or AWS Nitro.
   - Visual: two clean paths from the same Docker artifact: `Phala Global Network` and `Self-host with dstack`.
8. "Production path": logs, endpoints, private registries, update flow, Terraform/SDK.
   - Message: this is not a toy quickstart; it can operate like cloud infrastructure.
9. "Start three ways": CLI for builders, dstack/docs/GitHub for self-hosting builders, cloud login/contact sales for managed or enterprise.

CTA system:
- Primary builder CTA: short CLI command-copy label; copied text can be the real deploy command.
- dstack CTAs: `Read dstack docs`, `View GitHub`, `Open dstack page`.
- Managed Cloud CTAs: `Log in to Phala Cloud`, `Contact sales`.
- Avoid repeated CTA clusters. Each section gets at most one primary action unless it genuinely serves different paths.

Motion and asset system:
- Do not delete key page assets. Preserve current Lottie, hardware images, architecture motion, earth/network model, and useful dashboard/product screenshots.
- Reuse `/Users/marvin/phala-cloud-monorepo` dashboard/product surfaces as source material for realistic mockups.
- Reuse the landing Claude Code terminal mockup pattern for the vibe-coding/sandbox section.
- Use terminal mockups for deployment and verification steps.
- Use the TEE architecture motion to explain how CVM works, not as decoration.
- DNA should mean chain of trust: hardware proof -> runtime proof -> app proof. Use rails, linked proof states, and attestation lineage rather than chip decoration.

Design constraints:
- All boxes, cards, surfaces, buttons, typography, and colors must stay aligned with the landing/Exa-inspired design token system.
- Use restrained off-white surfaces, square/low-radius artifact cards, occasional black technical panels, Phala green as an action/proof highlight, and human-readable section labels.
- Page should feel engineered and clean, not dashboard-cluttered or security-marketing-heavy.

Content anti-patterns to avoid:
- Generic claims like `AI coding friendly cloud` without saying what the user can deploy.
- Full-cap labels and security buzzwords as section titles.
- Duplicated CTAs directly under every subtitle.
- Terminal commands that are visually too long; show a short readable label and copy the real command.
- Hardware/provider logos without tying them to a clear product point.
- Decorative DNA/chip motifs where the section needs a concrete artifact.

## Page Group A: Core Product Pages

Owner: Product Pages Worker

Pages:
- `/confidential-vm`
- `/gpu-tee`
- `/gpu-tee/h100`
- `/gpu-tee/h200`
- `/gpu-tee/b200`
- `/confidential-ai-models`
- `/dstack`

Direction:
- These pages can use the DNA token most directly because they explain infrastructure.
- Use hardware/chip images selectively:
  - GPU pages: SKU/hardware inventory.
  - CVM: only where CPU/GPU TEE is being explained.
  - AI models: prefer endpoint/model grid over chip imagery.
  - dstack: prefer architecture/proof lineage.

Page actions:
- Confidential VM:
  - Replace generic Lottie/card stacks with deploy -> seal -> attest flow.
  - Primary visual: terminal deploy plus attestation artifact.
  - DNA expression: proof rail from container to CVM to report.
- GPU TEE:
  - Replace gallery/carousel emphasis with marketplace inventory and verification state.
  - Primary visual: GPU SKU table/card + CC mode proof panel.
  - DNA expression: capacity nodes connected by proof rail, not decorative chip background.
- GPU SKU pages:
  - Keep SKU-specific price/memory/specs.
  - Add one consistent verification panel across H100/H200/B200.
- Confidential AI Models:
  - Keep model list/cards stable.
  - Improve hero/integrate sections with OpenAI-compatible API artifact and attestation proof.
  - DNA expression: request -> private endpoint -> signed/verifiable response.
- dstack:
  - Use architecture diagram and RA-HTTPS/app key/measurement proof sequence.
  - Exa token: black technical panels, simple diagrams, few badges.

## Page Group B: Solution Pages

Owner: Solutions Worker

Pages:
- `/solutions/ai-agents`
- `/solutions/private-ai-inference`
- `/solutions/private-ai-data`
- `/solutions/confidential-training`
- `/solutions/fine-tuned-models`

Direction:
- These pages should not reuse generic solution images.
- Each solution gets one job-specific product artifact and one proof artifact.
- DNA token should appear as workflow lineage, not chips.

Page actions:
- AI Agents:
  - Visual: agent task -> tool call -> sealed runtime -> verified action.
  - CTA: deploy sandbox / read docs / talk to sales.
- Private AI Inference:
  - Visual: OpenAI-compatible request -> private LLM endpoint -> response proof.
  - Preserve model cards; fix surrounding layout only.
- Private AI Data:
  - Visual: dataset stays in boundary; model computes to data; proof leaves.
  - Avoid generic database/cloud imagery.
- Confidential Training:
  - Visual: dataset hash + training job + checkpoint lineage.
  - Metric panels: throughput, GPU count, privacy/proof status.
- Fine-Tuned Models:
  - Visual: private data -> LoRA/fine-tune job -> encrypted weights.
  - Proof artifact: lineage and dataset hash.

## Page Group C: Trust, Pricing, Contact, Startup

Owner: Business/Trust Worker

Pages:
- `/trust`
- `/pricing`
- `/contact`
- `/startup-program`

Direction:
- These pages should mostly use Exa token, not DNA visuals.
- Use black/off-white contrast, clean tables, consistent forms, and proof/compliance artifacts.

Page actions:
- Trust:
  - Use proof report/compliance document surfaces.
  - DNA token only as chain-of-custody/proof lineage.
- Pricing:
  - Use compute SKU inventory and clear plan comparison.
  - No decorative DNA/chips.
- Contact:
  - Clean sales form; add concise “what we verify” proof list.
  - No hero illustration needed.
- Startup Program:
  - Remove decorative blur/orb look.
  - Use compact benefit grid and program timeline.

## Page Group D: Content/Ecosystem Pages

Owner: Content/Ecosystem Worker

Pages:
- `/partnerships`
- `/success-stories`
- `/success-stories/[slug]`
- `/about`
- `/blog`
- `/learn`
- `/learn/[slug]`
- `/posts/[slug]`
- `/compare/[slug]`
- tag pages

Direction:
- Mostly Exa token: editorial layout, strong typography, restrained cards.
- DNA token should be subtle or absent unless the content is technical.
- Preserve real-world evidence: partner logos, case-study images, team/about media.

Page actions:
- Partnerships:
  - Replace cream/orb visual feel with clean logo grid and evidence categories.
- Success Stories:
  - Stronger editorial cards; better metadata hierarchy.
  - Add proof/result fields where real case data exists.
- About:
  - Keep people/company authenticity; align type/spacing.
- Blog/Learn/Posts:
  - Improve article grid and reading layout.
  - Avoid product art unless article-specific.
- Compare:
  - Use structured comparison tables and proof-oriented rows.

## Suggested Execution Order

1. Freeze landing demo as reference.
2. Build shared components: `ProofRail`, `ArtifactPanel`, `MetricRail`, CTA/button alignment.
3. Refactor product pages first.
4. Refactor solution pages second.
5. Refactor trust/pricing/contact/startup.
6. Refactor content/ecosystem pages.
7. Final QA pass: desktop/mobile screenshots, copy/CTA consistency, type scale, spacing, no overflow.

## Review Checklist

- Does this page use DNA because it explains proof/lineage, not because we want decoration?
- Is the primary action developer-first where appropriate?
- Is sales still available but not dominant on product/developer pages?
- Are CLI labels short while copy text remains complete?
- Are cards, buttons, borders, and type sizes aligned with the landing reference?
- Does every motion explain a process?
- Does the page still work without motion?
