# Batch #1492: Input Group beside Nova

[#1492](https://github.com/janhesters/remixcn/issues/1492) matches Input Group's sizes, shadow, addons and example icons to shadcn's Nova style. [`input-group.md`](../../input-group.md#nova-comparison) has the results, and [`evidence/input-group/1492/`](../../evidence/input-group/1492/) the measurements and pictures.

[`input-group.ts`](input-group.ts) compares Input Group in Nova with two RemixCN builds, before and after, at 1280×800 and 390×844 with touch, in light and dark.

- **The reference.** `https://ui.shadcn.com/preview/base/input-group-example?preset=b0` draws shadcn's own example with the default preset, which is Nova with the Neutral theme.
- **One column.** The script builds the same 14 groups on each page from the parts that page rendered, in one column of one width, font and words, so only the style can differ. They hold icons, text, keys and buttons at each side, and show the invalid, disabled and right-to-left group.
- **States.** It reads and pictures them at rest, with keyboard focus, under the pointer and pressed, in forced colors, with more contrast, and with 32px text. It counts the pixels each paints differently from Nova.
- **Presses.** It counts the pixels that reach the field and each part, inside the group's box and past it.
- **A disabled button.** It measures the contrast of the enabled field beside it, as painted.
- **The docs examples.** On each site's own page, whose examples run, it clicks or taps the fields and addons, tabs through the Button example, opens and closes the info popover, and types into the growing field.
- **Every page with a group.** It reads the height and shadow of the groups on the ten component pages that [row 24](../../prior-decisions.md#decisions) holds back.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4931 node apps/docs/preview.ts <before folder>
PORT=4932 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1492/input-group.ts --before http://localhost:4931 --after http://localhost:4932 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it. It loads a page again when its stylesheet didn't arrive.

## Shared records left to #1547

This batch changes no shared record. [#1547](https://github.com/janhesters/remixcn/issues/1547) takes these in. The evidence for each is the [Nova comparison](../../input-group.md#nova-comparison) and its [summary](../../evidence/input-group/1492/summary.md).

| Record | Finding | Components | Proposed | Still open |
| --- | --- | --- | --- | --- |
| `style-differences.md`, `styles/input-group.json` | `input-group-164ef`, `bca74`, `89e94`, `57783`, `27c2f`, `26d77`, `7451a`, `c3703`, `db094`, `7cd63`, `77c19`, `9a157`, `69c19`, `9ab7b`, `5b34e`, `834e9`, `6bcce`, `5b961`, `ad738`, `f8b4c`, `32ac2` | input-group | Fixed: remove the exceptions. An addon with a button or key keeps a smaller side padding in place of a negative margin, and a stacked group's height follows the font | Nobody |
| The same | `input-group-3a37e` | input-group | Fixed by [#1490](https://github.com/janhesters/remixcn/issues/1490): remove the exception | Nobody |
| The same | `input-group-b9717`, `f6c5e`, `09158` | input-group | No difference: pair shadcn's info addon, whose `data-slot` is `popover-trigger`, in `page-specs.ts` | Nobody |
| The same | `input-group-b40f6`, `2e5e0` | input-group | Keep: the info button is the popover's own trigger, with one Tab stop | Nobody |
| The same | `input-group-6f65e` and the other target widths | input-group | Leave open | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `style-differences.md`, `styles/*.json` of the pages below | Heights and shadows of Input Groups | button-group, calendar, combobox, date-picker, empty, input, kbd, message-scroller, spinner | Compare again. Their Input Groups match now | The issues of their other parts |
| `states.md`, What still differs | A disabled button in an Input Group | input-group | Kept: say that #1492 measured it | Nobody |
| `states.md`, What still differs | The small shadow | input-group | Drop Input Group from the row | [#1477](https://github.com/janhesters/remixcn/issues/1477), for the other parts |
| `prior-decisions.md` | 22, 24, 94 | input-group and the pages above | Say that #1492 fixed 22 and 24 for Input Group and kept 94 | The issues of their other parts |
| `outstanding.json` | Row 23, the move to Nova | input-group | Input Group's own measures match. #1477 settles the row for its family | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| `outstanding.json` | Row 94, the info button and the growing field | input-group | Settle it as kept, with this evidence. [#1477](https://github.com/janhesters/remixcn/issues/1477) owns the row there, so `resolved/1492.json` can't | Nobody |
| `rows/253.json`, `input-group` | 22, 24, 94 | input-group | Stays Pending. Drop the height, shadow, addons and icons from the summary, and add this evidence and PR | [#1477](https://github.com/janhesters/remixcn/issues/1477) and [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| [`batches/1510/README.md`](../1510/README.md#shared-records-left-to-1547)'s new finding | `type="search"` | kbd, input-group and the other search examples | Keep: a phone shows its search key, and Chromium a clear button | Nobody |

[`resolved/1492.json`](../../resolved/1492.json) settles rows 22 and 24 and the disabled button, so `outstanding.json` needs no change for them. Rows 15 and 16 were settled by [#1487](../../states.md), and read the same as Nova here, apart from that button.
