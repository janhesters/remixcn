# Batch #1498: Toggle and Toggle Group

[#1498](https://github.com/janhesters/remixcn/issues/1498) settles row 26 of the [earlier decisions](../../prior-decisions.md#decisions), Toggle's and Toggle Group's sizes and pressed bar, and every difference the [style comparison](../../style-differences.md) gave this issue. [`toggle.md`](../../toggle.md#nova-measures-1498) and [`toggle-group.md`](../../toggle-group.md#nova-measures-1498) have the results, and [`evidence/toggle/1498/`](../../evidence/toggle/1498/) and [`evidence/toggle-group/1498/`](../../evidence/toggle-group/1498/) the measurements and pictures, with the toggle groups of the Card and Message Scroller pages in `other-pages/`.

[`toggle.ts`](toggle.ts) opens the pages on shadcn's site and on two RemixCN builds, before and after, at 1280×800 with a mouse and 390×844 with touch, in light and dark. It reads each toggle, item and group at rest, under the pointer, pressed and with keyboard focus, and pictures the three beside each other at one scale. It clicks or taps each toggle just inside its four edges, presses it with Enter and Space, and moves through each group with the arrow keys, Home and End. It reads the build after again with more contrast, in forced colors and with reduced motion.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both. Each run takes about a minute, and the three can run side by side:

```sh
PORT=4811 node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=4812 node --import remix/node-tsx apps/docs/preview.ts <after folder>
node --import remix/node-tsx docs/component-parity/batches/1498/toggle.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --only toggle --out <scratch folder>
node --import remix/node-tsx docs/component-parity/batches/1498/toggle.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --only toggle-group --out <another scratch folder>
node --import remix/node-tsx docs/component-parity/batches/1498/toggle.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --only card,message-scroller --out <a third scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.
