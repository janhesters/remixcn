DB-Eric IX: Parity evidence for [janhesters/remixcn#256](https://github.com/janhesters/remixcn/issues/256): Table, Data Table and Typography against shadcn's Base UI pages.

This branch is for review only. It holds screenshots of shadcn's site, so it never merges into main.

## What was captured

- **When and how:** 2 December 2026 (UTC), headless Chromium 156.0.8078.4, reduced motion, fonts loaded, each preview scrolled into view.
- **Sizes and themes:** desktop 1280×800 and mobile 390×844, light and dark. Each site gets its own theme setting (`theme` on shadcn, `remixcn-theme` on RemixCN) and the matching color scheme.
- **shadcn:** https://ui.shadcn.com/docs/components/base/table and https://ui.shadcn.com/docs/components/base/data-table. The Base UI Typography page now redirects to https://ui.shadcn.com/docs/typeset, which has no live examples, so the Typography examples come from https://ui.shadcn.com/view/new-york-v4/typography-<name>. The RTL Typography example renders nowhere.
- **Before:** https://remixcn.com/, built from main at `784ee3d`.
- **After:** the PR's branch, built with `bun run build:site` and served with `bun run preview:site`. That is what the Pages workflow publishes.

## Files

| File | Holds |
| --- | --- |
| `pairs-before/`, `pairs-after/` | One image per example: shadcn on the left, RemixCN on the right, one row per size and theme |
| `measured-before.md`, `measured-after.md` | For each pair at desktop size: computed radius, padding, margin, font, colors, borders, shadows, gap and alignment of the first element of each kind; tag, role and `data-slot` counts; ARIA and state attributes; Tab order |
| `before.json`, `after.json` | The raw measurements behind those tables |
| `interact-before.json`, `interact-after.json` | The same scripted interactions on both sites: row hover, the row actions menu by pointer and keyboard with Escape, Data Table filter, sort, select, Columns menu and pager, and Typography link states |
| `scripts/` | The scripts that made all of this: `compare.mjs` (screens and measurements), `interact.mjs`, `analyze.mjs`, `compose.mjs`, and `overflow.mjs` (finds what widens a page at 320px) |

The after captures come from the PR's head before its last fix, which only lets inline code break at 320px with text at 200%. That fix changes none of these screens.
