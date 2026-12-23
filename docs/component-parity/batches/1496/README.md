# Batch #1496: Combobox

[#1496](https://github.com/janhesters/remixcn/issues/1496) settles rows 15, 16, 23, 24 and 71 of the [earlier decisions](../../prior-decisions.md#decisions) for Combobox: its cursors, fill, sizes and keys. It also settles every difference the [style comparison](../../style-differences.md) gave this issue. [`combobox.md`](../../combobox.md#nova-measures-1496) has the results, and [`evidence/combobox/1496/`](../../evidence/combobox/1496/) the measurements and pictures.

[`combobox.ts`](combobox.ts) opens the Combobox page on shadcn's site and on two RemixCN builds, before and after. Its two parts run on their own:

- **`looks`** reads and pictures the control, its parts, the list and its options in ten examples, at 1280×800 with a mouse and 390×844 with touch, in light and dark: at rest, under the pointer, with keyboard focus and open. It clicks or taps just inside each edge of the input, the chevron, Popup's trigger and an option, and reads the build after again with more contrast, in forced colors and with reduced motion.
- **`moves`** runs the keys, clicks and taps of [`moves.ts`](moves.ts), and reads what has focus, which option is highlighted, what's chosen and where the caret is.

## Proposals for the shared records

This batch leaves the shared parity records as they are on main. [#1547](https://github.com/janhesters/remixcn/issues/1547) owns those files and applies these proposals once the batch has landed. Until then they still describe Combobox from before [#1496](https://github.com/janhesters/remixcn/issues/1496).

Checklist row, with the text to add to its `summary`, and the links to add to its `evidence` and `fix`:

| Record | Result | Add to the summary | Add to the evidence | Add to the fix |
| --- | --- | --- | --- | --- |
| `rows/249.json`, `combobox` | stays `pending` | In place of the sentences about Vega's measures and #410: #1496 matched the chips box, the chips, the cursors, and the keys and taps on the chevron, the chips and Popup. What's left is the shared ring, colors and font, which #1477 records. | [`combobox.md#nova-measures-1496`](../../combobox.md#nova-measures-1496), [`evidence/combobox/1496/looks.md`](../../evidence/combobox/1496/looks.md), [`evidence/combobox/1496/moves.md`](../../evidence/combobox/1496/moves.md) | [pull/1579](https://github.com/janhesters/remixcn/pull/1579) |

Findings, all for `combobox`. The IDs without a name are the style comparison's `combobox-` IDs:

| Finding | Proposed disposition | Evidence | Outstanding owner |
| --- | --- | --- | --- |
| Rows 15, 24 and 71 | Fixed, as [`resolved/1496.json`](../../resolved/1496.json) says. `outstanding.json` needs no edit | [Combobox](../../combobox.md#nova-measures-1496) | None |
| Row 16, the fill of a disabled field | Fixed: the group's by #1492, and the chips box has it too | [Looks](../../evidence/combobox/1496/looks.md) | None |
| Row 23, Vega's measures | None left | [Looks](../../evidence/combobox/1496/looks.md) | [#1477](https://github.com/janhesters/remixcn/issues/1477) settles the row for every component |
| `1487-disabled-chips` | Keep, as [`resolved/1496.json`](../../resolved/1496.json) says | [Combobox](../../combobox.md#nova-measures-1496) | None |
| `1489-list-placement` | Split it in `outstanding.json`. The list's alignment and gap are fixed: it starts at its control's edge, 6px away. Its side is a `keep`: it opens below while it fits whole there. It stays open until that edit, since a `fix` can't be settled as kept | [Combobox](../../combobox.md#nova-measures-1496) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `9ec15`, `cd350`, `e0906`, `d7fff`: the control's height and shadow | Fixed, for the input's group by #1492 and for the chips box here | [Looks](../../evidence/combobox/1496/looks.md) | None |
| `317da`, `2bc1c`, `447bc`, `911f8`: the list and its options | Fixed by #1494. The remaining 2px are the list's border, which forced colors keep | [Looks](../../evidence/combobox/1496/looks.md) | None |
| `e1324`, `d86e6`, `0e14a`, `53141`: cursors | Fixed | [Looks](../../evidence/combobox/1496/looks.md) | None |
| `75c14`: the pressed chevron's fill | Fixed while the list is open: none in light, also under the pointer, and shadcn's hover fill under it in dark. The list opens as the mouse comes up, so the fill stays until then: kept | [Combobox](../../combobox.md#nova-measures-1496) | None |
| `b47ea`, `e978c`, `e1b0a`, `9edd8`, `fc908`, `1b263`, `b7e20`, `29c51`, `11c38`, `e58fd`, `1886a`, `0957e`: Space, Enter and Escape on the chevron | Fixed | [Moves](../../evidence/combobox/1496/moves.md) | None |
| `7f054`, `1f98e`, `0d0cf`, `3c430`, `e9228`, `6f2ff`: Arrow Down on the chevron | Fixed | [Moves](../../evidence/combobox/1496/moves.md) | None |
| `1c557`, `e756a`, `5dee7`, `9e02e`, `a8c38`, `4398e`: arrow keys on a chip's remove button | Fixed | [Moves](../../evidence/combobox/1496/moves.md) | None |
| `0de56`, `61f25`, `87906`, `e786c`, `7ce1c`, `57616`: a tap on the chevron | Fixed | [Moves](../../evidence/combobox/1496/moves.md) | None |
| `08327`: the chevron's Tab stop | Keep: the arrow keys open the same list from the input (row 71) | [Moves](../../evidence/combobox/1496/moves.md) | None |
| `ff30c`: a second hidden input | Keep: the native select holds the form value and works without JavaScript | [Combobox](../../combobox.md#nova-measures-1496) | None |
| `91eb3`: unnamed chips controls | Keep: they're there, with names | [Combobox](../../combobox.md#nova-measures-1496) | None |
| #1494's new finding, an option with two lines at 45.25px against 47.25px | Fixed by #1509: 47.25px on both | [Looks](../../evidence/combobox/1496/looks.md) | None |

Notes for pages of other components:

| Page | Proposed text |
| --- | --- |
| [`popups.md`](../../popups.md), the row about the list's size and its place 7px below the input | Fixed: the list has shadcn's size but for its border, and starts at its control's edge 6px away |
| [`popups.md`](../../popups.md), the row about the country list's side | Kept in #1496, with its reason |
| [`states.md`](../../states.md), the row about the pointer and not-allowed cursors on Combobox | Fixed by #1496 |
| [`states.md`](../../states.md), the row about dimmed chips | Kept in #1496 |
| [`states.md`](../../states.md), the row about the small shadow | Fixed for Combobox by #1496 |

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both. Each part takes a few minutes on a busy machine, and both can run side by side:

```sh
PORT=4961 node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=4962 node --import remix/node-tsx apps/docs/preview.ts <after folder>
node --import remix/node-tsx docs/component-parity/batches/1496/combobox.ts --part looks --before http://localhost:4961 --after http://localhost:4962 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

Then the same with `--part moves`, where `--only <text>` picks the moves with that text. It reaches ui.shadcn.com, so no check lane runs it.
