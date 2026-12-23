# Batch #1511: Bubble beside Nova

[#1511](https://github.com/janhesters/remixcn/issues/1511) matches Bubble's reaction rows, cursor and ghost text to shadcn's Nova style. [`bubble.md`](../../bubble.md#nova-comparison) has the results, and [`evidence/bubble/1511/`](../../evidence/bubble/1511/) the measurements and pictures.

[`bubble.ts`](bubble.ts) compares Bubble in Nova with two RemixCN builds, before and after, at 1280×800 and 390×844, in light and dark.

- **The reference.** shadcn's docs page draws Bubble in Rhea. `https://ui.shadcn.com/preview/base/bubble-example?preset=b0` draws shadcn's own example with the default preset, which is Nova with the Neutral theme.
- **One column.** The script copies the parts each page rendered into one column of the same width, font and words, so only their style can differ.
- **States.** It reads and pictures them at rest, under the pointer, with keyboard focus and in forced colors.
- **Presses.** It counts the pixels that take a press, then presses the middle and one pixel inside each edge with the mouse, or by touch on the phone, and with Enter and Space.
- **The component pages.** It opens the tooltip, the popover and Show more on both docs sites, and reads the reaction rows of the Bubble, Message, Message Scroller, Code Block and Trace pages.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node apps/docs/preview.ts <before folder>
PORT=4812 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1511/bubble.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.
