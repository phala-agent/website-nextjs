# Website Design System Refactor Plan

Created: 2026-04-29

Scope: every public page under `src/app`, plus shared navigation, footer, CTA, card, button, layout, and media components.

Goal: make the Phala website clean, neat, focused, and consistent across all pages. The new site should present Phala as AI infrastructure first: CLI/API first for vibe coders and agent builders, dashboard second, sales CTAs still available but lower in hierarchy.

## Page Architecture Guardrail

The V3 redesign should not put finished product pages into monolithic route files.

Required structure:

- `page.tsx` is the composition layer only: metadata/data fetching, page shell, and ordered section components.
- Route-specific sections live beside the route, either as `hero.tsx`, `models-list.tsx`, `integrate.tsx`, etc. or inside a `sections/` folder during migration.
- Reusable visuals and behaviors live under `src/components/product/`, for example DNA/proof motion, product mockups, command buttons, trust-center graphs, model cards, and cloud dashboards.
- Design tokens should be shared through route wrappers or product components, not copied into each new page with different names.
- Any file over roughly 700 lines should trigger an extraction pass before more feature work continues.

Typography scale:

- Only the first hero claim should use oversized display type.
- Product-page section titles after the hero should use the Exa-style editorial scale: `clamp(30px, 2.8vw, 46px)` with roughly `1.08` line-height.
- Avoid `lg:text-6xl`, `lg:text-7xl`, or 56px+ section headings below the hero unless the section is intentionally a full-viewport editorial statement.
- Supporting copy should carry hierarchy through spacing and layout, not by making every section title hero-sized.

Motion asset layout:

- Lottie sections should adapt the page layout to the source asset ratio instead of zooming/cropping the animation to fill arbitrary boxes.
- Use the asset's native `w / h` ratio as the wrapper `aspect-ratio` whenever possible, and use `preserveAspectRatio: xMidYMid meet`.
- Avoid `scale(...)`, `slice`, and overlay cards on top of explanatory Lottie motion unless the overlay is part of the animation design.
- If a motion feels too small, change the surrounding grid, panel width, or section rhythm first; do not crop the animation.

Current V3 status:

- `/confidential-ai-models` follows the intended structure.
- `/confidential-vm` now has a thin route entry and route-local section files; `sections/content.tsx` is only a barrel export.
- `/` now has a thin route entry and route-local landing section files; `/art-direction-demo` reuses that implementation instead of owning it.
- `/dstack` now follows the same route-local section pattern: `dstack-client.tsx` is a thin wrapper, `sections/content.tsx` composes the page, and section files own hero, architecture, features, demo surfaces, audit, and final CTA.
- Next cleanup target: extract shared typography/style wrappers and repeated product primitives into `src/components/product/` as more pages adopt the same V3 tokens.

## Product Direction

Phala should be framed around three AI-first product pillars:

1. Confidential VM: deploy any Docker workload into TEE-protected compute.
2. Cloud Marketplace: rent GPU TEE capacity for confidential AI training and inference.
3. Confidential AI Models: OpenAI-compatible private model APIs with verifiable execution.

The docs support a developer-first story:

- Phala Cloud docs call the CLI the right tool for automated deployments, CI/CD, and scriptable infrastructure.
- Confidential AI docs describe OpenAI-compatible APIs, GPU TEEs, model/data privacy, and cryptographic verification.
- dstack docs describe Docker-based CVMs, attestation reports, RA-HTTPS, and portable root of trust.

The website should therefore lead with commands, APIs, proof, and deploy flows instead of only human-dashboard actions like "click here", "read docs", or "request demo".

## Copywriting Direction

The landing page should not list features in the hero. It should name the outcome category in a short, memorable way, then clarify the two value adds: private and verifiable.

Hero north star:

```text
Trust your AI

Private execution.
Verifiable results.
```

Supporting line:

```text
Run agents, models, and GPU jobs inside hardware-backed TEEs.
Keep secrets private, and prove what ran.
```

Copy principles:

- Lead with the abstraction, then prove it with concrete product objects.
- Say "private" and "verifiable" before saying "TEE".
- Use features below the fold, not in the hero headline.
- Prefer short claims over long category descriptions.
- Make commands, APIs, and proof artifacts part of the language.
- Avoid generic SaaS language like "unlock", "seamless", "enterprise-grade privacy", "secure cloud infrastructure", and "AI people can trust" unless the sentence names what becomes private or verifiable.

Page copy pattern:

1. Outcome: what changes for the builder or AI system.
2. Object: agent, model, prompt, dataset, Docker container, GPU job, or endpoint.
3. Mechanism: TEE, GPU TEE, CVM, OpenAI-compatible API, attestation.
4. Proof: signed report, measurement, verifier result, policy, or runtime status.
5. Action: command, API request, deploy, pricing, or sales.

## Reference Direction

Reference feel:

- `poolside.ai`: restrained, direct, low-noise sections, confident technical product framing.
- `novita.ai`: developer-first AI infrastructure, clear API/GPU/model access paths, visible docs and account flows.

Implementation translation for Phala:

- Keep pages visually quiet: fewer gradients, fewer decorative image blocks, fewer oversized card stacks.
- Use one strong technical visual language: code panels, terminal panels, proof panels, typed metrics, and Lottie diagrams.
- Preserve sales affordances, but do not make sales the dominant path on developer/product pages.

## Art Style Improvement

The current site has too many visual languages at once: dark gradient panels, stock-like solution images, hardware photos, product screenshots, looping videos, Lottie files, team photos, partner logos, and compliance badges. The refactor should not only replace images with Lottie. It should define a stricter product art system so every page looks like the same Phala website.

### Target style

Phala should feel like confidential AI infrastructure for builders:

- clean technical surfaces,
- quiet white or near-white backgrounds,
- sharp hierarchy,
- sparse accent color,
- product proof over decoration,
- motion that explains infrastructure,
- code/API/CLI as first-class visual material.

The look should be more like a technical operating surface than a generic Web3 or enterprise SaaS landing page.

### Visual principles

1. Product art must explain a system.
   - Good: Docker container entering TEE, encrypted prompt into model, attestation report generated, GPU cluster provisioned, agent sandbox executing tools.
   - Bad: abstract gradients, decorative clouds, generic people, decorative server racks, stock AI neural shapes.

2. Motion should show cause and effect.
   - Use Lottie for flows: deploy -> seal -> run -> attest -> scale.
   - Avoid looping motion that only adds energy without clarifying the product.
   - Every animation should have a still fallback that still explains the concept.

3. Code and proof are art assets.
   - CLI snippets, OpenAI-compatible API calls, attestation JSON, model endpoints, and GPU metrics should be treated as hero visuals.
   - Panels should be crisp, readable, and reusable, not screenshots pasted into cards.

4. Use fewer colors.
   - Base: white, near-white, black, neutral gray.
   - Primary accent: Phala green or cyan-green for verified/private/running states.
   - Secondary accent: one cool blue for GPU/network/compute states.
   - Warning/accent colors only for semantic states.
   - Avoid page-specific purple/blue gradients, heavy orange/brown palettes, and multi-hue glow backgrounds.

5. Keep art flat, precise, and modular.
   - Thin strokes.
   - Simple geometric nodes and flows.
   - No photorealistic 3D unless showing real hardware or customer evidence.
   - No decorative orbs or bokeh backgrounds.
   - No heavy drop shadows.

6. Preserve real-world proof.
   - Keep team photos, partner logos, compliance badges, case-study images, and blog covers where they serve trust or content.
   - Product pages should not depend on those assets for their primary visual identity.

### Lottie system

Create one reusable Lottie art kit instead of page-specific animations:

- `DeployFlow`: CLI command deploys Docker compose into a CVM.
- `AttestationFlow`: workload measurement becomes a signed report.
- `GpuTeeFlow`: GPU job moves through TDX/NVIDIA confidential compute.
- `ModelApiFlow`: OpenAI-compatible request reaches private model endpoint.
- `AgentSandboxFlow`: AI agent receives task, uses tools, returns output inside an isolated runtime.
- `MarketplaceFlow`: select GPU capacity, reserve, deploy, verify.

Each Lottie should share:

- 16:9 and square-safe compositions,
- the same node shape, line width, timing, and easing,
- light and dark compatible palette,
- reduced-motion still frame,
- max 6 to 8 second loop,
- no embedded raster screenshots,
- no text baked into the animation unless unavoidable.

### Product visual components

Build these reusable art surfaces:

- `CommandHeroPanel`: terminal-like command with copy affordance and short deploy result.
- `ApiRequestPanel`: cURL, TypeScript, or Python example with endpoint and response.
- `AttestationProofPanel`: compact report fields, signature status, measurement hash, verifier result.
- `GpuMetricsPanel`: GPU type, memory, TEE status, region, price, and availability.
- `MotionPanel`: Lottie wrapper with fallback and consistent sizing.
- `ArchitectureDiagram`: static vector/system diagram for complex flows where Lottie would be noisy.

These components should replace most one-off images and videos on product and solution pages.

### What to retire

Retire from product pages:

- generic hero background images,
- static images reused as decorative product proof,
- stock-like solution imagery,
- videos used only as looped explanation,
- page-specific gradient cards,
- oversized masked image carousels,
- inconsistent hardware photo treatment.

Keep with stricter usage:

- compliance badges on Trust and compliance sections,
- partner logos on Partnerships and proof sections,
- real screenshots only when documenting a product state,
- team photos on About,
- editorial images on Blog/Learn.

### Page-specific art changes

Home:

- Replace the static hero background with a `CommandHeroPanel` plus a subtle `DeployFlow` or `ModelApiFlow`.
- Replace `/home/flow.mp4` and `/home/flow-tee.mp4` with Lottie flows.
- Convert the three product pillars into consistent motion/proof panels.

Confidential VM:

- Keep existing CVM Lottie direction, but align it with the shared art kit.
- Replace large hardware-logo art blocks with compact proof/support rows.
- Use a command and attestation proof panel as primary art.

GPU TEE:

- Stop leading with banner/image carousel art.
- Use `GpuTeeFlow` and `GpuMetricsPanel` as the primary visual system.
- SKU pages can keep small GPU thumbnails, but the main visual should be capacity, verification, and deployment state.

Confidential AI Models:

- Keep chat/model Lottie but make API request and proof panels more prominent.
- Replace before/after PNGs with `ModelApiFlow` and `AttestationProofPanel`.

dstack:

- Replace dashboard step screenshots with `DeployFlow`, `AttestationFlow`, and `ArchitectureDiagram`.
- Make RA-HTTPS, app key, measurement, and signed report visible as product art.

Solutions:

- Replace category image sets with recipe-specific panels.
- Each solution should show one command/API panel, one motion diagram, and one proof/customer evidence block.

## Global Findings

### 1. CTA hierarchy is inconsistent

Current CTAs mix dashboard, docs, contact, pricing, deploy, and demo in different orders:

- Home hero uses "Get started" and "Request a demo".
- `FinalCTA` uses "Get started" and "Request a demo".
- Confidential VM uses "Get Started" and a docs link labeled like "Request a demo".
- Confidential AI Models uses "Private Chat" and "Developer Docs".
- GPU pages use "Deploy Now", "View Pricing", and "Contact Sales".
- Pricing uses "Get Started", "Deploy", and "Contact Sales".
- Startup Program is sales/form-first.

Decision:

- Primary CTA: a developer action, preferably command/API/copy/deploy.
- Secondary CTA: dashboard or pricing.
- Tertiary CTA: request demo/contact sales/login.

Standard CTA labels:

- Home: "Copy deploy command", "Open dashboard", "Talk to sales".
- Confidential VM: "Deploy a CVM", "Read CLI docs", "Request demo".
- GPU TEE: "Deploy GPU TEE", "View pricing", "Contact sales".
- Confidential AI Models: "Copy OpenAI-compatible request", "Try private chat", "Talk to experts".
- dstack: "Run dstack simulator" or "Deploy with dstack", "Read attestation docs", "Talk to us".
- Solutions: "Deploy recipe", "View docs", "Talk to sales".

### 2. Typography scale drifts by page

Examples:

- Home hero uses `text-3xl sm:text-5xl md:text-6xl`.
- Trust page uses `text-4xl sm:text-5xl md:text-6xl`.
- Pricing uses `text-4xl sm:text-5xl`.
- About hero uses `text-2xl md:text-4xl lg:text-6xl`.
- Solution hero components use variants of `text-3xl sm:text-5xl md:text-6xl`.
- Section headings vary between `text-2xl`, `text-3xl`, `text-4xl`, `lg:text-5xl`, and `xl:text-6xl`.

Decision:

- Define shared text recipes instead of repeating Tailwind sizes in each section.
- Keep `font-display` for product headlines, but use one weight ramp.

Proposed recipes:

- `PageHeroTitle`: `text-4xl md:text-5xl lg:text-6xl`, `font-display`, `font-semibold`, tight line height.
- `ProductHeroTitle`: same as hero but with max width and balanced text.
- `SectionTitle`: `text-3xl md:text-4xl lg:text-5xl`, `font-display`, `font-semibold`.
- `PanelTitle`: `text-xl md:text-2xl`, `font-display`, `font-semibold`.
- `CardTitle`: `text-base md:text-lg`, `font-semibold`.
- `BodyLarge`: `text-base md:text-lg`, muted foreground.
- `Body`: `text-sm md:text-base`, muted foreground.
- `Caption`: `text-xs md:text-sm`, muted foreground.
- `Eyebrow`: uppercase optional, `text-xs`, medium, muted; use sparingly.

### 3. Grid and spacing are inconsistent

Current patterns:

- Many pages use `container mx-auto max-w-6xl px-4`.
- Some use raw `container`, some `max-w-5xl`, `max-w-7xl`, custom `max-w-[...]`, and page-specific padding.
- Section vertical spacing varies from `py-10` to `py-32`.
- Several sections combine full-width page bands with nested card-like wrappers.

Decision:

- Create layout wrappers:
  - `PageSection`: standard `px-4 md:px-6`, `py-16 md:py-24`.
  - `PageSectionCompact`: `py-12 md:py-16`.
  - `SectionContainer`: `mx-auto w-full max-w-6xl`.
  - `WideContainer`: `mx-auto w-full max-w-7xl`.
  - `TwoColumnProductGrid`: stable 12-column desktop layout.
  - `BentoGrid`: only for product pages, using fixed variants.

Rules:

- Avoid nested cards inside cards.
- Use cards only for repeated items, framed tools, proof blocks, pricing SKUs, and modals.
- Full page sections should be unframed layouts or full-width bands.

### 4. Card and surface styles drift

Current surface shapes include `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-full`, `rounded-sm`, gradient panels, dark code blocks, and one-off borders.

Decision:

- Use 8px radius for most cards and panels.
- Use 12px only for major product panels or code/demo canvases.
- Use full radius only for icon wells, pills, avatars, and status dots.
- Stop creating one-off card surfaces in page files.

Proposed shared variants:

- `SurfaceCard`: normal content card, border, 8px radius.
- `MetricCard`: small stat card, fixed density.
- `CodePanel`: dark or light terminal/code surface, copy affordance.
- `ProofPanel`: attestation/security proof surface.
- `ProductPanel`: large product explanation panel with Lottie/code.
- `LogoCard`: partner/compliance logo surface.

### 5. Button styles drift

Current usage overrides size, width, radius, and hierarchy heavily. Buttons appear as full-width in cards, small pills, rounded-full hero actions, icon-only controls, outline actions, and custom absolute-position buttons.

Decision:

- Keep the existing `Button` primitive, but add product-level CTA components.
- Do not encode hierarchy ad hoc at each page.

Proposed components:

- `PrimaryCommandButton`: leading terminal/copy/deploy icon, primary visual weight.
- `SecondaryDashboardButton`: dashboard/pricing/docs action, outline or secondary.
- `TertiarySalesButton`: contact/demo/login, ghost or link.
- `CTAGroup`: consistent wrapping, mobile stacking, and icon treatment.

### 6. Art and media are mixed

Lottie is already present in:

- Home private cloud compute deploy animation.
- Confidential VM hero and architecture.
- Confidential AI Models chat and traditional AI animations.
- Confidential training workflow.

Static/video product media still dominates:

- Home: `/home/hero-bg.png`, `/home/flow.mp4`, `/home/flow-tee.mp4`, `/home/templates.png`, `/home/trust-center.png`, `/home/gpu-tee.png`, `/home/cta-bg.png`.
- GPU: banner images, H100/H200/B200 product images, bento GPU image.
- dstack: step screenshots and trust center screenshots.
- Solutions: many category images under `/solutions/...`.
- Confidential AI Models: before/after PNGs and reused trust center screenshot.

Decision:

- Replace product explanation media with Lottie, code panels, or clean system diagrams.
- Keep static images for people, partners, compliance badges, blog covers, case studies, and real screenshots where the point is proof.
- Define one Lottie art style:
  - white or near-white canvas,
  - thin strokes,
  - limited accent palette,
  - no stock-photo feel,
  - smooth loops under 8 seconds,
  - export as JSON and load through one wrapper.

Proposed component:

- `MotionPanel`: handles Lottie sizing, reduced motion fallback, caption, and loading.

### 7. Content voice is not consistently AI-first

Some pages talk to enterprise buyers, some to developers, some to infrastructure operators, and some use generic SaaS copy. The site needs one product spine:

- Build private AI systems.
- Deploy with CLI/API.
- Verify with attestation.
- Scale on CPU/GPU TEE.
- Use dashboard and sales when needed.

## Page Audit

### Global Navigation and Footer

Files:

- `src/components/navbar4-phala.tsx`
- `src/components/footer.tsx`

Findings:

- Navigation keeps Sign in, Sign up, Dashboard, Contact, Pricing, About, Docs-like items, and product groups.
- Product IA is useful, but developer-first paths are not visually dominant enough.
- Mobile footer gives Dashboard strong weight.

Plan:

- Make primary nav product pillars clear: Confidential VM, GPU TEE, Confidential AI Models, dstack.
- Add a persistent developer action: "CLI" or "Docs" can be secondary, but product pages should still own command-first CTAs.
- Keep Sign in and Dashboard, but avoid making them the only obvious conversion path.

### Home

Files:

- `src/app/(main)/(home)/hero.tsx`
- `src/app/(main)/(home)/trust-steps.tsx`
- `src/app/(main)/(home)/private-cloud-compute.tsx`
- `src/app/(main)/(home)/confidential-ai.tsx`
- `src/components/compliance1.tsx`
- `src/components/final-cta.tsx`

Findings:

- Hero still relies on static background art and human-first CTAs.
- Trust steps use a video flow and business wording that does not clearly lead with CLI/API/proof.
- Private cloud compute has the strongest direction: Lottie plus terminal. It should become the model for product sections.
- Confidential AI section mixes model cards, gradient panels, and static GPU art.
- Final CTA uses static background art and demo/register hierarchy.

Plan:

- Rebuild home around three product pillars with consistent `ProductPillarSection`.
- Open with a copyable deploy/API command and a proof statement.
- Replace hero background and videos with `MotionPanel` or code/proof panels.
- Convert final CTA to `DeveloperFinalCTA` with command first, dashboard second, sales third.

### Confidential VM

File:

- `src/app/(main)/confidential-vm/page.tsx`

Findings:

- Good Lottie foundation exists.
- Page still mixes many section styles, static hardware logos, large cards, and one-off layouts.
- CTAs are dashboard/demo oriented.
- Some command snippets appear inconsistent with docs, which emphasize `phala deploy`.

Plan:

- Use a standardized `ProductHero` with CVM Lottie, command snippet, dashboard/docs/sales CTA order.
- Align commands with docs: `phala login`, `phala deploy -c docker-compose.yml ...`, `phala link`.
- Convert capability sections to `ProofPanel`, `CodePanel`, and `MetricCard` variants.
- Keep hardware logos as small support proof, not hero art.

### GPU TEE and GPU SKU Pages

Files:

- `src/app/(main)/gpu-tee/page.tsx`
- `src/app/(main)/gpu-tee/h100/page.tsx`
- `src/app/(main)/gpu-tee/h200/page.tsx`
- `src/app/(main)/gpu-tee/b200/page.tsx`
- `src/components/shadcn-blocks/gpu-tee-hero.tsx`
- `src/components/gpu-tee/*`

Findings:

- The GPU landing page and SKU pages use multiple hero patterns and static GPU images.
- H100, H200, and B200 pages duplicate pricing, configuration, and metrics sections.
- CTAs are closer to product action, but hierarchy still varies between deploy, pricing, and sales.

Plan:

- Create one `GpuProductTemplate` driven by SKU data.
- Replace static product-image hero treatment with a consistent GPU TEE motion/system panel.
- Keep static GPU images only as supporting SKU thumbnails if needed.
- Normalize all SKU pages to the same metrics, pricing, region, verification, and CTA layout.
- Lead with deploy/pricing; keep contact sales for reserved capacity and enterprise clusters.

### Confidential AI Models

Files:

- `src/app/(main)/confidential-ai-models/page.tsx`
- `src/app/(main)/confidential-ai-models/hero.tsx`
- `src/app/(main)/confidential-ai-models/integrate.tsx`
- `src/app/(main)/confidential-ai-models/benefits.tsx`
- `src/app/(main)/confidential-ai-models/for-enterprises.tsx`

Findings:

- Hero already uses Lottie and is close to the target direction.
- Primary CTA is "Private Chat", which is a product demo, not the strongest developer path.
- Integrate and benefits sections mix Lottie, screenshots, before/after PNGs, and enterprise copy.

Plan:

- Make OpenAI-compatible API the primary story.
- Lead with copyable cURL/TypeScript/Python request examples.
- Use proof and attestation visuals for privacy claims.
- Keep "Private Chat" as secondary/interactive demo.
- Convert before/after imagery into an aligned Lottie or system diagram.

### dstack

Files:

- `src/app/(main)/dstack/page.tsx`
- `src/app/(main)/dstack/*`
- `src/app/dstack-standalone/page.tsx`

Findings:

- Page mixes launch screenshots, trust center images, FAQ, and separate standalone route.
- The docs give a stronger story: Docker CVM, remote attestation, RA-HTTPS, app key, signed measurement.
- Current "simple click deploy" positioning feels dashboard-first.

Plan:

- Reframe dstack as the open-source developer stack for confidential apps.
- Use a flow: Docker image -> CVM -> attestation report -> RA-HTTPS -> verifiable app.
- Replace step screenshots with Lottie or code/proof panels.
- Keep dashboard launch as secondary if needed.

### Solutions Pages

Files:

- `src/app/(main)/(solutions)/solutions/ai-agents/page.tsx`
- `src/app/(main)/(solutions)/solutions/confidential-training/page.tsx`
- `src/app/(main)/(solutions)/solutions/fine-tuned-models/page.tsx`
- `src/app/(main)/(solutions)/solutions/private-ai-data/page.tsx`
- `src/app/(main)/(solutions)/solutions/private-ai-inference/page.tsx`
- `src/components/solutions/*`

Findings:

- Solution pages use many unrelated imported blocks: `hero230`, `hero74`, `hero219`, `hero225`, feature blocks, code examples, case studies, and CTA variants.
- Some pages have strong developer recipes; others are image-heavy and generic.
- Static solution images are heavily used.
- CTA wording varies between "Deploy", "Deploy on Phala", "Get Started", and custom labels.

Plan:

- Create one `SolutionPageTemplate`.
- Use a consistent structure:
  1. solution hero with problem, recipe command, and proof claim,
  2. use-case proof grid,
  3. code/API section,
  4. architecture or motion diagram,
  5. case study/logos,
  6. developer CTA.
- Migrate highest-traffic solution pages first: private AI inference, confidential training, AI agents, private AI data, fine-tuned models.

### Pricing

File:

- `src/app/(main)/pricing/pricing-client.tsx`

Findings:

- Pricing is functionally useful but visually independent from product pages.
- GPU and CVM pricing cards use different density and card style from SKU pages.
- CTAs are straightforward but not aligned with the command-first product story.

Plan:

- Align pricing cards with `MetricCard`, `SurfaceCard`, and `CTAGroup`.
- Add a small "Deploy from CLI" row for each product family when possible.
- Preserve "Contact Sales" for enterprise/reserved plans.

### Trust and Compliance

Files:

- `src/app/(main)/trust/page.tsx`
- `src/app/(main)/trust/trust-tabs.tsx`
- `src/components/compliance1.tsx`

Findings:

- Trust page is important and should keep compliance badges and documents.
- Visual style is more dashboard-like than product pages.
- Compliance component now has a cleaner left column, but still needs global card and CTA alignment.

Plan:

- Keep static badge images.
- Align trust cards, tabs, and buttons with global primitives.
- Tie trust copy back to attestation and AI privacy, not only enterprise compliance.

### About, Partnerships, Startup Program

Files:

- `src/app/(main)/about/*`
- `src/app/(main)/partnerships/*`
- `src/app/(main)/startup-program/page.tsx`

Findings:

- These pages can keep more human/team imagery.
- They currently use different hero scales, card radius, and CTA treatment.
- Startup Program is intentionally sales/form-first and can remain different, but should still use global typography and CTA primitives.

Plan:

- Normalize typography, cards, and section spacing.
- Keep real photos and partner logos.
- Do not force CLI-first CTAs onto people/company pages, but still avoid visual drift.

### Blog, Learn, Posts, Tags, Success Stories, Compare

Files:

- `src/app/(main)/blog/page.tsx`
- `src/app/(main)/learn/page.tsx`
- `src/app/(main)/learn/[slug]/page.tsx`
- `src/app/(main)/posts/[slug]/page.tsx`
- `src/app/(main)/success-stories/*`
- `src/app/(main)/compare/[slug]/page.tsx`
- `src/app/(main)/tags/[slug]/page.tsx`

Findings:

- Content pages should not be redesigned as product pages.
- Cards, post covers, compare pages, and tag pages should still use the same type scale and surface tokens.
- Static covers are acceptable.

Plan:

- Align article cards and listing grids.
- Keep content readability first.
- Add product CTAs at the end using `DeveloperFinalCTA` where relevant.

## Component Refactor Plan

### Phase 1: Foundation tokens

Deliverables:

- Add shared typography recipes.
- Add layout wrappers.
- Add card/surface variants.
- Add CTA group components.
- Add `MotionPanel` for Lottie and reduced-motion fallbacks.

Files likely touched:

- `src/app/theme/typography.css`
- `src/components/ui/button.tsx`
- `src/components/ui/card.tsx`
- new `src/components/marketing/*` or `src/components/product/*`

### Phase 2: CTA system

Deliverables:

- Replace `FinalCTA` with a product-aware `DeveloperFinalCTA`.
- Replace one-off hero CTA groups with `CTAGroup`.
- Preserve dashboard, login, and sales paths but demote them behind developer actions.

Migration order:

1. Home.
2. Confidential AI Models.
3. Confidential VM.
4. GPU TEE.
5. Solution pages.

### Phase 3: Art and motion system

Deliverables:

- Inventory product media and classify each asset as replace, keep, or retire.
- Replace product explanation videos/images with Lottie or code/proof panels.
- Keep real screenshots only where they prove product state or document trust/compliance.

High-priority replacements:

- `/home/flow.mp4`
- `/home/flow-tee.mp4`
- `/home/hero-bg.png`
- `/home/gpu-tee.png`
- `/home/templates.png`
- `/home/trust-center.png` when reused as decorative art
- `/confidential-ai-models/before.png`
- `/confidential-ai-models/after.png`
- `/dstack/step1.png`, `/dstack/step2.png`, `/dstack/step3.png`
- GPU banner images used as hero art
- Generic solution images under `/solutions/...`

### Phase 4: Product page templates

Deliverables:

- `ProductHero`
- `ProductPillarSection`
- `ProofGrid`
- `CommandPanel`: shared full terminal/API copy panel, square border, black fill, mono text, one useful command by default.
- `InlineCommandButton`: shared compact command-copy CTA for hero/product/model cards; short visible label, copied full command.
- `AttestationPanel`
- `GpuProductTemplate`
- `SolutionPageTemplate`

### Phase 5: Page migration

Suggested order:

1. Home: highest brand impact, establishes final direction.
2. Confidential AI Models: closest to AI/API-first positioning.
3. Confidential VM: core platform and CLI proof story.
4. GPU TEE plus H100/H200/B200: consolidate duplicated SKU components.
5. dstack: align open-source and attestation story.
6. Solutions: migrate to one template.
7. Pricing, Trust, About, Partnerships, Blog/Learn: polish and alignment pass.

## Acceptance Checklist

Every redesigned page should pass these checks:

- The primary CTA is developer-first unless the page is explicitly sales/company/content oriented.
- Dashboard/login/sales CTAs exist where useful, but are visually secondary or tertiary.
- Hero, section, panel, card, and caption text use shared recipes.
- Cards use approved surface variants and radius rules.
- Buttons use `CTAGroup` or approved button variants.
- No page invents a new grid without a reason.
- Product explanation media uses Lottie, code panels, proof panels, or clean system diagrams.
- Static media is reserved for real people, partners, compliance, blog covers, case studies, and proof screenshots.
- Sections do not nest cards inside cards.
- Mobile layouts preserve CTA priority and do not overflow.
- Commands and API examples match docs.
- The page can be scanned as: what it is, how to deploy/use it, how to verify it, how to scale it, how to talk to sales if needed.

## Open Questions

- Which three pages should define the first visual production standard: Home, Confidential AI Models, and GPU TEE are the strongest candidates.
- Should Lottie files be produced in-house as canonical assets or generated/commissioned per page?
- Should CLI snippets use `phala deploy` everywhere, with dashboard links as secondary, or should GPU marketplace pages still lead to dashboard for capacity selection?
- Should `dstack-standalone` remain as a separate route after the dstack redesign, or become a campaign/landing variant using the same components?
