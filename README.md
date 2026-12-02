DB-Eric I: Parity evidence for [janhesters/remixcn#243](https://github.com/janhesters/remixcn/issues/243): Calendar, Date Picker and Direction against shadcn's Base UI pages.

This branch is for review only. It holds screenshots of shadcn's site, so it never merges into main.

## What was captured

- **When and how:** 2 December 2026, headless Chromium 156.0.8078.4 through Playwright 1.64.1, reduced motion for the screens, fonts loaded, each preview scrolled into view. The motion probe in `interact-*.json` runs with motion on.
- **Sizes and themes:** desktop 1280×800 and mobile 390×844, light and dark. Each site gets its own theme setting (`theme` on shadcn, `remixcn-theme` on RemixCN) and the matching color scheme, in a fresh context without cookies or storage.
- **shadcn:** https://ui.shadcn.com/docs/components/base/calendar, https://ui.shadcn.com/docs/components/base/date-picker and https://ui.shadcn.com/docs/components/base/direction, which render the `base-nova` style.
- **Before:** https://remixcn.com/, deployed from main at `3e95df0`. Captured 17:16 to 17:29 UTC (`before.json`), interactions from 17:28 UTC (`interact-before.json`).
- **After:** the PR's commit `c9baa43`, built with `bun run build:site` and served with `bun run preview:site`, which is what the Pages workflow publishes. Captured 17:49 to 18:00 UTC (`after.json`), interactions from 17:59 UTC (`interact-after.json`). The PR's later commits change only screenshots in `docs/images/` and the batch's row file, which the site doesn't render.

## Files

| File | Holds |
| --- | --- |
| `pairs-before/`, `pairs-after/` | One image per example: shadcn on the left, RemixCN on the right, one row per size and theme. "No counterpart" marks an example one site lacks |
| `measured-before.md`, `measured-after.md` | For each pair at desktop size, in both themes: computed radius, padding, margin, font, colors, borders, shadows, gap, size and alignment of the first element of each kind; tag, role and `data-slot` counts; ARIA and state attributes; the Tab order |
| `before.json`, `after.json` | The raw measurements behind those tables, for every size and theme |
| `interact-before.json`, `interact-after.json` | The same scripted steps on both sites: Calendar's lead (hover, Tab order, focus ring, Arrow keys, Page Down, Home, End, Enter), Range (two clicks across months), the month and year dropdowns (options, sizes, picking a month), Presets ("In 2 weeks"); each Date Picker opened by pointer, closed with Escape with focus returned, and picked from, with the popup's place, focus on open and motion; Input's Arrow Down and Escape; and Direction's card: direction, language, title, box sizes and buttons |
| `scripts/` | The scripts that made all of this: `compare.mjs` (screens and measurements; `PHASE=before` maps the deployed site's examples), `interact.mjs`, `analyze.mjs`, `compose.mjs`, and `inventory.mjs` (lists each page's examples) |

Run them with Playwright's `index.mjs` from the repo's `node_modules`, for example `PHASE=after node scripts/compare.mjs <playwright>/index.mjs http://localhost:4441/ after after`.
