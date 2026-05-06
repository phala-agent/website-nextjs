# Phala v3 Icon Design Brief

**For:** Claude Design (or human illustrator) producing the unified icon batch
**Site:** phala.network — v3 design system
**Owner:** Marvin
**Date:** 2026-05-05

---

## 1. Brand foundations (the v3 design tokens already in the codebase)

### 1.1 Colors (OKLCH, defined in `src/app/theme/colors.css`)

#### Primary scale — Phala lime
| Token | Value (OKLCH) | Hex equiv | Use |
|---|---|---|---|
| `--primary-300` | `oklch(0.8962 0.1971 123.29)` | `#c5ff2e` | Brand accent / "ours" |
| `--primary-400` | `oklch(0.8421 0.2371 125.02)` | `#bef631` | Heightened accent |
| `--primary-500` | `oklch(0.7708 0.2308 126.52)` | `#a3d124` | Body-on-primary |

#### Base scale — paper / charcoal (greenish-neutral)
| Token | Hex equiv | Use |
|---|---|---|
| `--base-50` | `#f7f8f3` | Cream paper |
| `--base-100` | `#fbfcf8` | Card paper |
| `--base-300` | `#d8d6cc` | Muted divider |
| `--base-600` | `#6b6d67` | Muted-foreground |
| `--base-800` | `#2d2f29` | Foreground (primary text) |
| `--base-1000` | `#090b0a` | Trust black |

#### Phala blue (periwinkle) — system "secured" / "data" tone
| Token | Hex |
|---|---|
| `--phala-blue-300` | `#aabbff` |
| `--phala-blue-400` | `#8b9fe0` |
| `--phala-blue-500` | `#6b80cc` |

#### Phala orange — output / receipt tone
| Token | Hex |
|---|---|
| `--phala-orange-300` | `#f5902c` |
| `--phala-orange-400` | `#d87a20` |

#### Phala purple — model / weight tone
| Token | Hex |
|---|---|
| `--phala-purple-300` | `#b88fd0` |
| `--phala-purple-400` | `#9b6bbf` |

#### Semantic colors
| Concept | Token | Hex |
|---|---|---|
| verified / attested | emerald-600 | `#059669` |
| denied / revoked | red-500 | `#ef4444` |
| sealed / data | phala-blue-500 | `#6b80cc` |
| signed / output | phala-orange-300 / amber-500 | `#f5902c` |
| brand / trust | primary-300 | `#c5ff2e` |

### 1.2 Typography

| Family | CSS var | Used for |
|---|---|---|
| **ABCArizonaFlare** (serif display) | `--v3-heading` | Headlines, big numbers |
| **ABCDiatype** (sans body) | `--v3-body` / `--v3-ui` | All body copy, buttons, labels |
| **SuisseIntlMono** (mono) | `--v3-mono` | Kickers, code, status pills, hash labels |

Icons should pair with these — none of the icons should compete with the type. Treat icons as "punctuation," not as primary visual elements.

### 1.3 Geometry

- **Border radius:** `0` (sharp corners everywhere on solution pages). Icon boxes/frames must follow this.
- **Strokes:** site uses 1px and 1.5px hairline borders almost universally.
- **Shadows:** soft `0_8-22px_rgba(0,0,0,0.12-0.18)` drop shadows. Icons should not have built-in shadows; rely on container.
- **Grid:** site is built on 4px / 8px spacing grid. Icons must align to it.

---

## 2. Icon design language

### 2.1 Visual rules (must hold across the whole batch)

1. **Frame size:** `24 × 24` pixel canvas (artboard).
2. **Stroke weight:** `1.5px` for outlines. No thicker strokes anywhere. Filled marks may have `0.75px` inner detail strokes.
3. **Stroke caps:** `square` (no round caps). No round joins.
4. **Sharp corners only.** No rounded box corners. No tapered ends. The site is hard-edged.
5. **No perspective / 3-D.** Icons are flat orthographic. No isometric, no drop shadows.
6. **No gradients in static icons.** Single solid color (`currentColor` in SVG). Animated icons may transition between tokens but must hold solid at any frame.
7. **Optical alignment** at 24 px. Reads at 16 px without losing the silhouette.
8. **Negative space:** ≥ 2 px padding from artboard edge to outermost ink. Most icons should occupy a 20×20 inner box.
9. **Stroke vs. fill mix:** prefer outlined glyphs. Use solid fill only for emphasis points (e.g., "filled dot = signed; empty dot = pending" in `multi-sig`).
10. **Square / box drawing aesthetic:** the site already leans on box-drawing characters and rectangular tiles. Icons should echo that — rectangles, right angles, modular grids preferred over organic blobs.

### 2.2 What to avoid

- ❌ Gradients, glows, soft shadows
- ❌ Rounded corners (the site is sharp)
- ❌ Gradient meshes, translucent overlays
- ❌ Decorative flourishes (the site is utilitarian)
- ❌ Anthropomorphic faces / characters
- ❌ Photo-realism
- ❌ Color outside the listed tokens

### 2.3 Reference visual feel

- **Bauhaus modular** — strict grid, primary forms (square / circle / triangle), no embellishment
- **Schematic / diagrammatic** — like a circuit symbol or industrial-control diagram
- **CLI / terminal lineage** — many of these icons live next to mono text, so they should feel like glyphs you could imagine being drawn with `─ │ ┌ ┐ ▓ ░`

Closest mood references: SuisseInt typography specimens, the Telos Health Atlas, Nothing OS dot-matrix marks, classic Otl Aicher transport pictograms.

---

## 3. Sizing scale (the canonical 6 sizes)

Currently the site has 11 different icon sizes scattered across components. **Snap everything to these 6 only.**

| Token | Pixel | When to use |
|---|---:|---|
| `xs` | 12 | Inline glyph in body text, status pill prefix, mono kicker prefix |
| `sm` | 16 | Mode chip headers, table cell glyphs, action log Tool column |
| `md` | 20 | Default — navbar dropdown items, button glyphs, list bullets |
| `lg` | 24 | Section eyebrows, major card labels, footer column heads |
| `xl` | 32 | `MajorFeature` 2-up card icon, hero CTA glyph |
| `2xl` | 48 | Hero sub-illustrations, big proof card glyph |

Each icon is designed once at 24×24 (the `lg` size) and scales to all others — must read at 12px without becoming muddy.

---

## 4. Color application rules

| Surface | Color treatment |
|---|---|
| Inline next to body text | `currentColor` — inherits |
| `StatusPill: live` | `text-emerald-600` |
| `StatusPill: beta` | `text-phala-blue-500` |
| `StatusPill: forming` | `text-amber-600` |
| `StatusPill: ready` | `text-emerald-600` |
| `StatusPill: busy` | `text-phala-orange-300` |
| `StatusPill: denied` | `text-red-500` |
| Brand highlight (Phala-only feature) | `text-primary` (lime) |
| Trust accent (sealed / data) | `text-phala-blue-500` |
| Output / receipt accent | `text-phala-orange-300` |
| Muted | `text-muted-foreground` |
| On dark trust panel (`bg-base-1000`) | `text-primary` for highlight, `text-base-50` for body |

**Rule:** every static icon must be designed in pure `currentColor` (single-color SVG, no fills). Color is applied via the parent's `color:` property at the use site.

---

## 5. File output specs

### 5.1 SVG static icons

```xml
<!-- Required SVG header -->
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.5"
  stroke-linecap="square"
  stroke-linejoin="miter"
  aria-hidden="true">
  <!-- paths here -->
</svg>
```

- File name pattern: `kebab-case.svg` — e.g., `vault.svg`, `compose-hash.svg`, `multi-sig.svg`
- No inline `style` attributes
- No `class` attributes (they're applied at consumer site)
- Single root `<svg>`, no wrappers
- Optimize with SVGO (`removeViewBox: false`, `removeDimensions: false`)

### 5.2 Animated icons (Lottie OR ASCII frames)

Two formats accepted:

**Format A — Lottie JSON** (for content surfaces, `MajorFeature` cards, hero sub-illustrations):
- 24×24 native, exportable from After Effects or Lottielab
- Loop length: 2.0 s ± 0.4 s
- Easing: `cubic-bezier(0.4, 0, 0.2, 1)` (ease-out-quart)
- ≤ 4 KB JSON each, no raster
- Single solid color via `currentColor`-equivalent (export as a tinted shape layer)
- Pause on `prefers-reduced-motion`

**Format B — ASCII frame array** (for mono surfaces — terminals, action logs, mode chips):
- Output as a JSON file: `[{"frame": "●··", "duration": 240}, {"frame": "·●·", "duration": 240}, ...]`
- Each frame is a fixed-width string (3 / 4 / 5 / 6 chars wide depending on glyph)
- Frame duration in milliseconds
- Total loop ~1.5–2.5 s

### 5.3 Naming convention

```
public/glyphs/
├── static/
│   ├── vault.svg
│   ├── compose-hash.svg
│   ├── multi-sig.svg
│   └── ...
├── animated/
│   ├── multi-sig.lottie.json
│   ├── ra-tls.lottie.json
│   ├── status-live.ascii.json
│   └── ...
└── menu/
    ├── confidential-vm.svg
    ├── confidential-ai-models.svg
    └── ...
```

---

## 6. Static icon batch — 58 glyphs to design

All at 24×24, single-color (`currentColor`), 1.5px stroke unless marked.

### 6.1 Architecture & primitives (8)

| ID | Brief | Visual cue |
|---|---|---|
| `vault` | Sealed data container | Rectangle box with shaded interior + lock dot at top-center |
| `compose-hash` | Hash-as-identity | `0x` prefix glyph fused with 6 dots/dashes representing hash bytes |
| `attested-launch` | Boot + TDX quote | Square CVM block with up-arrow "boot" + a dotted ring around quote stamp |
| `key-derive` | HKDF flow | Key glyph → arrow → smaller key (parent → derived) |
| `ra-tls` | Mutual handshake | Two rectangles facing each other with a `⇄` certificate exchange between |
| `multi-sig` | Co-approval | Three filled circles + one open circle in a row, with a tally bracket above |
| `kill-switch` | On-chain revoke | Rectangle with a strong diagonal X stamped over it; chain-link below |
| `signed-receipt` | Sign-RPC envelope | Document outline with a wax-seal-style 4-pointed star at corner |

### 6.2 Outputs / artifacts (4)

| ID | Brief | Visual cue |
|---|---|---|
| `signed-manifest` | Training manifest | Stacked-document glyph with a hash row + seal mark |
| `dp-aggregate` | Differential-privacy aggregate output | Sigma symbol over a cluster of dots, with a single dot exiting through a slit |
| `action-log` | Tamper-evident log entry | Horizontal lines (log rows) with a tiny seal at right margin |
| `sign-rpc` | Generic signing call | Pen tip touching a square, with a small chain link below |

### 6.3 Training-stack phases (7) — for `PhasePill`

These are tighter than 24×24; design at 16×16 native, with a 24×24 viewBox padded.

| ID | Brief | Visual cue |
|---|---|---|
| `phase-sft` | Supervised fine-tuning | Prompt arrow → response (input → output) |
| `phase-dpo` | Preference optimization | Two thumbs (one up, one down) |
| `phase-rlhf` | Reward + PPO | Loop arrow with a `+/-` reward node |
| `phase-lora` | Low-rank adapter | Small block on a larger block (adapter on base) |
| `phase-qlora` | 4-bit QLoRA | LoRA block with `4` bit marks |
| `phase-continued-pt` | Continued pre-training | Stream of tokens flowing into a cylinder |
| `phase-multimodal` | Vision + text | Image rectangle + text rectangle merged |

### 6.4 Status states (6) — for `StatusPill`, both static and as live-pulse animation

| ID | Brief | Visual cue |
|---|---|---|
| `status-live` | Running, healthy | Filled circle with a faint pulse ring around it |
| `status-beta` | In-test | Half-filled circle (vertical division) |
| `status-forming` | Pre-launch | Dashed/dotted circle outline |
| `status-ready` | Ready, not running | Solid checkmark in a square |
| `status-busy` | In-use, capacity-bound | Two arrows in a tight rotation |
| `status-denied` | Denied / revoked | Filled circle with a horizontal bar through it |

### 6.5 Compliance badges (6) — for compliance strips

Stylized as 24×24 hexagonal seals (not photographic logos). They are *abstractions of* the standards, not the official marks.

| ID | Brief |
|---|---|
| `compliance-hipaa` | Hexagon with a medical cross inside |
| `compliance-gdpr` | Hexagon with EU-flag stars dot pattern |
| `compliance-pci` | Hexagon with a card chip silhouette |
| `compliance-soc2` | Hexagon with a checkmark + audit trail line |
| `compliance-iso-27001` | Hexagon with a globe + lock |
| `compliance-ffiec` | Hexagon with a balance/scale |

### 6.6 Hardware-backed concepts (4) — abstract, not vendor logos

| ID | Brief | Visual cue |
|---|---|---|
| `tdx-cvm` | Confidential VM block | Square outline + interior "memory rows" + dotted border indicating isolation |
| `gpu-confidential` | GPU in CC mode | Stylized GPU silhouette (rectangular die + outputs) with lock overlay top-right |
| `enclave` | Encrypted memory | Chip silhouette with a key inside |
| `attested-mem` | Memory + quote | 4×4 dot grid with a small seal stamp at corner |

### 6.7 Agent surfaces (7) — left rail of agents page categories

| ID | Brief |
|---|---|
| `cat-personal` | Phone outline with a small "you" silhouette |
| `cat-coding` | Terminal `>_` prompt in a rectangle |
| `cat-security` | Shield + on-chain revoke combined |
| `cat-financial` | Wallet outline with a coin |
| `cat-social` | Broadcast tower with two ripples |
| `cat-memory` | Stack of three sealed shards (small rectangles) |
| `cat-mcp` | Plug + socket icon (MCP connector) |

### 6.8 Tool-class glyphs (5) — for action-log Tool column

| ID | Visual cue |
|---|---|
| `tool-read` | Document with a read-arrow exiting |
| `tool-write` | Document with a pen tip entering |
| `tool-sign` | Document with a wax-seal mark |
| `tool-search` | Document with a magnifier overlapping |
| `tool-delete` | Document with a strikethrough |

### 6.9 Trust inset glyphs (3) — for "0 by construction" rows

These are intentional **negation** marks. Design as the positive icon with a clear strikethrough.

| ID | Visual cue |
|---|---|
| `inset-no-oauth-on-host` | Key glyph with diagonal strike |
| `inset-no-plaintext` | Memory grid with strike |
| `inset-no-kms-access` | Two-people glyph with strike |

### 6.10 Reusable arrow / connector glyphs (3)

| ID | Visual cue |
|---|---|
| `compute-to-data` | Arrow flowing INTO a vault (data page motif) |
| `data-stays` | Vault glyph with anchor underneath |
| `signed-out` | Vault glyph with a seal-stamped output arrow exiting |

### 6.11 Menu / navbar replacements (5)

The navbar currently uses generic lucides for the **product family** that should become domain-specific glyphs. (Other navbar items keep their lucides — these are the only swaps.)

| Current item | Current lucide | Replace with new glyph |
|---|---|---|
| `Confidential VM` | `Server` | `confidential-vm` (custom: dotted-border CVM tile) |
| `Confidential AI Models` | `Brain` | `confidential-ai-models` (custom: brain-in-a-box, filled) |
| `GPU TEE` | `Gpu` | `gpu-tee` (custom: GPU silhouette + dotted enclave outline) |
| `dStack` | `Layers` | `dstack` (custom: 3 stacked tiles with bottom one in primary lime) |
| `Trust Center` | `ShieldCheck` | `trust-center` (custom: shield with on-chain dot pattern inside) |

### 6.12 Other (5)

| ID | Brief |
|---|---|
| `attested` | Single check-stamped seal mark — used in section eyebrows |
| `verified-offline` | Document with a check + "no-cloud" cross above |
| `cross-chain` | Two interlocked chain links |
| `oauth-token` | Token glyph with rotating refresh ring |
| `rate-limit` | Gauge / dial glyph |

---

## 7. Animated icon specs (12 total)

These are the icons that benefit most from motion. **Each animation must be derived from the matching static icon — same shapes, just transitioning between states.**

| ID | Source state | End state | Notes |
|---|---|---|---|
| `multi-sig` | `○○○○` (no signers) | `●●●●` (quorum) | Step through one filled dot at a time, ~280ms each, then hold quorum 800ms |
| `ra-tls` | Two boxes apart | Two boxes joined by a sealed line | Box 1 flickers a pulse first, then box 2 receives, then line locks. ~1800ms loop |
| `key-derive` | One key glyph | Key + derived key (smaller, child) | Parent emits a particle that morphs into child key |
| `attested-launch` | Empty CVM | CVM with quote stamp | CVM "fills" then stamp drops in from above |
| `revoke-onchain` | Live compose-hash | Strikethrough + denied | Strike sweeps left to right ~600ms, then the underlying glyph fades to muted |
| `compute-to-data` | Arrow at left | Arrow inside vault | Arrow travels right into vault, vault closes |
| `dp-aggregate` | Cluster of dots | Single dot exiting through slit | Dots shuffle/merge then one exits, ~1600ms |
| `signed-receipt` | Document, no seal | Document with seal + chain | Seal drops, chain reveals beneath |
| `status-live` | (single state) | Heartbeat pulse | Two-frame pulse: opacity 0.6 → 1 → 0.6, 1.4s loop |
| `status-busy` | (single state) | Rotating arrows | 360° rotation over 1.6s, linear |
| `status-forming` | (single state) | Dotted circle rotation | Dashes rotate around the circle, 2.4s linear |
| `kill-switch` | Compose-hash glyph | Strikethrough version | Diagonal strike paints in over 500ms |

### Animation timing standards

- **Loop length:** 1.5–2.5 s
- **Easing:** `cubic-bezier(0.4, 0, 0.2, 1)` (ease-out-quart) for content motion; `linear` for spinners
- **Stagger between elements:** 80–120 ms
- **Pause on `prefers-reduced-motion`:** show end-state static frame only

---

## 8. Navbar menu icon swap-map

Current navbar icons use generic `lucide-react` shapes. The brief in §6.11 lists 5 to replace. **All other navbar items keep their lucide icons unchanged** — these are content-shape icons, not Phala-specific concepts, so they don't need custom design.

For reference, the navbar items NOT being replaced (kept as lucide):
`H100/H200/B200` (`Gpu`), `vs AWS Nitro / vs GCP / vs Tinfoil` (`ChartBar`), `Private AI Data` (`Lock`), `Private AI Inference` (`Brain`), `Private Training` (`Sparkles`), `AI Agents` (`Bot`), `Financial AI` (`ChartBar`), `Legal AI` (`Briefcase`), `Healthcare AI` (`ShieldCheck`), `AI SaaS` (`Zap`), `Decentralized AI` (`Globe`), `Documentation` (`Book`), `Learn` (`BookOpen`), `Guides / Templates` (`FileCode`), `Service Status` (`ChartBar`), `Startup Program` (`Rocket`), `Blog` (`Newspaper`), `Compliance` (`ShieldCheck`), `Ecosystem/Partnerships` (`Users`), `Ambassador Program` (`Award`).

Note: in a follow-up phase we may swap `Private AI Data → vault`, `Private AI Inference → enclave`, `Private Training → key-derive`, `AI Agents → category-mcp` (or similar), once the domain glyph batch is delivered. **For this brief, only the 5 product-family swaps in §6.11 are in scope.**

---

## 9. Deliverable structure

When the batch is delivered, place files in:

```
public/glyphs/
├── static/                 ← all 58 static SVGs from §6
├── animated/               ← all 12 animated artifacts from §7
│                           (.lottie.json or .ascii.json per item)
└── menu/                   ← the 5 navbar replacements from §6.11

src/components/icons/
├── DomainGlyph.tsx         ← <DomainGlyph id="vault" size="lg" />
├── PhasePillIcon.tsx       ← maps PhasePill id → glyph
├── StatusPillIcon.tsx      ← maps StatusPill id → glyph (with anim)
└── registry.ts             ← single map: { vault: '/glyphs/static/vault.svg', ... }
```

### Per-icon output

For each glyph, deliver:
1. The `.svg` (or `.lottie.json`) at native 24×24
2. A 1× PNG preview at 64×64 (for design review only)
3. (Optional) a one-line note on what it depicts, in case naming becomes ambiguous

### Final review pass

Before delivery, do a **shrink test**: paste all icons at 16 × 16 in a row on a `bg-base-50` paper background. If two icons read as the same silhouette at that size, redesign one of them. The icons must be mutually-distinguishable at thumbnail scale.

---

## 10. References & inspiration

- The site's own **GPU comparison columns** in `/gpu-tee/sections/comparison.tsx` — note the bar/box vocabulary
- The **brain-assembly animation** on `/solutions/private-training` — note how everything is a 14×9 pixel-art grid; icons should feel like glyphs from that same grid
- The **mockup chrome** (Mac terminal, iPhone, Browser frames) — the icon language must be consistent with the chrome these mockups draw with
- The page screenshots in `/Users/marvin/website-nextjs/docs/plans/` for visual context

---

## 11. Hand-off checklist

- [ ] All 58 static SVGs at 24×24
- [ ] All 12 animations as Lottie JSON or ASCII-frame JSON
- [ ] All 5 navbar replacements
- [ ] Shrink-test passed (icons readable at 16 px, distinct from each other)
- [ ] All files use `currentColor` only
- [ ] Per-token color demo (lime, phala-blue, emerald, red) on each icon to confirm tinting works
- [ ] `prefers-reduced-motion` static fallback for every animation

Total: **75 deliverables** (58 static + 12 animated + 5 menu).
