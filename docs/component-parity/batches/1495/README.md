# Batch #1495: Native Select beside Nova

[#1495](https://github.com/janhesters/remixcn/issues/1495) matches Native Select's sizes, shadow, transition, chevron and hover to shadcn's Nova style. [`native-select.md`](../../native-select.md#nova-comparison) has the results, and [`evidence/native-select/1495/`](../../evidence/native-select/1495/) the measurements and pictures.

[`native-select.ts`](native-select.ts) compares Native Select in Nova with two RemixCN builds, before and after, at 1280×800 and 390×844 with touch, in light and dark.

- **The reference.** `https://ui.shadcn.com/preview/base/native-select-example?preset=b0` draws shadcn's own example with the default preset, which is Nova with the Neutral theme.
- **One column.** The script copies the select each page rendered, with shadcn's wrapper and icon, into one column with the same options and font, so only the style can differ. The copies are the default and small sizes, a chosen option, disabled, invalid and both at once, right to left, and one in 110px.
- **States.** It reads and pictures them at rest, under the pointer, with keyboard focus and with the list open. The browser draws the list outside the page, so the pictures show only the select. It also reads them in forced colors, with more contrast, with reduced motion and with 32px text.
- **Pixels.** It counts the pixels each paints differently from Nova, and measures where each paints its chevron.
- **Presses and keys.** It counts the pixels that take a press, then clicks, or taps on the phone, the middle and one pixel inside each edge. It presses keys on the closed select and in its open list, and tabs on.
- **A native form.** It submits, validates and resets copies in a form.
- **The docs examples.** It measures the examples of shadcn's Native Select page beside RemixCN's.
- **Every page with a native select.** It reads the height and shadow of the native selects on the eight component pages that [row 24](../../prior-decisions.md#decisions) leaves to #1495.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4951 node apps/docs/preview.ts <before folder>
PORT=4952 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1495/native-select.ts --before http://localhost:4951 --after http://localhost:4952 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it. On a slow network, `--cache <scratch folder>` keeps shadcn's files between runs. Leave it out, or empty the folder, to read a newer deployment.

## Shared records left to #1547

This batch changes no shared record. [#1547](https://github.com/janhesters/remixcn/issues/1547) takes these in:

| Record | Finding | Components | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `style-differences.md`, `styles/native-select.json` | `native-select-ceb5e`, height, and `native-select-d250d`, target height | native-select | Fixed: remove both exceptions | [Nova comparison](../../native-select.md#nova-comparison) | Nobody |
| `style-differences.md`, `styles/native-select.json` | `native-select-712a0`, shadow | native-select | Fixed: remove the exception | [Nova comparison](../../native-select.md#nova-comparison) | Nobody |
| `style-differences-keep.md`, `styles/native-select.json` | `native-select-71f3b`, the shadow with focus | native-select | Stays Keep, with none in place of the small shadow | [Summary](../../evidence/native-select/1495/summary.md) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| `states.md`, What still differs | The small shadow | native-select | Drop Native Select from the row | [Nova comparison](../../native-select.md#nova-comparison) | [#1477](https://github.com/janhesters/remixcn/issues/1477), for the other parts |
| `outstanding.json` | Row 23, the move to Nova | native-select | Native Select's own measures match. #1477 settles the row for its family | [Nova comparison](../../native-select.md#nova-comparison) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| `rows/249.json`, `native-select` | 24 | native-select | Stays Pending. Drop the 36px height and the shadow from the summary, and add this evidence and PR | [Nova comparison](../../native-select.md#nova-comparison) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| `input.md`, What still differs | An input beside a Native Select stretches to 36px | input | Fixed: both are 32px. #1494 fixed the one beside a Select | [Summary](../../evidence/native-select/1495/summary.md) | Nobody |

[`resolved/1495.json`](../../resolved/1495.json) settles row 24's Native Select part already, so nothing in `outstanding.json` changes for it. [#1487](../../states.md) settled row 15, and a disabled select reads the same as Nova here too.
