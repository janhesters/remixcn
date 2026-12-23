# Batch #1533: Command beside Nova

[#1533](https://github.com/janhesters/remixcn/issues/1533) matches Command's search input, its example icons, a typed space and the presses on its examples to shadcn's Nova style. [`command.md`](../../command.md#nova-comparison) has the results, and [`evidence/command/1533/`](../../evidence/command/1533/) the measurements and pictures.

[`command.ts`](command.ts) compares shadcn's Command page with two RemixCN builds, before and after, at 1280×800 with a mouse and 390×844 with touch, in light and dark.

- **The lead and the right-to-left example.** It reads the field, the input, the search icon, the headings, the items and the shapes of their icons. Then it presses the field in five places, types a space, types on, types a word with a space after it, moves the highlight and picks a command.
- **The four dialogs.** It holds each Open Menu button down, opens its dialog, reads the command in it, types a space and closes it with Escape.
- **Reader settings.** It reads the lead again with more contrast and in forced colors.

Each page keeps its own width and font, so text widths differ.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4861 node apps/docs/preview.ts <before folder>
PORT=4862 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1533/command.ts --before http://localhost:4861 --after http://localhost:4862 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## Shared records left to #1547

This batch changes no shared record. #1547 takes these in:

| Record | Finding | Components | Proposed | Evidence | Open with |
| --- | --- | --- | --- | --- | --- |
| `style-differences.md`, `styles/command.json` | `command-8303e`, input height | command | Fixed: 20px on both | [Nova comparison](../../command.md#nova-comparison) | Nobody |
| The same | `command-74667`, `command-6bb75`, input padding | command | Fixed: 6px at the start and 0 at the end, in both directions | [Nova comparison](../../command.md#nova-comparison) | Nobody |
| The same | `command-1d9eb`, the input's own press area | command | Fixed: 20px on both. The 32px field around it takes presses too | [Nova comparison](../../command.md#nova-comparison) | Nobody |
| The same | `command-31155`, three icons not there | command | Correct the record: shadcn's three extra icons are check marks that never show. Both sites show six icons | [What the records missed](../../command.md#what-the-records-missed) | Nobody |
| The same | `command-67250`, right-to-left heading not there | command | Correct the record: the heading is the group's `::before`, 28px tall as shadcn's | [What the records missed](../../command.md#what-the-records-missed) | Nobody |
| The same | `command-35d5c`, Space | command | Fixed: it leaves the commands of several words and keeps focus | [Nova comparison](../../command.md#nova-comparison) | Nobody |
| The same | `command-c2760`, pressed Open Menu | command | Fixed in Command's examples: 1px down. #1490's Button keeps still under `aria-haspopup`, which `dialog.trigger()` writes and shadcn's plain buttons here don't have | [Nova comparison](../../command.md#nova-comparison) | Nobody |
| The same | `command-2c20b`, cursor over Open Menu | command | Fixed by #1490: the default cursor on both | [Summary](../../evidence/command/1533/summary.md) | Nobody |
| The same | `command-52508`, `command-d8dd2`, widths on a phone | command | Unchanged here | [What stays different](../../command.md#what-stays-different) | #1482 |
| `outstanding.json` | Row 23, the move to Nova | command | Command's own measures match. #1477 settles the row for its family | [Nova comparison](../../command.md#nova-comparison) | #1477 |
| `outstanding.json` | Row 55, match order | command | Keep. After a space too, where shadcn moves the disabled command first | [What stays different](../../command.md#what-stays-different) | #1477 |
| `outstanding.json` | Row 56, height while filtering | command | Unchanged here | [What stays different](../../command.md#what-stays-different) | #1482 |
| `outstanding.json` | Row 72, focus after a choice | command | Keep. Measured again, by mouse and by touch | [What stays different](../../command.md#what-stays-different) | #1477 |
| New, on no record | The example icons were drawn by hand, a little smaller than shadcn's | command | Fixed here: Lucide 0.474.0's paths | [Nova comparison](../../command.md#nova-comparison) | Nobody |
| New, on no record | A dialog opened by touch focused itself, not the search as shadcn's | command | Fixed here | [Nova comparison](../../command.md#nova-comparison) | Nobody |
| New, on no record | A tap 3px above the field's bottom missed the input, where shadcn's reached it | command | Fixed here | [Nova comparison](../../command.md#nova-comparison) | Nobody |
| New, on no record | A word with a space after it finds nothing on shadcn | command | Keep: RemixCN still finds the word | [What stays different](../../command.md#what-stays-different) | Nobody |
| `rows/249.json` | Command's checklist row | command | Stays Pending, for the shared findings #1477, #1482 and #1517 own. Its summary's 30px input and icon weight are fixed | [Nova comparison](../../command.md#nova-comparison) | #1477 |

`resolved/1533.json` doesn't exist, since `outstanding.json` gives this issue no finding, and `bun run parity` takes a resolution only from its finding's owner.
