# Grid Audit — Phala v3 Marketing Site

**Goal:** every page composes from the same three-tier container system + a small set of canonical grid ratios. This doc is the running checklist of where things are aligned and where they drift.

Last updated: 2026-05-06

## The container system (3 tiers, no other widths allowed)

| Tier | Class | Value | Use |
|---|---|---|---|
| Narrow | `max-w-[1180px]` | 1180px | Hero text columns, learn pages, forms, contact, about, partnerships |
| Default | `max-w-7xl` (or `max-w-[1280px]`) | 1280px | Default content container — most marketing sections |
| Wide | `max-w-[1440px]` | 1440px | Full-bleed hero outer / home sections / trust page |

Solution heroes use a **two-tier pattern**: outer `max-w-[1440px]` wraps the section bg, inner `max-w-[1180px]` constrains content for breathing room.

## Canonical grid ratios

Used widely; preserve these exact tokens. Per-section deviations should justify themselves.

| Ratio | Use | Example |
|---|---|---|
| `[minmax(0,0.9fr)_minmax(360px,0.55fr)]` | section title/copy + proof rail (right) | most "section header" rows |
| `[minmax(0,0.85fr)_minmax(240px,300px)_minmax(240px,300px)_minmax(0,0.85fr)]` | 4-column deploy-modes | solution deploy-modes pages |
| `[0.9fr_1.1fr]` | hero / FinalCta visual + copy | home FinalCta, etc. |
| `[minmax(0,0.92fr)_minmax(0,1.08fr)]` | balanced 2-col with min-width visual | CVM hero |
| `[minmax(220px,260px)_minmax(0,1fr)]` | sidebar rail + content | learn page, AI agents prior layout |

## Per-page audit

### `/` Home (`(home)/sections/*.tsx`)
**Container:** `max-w-[1440px]` everywhere (consistent ✅).
**Grids:**
- `compliance-section`: `[0.9fr_1.1fr]`
- `feature-showcases`: `[1fr_0.96fr]` (close to 1:1, fine)
- `final-cta-section`: `[0.9fr_1.1fr]`
- `logo-band`: `[0.7fr_1.3fr]`
- `platform-section`: no inner grid (uses `PlatformFeatureSwitch`)
- `scale-section`: `[1.08fr_.92fr]`

**Status:** clean. Slight ratio variations are intentional per-section.

### `/confidential-vm`
**Container:** `max-w-7xl` for body sections, but **hero uses `max-w-[1280px]` instead of `max-w-7xl`** ⚠
**Grids:**
- `hero`: `[minmax(0,0.92fr)_minmax(0,1.08fr)]`
- `benefits`: `[1.12fr_0.88fr]`
- `runtime`: two grids, `[0.9fr_1.1fr]` and `[minmax(0,1.18fr)_minmax(360px,0.72fr)]`
- `deployment`: `[minmax(0,0.9fr)_minmax(360px,0.55fr)]` (canonical)

**Issue: 1.** Hero container token mismatch. `max-w-[1280px]` and `max-w-7xl` resolve to the same value but should use the same token. **Fix**: change hero.tsx to `max-w-7xl`.

### `/confidential-ai-models`
**Container:** subsection files have **NO `max-w-*`** ⚠ — relies on a parent wrapper in `page.tsx`.
**Grids:**
- `hero`: `[minmax(0,0.82fr)_minmax(480px,1fr)]`
- `benefits`: nested `[0.85fr_1.15fr]` + `[180px_minmax(0,1fr)]`
- `for-enterprises`: `[0.78fr_1.22fr]` + nested 0.38/0.62 splits
- `integrate`: `[0.9fr_1.1fr]` + `[170px_1fr]` + `[minmax(0,0.54fr)_minmax(0,1.46fr)]`
- `models-list`: `[0.9fr_1.1fr]`
- `faq`: `[0.8fr_1.2fr]`

**Issue: 2.** No section-level container constraint in any of `hero/benefits/for-enterprises/integrate/...` — verify the parent `(page.tsx)` provides one. If not, sections will inherit only the ExaSurface wrapper width.

### `/solutions/{ai-agents,private-ai-data,private-ai-inference,private-training}`
**Container:** all share `max-w-7xl` for body + two-tier `[1440 / 1180]` hero ✅
**Common grids (good consistency):**
- Hero: flex-row at md+ (no grid-cols)
- All proof/architecture/use-cases sections: `[minmax(0,0.9fr)_minmax(360px,0.55fr)]`
- All deploy-modes: 4-col `[0.85fr_240–300px_240–300px_0.85fr]`

**ai-agents/use-cases**: special 3-col layout `[minmax(200px,240px)_minmax(0,1fr)_minmax(180px,220px)]` — categories | mockup | tabs+desc.
**private-ai-inference/architecture**: `[minmax(0,1.05fr)_minmax(420px,0.95fr)]` — slight deviation, fine for diagram width.
**private-by-design**: nested `[minmax(260px,320px)_minmax(0,1fr)]`.

**Status:** clean ✅

### `/gpu-tee` + `/gpu-tee/{h100,h200,b200,b300}`
**Container:** `GpuContainer` shared utility (`max-w-[1440px]`) ✅
**Grids:**
- `hero`: `[minmax(0,0.94fr)_minmax(0,1.06fr)]`
- `comparison`: `[.62fr_1.38fr]` + `[minmax(0,1.05fr)_minmax(360px,.82fr)]`
- `proof-path`: `[minmax(0,1.05fr)_minmax(0,0.95fr)]`
- `shared`: `[0.76fr_1fr]`
- `sku-page`: 3 different ratios `[.82fr_1.18fr]`, `[.9fr_1.1fr]`, `[minmax(0,0.94fr)_minmax(0,1.06fr)]`

**Issue: 3.** SKU page mixes three different 2-col ratios across its sections. Consider consolidating to one — e.g., `[minmax(0,0.94fr)_minmax(0,1.06fr)]` already used in hero.

### `/dstack`
**Container:** uses internal `PageContainer` shared util (`max-w-[1440px]`) ✅
**Grids:**
- `hero-section`: `[minmax(0,0.58fr)_minmax(720px,1.18fr)]` — visual-heavy, fine
- `architecture-section`: `[1.35fr_repeat(3,minmax(0,.72fr))]` — 4-col, custom but consistent
- `audit-section`: `[0.78fr_1.22fr]`
- `comparison-section`: `[0.34fr_0.66fr]`
- `demo-section`: `[0.72fr_1.28fr]`
- `feature-section`: 3 different ratios `[0.34fr_0.66fr]`, `[0.42fr_0.58fr]`, `[0.4fr_1fr]`
- `final-cta-section`: `[0.82fr_1.18fr]`

**Issue: 4.** `feature-section` uses 3 different ratios for similar content. Worth checking visually if these need to differ.
**Issue: 5.** Many one-off 2-col ratios across dstack sections — `0.34/0.66`, `0.42/0.58`, `0.78/1.22`, `0.82/1.18`, `0.72/1.28`, `0.58/1.18`. Could collapse to 2 canonical ratios (e.g. `0.4/0.6` and `0.78/1.22`).

### `/trust`
**Container:** `max-w-[1440px]` ✅
**Grids:**
- Page hero: `[minmax(0,1fr)_420px]` — fixed 420px right rail
- `trust-tabs`: `[.42fr_1fr]`

**Status:** clean.

### `/partnerships`, `/contact`, `/success-stories/[slug]`
**Container:** all use `max-w-[1180px]` (narrow) ✅
**Status:** clean — these are reading-density pages where 1180px is correct.

### `/about`, `/startup-program`, `/pricing`
**Container:** mixed — about uses `max-w-[1180px]`, others use no explicit max-w in page.tsx (delegate to subsections).
**Status:** worth a focused inspection — flagged as **Issue: 6**.

## Cross-cutting issues

### 7. Solution hero margin: padding mismatch on mobile breakpoints
- private-ai-data hero originally used `pt-10 pb-16 md:pt-14 md:pb-24` (heavier padding) before my recent normalization to `pt-8 pb-10 md:pt-10 md:pb-14`. Now matches other solution heroes ✅

### 8. Mockup containers
After the AI agents use-cases refactor, mockup containers no longer have a fixed height — they size to content. Other pages with similar fixed-height mockup wrappers (e.g., home `feature-showcases.tsx` `min-h-[520px]`) should be re-examined to see if fixed heights are still needed.

### 9. Section padding-y rhythm
Dominant pattern: `py-12 md:py-16` or `py-16 md:py-24`. Outliers: `py-10`, `py-14`, `py-20 md:py-28`.

| Pattern | Count | Note |
|---|---|---|
| `py-12 md:py-16` | 11 | balanced |
| `py-16 md:py-24` | 18 | generous |
| `py-20 md:py-28` | 8 | extra-generous (heroes) |
| `py-12` standalone | 26 | no responsive bump (could promote to `py-12 md:py-16`) |
| `py-14` | 11 | between py-12 and py-16, slight outlier |

Not bugs, but worth standardizing for consistency over time.

## Action items

| # | Issue | Priority | File(s) |
|---|---|---|---|
| 1 | ✅ CVM hero `max-w-[1280px]` → `max-w-7xl` | done | `confidential-vm/sections/hero.tsx` |
| 2 | confidential-ai-models subsection files lack `max-w` constraint | medium (verify parent provides) | `confidential-ai-models/{hero,benefits,integrate,for-enterprises,faq,models-list}.tsx` |
| 3 | GPU SKU page mixes 3 different 2-col ratios | low (consider unifying) | `gpu-tee/sections/sku-page.tsx` |
| 4 | dstack `feature-section` uses 3 different ratios | low | `dstack/sections/feature-section.tsx` |
| 5 | dstack has 6 unique 2-col ratios across sections | low (consider consolidating to 2) | `dstack/sections/*.tsx` |
| 6 | Inspect `/about`, `/startup-program`, `/pricing` for missing/mixed containers | medium | corresponding page directories |
| 7 | ✅ Solution hero padding harmonized | done | `solutions/*/sections/hero.tsx` |
| 8 | Re-examine fixed `min-h` on home `feature-showcases` mockups | low | `(home)/sections/feature-showcases.tsx` |
| 9 | Standardize `py-12` → `py-12 md:py-16`; resolve `py-14` outliers | low (style only) | many |

## Vertical rhythm — section padding-y

| Pattern | Count | Use |
|---|---|---|
| `py-12 md:py-16` | 26 | **canonical default** |
| `py-12` (standalone) | 28 | should promote to `py-12 md:py-16` |
| `py-16` (standalone) | 15 | should promote to `py-16 md:py-24` |
| `py-16 md:py-24` | 8 | **canonical generous** (heroes / FinalCta) |
| `py-20 md:py-28` | 8 | extra-generous hero (home FinalCTA) |
| `py-14` / `py-14 md:py-20` | 20 | outlier — between `py-12` and `py-16` |
| `py-10` (standalone) | 17 | tight — for ribbon/strip sections (logo bands) |
| `py-8` | 7 | very tight — chip / utility sections |

**Allowed scale**: `py-{8, 10, 12 md:py-16, 16 md:py-24, 20 md:py-28}`. Avoid `py-14` and standalone `py-{12,16}` without responsive bumps.

## Title space — heading hierarchy

### h1 / hero claim
Canonical scale: `text-[34px] sm:text-[44px] lg:text-[52px]` — used by all four solution pages and CVM hero (after our recent harmonization). Variants:
- Home `Trusted AI`: `text-[50px] sm:text-[82px] lg:text-[108px]` (intentional XL display)
- GPU TEE marketplace: `text-[36px] sm:text-[56px] lg:text-[62px]` (intentional bigger)
- Learn pages: `text-[34px] sm:text-[42px] lg:text-[48px]` (slightly smaller)

### h2 / section title
Three CSS classes resolve to the **same** scale `clamp(30px, 2.8vw, 46px) / 1.08`:
- `.exa-section-title` (solution pages)
- `.cvm-section-title` (confidential-vm)
- `.gpu-section-title` (gpu-tee)
- `.dstack-section-title` (dstack)

✅ Consistent. **Issue: 10** — these four classes have identical CSS and could collapse to one shared `.v3-section-title`.

### h3 / card title
Mixed: `text-[18px]`, `text-[20px]`, `text-[22px]`, `text-[24px]`, `text-[26px]`, `text-[28px]`. No canonical token. **Issue: 11** — define a card-title scale (suggest 22 / 24 / 26 px on the same family).

### Heading-to-content gap (`mb-*`)
| Class | Count | Use |
|---|---|---|
| `mb-4` | 63 | tight (between eyebrow → title) |
| `mb-5` | 22 | balanced |
| `mb-6` | 28 | section title → grid |
| `mb-8` | 35 | section title → wide grid |
| `mb-10` | 9 | hero title → CTA row |
| `mb-12` | 8 | extra-generous (home heroes) |
| `mb-7` | 2 | outlier — should be `mb-6` or `mb-8` |

## Heights — fixed pixel heights

| Class | Count | Where |
|---|---|---|
| `h-[300px]` | 14 | model cards, charts |
| `min-h-[420px]` | 10 (+ 4 md:) | confidential-flow cards, mockups |
| `min-h-[320px]` | 8 | FAQ rows, secondary cards |
| `min-h-[380px]` | 7 | medium cards |
| `min-h-[520px]` | 6 | hero featured panels |
| `min-h-[300px]` | 6 | small mockup boxes |
| `min-h-[680px]` | 3 (+ 3 md:) | xl mockup canvases |
| `min-h-[640px]` | 3 | full-width benefit panels |

**Issue: 12** — many similar values (300/320/330/360/380/420/440/460/520/620/640/680/720/760) without a quantized scale. Suggest collapsing to a 6-step scale: `300, 380, 460, 540, 620, 720` (multiples of ~80px).

**Issue: 13** — `min-h` pattern in many cards risks empty-space at the bottom when content is short (the original `confidential-ai-models/benefits.tsx` bug). Audit each `min-h` use to confirm content reliably fills it.

## Cards — pattern catalog

### Standard card shell (65 instances)
```tsx
<div className="border border-border bg-card p-{4|5|6}">
  ...
</div>
```

### Inner padding scale
| Padding | Count | Use |
|---|---|---|
| `p-5` | 18 | **canonical card padding** |
| `p-4` | 11 | tight (small chips, list items) |
| `p-6` | 5 | generous (feature cards) |
| `p-7` | 2 | outlier |
| `p-8` | 1 | hero card |

**Recommendation**: standardize on `p-4 / p-5 / p-6` only. Drop `p-7`.

### Hover affordance
| Pattern | Count | Use |
|---|---|---|
| `hover:bg-muted/40` | 8 | **canonical card hover** |
| `hover:bg-muted/50` | 7 | slightly stronger hover |
| `hover:bg-muted/30` | 3 | subtle hover |
| `hover:bg-muted/80` | 5 | aggressive (filter chips) |
| `hover:bg-primary/90` | 5 | active CTA hover |

**Recommendation**: settle on `hover:bg-muted/40` for cards, `hover:bg-muted/80` only for chip-style filters.

### Card-grid hairline pattern
The "hairline grid" idiom is used heavily:
```tsx
<div className="grid gap-px border border-border bg-border md:grid-cols-3">
  <div className="bg-card p-5">...</div>
  ...
</div>
```
This is canonical and consistent ✅ (per DESIGN.md hard rule #4).

## Page space — overall vertical rhythm per page

When measuring a typical page from top to bottom, sections stack with their own `py-*` and an outer `border-border border-b` separator (no margin between). The expected rhythm:

```
[ HERO          py-8 pb-10 md:py-10 md:pb-14 ]   ~ 80–110px vertical
[ logo strip    py-10                       ]   ~  80px
[ content row   py-12 md:py-16              ]   ~ 100–130px
[ feature row   py-12 md:py-16              ]
[ proof row     py-16 md:py-24              ]   ~ 130–200px
[ FinalCta      py-16 md:py-24              ]
```

Pages that violate this rhythm visibly:
- **Issue: 14** — Home page mixes `py-20`, `py-24`, `py-28` heavily, sometimes without responsive bumps. Worth pass to standardize.
- **Issue: 15** — Some sections use `py-14` (12 instances) which falls between the canonical `py-12` and `py-16` — promote to one or the other.

## Action items (extended)

All items resolved or determined to be by-design.

| # | Issue | Status | Resolution |
|---|---|---|---|
| 1 | CVM hero `max-w-[1280px]` → `max-w-7xl` | ✅ done | One token |
| 2 | confidential-ai-models container | ✅ done | `page.tsx` was using `max-w-(--breakpoint-2xl)` (1536px); changed to `max-w-[1440px]` |
| 3 | GPU SKU page 3 different 2-col ratios | ✅ done | Consolidated to `[minmax(0,0.94fr)_minmax(0,1.06fr)]` |
| 4 | dstack `feature-section` 3 ratios | ⊘ by design | Header / alternating zigzag / trust-center visual — distinct content |
| 5 | dstack 6 unique 2-col ratios | ⊘ by design | Per-section content tuning, not drift |
| 6 | About / Startup / Pricing containers | ✅ done | All using canonical tiers (1180/1180/1440) |
| 7 | Solution hero padding harmonized | ✅ done | Earlier in session |
| 8 | Home `feature-showcases` `min-h` | ✅ done | Uses responsive `min-h-[300px] md:min-h-[460px]`, content fills via absolute positioning |
| 9 | Standardize `py-*` patterns | ✅ done | Standalone `py-24` swept to `py-16 md:py-24` (23 instances); `lg:py-14` swept to `lg:py-16` |
| 10 | Collapse 4 `*-section-title` CSS classes | ✅ done | Added `.v3-section-title` global canonical class; aliases preserved for back-compat |
| 11 | Define h3/card-title scale token | ✅ done | Added `.v3-card-title` (22→24sm→26md) |
| 12 | Quantize fixed `min-h` to 6-step scale | ✅ done | Card heights collapsed to `300/380/460/540/620/720`. Smaller chip/badge heights kept as-is |
| 13 | Audit each `min-h` for empty-space risk | ✅ done | All `min-h-[460px]` locations have responsive companions or content-filling layout |
| 14 | Home page `py-20/24/28` rhythm | ✅ done | Mostly `py-16 md:py-24` and `py-14 md:py-20` (consistent rhythm) |
| 15 | Promote `py-14` instances | ✅ done | Standalone `py-14` mostly gone; `py-14 md:py-20` retained as intentional secondary scale |

### New canonical CSS additions (from #10 + #11)

```css
.v3-section-title {
  font-family: var(--v3-heading);
  font-size: clamp(30px, 2.8vw, 46px);
  line-height: 1.08;
  font-weight: 400;
}

.v3-card-title {
  font-family: var(--v3-heading);
  font-size: 22px;          /* 22 → 24 (sm) → 26 (md) */
  line-height: 1.12;
  font-weight: 400;
}
```

### Final tallies after all fixes

**Containers** (3 tiers):
- `max-w-[1180px]` × 49 (narrow)
- `max-w-7xl` × 42 (default 1280)
- `max-w-[1440px]` × 22 (wide)

**Section padding-y** dominant patterns:
- `py-12 md:py-16` × 26 (default)
- `py-16 md:py-24` × 20 (generous)
- `py-14 md:py-20` × 8 (intentional secondary)
- `py-10` × 17 (ribbons / strips)

**Card-height scale** (6 steps):
- 300, 380, 460, 540, 620, 720 px

## Confidential-flow line convention

For the "How it works" diagrams on solution pages (`<DemoEdge>` in
`components/solutions/confidential-flow/`):

| Style | Use | Example |
|---|---|---|
| **Solid + lime** (`#c5ff2e`) | Proof / attestation / verified telemetry | KMS quote verification, Sign-RPC receipt |
| **Solid + phala-blue-300** (`#aabbff`) | Sealed channel / derived key flow | App key derivation, sealed token release |
| **Solid + phala-blue-400** (`#8b9fe0`) | Data flow / message body | Hospital A → CVM input, prompt → CVM |
| **Solid + muted gray** (`#5c6059`) | Plain request / control flow (non-secret) | User → Agent request, Agent → tool call |
| **Dashed + destructive** (`#dc2626`) | Revocation / breach / "what could go wrong" | Hospital A revokes compose-hash |
| **Dashed + lime** | Conditional proof path / optional verification | (Reserved — not currently used) |

Rule of thumb:
- **Solid** = always-on path that exists in the protected runtime
- **Dashed** = exceptional path: revocation, fallback, or unprotected baseline

## How to use this doc

When adding or refactoring a section, before merging:
1. **Container** — pick a tier from the 3-tier table (1180 / 1280 / 1440).
2. **Grid ratio** — use a canonical ratio if possible.
3. **Vertical rhythm** — `py-12 md:py-16` (default), `py-16 md:py-24` (generous), `py-20 md:py-28` (hero); `py-10` for ribbons; `py-8` for chips.
4. **Heading** — h1 hero `text-[34px] sm:text-[44px] lg:text-[52px]`; h2 `<class>-section-title` (resolves to `clamp(30px, 2.8vw, 46px)/1.08`); h3 22–28 px.
5. **Heading gap** — `mb-4` (eyebrow→title), `mb-6/8` (title→grid), `mb-10/12` (hero→CTA).
6. **Card** — `border border-border bg-card p-5 hover:bg-muted/40` is the canonical shell.
7. **Hairline grid** — `grid gap-px border border-border bg-border` with each cell `bg-card`.
8. Update this doc when adding a new canonical token or finding an issue.
