# Batch #1506: Sheet beside Nova

[#1506](https://github.com/janhesters/remixcn/issues/1506) matches Sheet's close button, header, backdrop and first focus to shadcn's Nova style. [`sheet.md`](../../sheet.md#nova-comparison) has the results, and [`evidence/sheet/1506/`](../../evidence/sheet/1506/) the measurements and pictures.

[`sheet.ts`](sheet.ts) opens the real examples on shadcn's docs page and on two RemixCN builds, before and after, at 1280×800 and 390×844, in light and dark.

- **Looks.** It reads and pictures the form's sheet, the right and bottom edges, the right-to-left sheet, the focused close button and forced colors, and sets one long title on all three.
- **Presses.** It counts the pixels of the close button that take a press, then presses its middle and one pixel inside each edge, by mouse or, on the phone, by touch, and closes the sheet with Enter, Space, Escape and a press outside.
- **Scrolling.** It reads the first focus, the Tab order both ways and Page Down on the scroll area, in Firefox too.
- **Where Sheet is used.** It opens Trace's sheet, which shadcn's page draws in Rhea, and the Sidebar's on the phone.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=4812 node --import remix/node-tsx apps/docs/preview.ts <after folder>
node --import remix/node-tsx docs/component-parity/batches/1506/sheet.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.
