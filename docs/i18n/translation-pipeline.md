# Translation Pipeline

The website i18n layer uses committed message JSON files plus an opt-in
Lingo.dev compiler path for hardcoded JSX copy. AI translation runs offline,
then generated output is reviewed and committed.

## Current Foundation

- Supported locale codes: `en`, `zh-CN`, `fr`, `de`, `nl`, `tr`.
- URL prefixes: English keeps existing URLs; non-English uses `/zh`, `/fr`,
  `/de`, `/nl`, and `/tr`.
- Locale priorities are based on top traffic countries: English covers the
  United States, Singapore, India, United Kingdom, and most Canada traffic;
  Simplified Chinese covers China and part of Singapore; French covers France
  and French-speaking Canada; German covers Germany; Dutch covers the
  Netherlands; Turkish covers Türkiye.
- Browser detection happens in `src/proxy.ts` because this project runs Next.js
  16 and keeps the App Router under `src/app`.
- Prefixed routes rewrite to the existing app routes, so `/zh/contact` renders
  the same page module as `/contact` with locale context.
- Messages live under `src/i18n/messages`.

## Batch Translation Workflow

Do not translate one page by hand. The expected loop is:

```bash
bun run i18n:extract
OPENAI_API_KEY=sk-... bun run i18n:translate
bun run i18n:check
bun run i18n:coverage
bun run build
```

The default bulk model is `gpt-5.4-mini` in `i18n.json`. Use a stronger review
model only for a later QA pass, not the first bulk translation.

What the scripts do:

1. `i18n:extract` writes `src/i18n/generated/source-manifest.json`.
   - It includes every key from `src/i18n/messages/en.json`.
   - It also scans `src/app`, `src/components`, and `src/data` for hardcoded UI
     prose so old pages can be migrated in batches.
2. `i18n:translate` runs `lingo.dev run` against `i18n.json`.
   - It sends only stale or missing JSON catalog keys to OpenAI.
   - It preserves product names, placeholders, URLs, command snippets, and chip
     names using the prompt in `i18n.json`.
   - It merges results into `src/i18n/messages/<locale>.json`.
   - Add `-- --target-locale zh-CN` to translate one locale while testing.
   - Add `-- --force` to regenerate existing translations after prompt changes.
3. `i18n:check` runs Lingo in frozen mode and fails if catalog translations are
   stale.
4. `i18n:coverage` reports remaining hardcoded UI copy from the extractor.
5. Route groups should be wired to read catalog keys where practical. For broad
   hardcoded JSX coverage, use the Lingo compiler path below instead of editing
   every page by hand.

For full-page coverage, migrate by component category rather than by page:

- Chrome and shared CTAs.
- Cards, tabs, tables, and repeated mockups.
- Hero sections.
- Long explanatory body sections.
- Terminal/demo/mockup labels.

This is faster and safer than translating `/about`, then `/dstack`, then
`/gpu-tee`, because shared components get fixed once.

## OpenAI Batch Work Packages

Use Lingo targets in this order:

1. JSON catalog: chrome, menus, footer, common CTAs, pricing, contact, blog,
   learn, and success story shells.
2. Compiler cache: hardcoded JSX in landing, product, solution, dstack, GPU,
   SKU, comparison, and success detail sections.
3. QA pass: browser screenshots for `/zh`, `/fr`, `/de`, `/nl`, and `/tr` on
   desktop and mobile.

## Lingo Compiler Path

The compiler is intentionally opt-in so local builds and Vercel builds do not
call OpenAI unexpectedly.

```bash
OPENAI_API_KEY=sk-... ENABLE_LINGO_COMPILER=1 LINGO_BUILD_MODE=translate bun run build
ENABLE_LINGO_COMPILER=1 LINGO_BUILD_MODE=cache-only bun run build
```

The config lives in `next.config.ts`. The compiler writes build-time translation
artifacts and should be used after the JSON catalog pass is stable. Keep normal
production builds on committed translations unless the deployment environment
has an explicit OpenAI key and cache policy.

Current note: plain `bun run build` passes. The opt-in compiler smoke test with
`cache-only` currently aborts during Webpack before useful diagnostics, so treat
the compiler as the next hardcoded-copy milestone, not the default deploy path.

## Runtime Rule

Do not translate dynamically during a user request. Runtime model translation is
slow, inconsistent, expensive, and bad for SEO. Use AI only to generate reviewed
static message files.
