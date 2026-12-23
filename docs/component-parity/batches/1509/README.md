# Batch #1509: Item beside Nova

[#1509](https://github.com/janhesters/remixcn/issues/1509) matches Item's padding, gap, small text and focused border to shadcn's Nova style. [`item.md`](../../item.md#nova-measures-1509) has the results, and [`evidence/item/1509/`](../../evidence/item/1509/) the measurements and pictures.

[`item.ts`](item.ts) compares shadcn's Item page with two RemixCN builds, before and after, at 1280×800 with a mouse and 390×844 with touch, in light and dark.

- **One width and font.** Every example has shadcn's own width at 1280 and 260px at 390, and the pinned Inter, on all three pages, so only Item's style can differ.
- **States.** It reads and pictures the examples at rest, and link rows under the pointer and with keyboard focus, also with more contrast, forced colors and reduced motion.
- **Presses.** It counts the pixels of each link row that take a press, then presses the first whole pixel inside each edge with the mouse, or by touch on the phone, and with Enter and Space.
- **Every variant and size.** It reads shadcn's own example in Nova, `/preview/base/item-example?preset=b0`, beside RemixCN's Variants and sizes.
- **Other components.** It reads the items on the Combobox, Progress, Select and Spinner pages.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node apps/docs/preview.ts <before folder>
PORT=4812 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1509/item.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

[#1547](https://github.com/janhesters/remixcn/issues/1547) updates the records several components share once the batch has landed. This batch leaves them as they are on main and proposes:

| File | Finding | Components | Proposed change | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `rows/241.json`, `item` | 29 | item | Keep it pending. Add to `summary`: "#1509 matched the padding, gap, small text and focused border of every variant and size. What's left is the focus outline, the text color, the font and wrapping text, which #1479 records." Drop the sweep's finding of 14px and 16px padding and a 14px gap. Add the evidence to `evidence`, and [#1546](https://github.com/janhesters/remixcn/pull/1546) to `fix` | [`item.md`](../../item.md#nova-measures-1509), [`summary.md`](../../evidence/item/1509/summary.md), [`item.json`](../../evidence/item/1509/item.json) | Rows 5, 8, 9, 23 and 88: [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `sweep-410.md`, row 34 | 29 | item | Say that #1509 fixed the padding and gap the sweep found | [`item.md`](../../item.md#nova-measures-1509) | None |
| `rows/244.json`, `spinner` | 29 | spinner | Drop "Item's padding" from what its `summary` waits for. The rows of Combobox, Progress and Select don't name Item, so they need no change | [`summary.md`](../../evidence/item/1509/summary.md) | Spinner's other findings, with their own issues |
| A new finding | None yet | spinner | Record the demo item's corners: 16px on shadcn's page, 10px here, since shadcn's demo sets its own radius. A fix | [`summary.md`](../../evidence/item/1509/summary.md) | [#1477](https://github.com/janhesters/remixcn/issues/1477), proposed |

[`resolved/1509.json`](../../resolved/1509.json) settles finding 29 already, so nothing in `outstanding.json` changes for it.
