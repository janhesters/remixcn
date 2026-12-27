# Batch #1642: the home gallery's fifth column

[#1642](https://github.com/janhesters/remixcn/issues/1642) adds the last part of row 114 of the [earlier decisions](../../prior-decisions.md#decisions): the column with Distribute Track, Analytics, Notifications and Power Usage, from 1900px. [`homepage.md`](../../homepage.md#fixed-in-1642) has the results, and [`evidence/homepage/1642/`](../../evidence/homepage/1642/) the measurements and pictures. The home page has no row in the checklist, so the 66 components stay as they are.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, by [`gallery.ts`](gallery.ts), in headless Chromium 156.0.8078.4, in light and dark |
| Reference | https://ui.shadcn.com/, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov` |
| Before | A static build of `c24d72074` on main |
| After | A static build of this change's code, on top of main's `5bcd61036`. The two commits between them change only Select, which the home page doesn't show |
| Windows | 390, 1280, 1440, 1899, 1900, 1920, 2199, 2200 and 2300px, then back to 1900 and 1899px |

## What it records

- At each width: the columns' widths, their cards, gaps and margins, where each column ends, and sideways overflow.
- At 1920px: the fifth column's Tab order and focus marks, what each control does by pointer, label, Space and Enter, the area each checkbox answers on, and what moves with and without reduced motion.
- At 1899px and 1900px: the same layout with a default text size of 24px and 32px.
- Pictures of shadcn, before and after at one scale: the gallery at seven widths, each new card, a focused checkbox, and the column after each of its actions.

## Results

| What | Result |
| --- | --- |
| The column's place, order, widths, gaps and margins | Same as shadcn at every measured width, both ways |
| Tab order, checkbox state and press area | Same as shadcn |
| Card style and the focus outline | Kept: rows 113 and 5 |
| What the buttons do | Kept: each says on its card what an app would do, as the gallery's other cards do. shadcn's do nothing |
| The stacked sidebars | Fixed before, by [PR #1522](https://github.com/janhesters/remixcn/pull/1522) |

**The rails are a separate, deliberate difference.** From 2200px, shadcn shows 23 faded placeholder cards in the margins. RemixCN shows none, so the margins stay clear. The repository owner may still review this choice.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4753 node apps/docs/preview.ts <before folder>
PORT=4754 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1642/gallery.ts --before http://localhost:4753/ --after http://localhost:4754/ --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

[`resolved/1642.json`](../../resolved/1642.json) settles row 114's last part. This batch leaves the shared records as they are and proposes:

| File | Proposed |
| --- | --- |
| `prior-decisions.md`, What the batches found since | Drop "Only row 114 is still open": the fifth column is fixed, and the rails stay out on purpose |
| `README.md`, The home page's gallery | Add that `batches/1642/` compares the builds before and after the fifth column |
| `outstanding.json` | Nothing. The finding keeps its owner, and its resolution closes it |
