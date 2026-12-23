# Batch #1544: Breadcrumb's collapsed row beside Nova

[#1544](https://github.com/janhesters/remixcn/issues/1544) gives Breadcrumb's Collapsed example the 20px row of shadcn's Nova style, and keeps its 24px button that shows the hidden level. [`breadcrumb.md`](../../breadcrumb.md#nova-comparison) has the results, and [`evidence/breadcrumb/1544/`](../../evidence/breadcrumb/1544/) the measurements and pictures.

[`breadcrumb.ts`](breadcrumb.ts) compares shadcn's Breadcrumb page with two RemixCN builds, before and after, at 1280×800 with a mouse and 390×844 with touch, in light and dark, with every trail in Inter.

- **The row.** It measures the list, the dots, their icon, color, border and fill, the gaps, where each level starts, and the pixels around the dots where a press lands on the button.
- **The room.** It narrows the list to 110px and sets text to 200%, and checks that no two targets overlap.
- **Presses.** It clicks or taps 1px inside each edge of the dots and counts what reaches the button, then presses their middle. On pages of their own, it presses Enter and Space.
- **Reader settings.** It measures the row and the focus outline again with more contrast, forced colors and reduced motion, and the row without a script.
- **Rows of other issues.** It reads the lead button's cursor and the Dropdown row's height.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4861 node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=4862 node --import remix/node-tsx apps/docs/preview.ts <after folder>
node --import remix/node-tsx docs/component-parity/batches/1544/breadcrumb.ts --before http://localhost:4861 --after http://localhost:4862 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## Shared records left to #1547

This batch changes no shared record. [#1547](https://github.com/janhesters/remixcn/issues/1547) takes these in:

| Record | Finding | Components | Proposed | Evidence | Open with |
| --- | --- | --- | --- | --- | --- |
| `style-differences.md`, `styles/breadcrumb.json` | `breadcrumb-e7cde`, the collapsed row's and the dots' item's height | breadcrumb | Fixed: 20px on both. Remove the exception | [Nova comparison](../../breadcrumb.md#nova-comparison) | Nobody |
| The same | `breadcrumb-80857`, the lead button's cursor | breadcrumb | Fixed before this batch by #1490, and measured again: default on both | [Summary](../../evidence/breadcrumb/1544/summary.md#other-issues-rows) | Nobody |
| The same | `breadcrumb-cf9bf`, the Dropdown row's height on a phone | breadcrumb | Still open: 46px against 20px | [Summary](../../evidence/breadcrumb/1544/summary.md#other-issues-rows) | [#1482](https://github.com/janhesters/remixcn/issues/1482), for the preview's frame |
| `outstanding.json` | Row 92, Collapsed | breadcrumb | Keep: the dots stay a 24px button that shows the hidden level, where shadcn's do nothing, and no longer make the row taller | [Nova comparison](../../breadcrumb.md#nova-comparison) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| `rows/241.json` | Breadcrumb's checklist row | breadcrumb | Stays Pending. Drop "List 24px against 20px tall" from what the sweep still finds, and add this evidence | [Nova comparison](../../breadcrumb.md#nova-comparison) | #1478 and #1482 |

`resolved/1544.json` doesn't exist, since `outstanding.json` gives this issue no finding, and `bun run parity` takes a resolution only from its finding's owner.
