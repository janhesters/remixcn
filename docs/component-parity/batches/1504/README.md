# Batch #1504: Date Picker beside Nova

[#1504](https://github.com/janhesters/remixcn/issues/1504) gives Date Picker written and natural-language dates and matches it to shadcn's Nova style. [`date-picker.md`](../../date-picker.md#nova-comparison) has the results, and [`evidence/date-picker/1504/`](../../evidence/date-picker/1504/) the measurements and pictures.

[`date-picker.ts`](date-picker.ts) compares shadcn's Date Picker page, which draws it in Nova, with two RemixCN builds, before and after, at 1280×800 and 390×844 with touch, in light and dark.

- **One today.** shadcn's page is built once, so its server marks the day of that build. The script reads that day and gives it to every page as its clock. Date of Birth still opens on the day RemixCN's site was built, 23 December, when that's later, since its native field takes its last day from the server. Natural Language took the clock's day in this capture. Since then it also keeps the day its site was built when it gets no `today`, so in a rerun its relative days count from that day.
- **States.** It reads and pictures each example at rest, under the pointer and with its calendar open, and the typed fields with focus and with a text they refuse.
- **Presses.** It counts the pixels that take a press on each typed field's text and button, opens and picks with the mouse or by touch, and walks from each field into its calendar with the keyboard.
- **Texts.** It types the same texts into each field and reads the day each site makes of them.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node apps/docs/preview.ts <before folder>
PORT=4812 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1504/date-picker.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## Changes left to #1547

This change leaves the records that several components share as main has them, so it can't conflict with other components' changes. [#1547](https://github.com/janhesters/remixcn/issues/1547) makes the edits below once the batch has landed. Until then, the checklist still lists these differences as open.

[`resolved/1504.json`](../../resolved/1504.json) already settles rows 103 and 149, which `outstanding.json` gives to #1504. The evidence for every line below is [the Nova comparison](../../date-picker.md#nova-comparison) and [its measurements](../../evidence/date-picker/1504/summary.md).

### `outstanding.json` and `resolved/1504.json`

| Row | Component | Owner today | Proposed result | Edit |
| --- | --- | --- | --- | --- |
| 23, remaining Vega measures | Date Picker | [#1477](https://github.com/janhesters/remixcn/issues/1477) | Fixed | Take `date-picker` out of #1477's list, and add a `fix` for `date-picker` that #1504 owns. [#1492](https://github.com/janhesters/remixcn/issues/1492) keeps the fields' height (row 24), [#1499](https://github.com/janhesters/remixcn/issues/1499) the label's gap (row 27) and [#1482](https://github.com/janhesters/remixcn/issues/1482) the previews' width on a phone |
| 104, written dates and first focus | Date Picker | [#1477](https://github.com/janhesters/remixcn/issues/1477) | Kept | Give it to #1504 |
| 150, clear button and written-out day | Date Picker | [#1477](https://github.com/janhesters/remixcn/issues/1477) | Kept | Give it to #1504 |
| 151, `aria-expanded` | Date Picker | [#1477](https://github.com/janhesters/remixcn/issues/1477) | Kept | Give it to #1504 |

These resolutions depend on that, since a file in `resolved/` may settle only what its own issue owns. Add them to `resolved/1504.json` in the same change:

```json
[
  {
    "finding": 23,
    "components": [
      "date-picker"
    ],
    "outcome": "fixed",
    "summary": "Range's padding and an empty picker's text under the pointer are Nova's. The popup's gap and the calendar's corners, arrows and cursors already were.",
    "evidence": [
      "date-picker.md#nova-comparison",
      "evidence/date-picker/1504/summary.md"
    ],
    "fix": [
      "https://github.com/janhesters/remixcn/pull/1566"
    ]
  },
  {
    "finding": 104,
    "components": [
      "date-picker"
    ],
    "outcome": "kept",
    "summary": "Opening focuses the picked day, so the first arrow key moves it, where shadcn's needs two or three Tabs first. Ranges stay as the locale writes them.",
    "evidence": [
      "date-picker.md#nova-comparison",
      "evidence/date-picker/1504/summary.md"
    ]
  },
  {
    "finding": 150,
    "components": [
      "date-picker"
    ],
    "outcome": "kept",
    "summary": "The written-out day is gone, since the field itself now names the month. The clear button stays and shows only while the field has focus, so the text keeps shadcn's width at rest.",
    "evidence": [
      "date-picker.md#nova-comparison",
      "evidence/date-picker/1504/summary.md"
    ]
  },
  {
    "finding": 151,
    "components": [
      "date-picker"
    ],
    "outcome": "kept",
    "summary": "Every button says it's expanded while its calendar is open, where shadcn's says it isn't on six of its eight examples. Nothing on screen changes.",
    "evidence": [
      "date-picker.md#nova-comparison",
      "evidence/date-picker/1504/summary.md"
    ]
  }
]
```

### `states.md`

Nothing changes. Its open rows name no Date Picker difference of its own.

### `rows/243.json`

Date Picker stays `pending`, since other issues still own its fields' height, its label's gap, its previews' width on a phone and the shared focus.

- **`fix`:** add [PR #1566](https://github.com/janhesters/remixcn/pull/1566).
- **`evidence`:** add `date-picker.md#nova-comparison`, `evidence/date-picker/1504/summary.md` and `evidence/date-picker/1504/date-picker.json`.
- **`summary`:** "Every example of shadcn's page has its counterpart, in shadcn's order, and the same clicks, taps and picks give the same days on both sites. #1504 added Natural Language, lets Input take and show written months, and matched Range's padding and the text under the pointer to Nova. A numeric, yearless or impossible date stays an error, where shadcn's guesses. First focus on the picked day, the clear button and aria-expanded stay. What's left is the fields' height (#1492), the label's gap (#1499), the previews' width on a phone (#1482) and the shared focus and colors (#1477)."

### `rows/243-calendar-date-picker-direction.md`

- **`date-picker-natural-language`:** its counterpart is `DatePickerNaturalLanguage`, fixed later, in [the Nova comparison](../../date-picker.md#nova-comparison). Its row and the note on Natural Language and Persian / Hijri say it has none.
- **`date-picker-input`:** its value and placeholder read "June 01, 2025", as shadcn's, it takes written months and `YYYY-MM-DD`, and the day is no longer written out below it.
- **`date-picker-range`:** its padding is Nova's.
