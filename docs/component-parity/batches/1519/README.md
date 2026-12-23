# Batch #1519: the home gallery's columns and sample content

[#1519](https://github.com/janhesters/remixcn/issues/1519) fixes the approved parts of rows 114 and 115 of the [earlier decisions](../../prior-decisions.md#decisions): the stacked sidebars, the missing Forgot? and the small content gaps. [`homepage.md`](../../homepage.md#fixed-in-1519) has the results, and [`evidence/homepage/1519/`](../../evidence/homepage/1519/) the measurements and pictures.

[`gallery.ts`](gallery.ts) opens shadcn's home page and two RemixCN builds, before and after, in headless Chromium. In light and dark it records:

- at fourteen widths from 1440px to 320px, the columns' widths and where each ends above the gallery's end, the sidebar cards' rows, any label that runs past its row, and sideways overflow. 1385px and 1009px stand for the room a 15px scrollbar leaves at 1400px and 1024px, but they fall below those breakpoints, so they show one column fewer;
- at 1440px, the text of the five cards that changed;
- what Forgot? answers to: the points around it that reach it, probed one pixel apart, a press 2px above its text, Enter, its place in the Tab order and its focus ring;
- on a touch phone at 390px and 360px, a tap near the corner of a sidebar row.

Each picture shows shadcn, before and after at one scale.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4753 node apps/docs/preview.ts <before folder>
PORT=4754 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1519/gallery.ts --before http://localhost:4753/ --after http://localhost:4754/ --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.
