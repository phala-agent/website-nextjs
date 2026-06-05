# Vercel Cost Optimization Plan

## Context

The site is deployed on Vercel. The first optimization wave reduced the original
`/blog` function hot path. The plan now splits cost work into two tracks:

1. Fast Data Transfer and Fast Origin Transfer attribution.
2. Fluid Compute reduction for the remaining dynamic route families.

Vercel billing definitions used by this plan:

- Fast Data Transfer: bytes transferred between Vercel CDN and visitors.
- Fast Origin Transfer: bytes transferred between Vercel CDN and compute such as
  Vercel Functions, Middleware, and ISR/Data Cache generation.
- Fluid Compute: function invocations and Active CPU for Vercel Functions.

Original usage snapshot:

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

Original conclusion: `/blog` was the first optimization target because it
accounted for almost all observed function invocations in the screenshot window.

Latest observability snapshot after the Phase 1/`/blog` changes:

Edge Requests, top routes:

| Route | Requests | Cache / CDN % |
| --- | ---: | ---: |
| `/blog` | 611K | 100% |
| `/404` | 41K | 99.7% |
| `/models/[...modelId]` | 23K | 0% |
| `/_next/static/not-found.txt` | 17K | 99.7% |
| `/tags/[slug]` | 16K | 0% |
| `/posts/[slug]` | 15K | 0% |
| `/` | 8.1K | 0% |
| `/success-stories/[slug]` | 7.3K | 0% |
| `/_next/image` | 5.8K | 97.2% |
| `/learn/[slug]` | 4.7K | 0% |

Vercel Functions, top routes:

| Route | Invocations | Active CPU | Cache / CDN % |
| --- | ---: | ---: | ---: |
| `/models/[...modelId]` | 21K | 23m | 0% |
| `/posts/[slug]` | 11K | 13m | 0.1% |
| `/tags/[slug]` | 12K | 8m | 52.7% |
| `/` | 4.5K | 8m | 0% |
| `/success-stories/[slug]` | 6.6K | 6m | 0% |
| `/learn/[slug]` | 3.6K | 5m | 37.2% |
| `/compare/[slug]` | 3K | 3m | 0% |
| `/solutions` | 2.1K | 2m | 0% |
| `/api/og/model` | 239 | 2m | 0% |
| `/blog` | 37 | 18s | 0% |

Updated conclusion:

- `/blog` is no longer the main Fluid Compute target. It still has the largest
  Edge Request count, so it remains a Fast Data Transfer target if response
  bytes are large.
- The next single-route Fluid Compute target is `/models/[...modelId]`: 21K
  invocations and 23m Active CPU. `/posts/[slug]` plus `/tags/[slug]` are
  comparable as a combined group, but `/models/[...modelId]` is the larger
  individual route.
- The next Fast Data Transfer target is not 404 traffic. `/404` and legacy 404
  probes are small, while blog/post cover images can be hundreds of KB each.

Immediate next step: run the second optimization batch:

1. Phase 3A: make `/models/[...modelId]` cacheable or otherwise remove it from
   per-request compute.
2. Phase 3B: reduce blog/post/learn image transfer by fixing `next/image`
   candidate sizes and image formats.

## Goals

1. Keep `/blog` function invocations low after the Phase 1/`/blog` win.
2. Attribute Fast Data Transfer by route and asset size before changing media or
   bundles.
3. Reduce Fluid Compute on the current top dynamic route families.
4. Keep content freshness controlled through explicit revalidation.
5. Keep each change small enough to rollback independently.
6. Preserve existing publishing behavior and preview routes.

## Non-goals

- Do not switch the whole project to `output: 'export'` in this plan.
- Do not remove Notion-backed publishing.
- Do not rewrite all i18n routes in the first PR.
- Do not static-cache preview routes such as `/posts/preview/[id]`.
- Do not add Vercel-side logging that increases function invocation volume.

## Current Hot Spots

### Fast Data Transfer candidates

Measured transfer candidates:

- `/blog`: 611K Edge Requests, 100% CDN/cache. Function cost is mostly fixed;
  compressed HTML is about 29.8KB.
- `/404` and legacy 404 probes such as `/Article/ShowArticle.asp`: about 2.1KB
  compressed. This is not the next transfer target.
- `/_next/static/not-found.txt`: 9 bytes.
- `/_next/image`: lower request count than `/blog`, but image bytes dominate
  per request. A representative blog cover source is 3.4MB JPEG. Next Image
  WebP output is about 58.6KB at 828w, 102.9KB at 1200w, 188.8KB at 1920w,
  and 225KB at 3840w.
- Blog index currently exposes many 1920w cover image URLs and one 3840w URL in
  the HTML. Article pages can expose 1200w/3840w URLs for cover and inline
  Notion images.
- Legacy bot paths such as `/Article/ShowArticle.asp`, `/sort.asp`, and
  `/list.asp`: keep grouped in reports, but do not prioritize unless byte
  volume changes.

### Fluid Compute candidates

The current Active CPU order is:

1. `/models/[...modelId]`: 21K invocations, 23m Active CPU.
2. `/posts/[slug]`: 11K invocations, 13m Active CPU.
3. `/tags/[slug]`: 12K invocations, 8m Active CPU.
4. `/`: 4.5K invocations, 8m Active CPU.
5. `/success-stories/[slug]`: 6.6K invocations, 6m Active CPU.
6. `/learn/[slug]`: 3.6K invocations, 5m Active CPU.
7. `/compare/[slug]`: 3K invocations, 3m Active CPU.
8. `/api/og/model`: 239 invocations, 2m Active CPU.

Second-batch compute priority:

1. `/models/[...modelId]` first because it is the highest individual Active CPU
   route.
2. `/api/og/model` can be handled with the same model work if the route stays
   small and isolated.
3. `/posts/[slug]` and `/tags/[slug]` are next; combined they are close to
   `/models`, but they depend on the content route/static-locale pattern and
   publishing invalidation.

### Request locale is still a structural risk

Relevant files:

- `src/app/layout.tsx`
- `src/i18n/server.ts`
- `src/proxy.ts`

The root layout calls `getRequestLocale()`, and `getRequestLocale()` reads `headers()`. This makes routes under the root layout request-dependent.

### Proxy writes the locale cookie on normal page requests

`src/proxy.ts` currently calls `setLocaleCookie()` for ordinary `NextResponse.next()` responses. This adds `Set-Cookie` to page responses and makes them harder to cache safely.

### `/blog` has moved from compute hot path to transfer candidate

Relevant files:

- `src/app/(main)/blog/page.tsx`
- `src/app/(main)/blog/banner.tsx`
- `src/components/post-card.tsx`
- `src/components/navbar4-phala.tsx`
- `src/components/footer.tsx`

`/blog` now shows 611K Edge Requests with only 37 Vercel Function invocations in
the latest snapshot. The remaining question is not function volume; it is the
size of the cached response sent to visitors.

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

### After `/blog` optimization

```txt
Browser
  -> Vercel CDN
    -> /blog is served from CDN/ISR cache
      -> static blog route uses explicit locale
        -> ISR cache serves HTML
          -> cache refreshes every 1 hour or by revalidate API
```

### Second Optimization Batch Target

```txt
Browser
  -> Vercel CDN
    -> /models/[...modelId] avoids request-header rendering
      -> cached model detail HTML/RSC where freshness allows
        -> service.redpill.ai data refreshes every 2 hours

Browser
  -> Vercel CDN
    -> /_next/image for blog/post/learn covers
      -> browser receives right-sized WebP/AVIF candidates
        -> fewer bytes per image request
```

## Cache Contract

This plan relies on two cache controls:

1. Time-based revalidation: a route refreshes after a fixed interval.
2. Manual invalidation: publishing actions call `/api/revalidate` by tag or path.

| Route | First target phase | Time-based revalidate | Manual invalidation | Worst-case stale content |
| --- | ---: | ---: | --- | ---: |
| `/blog` | Completed / sustain | 3600s | `blog-posts`, `blog-banners`, `path=/blog` | 1 hour |
| `/:locale/blog` | Completed / sustain | 3600s | locale-specific paths | 1 hour |
| `/models/[...modelId]` | Phase 3A | 7200s if static-cacheable | `models`, `model-${modelId}`, model path | 2 hours |
| `/api/og/model` | Phase 3A | 7200s or explicit CDN cache | `models`, `model-${modelId}` if available | 2 hours |
| Blog/post/learn images | Phase 3B | image cache headers | content-hashed or timestamped URLs | until image URL changes |
| `/posts/[slug]` | Phase 4A | 86400s | `blog-${slug}`, article path | 24 hours |
| `/tags/[slug]` | Phase 4A | 3600s | `blog-tag-${tag}`, tag path | 1 hour |
| `/learn` | Phase 4B | 3600-7200s | `learn-articles`, learn path | 1-2 hours |
| `/learn/[slug]` | Phase 4B | 86400s | `learn-${slug}`, article path | 24 hours |
| `/success-stories/[slug]` | Phase 4C | 86400s | story path/tag if available | 24 hours |
| `/compare/[slug]` | Phase 5 | TBD after code review | compare path/tag if available | TBD |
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

Status: latest production data shows the original `/blog` function spike is gone.
Keep this phase in the plan as the rollback boundary for proxy/cookie changes.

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

### Phase 2: Static `/blog` island

Purpose: keep the original largest function route out of the hot path.

Status: latest production data shows `/blog` at 611K Edge Requests but only
37 Vercel Function invocations and 18s Active CPU. Localized blog routes also
show only single-digit function invocations in the latest window.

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

### Phase 3A: Static/cacheable `/models` route family

Purpose: reduce the current highest individual Fluid Compute route.

Current findings:

- `/models/[...modelId]`: 21K invocations, 23m Active CPU.
- Sample model detail pages return `cache-control: private, no-cache, no-store`
  and `x-vercel-cache: MISS`.
- Model data fetches already use `next.revalidate = 7200` and tags
  `['models']` / `['models', model-${modelId}]` in `src/lib/ai-models.ts`.
- The blocking issue is route rendering, not the model API fetch. The route is
  still inside `(main)` and reads request locale through the layout and page.
- Non-encoded model paths with dots redirect to `%2E`, adding one request before
  the final page render.
- `/api/og/model` repeatedly returns `x-vercel-cache: MISS` despite
  `revalidate = 7200`.

Relevant files:

- `src/app/(main)/layout.tsx`
- `src/app/(main)/models/page.tsx`
- `src/app/(main)/models/[...modelId]/page.tsx`
- `src/app/api/og/model/route.tsx`
- `src/lib/ai-models.ts`
- `src/i18n/server.ts`

Planned changes:

- [ ] Move `/models` and `/models/[...modelId]` out of the request-locale
      `(main)` layout into a static/cacheable route group.
- [ ] Use explicit locale input for model metadata, labels, and `hrefFor`
      instead of `getRequestLocale()`.
- [ ] Keep model API data freshness at 7200s unless product requires a shorter
      catalog freshness window.
- [ ] Keep `dynamicParams = true` so long-tail model IDs can generate on demand.
- [ ] Keep `generateStaticParams()` bounded to the existing first 100 models.
- [ ] Ensure canonical model URLs are emitted in the encoded format the route
      actually serves, avoiding extra 301s for dots when possible.
- [ ] Add cache headers or another cache strategy for `/api/og/model` so
      repeated identical OG image requests do not spend CPU every time.
- [ ] Do not change interactive model-console client behavior unless required
      for route cacheability.

Validation:

```bash
curl -I https://phala.com/models/phala/qwen3%2E6-35b-a3b-uncensored
curl -I https://phala.com/models/qwen/qwen3%2E6-27b
curl -I 'https://phala.com/api/og/model?id=phala%2Fqwen3.6-35b-a3b-uncensored'
curl -sS -L --compressed -o /dev/null -w '%{url_effective} %{http_code} %{size_download}\n' https://phala.com/models/phala/qwen3%2E6-35b-a3b-uncensored
```

Expected results:

- [ ] Final model detail response is not `private, no-cache, no-store`.
- [ ] Repeated model detail requests show cacheable behavior.
- [ ] `/models/[...modelId]` function invocations and Active CPU drop in the
      next comparable 24h window.
- [ ] `/api/og/model` no longer returns `MISS` on repeated identical requests,
      or has a documented reason to remain dynamic.
- [ ] Model detail page still renders pricing, provider badges, verification
      labels, console panel, related models, metadata, and OG image.

Rollback:

- [ ] Revert only the models route-group/cache PR. Blog remains static.

### Phase 3B: Blog/post/learn image transfer reduction

Purpose: reduce Fast Data Transfer from right-sized content images without
changing publishing behavior.

Current findings:

- `/blog` HTML is about 29.8KB compressed.
- `/404` and legacy 404 responses are about 2.1KB compressed.
- `/_next/static/not-found.txt` is 9 bytes.
- A representative blog cover source is 3.4MB JPEG.
- With a modern image `Accept` header, Next Image returns WebP:
  - 828w: about 58.6KB
  - 1200w: about 102.9KB
  - 1920w: about 188.8KB
  - 3840w: about 225KB
- The problem is not missing image optimization. The problem is oversized image
  candidates being exposed for card and article layouts.

Relevant files:

- `src/components/post-card.tsx`
- `src/app/(content)/blog/banner.tsx`
- `src/app/(main)/posts/post.tsx`
- `src/components/notion-render/Image.tsx`
- `src/app/(main)/learn/page.tsx`
- `src/app/(main)/learn/sections/*`
- `src/components/ui/cdn-image.tsx`
- `next.config.ts`

Planned changes:

- [ ] Add explicit `sizes` to `CdnImage` usage in blog cards.
- [ ] Add explicit `sizes` to blog banner images: one for the major story and
      one for secondary cards.
- [ ] Add explicit `sizes` to article cover images so they do not expose 3840w
      when rendered inside an 820px content column.
- [ ] Add explicit `sizes` to Notion-rendered inline images.
- [ ] Apply the same image sizing pattern to learn index/detail components that
      reuse the article image layout.
- [ ] Consider enabling `images.formats = ['image/avif', 'image/webp']` only
      after checking build/runtime support and visual output.
- [ ] Do not route already-S3-backed assets through `/api/media/*` except as the
      existing fallback path.

Validation:

```bash
curl -sS -L --compressed https://phala.com/blog | rg -o 'src="/_next/image\?[^"]+' | head -n 20
curl -sS -L --compressed https://phala.com/posts/preparing-for-the-ai-margin-call | rg -o '/_next/image\?[^" ]+' | head -n 20
curl -sS -L -H 'Accept: image/avif,image/webp,image/*,*/*;q=0.8' -o /dev/null -w '%{http_code} %{size_download} %{content_type}\n' '<sample image URL>'
```

Expected results:

- [ ] Blog card image candidates no longer default to 1920w/3840w for card
      layouts.
- [ ] Article cover image candidates match the real content column width.
- [ ] Inline Notion image candidates are bounded to the prose width.
- [ ] Modern browsers still receive WebP or AVIF.
- [ ] Visual layout for blog index, post detail, and learn pages is unchanged.

Rollback:

- [ ] Revert only image sizing/format changes. Route caching remains unchanged.

### Phase 3C: Publishing revalidation hardening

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

### Phase 4A: Static `/posts` and `/tags`

Purpose: reduce the next content-route Fluid Compute group after `/models`.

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
- [ ] Fast Origin Transfer drops for these routes because fewer requests reach
      compute.

Rollback:

- [ ] Revert Phase 4A only; `/blog` remains static.

### Phase 4B: Static `/learn`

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

- [ ] Revert Phase 4B only.

### Phase 4C: Static success stories and selected marketing pages

Purpose: reduce current medium CPU routes that are likely content-like pages.

Planned changes:

- [ ] Review `/success-stories/[slug]` data dependencies and request-header
      usage.
- [ ] Add `revalidate = 86400` if stories are publish-driven content.
- [ ] Add manual invalidation paths/tags if the publishing flow updates stories.
- [ ] Review `/`, `/solutions`, `/gpu-tee`, `/contact`, and other marketing
      pages for accidental request-locale dependencies.
- [ ] Convert only pages with clear freshness rules and no per-user behavior.

Validation:

- [ ] Function table shows reduced `/success-stories/[slug]` activity.
- [ ] Marketing pages chosen in this phase are cacheable and do not set
      `phala_locale` during normal requests.
- [ ] No language switcher or canonical URL regression.

Rollback:

- [ ] Revert Phase 4C only.

### Phase 5: `/compare` and remaining compute review

Purpose: reduce remaining dynamic compute after the model and content route
batches.

Planned investigation:

- [ ] Read `/compare/[slug]` implementation and data dependencies.
- [ ] Identify whether comparison data is static catalog data, live API data, or
      request-specific data.
- [ ] Measure response size and compute duration for representative compare
      pages.
- [ ] Decide per route: ISR, CDN-cached function response, smaller response, or
      keep dynamic.

Validation:

```bash
curl -I https://phala.com/compare/example-slug
```

Expected results:

- [ ] `/compare/[slug]` has the same decision recorded.

Rollback:

- [ ] Revert compare changes independently.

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

| Risk | User-visible effect | Mitigation |
| --- | --- | --- |
| Root layout provider move breaks old pages | Public pages can render with the wrong locale or fail. | Keep old dynamic behavior inside `(main)` route group first. |
| `/blog` cache serves stale content after publishing | New or edited posts do not appear until the next cache refresh. | Use both `revalidate = 3600` and manual `tag/path` invalidation. |
| Localized routes lose correct `html lang` | Search engines and users can see the wrong language metadata. | Treat localized static routes as their own rollback boundary. |
| Article link prefetch moves load from `/blog` to `/posts/[slug]` | Function usage shifts from the index page to article pages. | Disable or limit prefetch until post pages are cacheable. |
| Edge Request count is mistaken for transfer bytes | Work targets popular routes that are not actually driving the bill. | Rank Fast Data Transfer by bytes before implementation. |
| Missing image `sizes` creates oversized candidates | Users download images wider than the rendered card or content column. | Add layout-specific `sizes` and verify generated image URLs. |
| `/models` static route serves stale catalog data | Users see outdated pricing or model status for up to the cache window. | Keep 7200s model revalidation and add manual model-tag invalidation if needed. |
| Notion outage breaks regeneration | Cached pages fail to refresh after content changes. | Preserve existing catch/fallback behavior where possible. |
| Revalidation warm-up creates a request spike | Publishing creates a short compute burst. | Keep warm-up bounded and avoid broad parallel fetches. |
| PostHog proxy changes affect analytics collection | Analytics events are dropped or delayed. | Move analytics proxy in its own phase with a rollback path. |

## Success Metrics

Primary metrics:

- `/models/[...modelId]` Active CPU drops in the next comparable 24h window
  after Phase 3A ships.
- Blog/post/learn image transfer per request drops after Phase 3B ships.

Secondary metrics:

- `/blog` remains low-function after the original fix.
- Fast Origin Transfer drops for routes converted away from per-request compute.
- No 4xx/5xx regression on `/blog`, `/api/posts/[cursor]`, article routes,
  model routes, or selected marketing pages.
- Content publishing still refreshes `/blog`, posts, tags, and learn pages within
  the expected manual invalidation window.
- 404 and legacy bot paths remain bounded response sizes.

## Decision Log

| Decision | Choice | Reason |
| --- | --- | --- |
| First route optimized | `/blog` | It dominated the original observed function invocations and CPU. |
| Second optimization batch | `/models/[...modelId]` compute plus blog/post/learn image transfer | `/models` is the highest individual CPU route; images are the clearest transfer target. |
| Next compute route | `/models/[...modelId]` | It is higher than `/posts/[slug]` or `/tags/[slug]` individually. |
| 404 handling | Not a second-batch target | Current measured 404 responses are about 2.1KB and cached. |
| First cache duration | 3600s for `/blog` | Balances cost reduction with publishing freshness. |
| Static export | Not now | Too broad and would remove current dynamic capabilities. |
| Locale strategy | Path-driven for static islands | Avoids request headers and Proxy-injected locale for cacheable routes. |
| Preview routes | Keep dynamic | Preview freshness matters more than cost. |
| Rollout style | One route family per PR | Limits blast radius and keeps rollback simple. |
