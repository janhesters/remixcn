# Batch #1585: how Dialog and Alert Dialog move

[#1585](https://github.com/janhesters/remixcn/issues/1585) settles [row 12](../../prior-decisions.md#decisions) for Dialog and Alert Dialog, the first finding of [#1478's comparison](https://github.com/janhesters/remixcn/blob/ee432873711657646e09d73566d90533c6327382/docs/component-parity/batches/1478/README.md#what-needs-a-repair). Both took shadcn's 100ms already, on another curve. Now their panel and backdrop also move on its curve, `ease`.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`dialogs.ts`](dialogs.ts), in headless Chromium 156.0.8078.4, at 1280×800 with the keyboard and mouse and 390×844 with touch, in light and dark |
| Reference | shadcn's [Dialog](https://ui.shadcn.com/docs/components/base/dialog) and [Alert Dialog](https://ui.shadcn.com/docs/components/base/alert-dialog) pages, which draw Nova with Neutral, Lucide and a 0.625rem radius, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`. They load Geist. RemixCN's pages were measured with Inter loaded |
| Before | A static build of `a14838045`, main's commit this change starts from |
| After | A static build of `b373b2e5b`, this change's code |

[`summary.md`](../../evidence/dialog/1585/summary.md) lists every value, and [`dialogs.json`](../../evidence/dialog/1585/dialogs.json) has every reading.

## Results

Dialog and Alert Dialog read the same, in both windows and themes.

| What | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| Panel and backdrop, opening and closing | 100ms `ease` | 100ms `cubic-bezier(0, 0, 0.2, 1)` | 100ms `ease` | **Fixed here** |
| Panel 25ms into opening | Opacity 0.41, scale 0.97 | 0.58, 0.98 | 0.41, 0.97 | **Fixed here** |
| Panel 50ms into opening | Opacity 0.8, scale 0.99 | 0.84, 0.99 | 0.8, 0.99 | **Fixed here** |
| Panel 25ms into closing | Opacity 0.59, scale 0.98 | 0.42, 0.97 | 0.59, 0.98 | **Fixed here** |
| Backdrop at the same times | The panel's opacity | The panel's | The panel's | **Fixed here** |
| Reduced motion | Still 100ms | 0ms | 0ms | Keep. Row 12 keeps the stop |
| Escape halfway through opening | Jumps to fully open, then fades out | Turns around where it is | The same | Keep, better. Ends closed on both, focus on the trigger |
| Opened again halfway through closing | Jumps to hidden, then fades in | Turns around where it is | The same | Keep, better. Ends open on both |

The script pauses the real animations at each time, so the values don't depend on the machine's speed.

### Closing and focus

Unchanged, and the same as shadcn's with motion on and reduced:

- **Escape and Cancel** close both dialogs, with focus back on the trigger. Cancel was clicked at 1280 and tapped at 390.
- **A press outside**, by mouse and by touch, closes Dialog, with focus back on the trigger, and leaves Alert Dialog open.
- **First focus** is Dialog's first field and Alert Dialog's Cancel from the keyboard, and Dialog's panel after a tap. After a tap, Alert Dialog starts on Cancel where shadcn's starts on the panel (row 66, kept).

### Sizes, spacing, borders and colors

Every measured value is the same before and after. What differs from shadcn was there before and belongs to earlier decisions:

| Difference | Row |
| --- | --- |
| Alert Dialog's 1px border, against a ring: 384×169px against 384×167px at 1280, 320×229px against 320×227px at 390, with its parts 1px further in | 10, kept |
| A 2px focus outline, against a 3px ring | 5, kept |
| Text and Dialog's ring from `rgb(10, 10, 10)` in light, against black | 8, kept |
| Alert Dialog's title is 188px wide, against 184px, in Inter against Geist | 9, kept |
| Dialog's title ends 24px sooner, before the close button | 23, kept |

### What shares the styles

| Component | shadcn | Before | After |
| --- | --- | --- | --- |
| Sheet, and Sidebar 07's sheet on the phone | Backdrop 150ms, panel 200ms, on `cubic-bezier(0.4, 0, 0.2, 1)` | The same | The same |
| Command's dialog and Sidebar 13's settings dialog | 100ms `ease` | 100ms `cubic-bezier(0, 0, 0.2, 1)` | 100ms `ease`. They're drawn with Dialog's look |
| Drawer | 450ms on curves of its own | 400ms `cubic-bezier(0, 0, 0.2, 1)` | Unchanged. [#1586](https://github.com/janhesters/remixcn/issues/1586) owns it |

The curve sits in `centeredDialogStyles` as `--dialog-ease`, not in the overlay's shared styles, so what an app builds on `dialogOverlayStyles` or `dialogSurfaceStyles` keeps its curve too.

### An app's own values

- **`--duration-fast`** still sets the length: 300ms gives 200ms, before and after.
- **A rule in `@layer app`** still sets the curve, before and after.
- **`--ease-out`** still sets the curve of both dialogs' panels and backdrops, on the root and on an ancestor: `linear` gives 100ms `linear`, before and after. In review, the first version of this change drew `ease` there.

The theme has no token for `ease`, so `theme.css` keeps a copy of its own `--ease-out`, `--theme-ease-out`, and a style query compares the two, as [#232](https://github.com/janhesters/remixcn/issues/232)'s radii do. Equal, the dialogs draw `ease`; otherwise the app's curve. Three cases follow from that:

- An `--ease-out` equal to the theme's own counts as stock, so it draws `ease`.
- The query reads the dialog's parent, so for one dialog set `transitionTimingFunction`, as [Dialog's docs](../../../components/dialog.md) say.
- A browser without style queries, or an app whose `theme.css` is older, keeps `--ease-out`, as before.

## Pictures

Each picture shows shadcn, before and after at one scale. "Halfway open" is paused at 50ms.

| State | 1280 light | 1280 dark | 390 light | 390 dark |
| --- | --- | --- | --- | --- |
| Dialog, halfway open | [picture](../../evidence/dialog/1585/pairs/dialog-halfway-open-desktop-light.webp) | [picture](../../evidence/dialog/1585/pairs/dialog-halfway-open-desktop-dark.webp) | [picture](../../evidence/dialog/1585/pairs/dialog-halfway-open-phone-light.webp) | [picture](../../evidence/dialog/1585/pairs/dialog-halfway-open-phone-dark.webp) |
| Dialog, open | [picture](../../evidence/dialog/1585/pairs/dialog-open-desktop-light.webp) | [picture](../../evidence/dialog/1585/pairs/dialog-open-desktop-dark.webp) | [picture](../../evidence/dialog/1585/pairs/dialog-open-phone-light.webp) | [picture](../../evidence/dialog/1585/pairs/dialog-open-phone-dark.webp) |
| Dialog, focused | [picture](../../evidence/dialog/1585/pairs/dialog-focused-desktop-light.webp) | [picture](../../evidence/dialog/1585/pairs/dialog-focused-desktop-dark.webp) | [picture](../../evidence/dialog/1585/pairs/dialog-focused-phone-light.webp) | [picture](../../evidence/dialog/1585/pairs/dialog-focused-phone-dark.webp) |
| Dialog, forced colors | [picture](../../evidence/dialog/1585/pairs/dialog-forced-colors-desktop-light.webp) | [picture](../../evidence/dialog/1585/pairs/dialog-forced-colors-desktop-dark.webp) | [picture](../../evidence/dialog/1585/pairs/dialog-forced-colors-phone-light.webp) | [picture](../../evidence/dialog/1585/pairs/dialog-forced-colors-phone-dark.webp) |
| Alert Dialog, halfway open | [picture](../../evidence/dialog/1585/pairs/alert-dialog-halfway-open-desktop-light.webp) | [picture](../../evidence/dialog/1585/pairs/alert-dialog-halfway-open-desktop-dark.webp) | [picture](../../evidence/dialog/1585/pairs/alert-dialog-halfway-open-phone-light.webp) | [picture](../../evidence/dialog/1585/pairs/alert-dialog-halfway-open-phone-dark.webp) |
| Alert Dialog, open | [picture](../../evidence/dialog/1585/pairs/alert-dialog-open-desktop-light.webp) | [picture](../../evidence/dialog/1585/pairs/alert-dialog-open-desktop-dark.webp) | [picture](../../evidence/dialog/1585/pairs/alert-dialog-open-phone-light.webp) | [picture](../../evidence/dialog/1585/pairs/alert-dialog-open-phone-dark.webp) |
| Alert Dialog, focused | [picture](../../evidence/dialog/1585/pairs/alert-dialog-focused-desktop-light.webp) | [picture](../../evidence/dialog/1585/pairs/alert-dialog-focused-desktop-dark.webp) | [picture](../../evidence/dialog/1585/pairs/alert-dialog-focused-phone-light.webp) | [picture](../../evidence/dialog/1585/pairs/alert-dialog-focused-phone-dark.webp) |
| Alert Dialog, forced colors | [picture](../../evidence/dialog/1585/pairs/alert-dialog-forced-colors-desktop-light.webp) | [picture](../../evidence/dialog/1585/pairs/alert-dialog-forced-colors-desktop-dark.webp) | [picture](../../evidence/dialog/1585/pairs/alert-dialog-forced-colors-phone-light.webp) | [picture](../../evidence/dialog/1585/pairs/alert-dialog-forced-colors-phone-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4885 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4886 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1585/dialogs.ts --before http://localhost:4885 --after http://localhost:4886 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Finding | Components | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `outstanding.json`, #1478's part of row 12 | 12 | dialog, alert-dialog | Fixed: 100ms on `ease`. Reduced motion still turns it off | [Results](#results) | Drawer: [#1586](https://github.com/janhesters/remixcn/issues/1586) |
| `prior-decisions.md` | 12 | dialog, alert-dialog | Add this evidence and keep the reduced-motion stop | [Results](#results) | Drawer: [#1586](https://github.com/janhesters/remixcn/issues/1586) |
| [#1478](https://github.com/janhesters/remixcn/issues/1478)'s batch | Finding 1 | dialog, alert-dialog | Settled for these two | [Results](#results) | Drawer: [#1586](https://github.com/janhesters/remixcn/issues/1586) |
| `rows/235.json`, `rows/251.json` | 12 | alert-dialog, dialog | Stay pending until #1547 reconciles them, with row 12 no longer among what's open | [Results](#results) | Alert Dialog's row 14: [#1477](https://github.com/janhesters/remixcn/issues/1477) |

There's no `resolved/1585.json`: `outstanding.json` gives row 12 for these components to #1478, and `bun run parity` takes a resolution only from its finding's owner.
