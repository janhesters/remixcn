# Batch #1503: Calendar beside Nova

[#1503](https://github.com/janhesters/remixcn/issues/1503) matches Calendar to shadcn's Nova style and adds the Persian calendar. [`calendar.md`](../../calendar.md#nova-comparison) has the results, and [`evidence/calendar/1503/`](../../evidence/calendar/1503/) the measurements and pictures.

[`calendar.ts`](calendar.ts) compares shadcn's Calendar and Date Picker pages, which draw them in Nova, with two RemixCN builds, before and after, at 1280×800 and 390×844 with touch, in light and dark.

- **One today.** shadcn's page is built once, so its server marks the day of that build. The script reads that day and gives it to every page as its clock.
- **One font.** It measures the month and year selects with the same font on all three sites, since their width follows their words.
- **States.** It reads and pictures days and the next arrow under the pointer, with keyboard focus and in forced colors, and the Date Picker with its calendar open.
- **Presses.** It counts the pixels that take a press on each select, presses the middle and one pixel inside each edge of a day, the arrows and the selects, with the mouse or by touch, and walks the Persian calendar over its new year and a leap day.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node apps/docs/preview.ts <before folder>
PORT=4812 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1503/calendar.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## Changes left to #1547

This change leaves the records that several components share as main has them, so it can't conflict with other components' changes. [#1547](https://github.com/janhesters/remixcn/issues/1547) makes the edits below once the batch has landed. Until then, the checklist still lists these differences as open.

[`resolved/1503.json`](../../resolved/1503.json) already settles rows 15, 100 and 101 and `1487-booked-day`, which `outstanding.json` gives to #1503. The evidence for every line below is [the Nova comparison](../../calendar.md#nova-comparison) and [its measurements](../../evidence/calendar/1503/summary.md).

### `outstanding.json` and `resolved/1503.json`

| Row | Component | Owner today | Proposed result | Edit |
| --- | --- | --- | --- | --- |
| 23, remaining Vega measures | Calendar | [#1477](https://github.com/janhesters/remixcn/issues/1477) | Fixed | Take `calendar` out of #1477's list, and add a `fix` for `calendar` that #1503 owns |
| 102, today and the next button | Calendar | [#1477](https://github.com/janhesters/remixcn/issues/1477) | Kept | Give it to #1503 |
| 148, month and year selects | Calendar | [#1477](https://github.com/janhesters/remixcn/issues/1477) | Kept | Give it to #1503 |

These resolutions depend on that, since a file in `resolved/` may settle only what its own issue owns. Add them to `resolved/1503.json` in the same change:

```json
[
  {
    "finding": 23,
    "components": [
      "calendar"
    ],
    "outcome": "fixed",
    "summary": "A day's corners, line height and arrow gap, the corners of a range at a row's start and end, and the preset buttons' widths are Nova's.",
    "evidence": [
      "calendar.md#nova-comparison",
      "evidence/calendar/1503/summary.md"
    ],
    "fix": [
      "https://github.com/janhesters/remixcn/pull/1542"
    ]
  },
  {
    "finding": 102,
    "components": [
      "calendar"
    ],
    "outcome": "kept",
    "summary": "Today's bold number and the Tab stop of an arrow that's off stay. That arrow now has shadcn's cursor, pointer fill and press, and takes the focus from a click or a tap.",
    "evidence": [
      "calendar.md#nova-comparison",
      "evidence/calendar/1503/summary.md"
    ]
  },
  {
    "finding": 148,
    "components": [
      "calendar"
    ],
    "outcome": "kept",
    "summary": "The selects stay 24px tall against 20px, with a border in forced colors. In one font they're 6px wider than shadcn's, so they take a press on at least its area.",
    "evidence": [
      "calendar.md#nova-comparison",
      "evidence/calendar/1503/summary.md"
    ]
  }
]
```

### `states.md`

Three rows of [What still differs](../../states.md#what-still-differs) name Calendar and #1503. Remove them, since each is fixed:

- The pointer over Calendar's days, menus and arrows.
- The not-allowed cursor over Calendar's arrows.
- A booked day that isn't dimmed.

### `rows/243.json`

Calendar and Date Picker both stay `pending`. #1477 still owns the shared focus, font and colors.

- **Both:** add [PR #1542](https://github.com/janhesters/remixcn/pull/1542) to `fix` and `calendar.md#nova-comparison` to `evidence`.
- **Calendar's `evidence`:** also add `evidence/calendar/1503/summary.md` and `evidence/calendar/1503/calendar.json`.
- **Calendar's `summary`:** "Every example of shadcn's page has its counterpart, in shadcn's order, and the same clicks, taps and picks give the same days on both sites. #1503 matched the day's corners and line height, the range's row ends, the arrows, the cursors, the booked days, the preset buttons and the weekday names to Nova, and added the Persian calendar. Bold today, the arrow's Tab stop and the 24px selects stay for accessibility. What's left is the shared focus, font and colors, which #1477 records."
- **Date Picker's `summary`:** add at its end "#1503 matched its calendar's days, cursors and weekday names."

### `rows/243-calendar-date-picker-direction.md`

- **`calendar-hijri`:** its counterpart is `CalendarPersian`, fixed later, in [the Persian calendar](../../calendar.md#persian-calendar). Its row and the note on Natural Language and Persian / Hijri say it has none.
- **Still different:** say that #1503 has since settled the weekday names, the day's corners, the cursors and the Persian example, and link [the Nova comparison](../../calendar.md#nova-comparison).
