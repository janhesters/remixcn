# Remix Newsletter #49 & Video Audit for RemixCN

This document audits RemixCN (`main` at commit `094fc918`, pinned to `remix@3.4.0`) against every technique, API, and runtime improvement covered in [Remix Newsletter #49](https://remix.run/newsletter/49) and its two embedded explainer videos:

- **Newsletter:** [Remix Newsletter #49](https://remix.run/newsletter/49) (Remix v3.3.0–v3.4.0, `<Portal>`, new Remix videos, React Router v8.5.2–v8.5.4) and its linked [Remix v3.4.0 changelog](https://github.com/remix-run/remix/blob/main/packages/remix/CHANGELOG.md#v340), [`remix/component` API docs](https://docs.remix.run/api/component/), and [Record Store demo](https://github.com/remix-run/remix/tree/9e2ac05c6eac8f03412eccb53afe242147154e29/demos/record-store).
- **Video 1:** [Client Navigation in Remix](https://www.youtube.com/watch?v=xswpLh5aiXM) (9:00) — Navigation API interception, plain `<a>` / `<form>` without a route manifest or custom `<Link>`, `run()` HTML diffing, form submission handling, and DOM/scroll preservation.
- **Video 2:** [Prefetching in Remix](https://www.youtube.com/watch?v=WnZrt3mTO2E) (6:51) — `data-rmx-prefetch="intent"` and `"viewport"` on unhydrated `<a>` tags, automatic asset discovery & deduplication (JS client entries, stylesheets, fonts, preloaded images), HTTP `Cache-Control` / `Vary` caching headers, imperative `prefetch()`, and `defaultPrefetch()` customization in `run()`.

## Architectural Context

Two standing RemixCN constraints shape how each technique applies here:

1. **Repo internals vs. installable registry items:** `apps/docs`, fixture servers, scripts, and the test suite always run on pinned `remix@3.4.0` (`test/workspace.test.ts:54-61`). By contrast, `registry/` items are source-copied into consumer apps and still support installing into earlier Remix 3.x releases (`apps/docs/app/content/installation.tsx:120-122`), so new 3.3/3.4 runtime exports in `registry/` require feature detection (like `Reflect.get(component, 'Portal')` in `registry/lib/portal.tsx:43`) or progressive opt-in until the minimum supported Remix version moves up.
2. **Zero extra runtime dependencies & static site hosting:** Registry files import only `remix/component` and `#remixcn/*` aliases—never `@remix-run/ui` (`AGENTS.md:195-210`; closed [#432](https://github.com/janhesters/remixcn/issues/432), [#829](https://github.com/janhesters/remixcn/issues/829)). `apps/docs` renders via Remix locally and deploys as static files to GitHub Pages (`apps/docs/build.ts`).

---

## Executive Summary

| Technique / Feature | Source | RemixCN Status | Opportunity | Duplicate / Related Issues |
| --- | --- | --- | --- | --- |
| Declarative prefetch (`data-rmx-prefetch="intent" \| "viewport"`) | Video 2, v3.3.0 | **Partially used** (Sidebar example & Pagination test only; 0 in `apps/docs`) | **High** — add to `apps/docs` nav, pagers, hero, index, and guides | Closed [#1186](https://github.com/janhesters/remixcn/issues/1186), [#1227](https://github.com/janhesters/remixcn/issues/1227); adjacent open [#1231](https://github.com/janhesters/remixcn/issues/1231), [#1254](https://github.com/janhesters/remixcn/issues/1254) |
| Imperative `prefetch()` & `defaultPrefetch()` | Video 2, v3.3.0 | **Not used** (0 matches) | **High** — prefetch highlighted Ctrl+K search results; share in-flight prefetches | None |
| HTTP `Cache-Control` & `Vary` headers for prefetched HTML | Video 2, v3.3.0 | **Not used** on docs/preview HTML routes or guides | **High** — enable browser cache reuse on `apps/docs/server.ts`, `preview.ts`, and guides | None |
| `defaultResolveFrame()` (`fetch` traversal cache + `commit` View Transitions) | Newsletter #49, v3.3.0 | **Not used** (0 matches) | **Medium–High** — `force-cache` Back/Forward, prefetch-to-nav join, smooth doc transitions | None |
| `<Frame loading="lazy" fallback={...}>` & named `<Frame>` | Newsletter #49, v3.3.0 | **Not used** outside 1 browser test | **Medium–High** — defer hidden/below-fold homepage showcase & data-table/dashboard frames | **Duplicates/overlaps:** open [#283](https://github.com/janhesters/remixcn/issues/283), [#1231](https://github.com/janhesters/remixcn/issues/1231) (PR [#1347](https://github.com/janhesters/remixcn/pull/1347), [#1369](https://github.com/janhesters/remixcn/issues/1369)), [#1232](https://github.com/janhesters/remixcn/issues/1232) (PR [#1365](https://github.com/janhesters/remixcn/pull/1365)) |
| `rmx:navigation` (`NavigationEvent`) & `FrameReloadStartEvent` (`reloadStart`) | Newsletter #49, v3.3.0 | **Partially used** (`pending()` in `registry/lib/navigation.ts`, shipped by Prompt Input only; 0 `reloadStart`) | **Medium** — extend `pending()` to `<a>` links; wire into `apps/docs`; document `reloadStart` | Closed [#1175](https://github.com/janhesters/remixcn/issues/1175), [#1240](https://github.com/janhesters/remixcn/issues/1240); **duplicates for forms/tables:** open [#1230](https://github.com/janhesters/remixcn/issues/1230), [#1231](https://github.com/janhesters/remixcn/issues/1231), [#1250](https://github.com/janhesters/remixcn/issues/1250), [#1251](https://github.com/janhesters/remixcn/issues/1251) |
| `updateUrl()` for client state synced to URL | Newsletter #49, v3.3.0 | **Partially used** (`create-editor.tsx` only) | **Medium** — Carousel slide sync recipe, docs BlockViewer/InstallTabs, memory-mode Data Table | **Overlaps:** open [#1231](https://github.com/janhesters/remixcn/issues/1231) (PR [#1347](https://github.com/janhesters/remixcn/pull/1347), [#1369](https://github.com/janhesters/remixcn/issues/1369)), [#1232](https://github.com/janhesters/remixcn/issues/1232), [#1254](https://github.com/janhesters/remixcn/issues/1254) (PR [#1360](https://github.com/janhesters/remixcn/pull/1360)) |
| `serve()` graceful shutdown & remaining `createRequestListener` servers | Newsletter #49, v3.4.0 | **Partially used** (2 files on `serve()`, 46 still on `createRequestListener`, no `server.stop()` signal handler) | **Medium** — wire `SIGINT`/`SIGTERM` draining on docs/preview; migrate fixture servers & `release.ts` | Closed [#828](https://github.com/janhesters/remixcn/issues/828); adjacent open [#1042](https://github.com/janhesters/remixcn/issues/1042) |
| `remix/test` v3.3 APIs (`t.waitFor`, wall-clock `t.useFakeTimers`, `t.mock.property/getter/setter`) | Newsletter #49, v3.3.0 | **Not used** (0 `t.waitFor`, 0 `t.mock.property/getter/setter`, manual `performance.now` shims) | **High (DX/maintainability)** — replace ~15 custom polling helpers, 12+ `Object.defineProperty` mocks, and stale fake-timer shims | None |
| `<Portal>` from `remix/component` | Newsletter #49, v3.4.0 | **Mostly adopted** (14 overlays via `registry/lib/portal.tsx`; **not** Toast/Sonner) | **Low–Medium** — evaluate opt-in `<Portal>` for Toast & Sonner viewports | Closed [#824](https://github.com/janhesters/remixcn/issues/824)–[#827](https://github.com/janhesters/remixcn/issues/827); open [#896](https://github.com/janhesters/remixcn/issues/896), [#1035](https://github.com/janhesters/remixcn/issues/1035), [#1271](https://github.com/janhesters/remixcn/issues/1271), [#1310](https://github.com/janhesters/remixcn/issues/1310) |
| Client Navigation HTML diffing + `data-rmx-preserve-attrs` / `data-rmx-preserve-dom` | Video 1, `remix/component` | **Core nav adopted** (`run()` in `apps/docs`); **`preserve-*` not used** (0 matches) | **Medium** — eliminate `MutationObserver` attribute-thrash on `<html>` (`data-theme`, `data-ready`) | None |
| `css()` descriptor at-rules (`@property`, `@font-face`, `@position-try`) & bare nested selectors | Newsletter #49, v3.4.0 | **Not used** (`@property` kept in `registry/lib/theme.css`) | **Low (deferred until 3.4 floor)** — future self-registration in `scrollFade()` / `styles.ts` | None |
| Pre-3.3/3.4 runtime fixes (`moveBefore()`, pre-hydration edit replay, `<select multiple>` arrays, nested `clientEntry()` hydration & context) | Newsletter #49, v3.3.0–v3.4.0 | **Stale workarounds & docs remain** | **Medium** — audit Dashboard-01 reorder focus, double-fire on replayed input events, and refresh `docs/agent-notes.md` & `remix-components.tsx` | Adjacent open [#1232](https://github.com/janhesters/remixcn/issues/1232) (PR [#1365](https://github.com/janhesters/remixcn/pull/1365)) |
| Cooperative `request.signal` abort handling in `remix/router` | Newsletter #49, v3.4.0 | **Not used** in `apps/docs` or guides (only 2 e2e tests) | **Low** — forward `context.request.signal` in docs/guide server examples | None |
| Experimental: `remix/data-schema/experimental/form` & `@remix-run/ui` (`form.Context`, lazy `animateExit()`) | Newsletter #49, v3.3.0–v3.4.0 | **Not used** (experimental; `@remix-run/ui` runtime import disallowed) | **Track only** — simplify Forms guide once stable; study lazy `animateExit()` callback pattern | Closed [#432](https://github.com/janhesters/remixcn/issues/432), [#829](https://github.com/janhesters/remixcn/issues/829) |
| Zero-code-change v3.3–v3.4 perf & bundle speedups | Newsletter #49, v3.3.0–v3.4.0 | **Adopted** (`remix@3.4.0` pinned) | Already active | Closed [#116](https://github.com/janhesters/remixcn/issues/116), [#736](https://github.com/janhesters/remixcn/issues/736) |
| `remix/data-table` typed SQL columns & React Router v8.5.2–v8.5.4 | Newsletter #49 | **Not applicable** | None (no SQL ORM / no React Router) | None |

---

## Detailed Findings: Unused & Partially Used Techniques

### 1. Prefetching (`data-rmx-prefetch`, `prefetch()`, `defaultPrefetch`) & HTTP `Cache-Control`

**What Video 2 (`WnZrt3mTO2E`) and Newsletter #49 describe:**
- Adding `data-rmx-prefetch="intent"` (triggers after 100 ms hover/focus or immediately on press) or `data-rmx-prefetch="viewport"` (triggers once per mounted link after scrolling stops for 150 ms, pausing while hidden) to ordinary `<a>` elements—requiring **zero extra client hydration** on those links.
- Remix automatically scans the prefetched HTML and generates deduplicated low-priority `<link rel="prefetch">` hints for discovered scripts, modulepreloads, stylesheets, fonts, and preloaded images.
- Imperative `prefetch(src, { target, signal })` and `prefetch(anchor, { signal })` (v3.3.0) let scripts prefetch destinations programmatically and automatically cancel when an anchor disconnects or changes.
- `defaultPrefetch(src, options, { fetch, processFrame })` (v3.3.0) allows custom prefetch queues, responsive image prefetching, nested lazy-frame prefetching (`frames.filter((f) => f.loading === 'lazy')`), and retaining/sharing prefetched responses with `resolveFrame`.
- **Crucial caching caveat from Video 2 (4:39–5:36):** Remix discards parsed prefetch HTML and relies on the browser HTTP cache when the user clicks. Without HTTP `Cache-Control` headers (e.g., `Cache-Control: private, max-age=30` or `public, max-age=...`) and matching `Vary` headers (`X-Remix-Target`, `X-Remix-Prefetch` if responses vary), clicking a prefetched link triggers a second full HTML fetch.

**Current state in RemixCN:**
- `data-rmx-prefetch="intent"` is demonstrated only inside `registry/examples/sidebar-example.tsx` (10 links) and `registry/ui/pagination.test.tsx:35`, and mentioned on `apps/docs/app/content/components/sidebar.tsx:498,545` and `docs/components/sidebar.md`.
- **`apps/docs` itself has zero `data-rmx-prefetch` attributes** on any of its live navigation links:
  - Header brand and top-level links (`apps/docs/app/public/chrome.tsx:408-423`)
  - Desktop docs sidebar links (`apps/docs/app/public/chrome.tsx:345-352`) — the exact sidebar navigation pattern demoed in Video 2
  - Mobile menu links (`apps/docs/app/public/chrome.tsx:258-286`)
  - Breadcrumbs, `TitlePager`, `FooterPager`, inline `<A>`, and `TaskCards` (`apps/docs/app/ui.tsx:385, 450-488, 698-708, 750`)
  - Hero announcement pill & Get Started / View Components CTAs (`apps/docs/app/hero.tsx:106-123`)
  - Components alphabetical directory links (`apps/docs/app/content/components.tsx:205`)
- **Zero uses** of `data-rmx-prefetch="viewport"`, imperative `prefetch()`, or `defaultPrefetch()` anywhere in the codebase.
- **Zero `Cache-Control` headers** on HTML routes in `apps/docs/app/router.tsx:321-362` and `apps/docs/preview.ts:64-66` (unlike GitHub Pages, which serves static files with `max-age=600` in production).

**How this could improve RemixCN:**
1. Add `data-rmx-prefetch="intent"` to internal page links in `apps/docs/app/public/chrome.tsx` (header, sidebar, mobile menu, skipping `item.document` files), `apps/docs/app/ui.tsx` (breadcrumbs, `<A to=...>`, `TaskCards`), and `apps/docs/app/content/components.tsx` (component directory).
2. Add `data-rmx-prefetch="viewport"` selectively to high-probability single/pair destinations: `Hero` primary/secondary CTAs (`apps/docs/app/hero.tsx:118-123`) and `TitlePager` / `FooterPager` prev/next links (`apps/docs/app/ui.tsx:450-488`).
3. In `DocsSearch` (`apps/docs/app/public/search.tsx:165-230`), call imperative `prefetch(url, { signal })` when a command-palette result is highlighted (or immediately when selected before the dialog exit animation completes prior to `navigate(url.href)` at line 220), aborting stale prefetches when the highlight moves or dialog closes.
4. Set an explicit `Cache-Control` header (e.g., `public, max-age=60` in `apps/docs/preview.ts` to mirror GitHub Pages static caching, and `private, max-age=30` on `apps/docs/app/router.tsx` HTML responses when not in edit mode) and document the `Cache-Control` + `Vary` prefetch caching contract in `apps/docs/app/content/remix-components.tsx` or `installation.tsx`.

**Duplicate / related issues:**
- Closed [#1186](https://github.com/janhesters/remixcn/issues/1186) (Pagination) and closed [#1227](https://github.com/janhesters/remixcn/issues/1227) (Sidebar) added `data-rmx-prefetch="intent"` in example/test code only.
- No open issue covers prefetching across `apps/docs`, imperative `prefetch()`, `defaultPrefetch()`, or HTTP `Cache-Control` headers.
- Open [#1231](https://github.com/janhesters/remixcn/issues/1231) (Data Table) and open [#1254](https://github.com/janhesters/remixcn/issues/1254) (Sidebar-09) introduce URL-backed navigation links where `data-rmx-prefetch="intent"` can also be considered alongside those tickets.

---

### 2. `defaultResolveFrame()` for Traversal Caching, Prefetch Joining, and View Transitions

**What Newsletter #49 (v3.3.0) and the Record Store demo describe:**
- `defaultResolveFrame(src, options, { fetch, commit })` lets apps customize frame fetching and DOM commit without reimplementing Remix's form encoding, headers, or redirect/status validation:
  - **Traversal caching:** passing `cache: options?.navigationType === 'traverse' ? 'force-cache' : 'default'` so Back/Forward navigations reuse cached HTML instantaneously even past `max-age`.
  - **In-flight prefetch joining:** sharing pending GET requests between `defaultPrefetch({ fetch })` and `defaultResolveFrame({ fetch })` (as in the Record Store demo's `frame-request-manager.ts`) so clicking a link while its hover prefetch is still in flight joins the existing response stream instead of sending a duplicate request.
  - **View Transitions (`commit`):** wrapping `commitFrame()` in `document.startViewTransition(commitFrame)` for top-frame push/replace/traverse navigations (`!options?.target && navigationType !== undefined && navigationType !== 'reload'`), guarded by `prefers-reduced-motion: reduce` and `signal` abort cleanup.

**Current state in RemixCN:**
- `apps/docs/app/public/entry.ts:24-31` calls `run({ loadModule })` with no `resolveFrame` or `prefetch` overrides.
- Zero references to `defaultResolveFrame` or `startViewTransition` anywhere in the repo.

**How this could improve RemixCN:**
- Add a lightweight `resolveFrame` in `apps/docs/app/public/entry.ts` delegating to `defaultResolveFrame`:
  - Reuse HTTP cache (`force-cache`) on `options?.navigationType === 'traverse'` for instant Back/Forward docs browsing (safe on `apps/docs` because every route is static, unauthenticated documentation).
  - Optionally share in-flight GETs with `defaultPrefetch` so quick clicks after hover don't double-fetch.
  - Optionally wrap top-frame article transitions in `document.startViewTransition` (keeping `data-docs-header` and `data-docs-sidebar` steady while cross-fading `data-docs-main`, respecting `prefers-reduced-motion: reduce`). Note: verify compatibility with existing e2e focus/scroll assertions before enabling transitions in CI.

**Duplicate / related issues:** None.

---

### 3. `<Frame loading="lazy" fallback={...}>` & Targeted `<Frame>` Updates

**What Newsletter #49 (v3.3.0) describes:**
- `<Frame loading="lazy" fallback={<Fallback />} />` renders only its fallback on the server and waits until the fallback's DOM element approaches the viewport (within 1 viewport height/width via `IntersectionObserver`) before fetching and hydrating the frame content. It does not block `app.ready()` or ancestor navigation completion, and stays deferred while hidden (e.g., `display: none`).

**Current state in RemixCN:**
- Zero production, docs, example, or block uses of Remix's `<Frame>` (eager or lazy).
- The only Remix `<Frame>` in the repository is a browser test (`registry/ui/dialog-frame-reload.test.browser.tsx:122`). (`registry/ui/field.test.browser.tsx` defines an unrelated local `Frame` layout helper; `apps/docs/app/public/block-viewer.tsx:325` uses native `<iframe loading="lazy">` for isolated viewport resizing.)
- On the homepage, `apps/docs/app/public/showcase.tsx:33` eagerly imports and mounts `MessageScrollerDemo` and 30+ showcase card client entries even when responsive columns are hidden via CSS at narrow widths (`390px`).

**How this could improve RemixCN:**
1. **Homepage Showcase (`apps/docs/app/public/showcase.tsx`):** Moving hidden/below-the-fold showcase islands (specifically `MessageScrollerDemo`) behind a static pre-rendered HTML fragment loaded via `<Frame loading="lazy" fallback={...} />` prevents narrow (`390px`) viewports from fetching and hydrating a hidden column's module until the column becomes visible and intersects the viewport. Because `apps/docs/build.ts` can pre-render fragment HTML routes to static files just like page routes, this works on GitHub Pages without a dynamic server.
2. **Targeted `<Frame>` + `data-rmx-target` in Data Table & Dashboard 01:** Already planned for server-backed sort/filter/pagination without losing surrounding page state.
3. **Docs guidance:** `apps/docs/app/content/remix-components.tsx` does not yet show how RemixCN components compose with `<Frame>` / `<Frame loading="lazy">` or `data-rmx-target`.

**Duplicate / related issues (explicitly overlapping — do NOT open duplicates):**
- **Open [#283](https://github.com/janhesters/remixcn/issues/283)** (`Follow-ups from #258`): Directly tracks the homepage Showcase issue: *"Check whether the Message Scroller can load when its column becomes visible. Chromium fetched the module at 390px while the column was hidden"* (`apps/docs/app/public/showcase.tsx:74`, `docs.css:449-453`). `<Frame loading="lazy">` is a direct Remix 3.3+ mechanism for resolving that bullet in `#283`.
- **Open [#1231](https://github.com/janhesters/remixcn/issues/1231)** (`DB-Remo: Migrate Data Table to mixins`, open PR [#1347](https://github.com/janhesters/remixcn/pull/1347), open follow-up [#1369](https://github.com/janhesters/remixcn/issues/1369)): Already scopes `<form method="get" data-rmx-target="invoices">` + `<Frame name="invoices" src=... />` for Data Table.
- **Open [#1232](https://github.com/janhesters/remixcn/issues/1232)** (`DB-Remo: Migrate Dashboard-01 to mixins`, open PR [#1365](https://github.com/janhesters/remixcn/pull/1365)): Already scopes moving Dashboard 01's table state to the URL plus a named `<Frame>`.

---

### 4. Expanding `rmx:navigation` (`pending()`) & Adopting `FrameReloadStartEvent` (`reloadStart`)

**What Newsletter #49 (v3.3.0) describes:**
- `on('rmx:navigation', handler)` fires on links (`<a>`, `<area>`, SVG `<a>`), submit buttons, forms, or `window` (capture mode) whenever Remix accepts a client navigation, exposing `event.element`, `event.submitter`, `event.formData`, `event.to`, `event.frameSrc`, `event.frameTarget`, and `event.finished: Promise<AbortSignal>` (which resolves with an aborted signal on cancellation and rejects on failure).
- `FrameReloadStartEvent` (`reloadStart` on a `<Frame>` handle) fires for every frame reload—including independent `handle.frame.reload()` calls that do **not** dispatch `rmx:navigation`.

**Current state in RemixCN:**
- RemixCN already built `pending()` on top of `rmx:navigation` in `registry/lib/navigation.ts` (closed [#1175](https://github.com/janhesters/remixcn/issues/1175)) and shipped it in Prompt Input (closed [#1240](https://github.com/janhesters/remixcn/issues/1240)).
- **Remaining gaps:**
  1. `PendingHost` in `registry/lib/navigation.ts:9` is restricted to `HTMLButtonElement | HTMLInputElement | HTMLFormElement`—it excludes `HTMLAnchorElement` (`<a>`), so callers cannot put `pending()` on sidebar, pagination, breadcrumb, or docs navigation links (one of the primary examples in the Remix 3.3 docs).
  2. `apps/docs` has no `rmx:navigation` pending indicator on slow in-place navigations (`apps/docs/app/public/chrome.tsx`, `TitlePager`, `FooterPager`).
  3. **`FrameReloadStartEvent` (`reloadStart`) has zero uses** anywhere in the repo. Any consumer or recipe that performs imperative `handle.frame.reload()` (such as a frame-backed Data Table or inline mutation panel) cannot rely on `rmx:navigation` alone.
  4. On `main`, `registry/examples/form.tsx`, `registry/examples/data-table.tsx`, `registry/blocks/login-*`, and `registry/blocks/signup-*` do not yet use `pending()`—though those are already tracked in existing open tickets below.

**How this could improve RemixCN:**
1. Extend `PendingHost` in `registry/lib/navigation.ts` to also support `HTMLAnchorElement` (checking `event.element === host` for anchors), unlocking link-level pending states on `sidebar.menuButton()`, `pagination.link()`, `navigationMenu`, and `apps/docs` links.
2. Add a small pending visual cue in `apps/docs` (e.g., via `pending()` on sidebar/pager links or a subtle capture listener on `window` for `rmx:navigation` delayed by ~150 ms so fast prefetched navigations never flash).
3. Document `FrameReloadStartEvent` (`reloadStart`) alongside `rmx:navigation` in `docs/components/` or `apps/docs/app/content/forms.tsx` / `remix-components.tsx` for frame-scoped `handle.frame.reload()` flows.

**Duplicate / related issues (explicitly overlapping — do NOT open duplicates for form/table/auth blocks):**
- **Closed [#1175](https://github.com/janhesters/remixcn/issues/1175)** & **closed [#1240](https://github.com/janhesters/remixcn/issues/1240):** Created `registry/lib/navigation.ts` (`pending()`) and shipped it in Prompt Input.
- **Open [#1230](https://github.com/janhesters/remixcn/issues/1230)** (`DB-Remo: Migrate Form to mixins`): Already tracks adding optional `pending()` (`lib/navigation`) to `registry/examples/form.tsx`.
- **Open [#1231](https://github.com/janhesters/remixcn/issues/1231)** (`DB-Remo: Migrate Data Table to mixins`, open PR [#1347](https://github.com/janhesters/remixcn/pull/1347)): Already tracks `pending()` in `registry/examples/data-table.tsx`.
- **Open [#1250](https://github.com/janhesters/remixcn/issues/1250)** (`DB-Remo: Migrate Login blocks to mixins`): Already tracks optional `pending()` for `login-01`–`login-05`.
- **Open [#1251](https://github.com/janhesters/remixcn/issues/1251)** (`DB-Remo: Migrate Signup blocks to mixins`): Already tracks optional `pending()` for `signup-01`–`signup-05`.
- **Net-new (no existing ticket):** Extending `pending()` to `HTMLAnchorElement`, wiring `rmx:navigation` pending feedback in `apps/docs`, and adopting/documenting `FrameReloadStartEvent` (`reloadStart`).

---

### 5. `updateUrl()` Beyond the Create Editor

**What Newsletter #49 (v3.3.0) and the Record Store demo describe:**
- `updateUrl(href, { history?: 'replace' | 'push', signal?: AbortSignal })` reflects locally rendered client state in the URL without fetching, re-rendering, or losing scroll/focus, while keeping `app.frames.top.src` in sync for future reloads.
- The Record Store demo linked in Newsletter #49 uses `updateUrl('?image=N')` on its scroll-snap carousel once scrolling settles, so reloads and shared links restore the selected slide.

**Current state in RemixCN:**
- Used in only one file: `apps/docs/app/public/create-editor.tsx:652`.
- `registry/ui/carousel.tsx` already implements native scroll-snap + `CarouselSelectEvent` (`onCarouselSelect`) but has no `updateUrl()` recipe/example.
- `apps/docs/app/public/block-viewer.tsx` (Preview/Code tab & Desktop/Tablet/Mobile width) and `apps/docs/app/public/install-tabs.tsx` (Command/Manual tab) keep view state purely in memory.
- Note: `registry/ui/dialog-frame-reload.test.browser.tsx:197` calls `history.replaceState` only during test teardown *after* `app.dispose()`, so that is not a candidate for `updateUrl()`.

**How this could improve RemixCN:**
1. Add a short `updateUrl()` recipe on the Carousel docs page (`apps/docs/app/content/components/carousel.tsx` / `docs/components/carousel.md`) showing how `onCarouselSelect` + `updateUrl()` mirrors the official Record Store demo without a fetch.
2. Consider `updateUrl()` for client/memory-mode filter/sort/page syncing in Data Table (see `#1369` below!) and optional shareable state in `apps/docs/app/public/block-viewer.tsx`.

**Duplicate / related issues:**
- **Open [#1231](https://github.com/janhesters/remixcn/issues/1231)** (open PR [#1347](https://github.com/janhesters/remixcn/pull/1347)) and **open [#1369](https://github.com/janhesters/remixcn/issues/1369)** (`DB-Remo: Follow-ups from #1347`): Already track URL-backed state for Data Table. Notably, `#1369` logs a confirmed bug where disabling the Navigation API causes typing one letter in the Payments filter to trigger a full document navigation and drop input focus—`updateUrl()` is worth evaluating for memory-mode tables there.
- **Open [#1254](https://github.com/janhesters/remixcn/issues/1254)** (open PR [#1360](https://github.com/janhesters/remixcn/pull/1360)) and **open [#1232](https://github.com/janhesters/remixcn/issues/1232)** (open PR [#1365](https://github.com/janhesters/remixcn/pull/1365)): Already track URL-backed state in Sidebar 09 and Dashboard 01.

---

### 6. `serve()` Graceful Shutdown & Remaining `http.createServer(createRequestListener(...))` Servers

**What Newsletter #49 (v3.4.0) describes:**
- `serve()` from `remix/node-fetch-server` (modeled after `Bun.serve()`) replaces manual `http.createServer(createRequestListener(...))` boilerplate and provides graceful shutdown and connection draining via `server.stop()` (waits for active requests while closing idle/speculative connections) and `server.stop(true)` (immediate close).
- The v3.4.0 `remix new` template wires `SIGINT` and `SIGTERM` to `server.stop()` + asset cleanup.

**Current state in RemixCN:**
- Closed [#828](https://github.com/janhesters/remixcn/issues/828) migrated `apps/docs/server.ts` and `apps/docs/preview.ts` to `serve()`, **but neither file wires `SIGINT`/`SIGTERM` shutdown (`server.stop()` and `site.close()`)** (`apps/docs/server.ts:10-13`, `apps/docs/preview.ts:70-79`).
- **46 other files** still manually compose `http.createServer(createRequestListener(...))`:
  - **42 standalone fixture servers:** `test/fixtures/*/server.tsx` (e.g., `test/fixtures/button/server.tsx:61`, `test/fixtures/agent-work/server.tsx:47`, `test/fixtures/blocks/server.tsx:72`, `test/fixtures/calendar/server.tsx:66`, etc.)
  - `scripts/release.ts:292-295` (manual `http.createServer(createRequestListener(...))` + `new Promise` listen wrapper + `AddressInfo` cast)
  - `docs/preset-install/capture.tsx:82`
  - `test/pages-registry.test.ts` and `test/shadcn.test.e2e.ts`
  *(Per `#828`, `createTestServer()` / `t.serve()` in `test/serve-examples.ts` should stay as-is.)*

**How this could improve RemixCN:**
1. Add `SIGINT`/`SIGTERM` handlers calling `await server.stop()` (and `await site.close()` in `apps/docs/server.ts`) so local docs/preview servers drain connections and close asset watchers cleanly.
2. Migrate `scripts/release.ts:292`, `docs/preset-install/capture.tsx:82`, and the 42 `test/fixtures/*/server.tsx` CLI entry points to `serve()`, eliminating boilerplate `node:http` + `createRequestListener` + `AddressInfo` code and ensuring consistent shutdown behavior across every local server.

**Duplicate / related issues:**
- **Closed [#828](https://github.com/janhesters/remixcn/issues/828)** (`Start the local docs and preview servers with Remix serve()`): Migrated startup of `apps/docs/server.ts` and `apps/docs/preview.ts` only; did not cover graceful `SIGINT`/`SIGTERM` draining, the 42 fixture servers, `scripts/release.ts`, or `docs/preset-install/capture.tsx`.
- **Open [#1042](https://github.com/janhesters/remixcn/issues/1042)** (`Follow-ups from #1019`): Mentions updating a `stop(true)` cleanup comment in `test/site.ts:108-116` (adjacent, not a duplicate).

---

### 7. `remix/test` v3.3 APIs: `t.waitFor()`, Wall-Clock `t.useFakeTimers()`, and `t.mock.property/getter/setter`

**What Newsletter #49 (v3.3.0) describes:**
- `t.waitFor()` waits for asynchronous assertions cleanly without hand-rolled polling loops.
- `t.useFakeTimers()` now natively fakes wall-clock APIs (`Date`, `performance.now()`, `setImmediate()`, and `AbortSignal.timeout()`), advancing them alongside `timers.advance(ms)`.
- `t.mock.property()`, `t.mock.getter()`, and `t.mock.setter()` mock data properties and accessors with automatic restoration during test cleanup.

**Current state in RemixCN:**
- **`t.waitFor()`:** 0 uses across the entire codebase. Instead, at least **15 browser/server test files** duplicate custom `performance.now()` / `Date.now()` polling loops:
  - `registry/lib/portal.test.browser.tsx:20`
  - `registry/ui/attachment.test.browser.tsx:30`
  - `registry/ui/avatar.test.browser.tsx:34`
  - `registry/ui/dialog-frame-reload.test.browser.tsx:102`
  - `registry/ui/message.test.browser.tsx:32`
  - `registry/examples/chat.test.browser.tsx:32`, `registry/examples/data-table.test.browser.tsx:47`, `registry/examples/terminal.test.browser.tsx:354`, `registry/lib/field-mixins.test.browser.tsx:21`, `registry/lib/field-wiring.test.browser.tsx:11`, `registry/lib/image-status.test.browser.tsx:40`, `registry/ui/carousel.test.browser.tsx:33`, `registry/ui/direction.test.browser.tsx:19`, `registry/ui/dropdown-menu.test.browser.tsx:39`, `test/run-node.test.ts:20` (plus several e2e polling helpers in `test/*.test.e2e.ts`).
- **Wall-clock `t.useFakeTimers()`:**
  - `docs/agent-notes.md:165` contains a **now-stale note** from `remix@3.0.0`: *"`remix/test`'s `t.useFakeTimers()` fakes only setTimeout/setInterval, not `performance.now()` or `Date.now()`. Code that measures remaining time needs `t.mock.method(performance, 'now', () => now)` moved together with `timers.advance`."*
  - Both `registry/ui/toast.test.browser.tsx:25-36` and `registry/ui/sonner.test.browser.tsx:11-22` still wrap `t.useFakeTimers()` in a manual `let now = 0; t.mock.method(performance, 'now', () => now)` helper that is now redundant on `remix@3.4.0`.
- **`t.mock.property()` / `getter()` / `setter()`:** 0 uses across the entire codebase. Multiple tests manually snapshot descriptors, call `Object.defineProperty`, and manually restore in `try/finally` or `t.after`:
  - `navigator.clipboard`: `registry/examples/ai-message.test.browser.tsx:111-129`, `registry/examples/data-table.test.browser.tsx:141`, `registry/lib/ai-message-mixins.test.browser.tsx:43-45`
  - `document.visibilityState`, `document.hidden`, `document.cookie`: `registry/ui/carousel.test.browser.tsx:1099`, `registry/ui/toast.test.browser.tsx:842`, `registry/ui/sidebar.test.browser.tsx:45`
  - `visualViewport` & `globalThis`: `registry/lib/anchor-position.test.browser.tsx:115`, `registry/lib/server-render.test.tsx:44-56`, `registry/lib/theme-keeper.test.ts:28-36`

**How this could improve RemixCN:**
- Replace duplicated browser/server polling loops with `t.waitFor()`.
- Delete the manual `performance.now` mock wrapper in `toast.test.browser.tsx` and `sonner.test.browser.tsx` and update `docs/agent-notes.md:165`.
- Replace manual `Object.defineProperty` + descriptor restoration blocks with `t.mock.property()` / `t.mock.getter()` / `t.mock.setter()` for guaranteed cleanup even when assertions throw.

**Duplicate / related issues:** None.

---

### 8. Evaluating `<Portal>` for Toast & Sonner Viewports

**What Newsletter #49 (v3.4.0) describes:**
- `<Portal>` from `remix/component` moves *"dialogs, popovers, and toasts"* to the end of `document.body` (or a custom `container`) so ancestor `overflow: hidden` or stacking contexts (`transform`, `filter`, `contain`) don't clip or bury them, while preserving Remix context, `handle.frame`, frame-reload stability, and exit animations.

**Current state in RemixCN:**
- RemixCN already migrated 14 overlay components onto Remix 3.4.0 `<Portal>` via `registry/lib/portal.tsx` (closed [#824](https://github.com/janhesters/remixcn/issues/824), [#825](https://github.com/janhesters/remixcn/issues/825), [#826](https://github.com/janhesters/remixcn/issues/826), [#827](https://github.com/janhesters/remixcn/issues/827); PRs [#831](https://github.com/janhesters/remixcn/pull/831), [#833](https://github.com/janhesters/remixcn/pull/833), [#834](https://github.com/janhesters/remixcn/pull/834), [#835](https://github.com/janhesters/remixcn/pull/835)).
- **Not using `<Portal>`:** `registry/ui/toast.tsx:617` (`position: 'fixed'`) and `registry/ui/sonner.tsx`. Closed `#824` intentionally treated Toast and Sonner viewports as *"caller-placed regions"*. As a result, mounting `<Toaster />` or `toast.viewport()` inside a transformed/contained layout shell or inside a modal dialog traps `position: fixed` inside that containing block.

**How this could improve RemixCN:**
- Consider an opt-in `toast.Portal` (or `portal` option on `<Toaster />`) built on `registry/lib/portal.tsx` so callers rendering toasts inside transformed shells or modals can escape stacking contexts without changing default inline placement for apps that already mount `<Toaster />` at document root.

**Duplicate / related issues:**
- **Closed [#824](https://github.com/janhesters/remixcn/issues/824)–[#827](https://github.com/janhesters/remixcn/issues/827):** Completed `<Portal>` adoption for Popover, Hover Card, Tooltip, Dialog, Alert Dialog, Sheet, Drawer, Command Dialog, Dropdown Menu, Context Menu, Menubar, Navigation Menu, Select, and Combobox, and recorded the deliberate exclusion of Toast/Sonner.
- **Open [#1035](https://github.com/janhesters/remixcn/issues/1035)** (`DB-Remo: Follow-ups from #1016`): Tracks Toast/Sonner shortcut focus filtering when a toast sits inside a native `<dialog>` under an `[inert]` ancestor (`registry/ui/toast.tsx:912-924`)—directly relevant to Toast portal container selection.
- **Open [#896](https://github.com/janhesters/remixcn/issues/896)**, **open [#1271](https://github.com/janhesters/remixcn/issues/1271)**, and **open [#1310](https://github.com/janhesters/remixcn/issues/1310):** Existing open follow-ups on the shipped `<Portal>` helpers (Combobox container docs, nested popup focus across body portals, Tooltip authored-ID hydration note).

---

### 9. Preserving Client-Owned Attributes Across Client Navigations (`data-rmx-preserve-attrs` / `data-rmx-preserve-dom`)

**What Video 1 (`xswpLh5aiXM`) and the `remix/component` docs describe:**
- Remix's `run()` intercepts same-origin links/forms via the Navigation API, fetches full HTML documents, and diffs the DOM in place—preserving unaffected DOM state and scroll position.
- Because full-document diffing reconciles attributes on `<html>` and server-rendered elements, `data-rmx-preserve-attrs="data-theme"` keeps named client-owned attributes intact across in-place navigations without resetting them on every route transition (`data-rmx-preserve-dom` does the same for client-owned subtrees).

**Current state in RemixCN:**
- `apps/docs` already uses Video 1's Navigation API HTML-diffing architecture (`apps/docs/app/public/entry.ts`), **but has zero uses of `data-rmx-preserve-attrs` or `data-rmx-preserve-dom`**:
  - `apps/docs/app/document.tsx:135` (and `BlockViewDocument:339`, `CreatePreviewDocument:401`) renders `<html lang="en">` without `data-rmx-preserve-attrs="data-theme data-ready"`.
  - To compensate, `registry/lib/theme-keeper.ts:78-80, 108-110` attaches a permanent `MutationObserver` on `<html>` to put `data-theme` back whenever Remix's in-place navigation strips it, and `docs/components/theme-keeper.md:34` omits `data-rmx-preserve-attrs="data-theme"` from its `<html lang="en">` example.
  - `apps/docs/app/public/example-guard.tsx:97-112` likewise attaches a `MutationObserver` to every example preview on every page because in-place navigation re-applies `data-pending` and `inert` while the guard stays mounted.

**How this could improve RemixCN:**
- Add `data-rmx-preserve-attrs="data-theme data-ready"` to `<html>` in `apps/docs/app/document.tsx` (and recommend `data-rmx-preserve-attrs="data-theme"` in `docs/components/theme-keeper.md:34`, while keeping `theme-keeper.ts`'s `MutationObserver` as a safe fallback for pre-3.2 Remix apps or documents that omit the attribute).
- Evaluate `data-rmx-preserve-attrs="data-pending"` / `data-rmx-preserve-attrs="inert"` on `Example` preview wrappers in `apps/docs/app/ui.tsx` (verifying that navigating between two pages with different examples still keeps unhydrated examples inert).

**Duplicate / related issues:** None.

---

### 10. Pre-3.3 / Pre-3.4 Workarounds, `css()` Descriptor At-Rules, `moveBefore()`, and Stale Docs

Newsletter #49 highlights several v3.3.0–v3.4.0 runtime upgrades that directly touch existing RemixCN workarounds and contributor documentation:

1. **Nested `clientEntry()` independent hydration, dynamic loading, and server context (v3.4.0):**
   - `AGENTS.md:198`, `apps/docs/app/content/remix-components.tsx:196-214`, and `docs/agent-notes.md:285, 528` state that a `clientEntry` renders component children to static HTML and cannot host nested interactive entries.
   - In Remix 3.4.0, nested `clientEntry()` components passed as props or children hydrate independently, keep their state/handlers across outer updates and frame reloads, load dynamically when rendered later (e.g., inside closed dialogs or portals), and can read context set via `handle.context.set()` on the outer `clientEntry()` during SSR.
   - **Action:** Update `apps/docs/app/content/remix-components.tsx` and `docs/agent-notes.md:285, 528` to reflect 3.4.0's nested `clientEntry()` behavior (while keeping the guidance that plain components taking caller mixins remain non-entries).
2. **`moveBefore()` DOM reordering preservation (v3.4.0):**
   - `registry/blocks/dashboard-01/data-table.tsx:302, 378-385` manually tracks and restores focus on row reorder (`// Moving a row moves its element, which drops focus: give it back to the handle.`).
   - Remix 3.4.0 now uses `moveBefore()` in supporting browsers to preserve focus, animations, iframes, and open dialogs across keyed reorders and frame reloads. While migrating Dashboard 01 under **open [#1232](https://github.com/janhesters/remixcn/issues/1232)** (PR [#1365](https://github.com/janhesters/remixcn/pull/1365)), verify whether `moveBefore()` keeps focus natively (retaining fallback focus restoration only for browsers lacking `moveBefore()`).
3. **Pre-hydration form control edit replay & `<select multiple>` array `value` / `defaultValue` (v3.3.0):**
   - `registry/lib/select-mixins.tsx:750-760, 2281`, `registry/lib/combobox-mixins.tsx:1038-1050, 2803`, `registry/lib/native-select-mixin.ts:99-121`, `registry/ui/slider.tsx`, `registry/ui/questionnaire.tsx`, and `docs/agent-notes.md:316, 332, 393, 402, 461-462` carry pre-3.3 workarounds for hydration overwriting early user edits and `<select>` option `selected` precedence.
   - Because RemixCN installs into pre-3.3 Remix 3 releases, keep runtime compatibility guards for now, **but**: (a) annotate `docs/agent-notes.md` so contributors know which notes were fixed in 3.3.0–3.4.0 and remain only for backward compatibility, and (b) verify that components doing manual pre-hydration adoption (`start()`) don't double-fire custom change events when Remix 3.3+ replays untrusted (`event.isTrusted === false`) `input`/`change` events at hydration.
4. **`css()` descriptor at-rules (`@property`, `@font-face`, `@position-try`) & bare nested selectors (v3.4.0):**
   - `registry/lib/theme.css:186-213` currently registers five `@property --scroll-fade-*` rules globally on behalf of `scrollFade()` (`registry/lib/styles.ts:213`). Once Remix 3.4.0 becomes the minimum supported consumer version (or for docs-only styles), `css()` can emit `@property` / `@position-try` directly alongside the component rule instead of coupling helper internals to `theme.css`.
5. **Cooperative `request.signal` abort handling in `remix/router` (v3.4.0):**
   - `apps/docs/app/router.tsx:306-362` intentionally isolates shared `createPageCache` renders from per-reader aborts (good), but `apps/docs/app/content/forms.tsx` and fixture server examples don't yet illustrate passing `context.request.signal` to async DB/fetch calls in route actions.

---

### 11. Experimental APIs in Newsletter #49 (Track, Don't Depend On Yet)

1. **`remix/data-schema/experimental/form` (`fd.parseSafe`):**
   - `apps/docs/app/content/forms.tsx:111-137` and `test/fixtures/form/invoice.ts` currently hand-write `readValues(data)` (preserving submitted values while dropping files) and `errorsByField(issues)` on top of `remix/data-schema/form-data`.
   - `remix/data-schema/experimental/form` (v3.3.0) provides restorable values (automatically omitting password/sensitive fields and files) and grouped field errors natively. Because the export is explicitly experimental and may change in patch releases, keep the Forms guide on stable `remix/data-schema/form-data` for now and revisit once promoted out of `experimental/`.
2. **`@remix-run/ui` experimental updates (`dialog`, `toast`, `form.Context`, lazy callbacks in `animateExit()`):**
   - Per `AGENTS.md:196, 210` and closed [#432](https://github.com/janhesters/remixcn/issues/432) / [#829](https://github.com/janhesters/remixcn/issues/829), RemixCN never imports `@remix-run/ui` at runtime.
   - However, its newest design patterns—especially **lazy callbacks in `animateExit()`** (computing exit measurements/keyframes at dismissal rather than mount) and **`form.Context`**—are worth a lightweight follow-up pattern comparison for RemixCN's own local helpers (`registry/lib/popup.tsx`, `registry/lib/disclosure.ts`, `registry/ui/toast.tsx`, `registry/examples/form.tsx`).

---

## Duplicate & Related Issues Cross-Reference

RemixCN already has an active set of tickets migrating the codebase to Remix-idiomatic conventions (the R-1667 mixins-first refactor wave from closed [#1166](https://github.com/janhesters/remixcn/issues/1166)) plus earlier Remix 3.4 adoption tickets. Consult this table before filing new issues so work is not duplicated:

### Open Issues Directly Overlapping Findings Above

| Issue / PR | Title | Overlap with Newsletter #49 / Videos |
| --- | --- | --- |
| [#283](https://github.com/janhesters/remixcn/issues/283) | Follow-ups from #258 | Bullet 2 asks to defer loading homepage `MessageScrollerDemo` until its hidden column becomes visible — directly overlaps `<Frame loading="lazy">` |
| [#1230](https://github.com/janhesters/remixcn/issues/1230) | DB-Remo: Migrate Form to mixins | Already scopes adding optional `pending()` (`rmx:navigation`) to `registry/examples/form.tsx` |
| [#1231](https://github.com/janhesters/remixcn/issues/1231) / PR [#1347](https://github.com/janhesters/remixcn/pull/1347) | DB-Remo: Migrate Data Table to mixins | Already scopes `pending()` (`rmx:navigation`), URL-backed sort/filter/page state, and `<form method="get" data-rmx-target>` + named `<Frame>` |
| [#1369](https://github.com/janhesters/remixcn/issues/1369) | DB-Remo: Follow-ups from #1347 | Tracks confirmed Data Table Navigation API fallback bug (search filter loses focus under document navigation) — relevant to Navigation API & `updateUrl()` |
| [#1232](https://github.com/janhesters/remixcn/issues/1232) / PR [#1365](https://github.com/janhesters/remixcn/pull/1365) | DB-Remo: Migrate Dashboard-01 to mixins | Already scopes URL + named `<Frame>` table state and `drag()` row reordering (where `moveBefore()` focus preservation applies) |
| [#1250](https://github.com/janhesters/remixcn/issues/1250) | DB-Remo: Migrate Login blocks to mixins | Already scopes optional `pending()` (`rmx:navigation`) for `login-01`–`login-05` |
| [#1251](https://github.com/janhesters/remixcn/issues/1251) | DB-Remo: Migrate Signup blocks to mixins | Already scopes optional `pending()` (`rmx:navigation`) for `signup-01`–`signup-05` |
| [#1254](https://github.com/janhesters/remixcn/issues/1254) / PR [#1360](https://github.com/janhesters/remixcn/pull/1360) | DB-Remo: Migrate Sidebar-09 to mixins | Already scopes URL-driven mail links (`?mail=...`) and search state in the URL |
| [#1035](https://github.com/janhesters/remixcn/issues/1035) | DB-Remo: Follow-ups from #1016 | Tracks Toast/Sonner keyboard shortcut reachability inside native modal `<dialog>` (`[inert]` filter) — interacts with any Toast `<Portal>` change |
| [#896](https://github.com/janhesters/remixcn/issues/896), [#1271](https://github.com/janhesters/remixcn/issues/1271), [#1310](https://github.com/janhesters/remixcn/issues/1310) | Follow-ups from #890 / #1265 / #1301 | Open follow-ups on Remix 3.4 `<Portal>` behavior (Combobox portal container docs, nested popup focus across body portals, Tooltip authored IDs) |
| [#1042](https://github.com/janhesters/remixcn/issues/1042) | Follow-ups from #1019 | Minor cleanup note for `stop(true)` comment in `test/site.ts` (adjacent to `serve()` shutdown) |
| [#1183](https://github.com/janhesters/remixcn/issues/1183)–[#1253](https://github.com/janhesters/remixcn/issues/1253) (remaining open Wave 4–6 mixin tickets) | `DB-Remo: Migrate <entry> to mixins` (25 open total) | Broader Remix-idiomatic host-element/mixin & native-HTML convention refactor (`accordion`, `alert`/`empty`, `checkbox`/`switch`, `context-menu`/`menubar`, `message-scroller`, `questionnaire`, `date-picker`, `checkpoint`/`suggestion`, `chain-of-thought`, `plan`, `reasoning`, `chat`, `sources`, `tool`, `confirmation`/`stack-trace`, `queue`/`task`, `subagent`, `terminal`/`test-results`, `sidebar-07`/`10`, etc.) |

### Closed Issues Already Covering Newsletter #49 Items

- **Remix 3.3 / 3.4 upgrades:** [#116](https://github.com/janhesters/remixcn/issues/116) (3.3.0), PR [#736](https://github.com/janhesters/remixcn/pull/736) (3.4.0).
- **Remix 3.4 `<Portal>` rollout:** [#824](https://github.com/janhesters/remixcn/issues/824) (Popover, Hover Card, Tooltip; intentionally deferred Toast/Sonner), [#825](https://github.com/janhesters/remixcn/issues/825) (Dialog, Alert Dialog, Sheet, Drawer, Command Dialog), [#826](https://github.com/janhesters/remixcn/issues/826) (Dropdown Menu, Context Menu, Menubar, Navigation Menu), [#827](https://github.com/janhesters/remixcn/issues/827) (Select, Combobox).
- **`serve()` adoption (partial):** [#828](https://github.com/janhesters/remixcn/issues/828) (`apps/docs/server.ts` and `apps/docs/preview.ts` startup).
- **`@remix-run/ui` comparison:** [#432](https://github.com/janhesters/remixcn/issues/432), [#829](https://github.com/janhesters/remixcn/issues/829) (confirmed copy-and-own boundary; no runtime import).
- **`rmx:navigation` `pending()` helper:** [#1175](https://github.com/janhesters/remixcn/issues/1175) (`registry/lib/navigation.ts`), [#1240](https://github.com/janhesters/remixcn/issues/1240) (Prompt Input).
- **`data-rmx-prefetch="intent"` in examples/tests:** [#1186](https://github.com/janhesters/remixcn/issues/1186) (Pagination), [#1227](https://github.com/janhesters/remixcn/issues/1227) (Sidebar).
- **`updateUrl()` in Create:** [#263](https://github.com/janhesters/remixcn/issues/263) / PR [#293](https://github.com/janhesters/remixcn/pull/293).

---

## Already Adopted & Not Applicable Items

- **Already adopted:**
  - `remix@3.4.0` performance & bundle-size optimizations (faster `renderToString()` / `renderToStream()`, faster client hydration, smaller `run()` / `createRoot()` bundles, faster `remix/route-pattern` & `remix/router`).
  - Video 1's core Navigation API client navigation & HTML diffing (`run()` in `apps/docs/app/public/entry.ts`, `apps/docs/app/install.ts`, and `docs/components/theme-keeper.md`).
  - Remix 3.4 `<Portal>` in 14 overlay components via `registry/lib/portal.tsx`.
- **Not applicable to RemixCN:**
  - `remix/data-table` typed SQL columns (`json()`, `boolean()`, `timestamp()`) — RemixCN's Data Table is a UI table recipe with no SQL database layer.
  - React Router v8.5.2–v8.5.4 (`unstable_responseHeaders()`, `unstable_responseStatus()`, RSC/Vite/adapter patches) — RemixCN is pure Remix V3 with zero React Router dependencies.
  - `SuperHeaders` non-Proxy updates, `compression()` backpressure streaming, `remix/node-hmr` port conflict fixes, and SVG `xlinkHref` -> `href` — zero usages in the repository.

---

## Suggested Net-New Follow-Up Tickets (De-Duplicated)

These concrete follow-ups are **not** covered by any open issue today:

1. **Add prefetching & caching headers to `apps/docs`:** Add `data-rmx-prefetch="intent"` to docs chrome/index/inline links, `data-rmx-prefetch="viewport"` to Hero CTAs and page prev/next pagers, imperative `prefetch()` on highlighted `DocsSearch` results, and `Cache-Control` headers on `apps/docs/app/router.tsx` and `apps/docs/preview.ts`.
2. **Adopt `defaultResolveFrame()` (and `defaultPrefetch()`) in `apps/docs/app/public/entry.ts`:** Enable `force-cache` on `traverse` navigations, join in-flight prefetches with clicks, and evaluate reduced-motion-safe View Transitions in `commit`.
3. **Adopt `remix/test` v3.3 utilities across the test suite:** Replace hand-rolled `waitFor` polling loops with `t.waitFor()`, drop the manual `performance.now` shims in `toast.test.browser.tsx` and `sonner.test.browser.tsx`, migrate manual `Object.defineProperty` test mocks to `t.mock.property()` / `getter()` / `setter()`, and refresh stale `docs/agent-notes.md` entries (starting with line 165).
4. **Finish `serve()` migration & graceful shutdown:** Add `SIGINT`/`SIGTERM` -> `server.stop()` + `site.close()` draining to `apps/docs/server.ts` and `apps/docs/preview.ts`, and migrate `scripts/release.ts`, `docs/preset-install/capture.tsx`, and the 42 `test/fixtures/*/server.tsx` CLI servers off `http.createServer(createRequestListener(...))`.
5. **Preserve client-owned `<html>` attributes with `data-rmx-preserve-attrs`:** Add `data-rmx-preserve-attrs="data-theme data-ready"` in `apps/docs/app/document.tsx` and document `data-rmx-preserve-attrs="data-theme"` in `docs/components/theme-keeper.md`.
6. **Extend `pending()` (`rmx:navigation`) to `<a>` links & document `FrameReloadStartEvent`:** Add `HTMLAnchorElement` support to `registry/lib/navigation.ts`, wire subtle pending indicators in `apps/docs`, and document `reloadStart` for `handle.frame.reload()` flows.
7. **Update Remix 3.4 docs & guides:** Document 3.4's nested `clientEntry()` behavior in `apps/docs/app/content/remix-components.tsx` and `docs/agent-notes.md`, add an `updateUrl()` recipe to Carousel docs, and evaluate opt-in `<Portal>` for Toast/Sonner alongside `#1035`.
