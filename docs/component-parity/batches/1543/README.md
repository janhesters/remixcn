# Batch #1543: Dialog beside Nova

[#1543](https://github.com/janhesters/remixcn/issues/1543) matches Dialog's edge and header to shadcn's Nova style. [`dialog.md`](../../dialog.md#nova-comparison) has the results, and [`evidence/dialog/1543/`](../../evidence/dialog/1543/) the measurements and pictures.

[`dialog.ts`](dialog.ts) opens the real examples on shadcn's docs page and on two RemixCN builds, before and after, at 1280×800 with a mouse and 390×844 with touch, in light and dark.

- **Looks.** It reads and pictures every example shadcn's page has, a focused field, forced colors and one long title set on all three.
- **The edge.** It reads the pixels on both sides of the panel's left edge from a screenshot, and splits the form's height into its edge, its inputs and Field's gaps.
- **Closing and focus.** It closes the form with Close, Cancel, Escape and a press outside, by mouse or by touch, presses the panel's first pixel, and reads the first focus, the Tab order and where focus returns. It also opens the form on a window 260px tall.
- **Dialogs beside it.** It opens Alert Dialog's demo, Command's Basic dialog and Sidebar 13, whose shadcn side is the block's own Nova preview, `/preview/base/sidebar-13?preset=b0`.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node apps/docs/preview.ts <before folder>
PORT=4812 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1543/dialog.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

[#1547](https://github.com/janhesters/remixcn/issues/1547) updates the records several components share once the batch has landed. This batch leaves them as they are on main and proposes:

| File | Finding | Components | Proposed change | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `rows/251.json`, `dialog` | `dialog-7af5b`, `dialog-dc674` | dialog | Keep it pending. Replace "The forms are 26px taller, from the Field and Input measures R-1228 kept" with "The forms are 16px taller, from Field's gaps (#1499). #1543 matched the edge, the header and every other example's size." Add the evidence | [`dialog.md`](../../dialog.md#nova-comparison), [`summary.md`](../../evidence/dialog/1543/summary.md), [`dialog.json`](../../evidence/dialog/1543/dialog.json) | Row 27: [#1499](https://github.com/janhesters/remixcn/issues/1499). Rows 5, 8, 9, 10, 12, 23 and 50: [#1478](https://github.com/janhesters/remixcn/issues/1478). Row 14: [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| `rows/251-dialog-drawer-sheet-sidebar.md`, Dialog, "Shared" | the same | dialog | Say that #1543 removed the border's 2px, so the lead is 321px tall and Field's gaps make the 16px that's left. Link `dialog.md` | [Where the height comes from](../../dialog.md#where-the-forms-height-comes-from) | Row 27: [#1499](https://github.com/janhesters/remixcn/issues/1499) |
| `prior-decisions.md`, row 10 | 10 | dialog, command | Say that Dialog, and Command's dialog with it, draw shadcn's ring, which takes no room, and an outline only in forced colors. The reason for a border, an edge in forced colors, holds without one | [The edge](../../dialog.md#the-edge) | Alert Dialog and the row's other parts: [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| `outstanding.json`, decision 10 | 10 | dialog | Keep it with [#1478](https://github.com/janhesters/remixcn/issues/1478). For Dialog, only the forced-colors outline is left of it | [`summary.md`](../../evidence/dialog/1543/summary.md) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| `outstanding.json`, decision 23 | 23 | dialog, alert-dialog | Keep it with [#1478](https://github.com/janhesters/remixcn/issues/1478). For Dialog, only the title's shorter line is left. Alert Dialog's border still makes it 2px taller than shadcn's | [`dialog.md`](../../dialog.md#command-sidebar-13-and-alert-dialog) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| `input.md`, Dialog after the repair | `dialog-b27f8` | dialog | Say that #1543 removed the panel's 2px, so the lead is 321px and 361px tall | [`dialog.md`](../../dialog.md#where-the-forms-height-comes-from) | Row 27: [#1499](https://github.com/janhesters/remixcn/issues/1499) |
| `../block-parity/sidebar-13.md`, Dialog surface | None | sidebar | Replace "drawn with a border so forced colors keeps the edge" with "drawn as shadcn's ring, with an outline in forced colors" | [Pictures](../../dialog.md#nova-comparison) | None from this change |

There's no `resolved/1543.json`. That file may settle only findings `outstanding.json` gives to its own issue, and it gives none to #1543: rows 10 and 23 are [#1478](https://github.com/janhesters/remixcn/issues/1478)'s and row 27 is [#1499](https://github.com/janhesters/remixcn/issues/1499)'s.
