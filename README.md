DB-Eric II: Parity evidence for [janhesters/remixcn#245](https://github.com/janhesters/remixcn/issues/245): Carousel, Resizable and Scroll Area against shadcn's Base UI pages.

This branch is for review only. It holds screenshots of shadcn's site, so it never merges into main.

## What was captured

- **When and how:** 2 December 2026 (UTC), headless Chromium 156.0.8078.4, fonts loaded, each preview scrolled into view. Screenshots use reduced motion. The scripted interactions run without it, so smooth scrolling and autoplay run.
- **Sizes and themes:** desktop 1280×800 and mobile 390×844, light and dark. Each site gets its own theme setting (`theme` on shadcn, `remixcn-theme` on RemixCN) and the matching color scheme.
- **shadcn:** https://ui.shadcn.com/docs/components/base/carousel, https://ui.shadcn.com/docs/components/base/resizable and https://ui.shadcn.com/docs/components/base/scroll-area.
- **Before:** https://remixcn.com/, built from main at `3e95df0` for the screenshots and measurements. The interactions in `interact-before.json` ran from 18:52 to 19:00 UTC, while the Pages deploy of `538cc7b` finished at 18:53:43 UTC; neither `869f310` nor `538cc7b` changes a Carousel, Resizable or Scroll Area component, example or preview since `3e95df0`, so both deploys show the same examples.
- **Leads:** the published Resizable lead before this PR is `ResizableHorizontal`, the Sidebar and Content group with one handle, so the before interactions compare it with shadcn's lead, and compare the old `ResizableNested` example on its own as `resizable nested (not the lead)`. After this PR the lead is `ResizableNested`. Each Resizable case of `interact-before.json` names its RemixCN example in `remixcnExample`, and `resizableLead` names the lead.
- **After:** the PR's commit [`3b82e77`](https://github.com/janhesters/remixcn/commit/3b82e77dc28978b53189b233aa42efd46e8fd04d), built with `bun run build:site` and served with `apps/docs/preview.ts`, as `bun run preview:site` serves it, which is what the Pages workflow publishes. The PR's later commits change only the batch's rows file, which the site doesn't render. The times are in `after.json`, `interact-after.json` and `interact-before.json`.

## Files

| File | Holds |
| --- | --- |
| `pairs-before/`, `pairs-after/` | One image per example at rest: shadcn on the left, RemixCN on the right, one row per size and theme. An example only RemixCN has shows alone |
| `measured-before.md`, `measured-after.md` | For each pair at desktop size: computed radius, padding, margin, font, colors, borders, shadows, gap and alignment of the first element of each kind; tag, role and `data-slot` counts; ARIA and state attributes; Tab order |
| `before.json`, `after.json` | The raw measurements behind those tables |
| `interact-before.json`, `interact-after.json` | The same scripted interactions on both sites, in light at 1280×800, and also at 390×844 for Carousel Sizes and Spacing: each carousel's Next, arrow keys, last slide, focus and button styles; the API count; autoplay unhovered, hovered and after the pointer leaves; the vertical carousel's Down and Right; every Resizable handle, the nested divider too, with its arrows, Home, End, Enter and a 40px drag, with the panel sizes; each scroll area's wheel, keys, focus ring and scrollbar boxes. `notCompared` lists the cases that can't be compared, with the reason |
| `state-pairs-before/`, `state-pairs-after/` | One image per interaction case and size: a row per changed state, such as `handle-2-after-drag-40px`, shadcn on the left and RemixCN on the right |
| `scripts/` | The scripts that made all of this: `compare.mjs` (screens and measurements), `analyze.mjs`, `compose.mjs`, `pair.mjs`, `interact.mjs` (interactions and their states), `compose-states.mjs`, `after.sh`, which builds the PR's site, serves it and runs the after capture, and `before.sh`, which runs the interactions on remixcn.com with `ResizableHorizontal` as the lead |
