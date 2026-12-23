# Batch #1491: Input beside Nova

[#1491](https://github.com/janhesters/remixcn/issues/1491) matches Input's height, padding, shadow and file button to shadcn's Nova style. [`input.md`](../../input.md#nova-comparison) has the results, and [`evidence/input/1491/`](../../evidence/input/1491/) the measurements and pictures.

[`input.ts`](input.ts) compares Input in Nova with two RemixCN builds, before and after, at 1280×800 and 390×844 with touch, in light and dark.

- **The reference.** `https://ui.shadcn.com/preview/base/input-example?preset=b0` draws shadcn's own example with the default preset, which is Nova with the Neutral theme.
- **One column.** The script copies the input each page rendered into one column of the same width, font and words, so only the style can differ. The copies take every native type and state, files too.
- **States.** It reads and pictures them at rest, under the pointer, with keyboard focus and in forced colors, and with 32px text. It counts the pixels each paints differently from Nova.
- **Presses.** It counts the pixels that take a press, then clicks, or taps on the phone, the middle and one pixel inside each edge. It types into the input, and presses Enter and Space on the file input. A click on a file input opens the browser's picker, so the script counts the clicks and keeps the picker shut.
- **The docs examples.** It measures the examples of shadcn's Input page beside RemixCN's.
- **Dialog.** It opens the Dialog page's lead, whose two fields are inputs, and measures the panel and what fills it.
- **Every page with an input.** It reads the height and shadow of the inputs on the 24 component pages that [row 24](../../prior-decisions.md#decisions) holds back, also in the popups their examples open.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4891 node apps/docs/preview.ts <before folder>
PORT=4892 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1491/input.ts --before http://localhost:4891 --after http://localhost:4892 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.
