# Phala v3 — Style Reference

> Schematic confidential-compute. Bauhaus + CLI lineage.

**Theme:** light-default with parity dark mode.

The v3 voice is *schematic*, not decorative. Where the old marketing voice leaned on illustration, v3 reads like a system diagram: sharp corners, hairline borders, tabular-numeral metadata, lots of negative space, and one phala-lime accent reserved for primary state. Body type uses **ABCDiatype**; display headlines use **ABCArizonaFlare** at 400 (regular) — large sizes, modest weight; the contrast comes from scale, not heaviness. **The system runs on two font families**: Arizona Flare for display, Diatype for everything else (including eyebrows, code chips, and status pills, which use Diatype with tabular numerals via `font-feature-settings: "tnum" 1`). Icons (lucide-react) are restyled globally — square caps, miter joins, 1.25 stroke. Animation is reserved for proof / verification moments (count-ups, scan-line seals, ASCII anime).

## Tokens — Colors

### Base scale (greige / near-neutral)
OKLCH-defined; reads as warm gray with a faint green hue (chroma ~0.005).

| Name | Value | Token | Role |
|---|---|---|---|
| base-50 | `oklch(0.983 0.0034 145.55)` | `--base-50` | Lightest neutral; marketing section bg (#fbfcf8 visual) |
| base-100 | `oklch(0.969 0.0037 146.57)` | `--base-100` | Muted surface, hover states |
| base-200 | `oklch(0.926 0.0048 147.01)` | `--base-200` | Borders + secondary surface |
| base-300 | `oklch(0.869 0.0054 148)` | `--base-300` | Input borders, disabled |
| base-400 | `oklch(0.707 0.0061 149.29)` | `--base-400` | Faded text |
| base-500 | `oklch(0.553 0.0066 150.55)` | `--base-500` | Tertiary text |
| base-600 | `oklch(0.444 0.0065 151.33)` | `--base-600` | `--muted-foreground` |
| base-700 | `oklch(0.373 0.0059 150.75)` | `--base-700` | Body alternate |
| base-800 | `oklch(0.273 0.0051 150.35)` | `--base-800` | `--foreground` (default body) |
| base-900 | `oklch(0.212 0.0048 151.01)` | `--base-900` | Dark card, pre-black |
| base-950 | `oklch(0.139 0.0044 150.49)` | `--base-950` | Dark mode background |
| base-1000 | `oklch(0.091 0.0041 150.95)` | `--base-1000` | Pure-near-black, dark CVM panels |

### Primary (phala lime)
This is the brand accent. Reserve for proof / live / sealed / verified states. Never for body text.

| Name | Value | Token | Role |
|---|---|---|---|
| primary-50 | `oklch(0.986 0.031 118.52)` | `--primary-50` | Cream tint background |
| primary-100 | `oklch(0.968 0.068 119.72)` | `--primary-100` | |
| primary-200 | `oklch(0.939 0.129 121.44)` | `--primary-200` | |
| primary-300 | `oklch(0.896 0.197 123.29)` | **`--primary`** | The default phala-green chip / pulse / live indicator |
| primary-400 | `oklch(0.842 0.237 125.02)` | `--primary-400` | |
| primary-500 | `oklch(0.771 0.231 126.52)` | `--primary-500` | |
| primary-600 | `oklch(0.651 0.197 127.14)` | `--primary-600` | |
| primary-700 | `oklch(0.534 0.157 126.91)` | `--primary-700` | **Hover/active text-primary on light theme** |
| primary-800 | `oklch(0.455 0.125 126.16)` | `--primary-800` | |
| primary-900 | `oklch(0.407 0.102 125.95)` | `--primary-900` | |
| primary-950 | `oklch(0.275 0.072 126.79)` | `--primary-950` | |
| primary-1000 | `oklch(0.190 0.053 127.24)` | `--primary-1000` | Deep cream (dark mode) |

### Phala Blue (periwinkle) — secondary accent
Default text accent on light surfaces for everything that isn't the lime. The "exa blue" of v3.

| Name | Value | Token | Role |
|---|---|---|---|
| phala-blue-50 | `#f0f2ff` | `--phala-blue-50` | |
| phala-blue-100 | `#d5dbf8` | `--phala-blue-100` | Soft tint surface |
| phala-blue-200 | `#bfc8f0` | `--phala-blue-200` | |
| phala-blue-300 | `#aabbff` | `--phala-blue-300` | Filled accent |
| phala-blue-400 | `#8b9fe0` | `--phala-blue-400` | |
| phala-blue-500 | `#6b80cc` | **`--phala-blue-500`** | **Default text accent for ASCII anime / code chips on light theme** |
| phala-blue-900 | `#2d3250` | `--phala-blue-900` | |

> **Removed in 2026 unification**: `--phala-purple-*` and `--phala-orange-*`. The system is now base + primary + phala-blue. Categories that used purple (Memory / RTMR / KMS) or orange (signing / receipt / KMS attestation) reuse `--phala-blue-*` for accent or `--base-*` for muted neutrals.

### Semantic tokens

| Token | Light | Dark | Role |
|---|---|---|---|
| `--background` | `--base-50` | `--base-950` | Page background |
| `--foreground` | `--base-800` | `--base-200` | Body text |
| `--card` | `#fff` | `--base-900` | Card surface |
| `--card-foreground` | `--base-800` | `--base-200` | Card text |
| `--muted` | `--base-100` | `--base-800` | Muted block |
| `--muted-foreground` | `--base-600` | `--base-300` | Muted text |
| `--border` | `--base-200` | `--base-800` | Hairline divider |
| `--input` | `--base-300` | `--base-700` | Input border |
| `--primary` | `--primary-300` | `--primary-300` | Lime — same in both modes |
| `--primary-foreground` | `#000` | `#000` | Text on lime |
| `--ring` | `--primary-300` | `--primary-300` | Focus ring |
| `--destructive` | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` | Red |

## Tokens — Typography

### `ABCArizonaFlare` — Display headlines · `--v3-heading`
- **Substitute:** Georgia, serif
- **Weight:** 400 (regular only — no bold)
- **Sizes used:** 38 / 58 / 64 / 68 / 76 px (hero claims), `clamp(30, 2.8vw, 46)` (section titles)
- **Line height:** 0.96–1.10
- **Letter spacing:** 0
- **Role:** All h1, h2, `.font-display`, `.exa-section-title`, `.exa-hero-claim`, `.dstack-heading`, `.cvm-section-title`. Light weight at large size is the signature.

### `ABCDiatype` — Body, UI, navigation · `--v3-body` / `--v3-ui`
- **Substitute:** "Trebuchet MS", sans-serif
- **Weights:** 400 (regular), 500 (medium), 600 (semibold)
- **Sizes:** 12 / 13 / 14 / 15 / 16 / 18 / 20 px
- **Line height:** 1.18–1.7
- **Letter spacing:** 0
- **Role:** All `<p>`, `<a>`, `<button>`, navigation, body copy, link affordances, h3, the workhorse.

### Mono utility (`font-mono`) · `--v3-mono`
- **Resolves to:** ABCDiatype (same as body), with `font-feature-settings: "tnum" 1, "ss01" 1` and `letter-spacing: 0.01em`
- **Why:** v3 unified to **two** font families (Arizona Flare + Diatype). The previous SuisseIntlMono web-trial was retired. The `font-mono` Tailwind utility still exists so existing usages keep working — it now produces tabular numerals + slightly looser tracking on Diatype, which is enough to read as "metadata" without a separate typewriter face.
- **Sizes:** 9 / 10 / 11 / 12 / 13 px (uppercase eyebrows), 11 / 13 px (inline code)
- **Tracking:** Uppercase metadata: `tracking-wider` / `tracking-[.08em]` for kicker labels
- **Role:** Eyebrows above titles, status pills (`live`, `sealed`, `verified`), filename/path display, ASCII anime, terminal mockups, "Sign-RPC" log rows.

### Internationalization — per-locale font cascade
- **Strategy:** ABC fonts stay first in every cascade so Latin runs (URLs, brand names, numerals) keep their v3 voice. CJK locales get a Noto Serif fallback injected AFTER the ABC fonts; the browser only reaches it for glyphs ABC doesn't carry.
- **Loaded via:** `next/font/google` in `src/lib/fonts.ts` with `preload: false`. Each Noto Serif subset is fetched only when its `:lang()` selector activates in `theme/typography.css`. Latin-only locales pay zero extra bytes.
- **Latin Extended A** (covered by ABC Diatype + Arizona Flare, no extra font):
  - `en` · `fr` · `de` · `nl` · `tr` (every diacritic in `é à ç ô ï ä ö ü ß ş ı ğ`)
- **CJK locales** (one Noto Serif family each):

  | Locale(s) | CJK fallback | CSS variable |
  |---|---|---|
  | `zh-CN` · `zh-TW` (covers both glyph sets) | **Noto Serif SC** | `--font-noto-serif-sc` |
  | `ja` | **Noto Serif JP** | `--font-noto-serif-jp` |
  | `ko` | **Noto Serif KR** | `--font-noto-serif-kr` |

- **Per-locale override** (in `src/app/theme/typography.css`):
  ```css
  :lang(zh) {
    --v3-heading: "ABCArizonaFlare", var(--font-noto-serif-sc), Georgia, serif;
    --v3-body: "ABCDiatype", var(--font-noto-serif-sc), "Trebuchet MS", Arial, sans-serif;
    /* …mirror for --v3-ui and --v3-mono */
  }
  /* :lang(ja) and :lang(ko) follow the same pattern with their respective vars. */
  ```
- **Why Serif (not Sans) for CJK:** chosen by product to mirror Arizona Flare's editorial weight in headlines. Modern Chinese / Japanese / Korean serif (宋体 / 明朝 / 명조) reads as the "formal published" register, which matches the v3 schematic-but-editorial voice better than a geometric sans would.
- **Adding a new locale:**
  1. Add the message file in `src/i18n/messages/<locale>.json`.
  2. If the locale is Latin Extended A, no font work is needed.
  3. Otherwise: import the appropriate Noto Serif from `next/font/google` in `src/lib/fonts.ts`, append its `.variable` to `fontVariables`, and add a matching `:lang(<code>)` block in `theme/typography.css` mirroring the existing CJK pattern.

### Type scale

| Role | Size | Line height | Family | Use |
|---|---|---|---|---|
| caption | 10 / 11 px | 1.0 / 1.5 | mono | Status pills, tag labels |
| eyebrow | 11 / 12 / 13 px | 1.2 | mono uppercase tracking-wider | "PRODUCTS / What is TEE / GPU TEE proof path" |
| body-sm | 13 / 14 px | 1.4–1.6 | body | Card body, captions |
| body | 15 / 16 px | 1.55–1.7 | body | Default paragraph |
| body-lg | 17 / 18 / 20 px | 1.18–1.4 | body | Subtitle / lead text |
| ui | 13 / 14 / 15 px | 1.2 | UI | Button labels, tabs |
| heading-sm | 22 / 24 / 26 px | 1.05–1.15 | display | Card title |
| heading | 28 / 30 / 34 px | 1.05–1.15 | display | Subsection h3 |
| section-title | clamp(30, 2.8vw, 46) | 1.08 | display | h2 |
| hero-claim | 38 / 58 / 64 / 68 / 76 px | 0.96–1.0 | display | h1 |

## Tokens — Spacing & Shape

### Base unit: `4px`. Density: **dense, schematic.** No rounded edges by default.

### Spacing rhythm (used)

| Token | Value | Common use |
|---|---|---|
| `gap-1.5` / `gap-2` | 6 / 8 px | Inline icon + label |
| `gap-3` / `gap-4` | 12 / 16 px | Card internals |
| `gap-6` / `gap-8` | 24 / 32 px | Cards in a row |
| `gap-px` | 1 px | Hairline gutter inside `bg-border` grid |
| `py-12 md:py-16` | 48 / 64 px | Standard section padding |
| `py-16 md:py-24` | 64 / 96 px | Generous section (hero adjacent) |
| `pt-6 pb-10 md:pt-8 md:pb-12` | tightened hero | When density needs tightening |
| Container max-w | 1080 / 1200 / 1280 / 1440 | Section by section; trend toward **1280** |

### Border radius

| Element | Value |
|---|---|
| Default | `0` (sharp) |
| `--radius` | `4px` |
| Buttons | `4px` (`rounded-[4px]`) — never pill |
| Cards / panels | `0` (border + bg, no radius) |
| Inputs | `2-4px` |
| Dot indicators | `rounded-full` (1.5px circle dots) |

### Borders

- `border-border` (1px hairline) is the default panel divider
- `gap-px bg-border` produces hairline grid gutters between cells
- Avoid all `box-shadow` for elevation — use color/border shifts instead
- Hover: `hover:border-primary-700 dark:hover:border-primary` for primary affordances

### Iconography (lucide-react)

Global rule (`globals.css`):
```css
.lucide {
  stroke-width: 1.25;
  stroke-linecap: square;
  stroke-linejoin: miter;
}
```
Schematic, Bauhaus / CLI lineage. Square caps + miter joins differentiate Phala v3 from default lucide round/round.

**Custom domain icons** (`src/components/icons/`):
- Composition family — `[lucide base] + [Lock corner badge]`: `CvmIcon`, `GpuTeeIcon`, `RaTlsIcon`, `GatewayIcon`, `ComposeManifestIcon`, `ComposeRegistryIcon`
- Frame family — `[lucide base] + [sharp inset square]`: `ComposeHashIcon`, `KmsIcon`, `SignRpcIcon`, `AttestationReportIcon`

**Sizing scale**: `xs(12) · sm(16) · md(20) · lg(24) · xl(32) · 2xl(48)`. Default 24 (lg).

### ASCII anime (motion language for proof moments)

Video-style monospace ascii rendered programmatically per-frame at 24fps via `useAsciiAnime` (`src/components/ascii-anime/ascii-renderer.ts`):
- Density ramp `' .:-=+*#%@'` (10-char), maps brightness 0–1 → glyph
- Default canvas: 80×22, font-mono `text-[8px] sm:text-[11px]` `leading-[1]`
- Color: `text-phala-blue-500 dark:text-primary` (light → blue, dark → lime)
- Existing scenes: `CvmCubeAnime`, `GpuCcAnime`, `DualAttestationAnime`, `RaTlsPulseAnime`

## Surfaces

| Level | Token / Value | Role |
|---|---|---|
| 0 | `bg-background` (light: base-50 / dark: base-950) | Page wash |
| 1 | `bg-card` (light: white / dark: base-900) | Card surface |
| 2 | `bg-muted` (base-100 / base-800) | Muted band |
| Inverted dark band | `bg-[#070908]` / `bg-[#0c0d09]` / `bg-[#101310]` | "Trust path" / proof path / Sign-RPC sections |
| Section A | `bg-[#f7f8f3]` | Beige / "marketing" section bg |
| Section B | `bg-[#fbfcf8]` | Lightest section bg |

The previous "Section C cooler grey" (`#f0f1ec`) was consolidated into Section A in 2026.

## Container widths (3-tier system)

The site uses three canonical container widths. Off-token widths (`max-w-[1220px]`, etc.) were consolidated in 2026.

| Tier | Class | Value | Use |
|---|---|---|---|
| Narrow | `mx-auto max-w-[1180px]` | 1180px | Hero text columns, learn pages, forms, contact, about, partnerships. Leaves breathing room inside a 1440 outer section. |
| Default | `mx-auto max-w-7xl` | 1280px | Default content container — most marketing sections, FinalCta dark band, FAQ list, comparison tables. |
| Wide | `container max-w-[1440px]` | 1440px | Full-bleed hero outer section. Pair with a narrow inner. |

Two-tier hero pattern:
```tsx
<section>
  <div className="container max-w-[1440px]">
    <div className="mx-auto max-w-[1180px]">
      {/* hero content */}
    </div>
  </div>
</section>
```

## Components

### Primary CTA button
Small radius (`rounded-[4px]`), height `h-11`, lime fill, dark text.
```tsx
<button className="inline-flex h-11 items-center gap-2 rounded-[4px] bg-primary px-4 text-[15px] text-primary-foreground hover:opacity-90">
  Action
  <ArrowRight className="size-4" />
</button>
```

### Outline / secondary CTA
Card bg, border, foreground text.
```tsx
<a className="inline-flex h-11 items-center gap-2 rounded-[4px] border border-border bg-card px-4 text-[15px] text-foreground transition hover:bg-muted">
  Read docs
  <ExternalLink className="size-4" />
</a>
```

### Terminal CTA — copy command / vibe-code prompt
Sharp corners (`!rounded-none`), height `h-11`, terminal-black shell. The site's
"developer action" pattern, used by both `InlineCommandButton` (copies a CLI
one-liner) and `InlineAgentPromptButton` (copies a multi-step skill prompt for
Claude Code / Cursor / Codex). Both share the same shell so they read as a
family. Always paired with a lucide `Copy` icon in `text-primary` (lime).

```tsx
// CLI variant — copies a phala command
<button className="inline-flex h-11 items-center gap-2 !rounded-none border border-[#070908] bg-[#070908] px-4 font-mono text-[14px] text-white hover:border-primary/70">
  <Copy className="size-4 text-primary" />
  <span className="text-primary">$</span>
  phala deploy
</button>

// Vibe-code variant — copies a paste-into-AI-agent prompt
<button className="inline-flex h-11 items-center gap-2 !rounded-none border border-[#070908] bg-[#070908] px-4 text-[14px] text-white hover:border-primary/70">
  <Copy className="size-4 text-primary" />
  Vibe coding
</button>
```

**Dark-band override.** When placed inside an inverted-dark section
(`bg-[#070908]` / `bg-[#0c0d09]` etc.), pass a className to invert the shell
to white-on-dark so the button still reads as a button:
```tsx
className="border-white/15 bg-white/[0.04] text-white hover:border-white/40 hover:bg-white/10"
```

### Eyebrow + title pair
The standard section header rhythm.
```tsx
<p className="font-mono text-xs uppercase tracking-[.08em] text-muted-foreground">
  GPU TEE proof path
</p>
<h2 className="mt-4 font-display text-[clamp(30px,2.8vw,46px)] leading-[1.08]">
  What Phala handles for the CVM path.
</h2>
```

### Status pill (live / sealed / verified)
```tsx
<span className="inline-flex items-center gap-1.5 border border-border bg-card px-2 py-1 font-mono text-[10px] uppercase tracking-wider">
  <span className="size-1.5 rounded-full bg-emerald-500 animate-[exa-status-blink_1.4s_ease-in-out_infinite]" />
  live
</span>
```

### Hairline grid (n cards in a row)
```tsx
<div className="grid gap-px border border-border bg-border md:grid-cols-3">
  <Cell className="bg-card p-5">…</Cell>
  <Cell className="bg-card p-5">…</Cell>
  <Cell className="bg-card p-5">…</Cell>
</div>
```
The `gap-px` creates 1px gutters that read as the `bg-border` color showing through.

### Code block (Sign-RPC / cURL idiom)
```tsx
<pre className="bg-[#0c0d09] p-3 font-mono text-[11px] leading-relaxed text-white/85">
  <span className="text-emerald-300">$ phala deploy</span>
  <span className="text-amber-300">x-phala-receipt-sig: 0x9c..</span>
  <span className="text-cyan-300">x-phala-compose-hash: 0xa1..</span>
</pre>
```
Use emerald for shell prompts, amber for receipt/signature, cyan for compose-hash, white/85 for body.

### Card hover
The card+icon coordinated hover: card border darkens to `primary-700`, icon turns same color.
```tsx
<div className="group flex flex-col gap-3 bg-background p-4 transition-colors hover:bg-muted/50">
  <Icon className="size-5 stroke-1 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:text-primary-700 dark:group-hover:text-primary" />
  <h3 className="text-base text-foreground">{title}</h3>
  <p className="text-xs text-muted-foreground">{body}</p>
</div>
```

### Footer / sitemap
Footer is a structured navigation surface, not a full sitemap dump.

- Use the phala-blue tint family for footer chrome: `bg-phala-blue-100` outer wash, `bg-phala-blue-50` cells, `border-phala-blue-300` gutters.
- Container target: `max-w-[1440px] px-5 sm:px-8 lg:px-12`.
- Group links into decision buckets, usually `Build`, `Platform`, `Solutions`, `Proof`, `Learn`, `Company`.
- Avoid duplicated Blog/Learn/docs links across multiple groups.
- Use `gap-px border bg-phala-blue-300` grid gutters, matching the menu/card system.
- Keep footer text compact: group headings use mono `text-[11px] uppercase tracking-[0.14em]`; links use body `text-[14px]`.
- Social/status/legal are a separate bottom grid, not mixed into navigation columns.

### Report cards
Success-story and report cards should read like documents, not poster ads.

- Keep images in a fixed media region (`grid-rows-[150px_1fr]` or equivalent), with text on a clean card surface.
- Do not place long descriptions directly over variable imagery.
- Use max 3 columns for report grids (`sm:grid-cols-2 lg:grid-cols-3`) so category, title, and stats remain legible.
- Show only the strongest 1–2 stat rows on cards. Full detail belongs on the slug page.
- Use a direct CTA (`Talk to expert`) on success-story list/detail pages when the page is evidence-led.

### PDF report embed
PDF reports are document content. Keep the viewer quiet.

- Put actions above the embed: `Open in new tab`, `Download PDF`, and any sales CTA.
- Embed the PDF itself without redundant filename/status/helper chrome.
- Use page-fit anchors for A4 portrait reports: `#page=1&view=Fit&zoom=page-fit&pagemode=none&toolbar=0&navpanes=0`.
- Constrain wide pages with a document frame such as `max-w-[980px]` so portrait PDFs do not become clipped landscape canvases.

## Do's and Don'ts

### Do
- Reserve `text-primary` (lime) for *proof states* — verified, sealed, live, attested. Not body copy.
- Use `text-phala-blue-500 dark:text-primary` for the secondary accent (ASCII anime, code-comment chips, charts).
- Use ABCArizonaFlare at 400 weight for h1/h2 — light weight, big size, modest tracking.
- Use `font-mono` (resolves to ABCDiatype with tnum/ss01) uppercase tracking-wider for eyebrows, status pills, log rows, terminal output.
- Use `gap-px border bg-border` to produce hairline grids; the gutter IS the border color.
- Use `0` border radius by default. `rounded-[4px]` for buttons / chips.
- Use `lucideRestyle` (square caps, miter joins, 1.25 stroke) for every lucide icon — already enforced globally.
- Use ASCII anime for proof moments (CVM boot, RA-TLS handshake, GPU CC seal). Reserve for hero / large illustration slots.
- Use 1px hairline borders + slight bg shifts for elevation. Never `box-shadow` for marketing.
- Match heights with `lg:items-stretch` + `mt-auto` to bottom-align CTAs.

### Don't
- Don't use rounded-full / pill buttons. Sharp corners only.
- Don't use heavy display weights (>500) for hero claims.
- Don't introduce shadows for depth — use color shifts.
- Don't introduce new saturated palettes; stick to lime + phala-blue + phala-purple + phala-orange + base.
- Don't use the lime accent for body text on light bg — too pale. Use `primary-700` if you must.
- Don't put body content inside `<article>`/`<div>` with hover effects unless it's a real link — clickable affordances must be `<a>` or `<Link>`.
- Don't add PDF filename/status/helper chrome when the page already has report actions and context.

## Layout

- **Container max-width:** target **1280px** (with `px-5 sm:px-8 lg:px-12` horizontal padding). Wider hero pages can use `1440px`. Avoid `max-w-7xl` (= 1280) without padding.
- **Section padding:** `py-12 md:py-16` is the default. Heroes slightly larger (`md:py-20+`); explainer sections can drop to `py-10`.
- **Section dividers:** `border-border border-b` between sections, or alternating bg colors (white → `#f7f8f3` → `#fbfcf8`).
- **Grid systems:** Cards in 2-4 columns via `lg:grid-cols-[1.12fr_0.88fr]` or `sm:grid-cols-2 lg:grid-cols-3` — fractional ratios reserved for asymmetric layouts.
- **Mobile:** stack vertically with `gap-6` to `gap-8`. Most grids use `lg:` breakpoint to switch to multi-column.

## Voice

The brand is *security-by-construction*, not *security-by-claim*. Copy reads like a system spec rather than a sales pitch:
- Concrete primitives ("compose-hash IS the policy")
- Hardware names + spec values ("Intel TDX + H100", "288GB HBM3e")
- Verifiable receipts ("x-phala-receipt-sig", "Sign-RPC")
- Schematic over decorative ("Two-hop RA-TLS, all the way to the model")

Avoid: "revolutionary", "world-class", "AI-powered", "next-generation", "cutting-edge".
Prefer: "verified", "sealed", "attested", "verifiable offline", "compose-hash bound".

## Quick reference

| Need | Token / Class |
|---|---|
| Page bg | `bg-background` |
| Card bg | `bg-card` |
| Body text | `text-foreground` |
| Muted text | `text-muted-foreground` |
| Primary accent | `text-primary` (chips/states) · `text-primary-700 dark:text-primary` (text on light) |
| Secondary accent | `text-phala-blue-500 dark:text-primary` |
| Hairline divider | `border-border` |
| Section gutter | `gap-px bg-border` (inside grid) |
| Display font | `font-display` (ABCArizonaFlare) |
| Body font | `font-sans` / inherited (ABCDiatype) |
| Mono utility | `font-mono` (ABCDiatype + tnum/ss01) |
| Standard radius | `rounded-[4px]` (buttons) — `0` everywhere else |
| Button height | `h-11` |
| Section padding | `py-12 md:py-16` |
| Container | `mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12` |

## Files of record

- Color tokens: `src/app/theme/colors.css`
- Type tokens: `src/app/theme/typography.css` (font CSS vars), `src/app/globals.css` (`@font-face`)
- Global icon restyle: `src/app/globals.css` (`.lucide` rule)
- Custom domain icons: `src/components/icons/`
- ASCII anime renderer: `src/components/ascii-anime/`
- Exa typography component (per-page font scope): `src/components/product/exa-typography.tsx`
