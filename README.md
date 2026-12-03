DB-Eric IX: Parity evidence for [janhesters/remixcn#256](https://github.com/janhesters/remixcn/issues/256): Table, Data Table and Typography against shadcn's Base UI pages.

This branch is for review only. It holds screenshots of shadcn's site, so it never merges into main.

## What was captured

- **When and how:** 2 December 2026 (UTC), headless Chromium 156.0.8078.4, reduced motion, fonts loaded, each preview scrolled into view.
- **Sizes and themes:** desktop 1280×800 and mobile 390×844, light and dark. Each site gets its own theme setting (`theme` on shadcn, `remixcn-theme` on RemixCN) and the matching color scheme.
- **shadcn:** https://ui.shadcn.com/docs/components/base/table and https://ui.shadcn.com/docs/components/base/data-table. The Base UI Typography page now redirects to https://ui.shadcn.com/docs/typeset, which has no live examples, so the Typography examples come from https://ui.shadcn.com/view/new-york-v4/typography-<name>. The RTL Typography example renders nowhere.
- **Before:** https://remixcn.com/, built from main at `784ee3d`.
- **After:** the PR's commit [`7ec06ec`](https://github.com/janhesters/remixcn/commit/7ec06ecd4ab7a8983a028857fe89d1c7b4056156), rebased on main `d0574af`, built with `bun run build:site` and served with `bun run preview:site`, which is what the Pages workflow publishes. The commit after it changes only the batch's checklist rows, which the site doesn't render. Captured on 3 December 2026; the times are in `after.json`, `interact-after.json` and `states-after.json`.
- **Against the earlier capture on `2b09bdd`:** every RemixCN measurement, state and scripted interaction is the same. Only the generated caption ids changed. On shadcn's side, the live Data Table Columns menu now measures 175×92 where it measured 172×90. The rebase brings #281's colored code panes, which change View Code and not the example previews.

## Files

| File | Holds |
| --- | --- |
| `pairs-before/`, `pairs-after/` | One image per example: shadcn on the left, RemixCN on the right, one row per size and theme |
| `measured-before.md`, `measured-after.md` | For each pair at desktop size: computed radius, padding, margin, font, colors, borders, shadows, gap and alignment of the first element of each kind; tag, role and `data-slot` counts; ARIA and state attributes; Tab order |
| `before.json`, `after.json` | The raw measurements behind those tables |
| `interact-before.json`, `interact-after.json` | The same scripted interactions on both sites: row hover, the row actions menu by pointer and keyboard with Escape, Data Table filter, sort, select, Columns menu and pager, and Typography link states |
| `states-after/`, `states-after.json` | The states plain screenshots don't show, from `states.mjs`: each menu open (Data Table's row and Columns menus in English and Arabic, and Table's row menu) in light and dark, with the menu's and an item's styles, its box against its button, focus on open, after ArrowDown and after Escape, by pointer and by keyboard; the four narrow tables at 390×844 scrolled to their end, with the scroll offsets and where Amount and the row button sit before and after; and Typography's demo with shadcn's article at RemixCN's article width (590px), with the lines of each block |
| `scripts/` | The scripts that made all of this: `compare.mjs` (screens and measurements), `interact.mjs`, `analyze.mjs`, `compose.mjs`, `states.mjs` and `compose-states.mjs` (the states above), and `overflow.mjs` (finds what widens a page at 320px) |

