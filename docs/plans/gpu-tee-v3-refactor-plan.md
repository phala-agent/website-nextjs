# GPU TEE V3 Refactor Plan

Created: 2026-05-02

## Persistence Rule

This document is the durable source of truth for the `/gpu-tee`, `/gpu-tee/h100`, `/gpu-tee/h200`, and `/gpu-tee/b300` refactor. Do not replace it with a compact summary during conversation compaction. Keep the issue list, SEO/content decisions, screenshots, and completed notes in this file.

## Work Rule

Work one page at a time:

1. Implement the smallest coherent fix for the current page.
2. Run typecheck.
3. Capture a screenshot of the affected page.
4. Inspect the screenshot against the issue list and design tokens.
5. If it is not good enough, iterate before moving on.
6. Update this document with the result and screenshot path.

## Design Tokens To Match

Use the current landing, Confidential VM, Confidential AI Models, and dstack direction:

- off-white surfaces instead of generic white/gray blocks,
- black technical panels for proof, pricing, and deployment artifacts,
- Phala green for proof/action state,
- sharp or low-radius boxes,
- Exa-like editorial hierarchy,
- smaller non-hero section titles,
- product artifacts over decorative art,
- CLI/API/marketplace/proof objects as the primary visuals.

GPU chip imagery is appropriate here because hardware capacity is the subject. Use it as SKU inventory, proof-carrying compute cells, or capacity bundles. Do not use chip art as generic decoration.

GPU comparison rule:
- `/gpu-tee` must compare H100, H200, and B300 together.
- `/gpu-tee/h100` and `/gpu-tee/h200` must compare H100 vs H200.
- `/gpu-tee/b300` must compare H200 vs B300.
- Comparisons should show performance-oriented metrics, not only prose: LLM inference planning index, GPU memory, and memory bandwidth.
- Keep the exact benchmark caveat visible: model, batch size, precision, and runtime change the final number, so the chart is a planning surface before a quote.
- Use `/dna-chips/` assets for all GPU chip visuals.

## Product And SEO Strategy

Primary audience:
- AI builders and infra teams looking for H100, H200, or B300 capacity for private inference, training, fine-tuning, agents, and proof generation.

Core buyer pain:
- Many GPU providers can quote raw GPU prices, but do not have TEE-ready machines.
- Providers that have confidential GPU hardware often lack cloud features for CVMs, attestation, BIOS/firmware readiness, Intel + NVIDIA attestation, and TEE-aware DevOps.
- AI builders need capacity, but also need proof that the workload ran on the intended confidential hardware.

Phala position:
- Phala is the TEE infrastructure expert for GPU workloads.
- Phala provides confidential VM access to GPUs, bare metal paths, and enterprise solutions.
- Phala offers quick trial machines with a 24-hour minimum so builders can test without a long procurement loop.

Instance types to present:
- On-demand: quick trial / 24-hour minimum.
- Slot / reserved: guaranteed capacity for sustained jobs.
- Enterprise deals: dedicated clusters, custom terms, and sales-assisted deployments.

Primary CTAs:
- `Trial now` for builders who want a quick test machine.
- `Quote price` for GPU availability and slot pricing.
- `Talk to sales` for enterprise/dedicated clusters.

SEO targets:
- `/gpu-tee`: confidential GPU marketplace, GPU TEE, NVIDIA confidential computing, private GPU cloud, TEE GPU provider.
- `/gpu-tee/h100`: H100 TEE, confidential H100 GPU, H100 private AI inference/training.
- `/gpu-tee/h200`: H200 TEE, confidential H200 GPU, H200 private LLM inference/training.
- `/gpu-tee/b300`: B300 TEE, Blackwell Ultra confidential GPU, B300 private AI GPU.

## Survey Evidence

Screenshots:
- GPU marketplace before: `/tmp/phala-gpu-marketplace-before.png`
- H100 before: `/tmp/phala-gpu-h100-before.png`
- H200 before: `/tmp/phala-gpu-h200-before.png`
- B300 before: `/tmp/phala-gpu-b300-before.png`

Tool note:
- gstack browse was used for setup/status. The `.codex` browse daemon was healthy, but screenshot persistence returned a blank page in this environment, so visual evidence was captured with the existing headless Chrome screenshot workflow.

## Current Issues

### 2026-05-03 Design Token And Hero Regression

User review after the first V3 pass:
- Fonts, sizes, cards, buttons, and spacing were still not aligned with the new landing/CVM/dstack token system.
- The marketplace and SKU heroes carried too much detail. Pricing/proof/inventory artifacts belong in the body, not in the hero.
- H100/H200/B300 pages needed more useful buyer information after the hero, closer to serious GPU seller pages such as Nebius H200: capacity, memory, performance profile, pricing motion, and reserve/trial mechanics.

Required follow-up:
- Use the Exa-derived font stack from landing: ABC Arizona Flare for hero/section display titles, ABC Diatype for body/cards/buttons, Suisse mono for labels.
- Keep hero focused on one SKU/capacity visual and primary CTAs only.
- Move TEE readiness, price, workload fit, and buying mechanics into body sections.
- Add SKU-specific technical profile content so each page is useful for AI GPU buyers, not only decorative.

### Global GPU Page Issues

1. Page architecture is not V3-complete.
   - `/gpu-tee/page.tsx` is still a route composition over many old shared `shadcn-blocks`.
   - SKU pages duplicate route-level arrays and reuse generic sections rather than a route-local V3 section system.
   - Required fix: add route-local GPU sections and shared GPU V3 components; keep route files thin.

2. Design tokens drift away from V3.
   - Rounded cards, gradients, muted dot backgrounds, and old shadcn section rhythm still dominate below the hero.
   - CTA shapes are mixed: rounded pills, shadcn buttons, terminal-style buttons.
   - Required fix: standardize sharp/low-radius surfaces, off-white/black bands, and product artifact cards.

3. Content does not sell the real GPU buyer problem.
   - Current pages say "Full-Stack TEE included" repeatedly, but do not make the procurement/DevOps pain explicit.
   - Missing comparison between raw GPU clouds, confidential hardware primitives, and Phala's TEE-ready cloud operations.
   - Required fix: lead with "GPU capacity that is already TEE-ready, attestable, and operated by TEE experts."

4. CTAs are not aligned to the desired buying motions.
   - Current CTAs emphasize `Open marketplace`, `Deploy`, `View pricing`, and generic `Contact sales`.
   - Required fix: primary CTA set should be `Trial now`, `Quote price`, `Talk to sales`, with SKU-specific marketplace links still available.

5. GPU visualization is generic.
   - Existing Lottie is a training workflow reused from solutions.
   - SKU pages use a colorful hardware image bento that conflicts with the V3 restrained system.
   - Required fix: reuse chip/DNA assets as GPU capacity cells: single GPU, bundle, group, cluster, proof line.

6. SEO metadata is reasonable but incomplete.
   - Metadata names GPU TEE and SKUs, but page body should include clearer phrases: confidential GPU marketplace, H100/H200/B300 trial machines, TEE-ready GPU cloud, Intel TDX + NVIDIA confidential computing attestation.

### `/gpu-tee` Marketplace Issues

1. Hero is close but still overstuffed.
   - Right visual stacks Lottie, metrics, CLI, and proof card in one unit.
   - Required fix: one main marketplace artifact: GPU capacity board with proof state and SKU cards; move CLI/proof to later sections.

2. Pricing section uses old cards.
   - Rounded cards, small badges, decorative gradient circles.
   - Required fix: build a SKU inventory grid with sharp cards, clear on-demand / reserved / enterprise paths, and chip assets.

3. Comparison table has the right point but old execution.
   - It should focus on "raw GPU provider vs hyperscaler confidential primitives vs Phala TEE-ready GPU cloud."
   - Required fix: black/off-white comparison band with TEE DevOps rows: BIOS/firmware readiness, dual attestation, CVM runtime, key/secrets path, managed trials.

4. Use cases and deployment sections are generic.
   - Required fix: fewer, more concrete builder workflows: private inference, fine-tuning, agent sandboxes, proof generation, enterprise clusters.

### SKU Page Issues: H100 / H200 / B300

1. Hero visual is repeated and too generic.
   - Same training Lottie and verification terminal across all SKUs.
   - Required fix: SKU-specific chip/capacity visual with price, memory, region, instance type, attestation state.

2. Performance bento conflicts with V3.
   - Uses high-saturation gradients and old image style.
   - Required fix: replace with restrained metric/proof panels and chip asset treatment.

3. Pricing cards are too generic and too large.
   - Missing desired instance type language: on-demand quick trial, slot/reserved, enterprise deals.
   - Required fix: one standardized `GpuPricingMatrix` shared across all SKUs.

4. Config cards repeat old style.
   - Required fix: make configuration rows look like cloud inventory cards with availability, region, GPU count, memory, TEE status, and CTA.

5. Cross-linking to other models should look like marketplace inventory.
   - Required fix: use the same SKU card component from `/gpu-tee`.

## Page Order

1. `/gpu-tee` marketplace. Status: completed.
2. `/gpu-tee/h100`. Status: completed.
3. `/gpu-tee/h200`. Status: completed.
4. `/gpu-tee/b300`. Status: completed.

## Completed Work

### `/gpu-tee` Marketplace

Date: 2026-05-02

Changes:
- Replaced old shadcn block stack with route-local V3 sections under `src/app/(main)/gpu-tee/sections/`.
- Hero now positions the page as `TEE-ready GPUs for AI builders`.
- Right hero visual is a marketplace/proof artifact: inventory rows, GPU SKU cells, and proof path fields.
- Replaced old rounded pricing cards with sharp SKU inventory cards using chip assets.
- Added black comparison band for raw GPU providers, hyperscale TEE primitives, and Phala GPU TEE.
- Added buying-path section for on-demand trial, slot/reserved capacity, and enterprise deals.
- Added workload paths for private inference, fine-tuning, agent sandboxes, and proof generation.

Verification:
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-02.
- Screenshot: `/tmp/phala-gpu-marketplace-v3-pass-1.png`
- Review: pass. The page now matches V3 tokens more closely and directly addresses GPU buyer pain around TEE-ready capacity, attestation, and TEE-aware operations.

Follow-up: 2026-05-03
- Replaced GPU-local token drift with the same Exa-derived font stack used by landing/CVM/dstack.
- Simplified marketplace hero so it no longer contains pricing tables or proof detail; it now shows only the capacity idea and primary CTAs.
- Inventory, comparison, buying paths, and workload sections now carry the detail that had been overloaded into the hero.
- gstack browse was invoked for `/gpu-tee/h200`; `goto` succeeded, but `snapshot` restarted against `about:blank`, so Chrome screenshots remain the verification source.
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-03.
- Screenshot: `/tmp/phala-gpu-marketplace-v3-hero-simplified-2.png`

Follow-up: 2026-05-03
- Replaced B200 with B300 across the active GPU marketplace and SKU routes.
- Added `/gpu-tee/b300` and turned `/gpu-tee/b200` into a redirect to `/gpu-tee/b300`.
- Replaced GPU chip images with `/dna-chips/nvidia-h100.png`, `/dna-chips/nvidia-h200.png`, and `/dna-chips/nvidia-b300.png`.
- Added a reusable GPU performance comparison component:
  - Marketplace compares H100, H200, and B300.
  - H100/H200 pages compare H100 vs H200.
  - B300 page compares H200 vs B300.
  - Metrics include LLM inference planning index, GPU memory, and memory bandwidth.
- Added a marketplace GPU cloud mockup inside the comparison section: capacity lanes, per-SKU price from, and TEE proof states.
- Reused the Confidential AI Models solution-path TSX for the GPU marketplace solution list.
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-03.

Follow-up: 2026-05-03
- Removed rounded corners from the GPU performance comparison card so it follows the V3 sharp/low-radius component system.
- Added count-up animation to the performance metric values and scale-up animation to the bar columns.
- Compacted the GPU comparison section and marketplace GPU cloud mockup to reduce page height.
- Added a `compact` mode to the reused Confidential AI Models solution-path section and enabled it only on `/gpu-tee`, reducing inherited page height without changing the source Confidential AI Models page.
- Screenshot: `/tmp/phala-gpu-comparison-marketplace-v2.png`
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-03.

Follow-up: 2026-05-03
- Reduced the height of the "Capacity with proof built in" inventory section: tighter section padding, smaller chip art, smaller price/spec blocks, and shorter internal spacing.
- Fixed the performance metric animation trigger. The chart now renders final values by default for stable screenshots/offscreen rendering, then replays the number count-up and column growth when the chart enters the viewport.
- Screenshot: `/tmp/phala-gpu-comparison-marketplace-v2.png`
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-03.

### `/gpu-tee/h100`

Date: 2026-05-02

Changes:
- Replaced the old H100 route stack with the shared V3 GPU SKU page component.
- Preserved SEO metadata and JSON-LD Product schema.
- Hero now uses H100-specific capacity, pricing, memory, region, scale, and proof state instead of the generic training Lottie.
- Replaced old metrics/pricing/configuration blocks with a standardized instance-type matrix: on-demand trial, slot/reserved capacity, and enterprise clusters.
- Added a black proof-path section for CVM runtime, GPU confidential computing mode, dual attestation, and TEE operations.
- Cross-links to H200/B300 now use the same marketplace inventory card language.

Verification:
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-02.
- Screenshot: `/tmp/phala-gpu-h100-v3-pass-1.png`
- Review: pass. The page now reads as a SKU detail page for TEE-ready H100 capacity, with CTAs and visual language aligned to the V3 GPU marketplace.

Follow-up: 2026-05-03
- SKU hero simplified to one H100 capacity chip visual and top-level specs only.
- Added shared SKU buyer detail and technical profile sections: workload fit, access/commitment/enterprise paths, memory profile, performance profile, scale, and TEE layer.
- Price/proof/readiness detail lives below hero.
- Screenshot: `/tmp/phala-gpu-h100-v3-detail-fix-1.png`

### `/gpu-tee/h200`

Date: 2026-05-02

Changes:
- Replaced the old H200 route stack with the shared V3 GPU SKU page component.
- Preserved SEO metadata and JSON-LD Product schema.
- Hero now presents H200 as high-memory TEE-ready capacity for larger LLM serving, tuning, and protected batch jobs.
- SKU detail card shows 141GB HBM3e memory, 4.8 TB/s bandwidth, region, scale, price, and proof state in the same system as H100.
- Instance-type, proof-path, and related-SKU sections now use the shared marketplace component language.

Verification:
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-02.
- Screenshot: `/tmp/phala-gpu-h200-v3-pass-1.png`
- Review: pass. The H200 page keeps SKU-specific copy and availability while staying aligned to the marketplace and H100 detail page.

Follow-up: 2026-05-03
- SKU hero simplified to one H200 capacity chip visual and top-level specs only.
- Added H200-specific buyer content: memory bottleneck positioning, 141GB HBM3e, 4.8TB/s bandwidth, 1-8 GPU slots, larger LLM serving, tuning, and protected batch jobs.
- Compared content structure against Nebius-style GPU pages: useful specs and buying paths are now below the hero instead of hidden or absent.
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-03.
- Screenshot: `/tmp/phala-gpu-h200-v3-detail-fix-2.png`

### `/gpu-tee/b300`

Date: 2026-05-02

Changes:
- Replaced the old B300 route stack with the shared V3 GPU SKU page component.
- Preserved SEO metadata and JSON-LD Product schema.
- Hero now positions B300 as next-generation confidential AI capacity with Blackwell performance, protected GPU memory, and attestable execution.
- Tightened the B300 hero title to fit the shared SKU layout cleanly.
- Reused the standardized buying-path, proof-path, and related-SKU sections.

Verification:
- Typecheck: passed with `bunx tsc --noEmit --pretty false` on 2026-05-02.
- Screenshot: `/tmp/phala-gpu-b300-v3-pass-2.png`
- Review: pass. The B300 title no longer over-wraps, and the page now matches the shared V3 GPU SKU system.

Follow-up: 2026-05-03
- SKU hero simplified to one B300 capacity chip visual and top-level specs only.
- Added B300-specific buyer content: Blackwell evaluation, 288GB HBM3e, 8TB/s bandwidth, frontier inference, dedicated clusters, and TEE layer.
- Screenshot: `/tmp/phala-gpu-b300-v3-detail-fix-1.png`

## Acceptance Criteria

- Each page uses V3 route/component structure.
- Each page has a clear SEO and buyer story.
- Marketplace and SKU cards use the same component system.
- CTAs are consistent: `Trial now`, `Quote price`, `Talk to sales`.
- GPU chip assets appear only as capacity/proof visuals.
- Screenshots are captured and inspected after each page.
- Typecheck passes before each page is marked complete.
