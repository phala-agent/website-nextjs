# Vercel Cost Optimization Plan

## Context

The site is deployed on Vercel and currently behaves like a dynamic Next.js app for high-traffic content pages. The first target is not a full static export. The plan is a phased micro-static migration with explicit cache lifetimes and manual invalidation.

Recent usage snapshot:

- 18,740,284 Edge Requests
- 1.55 TB Fast Origin Transfer
- 250h 5m Fluid Active CPU
- 35,172,586 Function Invocations

Vercel Functions screenshot, Production, last 24 hours:

| Route | Invocations | Active CPU |
| --- | ---: | ---: |
| `/blog` | 1.3M | 17h |
| `/posts/[slug]` | 8.6K | 48m |
| `/learn/[slug]` | 2K | 18m |
| `/` | 3K | 9m |
| `/models/[...modelId]` | 3.6K | 3m |
| `/tags/[slug]` | 5.6K | 2m |
| `/learn/tags/[slug]` | 1.2K | 1m |
| `/confidential-ai-models` | 843 | 1m |
| `/success-stories/[slug]` | 1.3K | 47s |
| `/_not-found` | 1.8K | 41s |

Primary conclusion: `/blog` is the first optimization target. It accounts for almost all observed function invocations in the screenshot window.

## Goals

1. Reduce `/blog` function invocations without rewriting the whole site.
2. Keep content freshness controlled through explicit revalidation.
3. Keep each change small enough to rollback independently.
4. Preserve existing publishing behavior and preview routes.
5. Create a repeatable pattern for `/posts`, `/tags`, and `/learn` after `/blog` proves stable.

## Non-goals

- Do not switch the whole project to `output: 'export'` in this plan.
- Do not remove Notion-backed publishing.
- Do not rewrite all i18n routes in the first PR.
- Do not static-cache preview routes such as `/posts/preview/[id]`.
- Do not add Vercel-side logging that increases function invocation volume.

## Current Hot Spots

### Request locale is currently request-header driven

Relevant files:

- `src/app/layout.tsx`
- `src/i18n/server.ts`
- `src/proxy.ts`

The root layout calls `getRequestLocale()`, and `getRequestLocale()` reads `headers()`. This makes routes under the root layout request-dependent.

### Proxy writes the locale cookie on normal page requests

`src/proxy.ts` currently calls `setLocaleCookie()` for ordinary `NextResponse.next()` responses. This adds `Set-Cookie` to page responses and makes them harder to cache safely.

### `/blog` still depends on request locale

Relevant files:

- `src/app/(main)/blog/page.tsx`
- `src/app/(main)/blog/banner.tsx`
- `src/components/post-card.tsx`
- `src/components/navbar4-phala.tsx`
- `src/components/footer.tsx`

`/blog` reads locale from request headers through the layout and some nested components. It also renders many article links; if those links prefetch dynamic article pages, it can amplify function usage.

## Target Architecture

### Before

```txt
Browser
  -> Vercel CDN
    -> src/proxy.ts
      -> set phala_locale cookie
      -> inject x-phala-locale request header
        -> app/layout.tsx reads headers()
          -> /blog renders as dynamic function
```

### After Phase 2

```txt
Browser
  -> Vercel CDN
    -> /blog bypasses locale proxy behavior
      -> static blog route uses explicit locale
        -> ISR cache serves HTML
          -> cache refreshes every 1 hour or by revalidate API
```

## Cache Contract

This plan relies on two cache controls:

1. Time-based revalidation: a route refreshes after a fixed interval.
2. Manual invalidation: publishing actions call `/api/revalidate` by tag or path.

| Route | First target phase | Time-based revalidate | Manual invalidation | Worst-case stale content |
| --- | ---: | ---: | --- | ---: |
| `/blog` | Phase 2 | 3600s | `blog-posts`, `blog-banners`, `path=/blog` | 1 hour |
| `/:locale/blog` | Phase 2b | 3600s | locale-specific paths | 1 hour |
| `/posts/[slug]` | Phase 4 | 86400s | `blog-${slug}`, article path | 24 hours |
| `/tags/[slug]` | Phase 4 | 3600s | `blog-tag-${tag}`, tag path | 1 hour |
| `/learn` | Phase 5 | 3600-7200s | `learn-articles`, learn path | 1-2 hours |
| `/learn/[slug]` | Phase 5 | 86400s | `learn-${slug}`, article path | 24 hours |
| `/posts/preview/[id]` | Never | none | none | always dynamic |

### `/blog` manual invalidation set

When a post is published or updated, refresh:

```txt
tag=blog-posts
tag=blog-banners
tag=blog-rss
path=/blog
path=/zh/blog
path=/fr/blog
path=/de/blog
path=/nl/blog
path=/tr/blog
```

If locale-specific blog routes are not yet implemented, the unused paths should be skipped until Phase 2b.

## Rollout Plan

### Phase 0: Baseline and safety checks

Purpose: record the current behavior before changing code.

Checklist:

- [ ] Capture Vercel Functions screenshot for Production, last 24 hours.
- [ ] Record `/blog` invocations and Active CPU.
- [ ] Record `/posts/[slug]` invocations and Active CPU.
- [ ] Record `/learn/[slug]` invocations and Active CPU.
- [ ] Run header probes:

```bash
curl -I https://phala.com/blog
curl -I https://phala.com/
curl -I https://phala.com/relay-ph/flags
```

Expected current symptoms:

- [ ] `/blog` has `cache-control: private, no-cache, no-store` or equivalent dynamic behavior.
- [ ] `/blog` may set `phala_locale`.
- [ ] `/relay-ph/flags` may set `phala_locale`.

Exit criteria:

- [ ] Baseline numbers are saved in the PR description or issue.

### Phase 1: Proxy and cookie containment

Purpose: reduce accidental compute/cache pollution without changing page rendering.

Planned changes:

- [ ] Exclude `/relay-ph/:path*` from `src/proxy.ts` matcher.
- [ ] Exclude any other pure proxy/analytics paths from locale proxy behavior.
- [ ] Stop setting `phala_locale` on plain `NextResponse.next()` responses.
- [ ] Keep setting `phala_locale` only when the request actually chooses or changes locale.
- [ ] Do not change `/blog` rendering in this phase.

Validation:

```bash
curl -I https://phala.com/relay-ph/flags
curl -I https://phala.com/blog
```

Expected results:

- [ ] `/relay-ph/flags` does not set `phala_locale`.
- [ ] No new 4xx/5xx spike in Vercel Functions.
- [ ] `/blog` may still be dynamic; that is acceptable in Phase 1.

Rollback:

- [ ] Revert the proxy matcher/cookie PR only.

### Phase 2: Static `/blog` island, English first

Purpose: remove the largest observed function route from the hot path.

Planned architecture:

```txt
app/layout.tsx
  static shell only; no request headers

app/(main)/layout.tsx
  current dynamic locale/chrome behavior for existing routes

app/(content)/blog/page.tsx
  static English blog route
  revalidate = 3600
```

Planned changes:

- [ ] Move request-locale providers out of `app/layout.tsx` into route-group layouts.
- [ ] Keep current dynamic behavior under `(main)` for non-blog pages.
- [ ] Move `/blog` out of `(main)` into a static content route group.
- [ ] Create a static locale provider for the blog route with locale fixed to `en`.
- [ ] Refactor `BlogPage` so data and labels accept explicit `locale` instead of reading request headers.
- [ ] Refactor `Banners` so it accepts `locale` or `hrefFor` instead of calling `getRequestLocale()` internally.
- [ ] Keep `getBlogData` behind `unstable_cache` with `revalidate: 3600` and tags `['notion', 'blog', 'blog-posts']`.
- [ ] Disable prefetch for article links rendered on `/blog` while `/posts/[slug]` remains dynamic.
- [ ] Keep `/posts/preview/[id]` dynamic.

Validation:

```bash
curl -I https://phala.com/blog
curl -I https://phala.com/blog
```

Expected results:

- [ ] `/blog` does not set `phala_locale`.
- [ ] `/blog` is not `private, no-cache, no-store`.
- [ ] Repeated `/blog` requests show cacheable behavior.
- [ ] Vercel Functions `/blog` invocations drop materially within the next 24h window.
- [ ] Blog content still renders tags, banners, RSS link, and initial post list.
- [ ] Load-more still works through `/api/posts/[cursor]`.

Manual invalidation test:

```bash
curl "https://phala.com/api/revalidate?token=$REVALIDATE_TOKEN&tag=blog-posts"
curl "https://phala.com/api/revalidate?token=$REVALIDATE_TOKEN&path=/blog"
```

Expected results:

- [ ] Revalidate endpoint returns success.
- [ ] Next `/blog` request refreshes cached content.

Rollback:

- [ ] Revert the Phase 2 PR and restore `/blog` under `(main)`.

### Phase 2b: Localized blog routes

Purpose: restore localized `/blog` behavior without reintroducing request-header rendering.

Planned routes:

```txt
/blog
/zh/blog
/fr/blog
/de/blog
/nl/blog
/tr/blog
```

Planned changes:

- [ ] Add static locale params for supported locales.
- [ ] Generate localized blog pages from the path locale.
- [ ] Ensure proxy does not rewrite locale blog paths into dynamic request-header behavior.
- [ ] Ensure canonical and alternate links are correct.
- [ ] Decide whether `<html lang>` must be static per locale before shipping localized routes.

Validation:

```bash
curl -I https://phala.com/zh/blog
curl -I https://phala.com/fr/blog
```

Expected results:

- [ ] Localized blog routes do not set `phala_locale` during normal page requests.
- [ ] Localized blog routes are cacheable.
- [ ] Language switcher still routes users to the correct path.

Rollback:

- [ ] Remove localized blog routes and keep English `/blog` static.

### Phase 3: Publishing revalidation hardening

Purpose: make the cache freshness contract operational.

Relevant files:

- `src/app/api/revalidate/route.ts`
- `src/app/api/interactions/lib.ts`
- `src/app/api/warm-cache/route.ts`

Planned changes:

- [ ] Ensure publish/update flow refreshes `blog-posts`.
- [ ] Ensure publish/update flow refreshes `blog-banners`.
- [ ] Ensure publish/update flow refreshes `blog-rss`.
- [ ] Ensure publish/update flow refreshes `/blog`.
- [ ] Add locale blog paths when Phase 2b is live.
- [ ] Keep warm-up bounded; do not fetch hundreds of paths in parallel without a cap.

Validation:

- [ ] Publish/update one test post in the existing admin flow.
- [ ] Confirm `/blog` updates after revalidation.
- [ ] Confirm RSS still updates.
- [ ] Confirm no revalidation request loop appears in Vercel Functions.

Rollback:

- [ ] Revert only publishing revalidation changes; time-based revalidation remains as fallback.

### Phase 4: Static `/posts` and `/tags`

Purpose: apply the proven blog pattern to article detail and tag pages.

Planned changes for `/posts/[slug]`:

- [ ] Remove `dynamic = 'force-dynamic'` from public post detail routes.
- [ ] Keep `/posts/preview/[id]` dynamic.
- [ ] Add `revalidate = 86400`.
- [ ] Use Notion tags such as `blog-${slug}` for manual invalidation.
- [ ] Generate known static params if feasible; keep on-demand generation if the build would become too slow.
- [ ] Keep Notion outage fallback behavior where possible.

Planned changes for `/tags/[slug]`:

- [ ] Remove request-locale dependency.
- [ ] Add `revalidate = 3600`.
- [ ] Use `blog-tag-${tag}` for manual invalidation.
- [ ] Disable or limit client prefetch until the route is confirmed cacheable.

Validation:

```bash
curl -I https://phala.com/posts/example-slug
curl -I https://phala.com/tags/Intel%20TDX
```

Expected results:

- [ ] Public post pages are cacheable.
- [ ] Public tag pages are cacheable.
- [ ] Preview pages remain dynamic and private enough for preview use.
- [ ] Function table shows reduced `/posts/[slug]` and `/tags/[slug]` activity.

Rollback:

- [ ] Revert Phase 4 only; `/blog` remains static.

### Phase 5: Static `/learn`

Purpose: repeat the pattern for learn pages after blog and posts are stable.

Planned changes:

- [ ] Convert `/learn` to `revalidate = 3600` or `7200`.
- [ ] Convert `/learn/[slug]` to `revalidate = 86400`.
- [ ] Convert `/learn/tags/[slug]` to `revalidate = 3600`.
- [ ] Add manual invalidation tags: `learn-articles`, `learn-${slug}`, `learn-tag-${tag}`.
- [ ] Keep any preview or draft route dynamic.

Validation:

- [ ] Function table shows reduced `/learn/[slug]` and `/learn/tags/[slug]` activity.
- [ ] Learn index and tag pages update after revalidation.

Rollback:

- [ ] Revert Phase 5 only.

### Phase 6: Sitewide i18n cleanup

Purpose: remove the root cause once high-traffic content pages are safe.

Planned changes:

- [ ] Locale is derived from path, not request headers.
- [ ] `src/proxy.ts` no longer injects `x-phala-locale` for normal pages.
- [ ] Cookie is only a user preference for language switching.
- [ ] `app/layout.tsx` stays request-header free.
- [ ] Route groups explicitly choose static or dynamic behavior.

Validation:

- [ ] No unexpected `Set-Cookie` on static public pages.
- [ ] Main marketing pages are cacheable where possible.
- [ ] Language switcher works across locale paths.
- [ ] SEO canonical and alternate URLs are correct.

Rollback:

- [ ] Revert the i18n cleanup PR; previously migrated content routes remain independently reviewable.

### Phase 7: Media and analytics cost cleanup

Purpose: reduce remaining data transfer and function/image optimization costs.

Planned changes:

- [ ] Move PostHog off Vercel rewrites to PostHog managed reverse proxy or Cloudflare Worker.
- [ ] Ensure `/relay-ph/:path*` never enters locale proxy behavior.
- [ ] Confirm production has `NEXT_PUBLIC_S3_PUBLIC_URL` configured if S3/R2 media is intended.
- [ ] Make `/api/media/*` a fallback path, not the primary media delivery path.
- [ ] Avoid routing already-optimized CDN assets through Vercel Image Optimization.
- [ ] Convert large PNG assets to WebP/AVIF in separate, visual-reviewable batches.
- [ ] Add long-lived cache headers only for versioned or content-hashed assets.

Validation:

- [ ] `/api/media/*` function invocations are low.
- [ ] `/_next/image` usage is expected and bounded.
- [ ] PostHog traffic no longer appears in Vercel proxy/function paths.

Rollback:

- [ ] Revert each media path or analytics proxy change separately.

## Release Checklist Per PR

Use this checklist for every phase.

- [ ] Review `git diff` for unrelated changes.
- [ ] Run typecheck/build command available in the project.
- [ ] Run formatter/linter command available in the project.
- [ ] Run `prek` before reporting completion.
- [ ] Capture before/after response headers for changed routes.
- [ ] Confirm no unexpected `Set-Cookie` on static public routes.
- [ ] Confirm no 4xx/5xx increase in Vercel Functions.
- [ ] Record rollback command or revert plan in the PR body.
- [ ] Wait at least one 24h usage window before starting the next high-traffic route phase.

## Header Probe Checklist

For each route changed in a phase, run:

```bash
curl -I https://phala.com/<route>
curl -I https://phala.com/<route>
```

Record:

- [ ] `cache-control`
- [ ] `cdn-cache-control`
- [ ] `vercel-cdn-cache-control`
- [ ] `x-vercel-cache`
- [ ] `x-matched-path`
- [ ] `set-cookie`
- [ ] `vary`

Static public pages should generally avoid:

- [ ] `set-cookie: phala_locale=...`
- [ ] `cache-control: private, no-cache, no-store`

## Risk Register

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Root layout provider move breaks old pages | High | Keep old dynamic behavior inside `(main)` route group first. |
| `/blog` cache serves stale content after publishing | Medium | Use both `revalidate = 3600` and manual `tag/path` invalidation. |
| Localized routes lose correct `html lang` | Medium | Ship English `/blog` first; treat localized static routes as Phase 2b. |
| Article link prefetch moves load from `/blog` to `/posts/[slug]` | Medium | Disable prefetch on blog article links until post pages are cacheable. |
| Notion outage breaks regeneration | Medium | Preserve existing catch/fallback behavior where possible. |
| Revalidation warm-up creates a request spike | Medium | Keep warm-up bounded and avoid broad parallel fetches. |
| PostHog proxy changes affect analytics collection | Medium | Move analytics proxy in its own phase with a rollback path. |

## Success Metrics

Primary metric:

- `/blog` function invocations drop by at least 90% in the next comparable 24h window after Phase 2.

Secondary metrics:

- Total function invocations drop materially from the 1.3M/day screenshot baseline.
- `/blog` Active CPU drops materially from the 17h/day screenshot baseline.
- No 4xx/5xx regression on `/blog`, `/api/posts/[cursor]`, or article routes.
- Content publishing still refreshes `/blog` within the expected manual invalidation window.

## Decision Log

| Decision | Choice | Reason |
| --- | --- | --- |
| First route to optimize | `/blog` | It dominates observed function invocations and CPU. |
| First cache duration | 3600s for `/blog` | Balances cost reduction with publishing freshness. |
| Static export | Not now | Too broad and would remove current dynamic capabilities. |
| Locale strategy | Path-driven for static islands | Avoids request headers and Proxy-injected locale for cacheable routes. |
| Preview routes | Keep dynamic | Preview freshness matters more than cost. |
| Rollout style | One route family per PR | Limits blast radius and keeps rollback simple. |
