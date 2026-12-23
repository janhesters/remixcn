# Batch #1493: Textarea beside Nova

[#1493](https://github.com/janhesters/remixcn/issues/1493) matches Textarea's shadow and transition to shadcn's Nova style, and measures its size and its disabled and invalid states. [`textarea.md`](../../textarea.md#nova-comparison) has the results, and [`evidence/textarea/1493/`](../../evidence/textarea/1493/) the measurements and pictures.

[`textarea.ts`](textarea.ts) compares Textarea in Nova with two RemixCN builds, before and after, at 1280×800 and 390×844 with touch, in light and dark.

- **The reference.** `https://ui.shadcn.com/preview/base/textarea-example?preset=b0` draws shadcn's own example with the default preset, which is Nova with the Neutral theme.
- **One column.** The script copies the textarea each page rendered into one column of the same width, font and words, so only the style can differ. The copies are a placeholder, a text, five lines, six rows, read-only, disabled, invalid, both at once, and right to left.
- **States.** It reads and pictures them at rest, under the pointer, with keyboard focus, in forced colors and with more contrast, and with 32px text. It counts the pixels each paints differently from Nova.
- **Presses, keys and the handle.** It counts the pixels that take a press, then clicks, or taps on the phone, the middle and one pixel inside each edge. It types lines, tabs on, and drags the corner handle with the mouse.
- **A native form.** It submits, validates and resets copies in a form.
- **The docs examples.** It measures the examples of shadcn's Textarea page beside RemixCN's.
- **Every page with a textarea.** It reads the height and shadow of the textareas on the five component pages that [row 25](../../prior-decisions.md#decisions) holds back, also in the popups their examples open.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4931 node apps/docs/preview.ts <before folder>
PORT=4932 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1493/textarea.ts --before http://localhost:4931 --after http://localhost:4932 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## Shared records left to #1547

This batch changes no shared record. [#1547](https://github.com/janhesters/remixcn/issues/1547) takes these in:

| Record | Finding | Components | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `style-differences.md`, `styles/textarea.json` | `textarea-851dd`, shadow | textarea | Fixed: remove the exception | [Nova comparison](../../textarea.md#nova-comparison) | Nobody |
| `style-differences.md`, `styles/field.json` | `field-0ea56`, shadow | field | Its textareas are fixed. Its selects keep the entry open | [Summary](../../evidence/textarea/1493/summary.md) | [#1499](https://github.com/janhesters/remixcn/issues/1499) |
| `states.md`, What still differs | The small shadow | textarea | Drop Textarea from the row | [Nova comparison](../../textarea.md#nova-comparison) | [#1477](https://github.com/janhesters/remixcn/issues/1477), for the other parts |
| `outstanding.json` | Row 23, the move to Nova | textarea | Textarea's own measures match. #1477 settles the row for its family | [Nova comparison](../../textarea.md#nova-comparison) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| `rows/253.json`, `textarea` | 25 | textarea | Stays Pending. Drop `shadow-xs` from the summary, and add this evidence and PR | [Nova comparison](../../textarea.md#nova-comparison) | [#1477](https://github.com/janhesters/remixcn/issues/1477), [#1482](https://github.com/janhesters/remixcn/issues/1482) and [#1499](https://github.com/janhesters/remixcn/issues/1499) |

[`resolved/1493.json`](../../resolved/1493.json) settles row 25 already, so nothing in `outstanding.json` changes for it. Rows 15 and 16 were settled by [#1487](../../states.md), and read the same as Nova here too.
