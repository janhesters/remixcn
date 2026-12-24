# Batch #1586: how Drawer moves, its handle and its header gap

[#1586](https://github.com/janhesters/remixcn/issues/1586) settles rows [12 and 23](../../prior-decisions.md#decisions) for Drawer, findings 1 and 2 of [#1478's comparison](../1478/README.md#what-needs-a-repair). Drawer now moves in shadcn's time and on its curves, its handle is 96×4px, and 2px separate its title and description at every width.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`drawer.ts`](drawer.ts), in headless Chromium 156.0.8078.4, at 1280×800 with the keyboard and mouse and 390×844 with touch, in light and dark |
| Reference | shadcn's [Drawer example page](https://ui.shadcn.com/preview/base/drawer-example?preset=b0) with the default preset, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`: Base UI in Nova, with Neutral, Inter, Lucide and a 0.625rem radius. shadcn's docs page draws Drawer in Rhea ([row 38](../../prior-decisions.md#decisions)), so it can't show Nova |
| Nova's source | [`style-nova.css`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css) and [`drawer.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/drawer.tsx) at `96da9cc7f`, the commit `SOURCES.md` pins |
| Before | A static build of `cca11c7b2`. Main changed no component, style or site file between it and `991027fe7`, which this change started from |
| After | A static build of `5b74b7396`, this change's code before its rebase onto `a6e4b8789`, which changed nothing Drawer draws |

[`summary.md`](../../evidence/drawer/1586/summary.md) lists every value, and [`drawer.json`](../../evidence/drawer/1586/drawer.json) has every reading. The script pauses the real animations at each time, so the values don't depend on the machine's speed.

## Results

### Motion

| What | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| Panel, opening | 450ms `cubic-bezier(0.22, 1, 0.36, 1)` | 400ms `cubic-bezier(0, 0, 0.2, 1)` | 450ms `cubic-bezier(0.22, 1, 0.36, 1)` | **Fixed here** |
| Backdrop, opening | 450ms `cubic-bezier(0.32, 0.72, 0, 1)` | 400ms `cubic-bezier(0, 0, 0.2, 1)` | 450ms `cubic-bezier(0.32, 0.72, 0, 1)` | **Fixed here** |
| Closing | 400ms on the same two curves | 400ms `cubic-bezier(0, 0, 0.2, 1)` | 400ms on the same two curves | **Fixed here** |
| Panel 100ms into opening | 28.4% away | 42.4% away | 28.4% away | **Fixed here** |
| Backdrop 100ms into opening | Opacity 0.72 | 0.58 | 0.72 | **Fixed here** |
| Panel 100ms into closing | 76.8% away | 58% away | 76.8% away | **Fixed here** |
| Content of a drawer behind | 300ms `cubic-bezier(0.45, 1.005, 0, 1.005)` | 400ms `cubic-bezier(0, 0, 0.2, 1)` | 300ms `cubic-bezier(0.45, 1.005, 0, 1.005)` | **Fixed here** |
| Handle of a drawer behind | 200ms `cubic-bezier(0.4, 0, 0.2, 1)` | 200ms `ease` | 200ms `cubic-bezier(0.4, 0, 0.2, 1)` | **Fixed here** |
| Reduced motion | Still 450ms | 0ms | 0ms | Keep. Row 12 keeps the stop |

The finding named only 450ms. shadcn's drawer closes in 400ms, so this change keeps that length and moves it onto shadcn's curves. A panel's place differs from shadcn's by up to 0.1 points at a few times, since the closed RemixCN panel sits 2px past the edge and the example drawers differ in height.

### Interrupted, swiped and stacked

| What | shadcn | Before | After |
| --- | --- | --- | --- |
| Escape 50ms into opening | Turns around where it is, 175ms | The same, 144ms | The same, 175ms |
| Opened again 50ms into closing | Turns around where it is, 217ms | The same, 144ms | The same, 217ms |
| A slow 60px drag, let go | Slides back in 450ms | 400ms | 450ms |
| A slow drag past half | Closes in 400ms | 400ms | 400ms |
| A fast 160px flick, panel | Closes in about 130ms | About 160ms | About 160ms |
| A fast 160px flick, backdrop | 400ms | About 160ms | About 160ms |
| Snap points: dragged up, back down, flicked down | Settles in 450ms at the full height, then at 496px, then closes | The same places, 400ms | The same places, 450ms |
| A drawer opens in front | The one behind moves in 450ms to 95% | 400ms | 450ms |
| The front one dragged 60px, then let go | The one behind follows at once, then settles in 450ms | 400ms | 450ms |
| Escape with two open | Closes the front one, focus on its trigger | The same | The same |

Three differences were there before, and this change leaves them:

- **The flick's length** follows from the distance left. The example drawers are 427px tall on shadcn's page and 475px here, so more is left after 160px. Both use Base UI's formula.
- **The flick's backdrop** fades with the panel here. Base UI writes the swipe's strength only on the panel and keeps it at 1 on the backdrop, so shadcn's backdrop takes its full 400ms, although its own class asks for the scaled time. Proposed: keep.
- **A touch drag of 60px** moves shadcn's panel 40px and RemixCN's 45 or 50px, from one run to the next, since the first move or two only start the drag. RemixCN's gesture code didn't change. The mouse moves all three 55px.

### Closing and focus

Unchanged, and the same as shadcn's: Escape, a press outside, a flick and a long drag close the drawer and give focus back to its trigger. The drawer itself takes the first focus. It was opened with Enter at 1280 and a tap at 390.

### Sizes, spacing, borders and colors

| What | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| Handle, at 390, 767, 768 and 1280 | 96×4px | 100×6px | 96×4px | **Fixed here** |
| Gap between title and description, from 768px | 2px | 6px | 2px | **Fixed here** |
| The same gap below 768px | 2px | 2px | 2px | Same |
| Width, corners, border, fill, shadow, handle area and its color, header padding, text sizes and colors | | The same as shadcn | The same as shadcn | Same |

What still differs was there before:

| Difference | Row |
| --- | --- |
| A 2px focus outline, against a 3px ring | 5, kept |
| Nothing moves with reduced motion | 12, kept |

**A new finding, not repaired here.** From 768px, a top or bottom drawer centers its title and description on shadcn's page and starts them at the left in RemixCN, before and after. Nova's source has `md:text-left` there, but the component's own `group-data-[swipe-axis=y]/drawer-popup:text-center` is the stronger selector, so shadcn's text stays centered. RemixCN followed the source's words. No row records it, and [#1586](https://github.com/janhesters/remixcn/issues/1586) covers only the header's gap, so its owner and outcome are still to be decided.

### An app's own values

- **`--duration-normal`** still scales every length: 300ms gives 675ms, where it gave 600ms.
- **`--ease-out`** still sets the curve of the panel and the backdrop, on the root and on an ancestor: `linear` gives `linear`, before and after.
- **A rule in `@layer app`** still sets the curve of both, before and after.
- **Forced colors** keep the drawer's motion, its border and its handle.

No theme token holds shadcn's curves. `theme.css` therefore keeps a copy of its own `--ease-out`, `--theme-ease-out`, and a style query compares the two, as [#232](https://github.com/janhesters/remixcn/issues/232)'s radii do. Equal, the drawer draws shadcn's curves; otherwise the app's. So an `--ease-out` equal to the theme's own counts as stock, and a browser without style queries, or an app whose `theme.css` is older, keeps `--ease-out`. [#1585](https://github.com/janhesters/remixcn/issues/1585) does the same for Dialog.

## Pictures

Each picture shows shadcn, before and after at one scale. "Opening" is paused at 50ms.

| State | 1280 light | 1280 dark | 390 light | 390 dark |
| --- | --- | --- | --- | --- |
| Opening | [picture](../../evidence/drawer/1586/pairs/drawer-opening-at-50ms-desktop-light.webp) | [picture](../../evidence/drawer/1586/pairs/drawer-opening-at-50ms-desktop-dark.webp) | [picture](../../evidence/drawer/1586/pairs/drawer-opening-at-50ms-phone-light.webp) | [picture](../../evidence/drawer/1586/pairs/drawer-opening-at-50ms-phone-dark.webp) |
| Open | [picture](../../evidence/drawer/1586/pairs/drawer-open-desktop-light.webp) | [picture](../../evidence/drawer/1586/pairs/drawer-open-desktop-dark.webp) | [picture](../../evidence/drawer/1586/pairs/drawer-open-phone-light.webp) | [picture](../../evidence/drawer/1586/pairs/drawer-open-phone-dark.webp) |
| A focused button | [picture](../../evidence/drawer/1586/pairs/drawer-with-a-focused-button-desktop-light.webp) | [picture](../../evidence/drawer/1586/pairs/drawer-with-a-focused-button-desktop-dark.webp) | [picture](../../evidence/drawer/1586/pairs/drawer-with-a-focused-button-phone-light.webp) | [picture](../../evidence/drawer/1586/pairs/drawer-with-a-focused-button-phone-dark.webp) |
| Forced colors | [picture](../../evidence/drawer/1586/pairs/drawer-in-forced-colors-desktop-light.webp) | [picture](../../evidence/drawer/1586/pairs/drawer-in-forced-colors-desktop-dark.webp) | [picture](../../evidence/drawer/1586/pairs/drawer-in-forced-colors-phone-light.webp) | [picture](../../evidence/drawer/1586/pairs/drawer-in-forced-colors-phone-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4985 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4986 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1586/drawer.ts --before http://localhost:4985 --after http://localhost:4986 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Finding | Component | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `outstanding.json`, #1478's part of row 12 | 12 | drawer | Fixed: 450ms, 400ms to close, on shadcn's curves. Reduced motion still turns it off | [Motion](#motion) | Nothing: [#1585](https://github.com/janhesters/remixcn/issues/1585) settled Dialog and Alert Dialog |
| `outstanding.json`, #1478's part of row 23 | 23 | drawer | Fixed: 96×4px handle, 2px header gap | [Sizes](#sizes-spacing-borders-and-colors) | Pagination: [#1590](https://github.com/janhesters/remixcn/issues/1590) |
| `prior-decisions.md` | 12, 23 | drawer | Add this evidence and keep the reduced-motion stop | [Results](#results) | Pagination: [#1590](https://github.com/janhesters/remixcn/issues/1590) |
| [#1478](https://github.com/janhesters/remixcn/issues/1478)'s batch | Findings 1 and 2 | drawer | Settled for Drawer | [Results](#results) | Pagination: [#1590](https://github.com/janhesters/remixcn/issues/1590) |
| `rows/251.json` | 12, 23 | drawer | Stays pending until #1547 reconciles it, with rows 12 and 23 no longer among what's open | [Results](#results) | The header's alignment from 768px, the new finding under [Sizes](#sizes-spacing-borders-and-colors), which has no issue yet |
| `AGENTS.md`, `SOURCES.md` | Vega's measures | drawer | Drawer no longer has any. Its credit in [`sources/entries/drawer.md`](../../../../sources/entries/drawer.md) names Nova now | [Sizes](#sizes-spacing-borders-and-colors) | The families of [#1477](https://github.com/janhesters/remixcn/issues/1477) and [#1479](https://github.com/janhesters/remixcn/issues/1479) |

There's no `resolved/1586.json`: `outstanding.json` gives both rows for Drawer to #1478, and `bun run parity` takes a resolution only from its finding's owner.
