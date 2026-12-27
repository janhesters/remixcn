# Parity rows: Calendar, Date Picker and Direction (#243)

The evidence page for batch [#243](https://github.com/janhesters/remixcn/issues/243). Its rows are in [`243.json`](243.json), in the checklist's format from [#240](https://github.com/janhesters/remixcn/issues/240), and `bun run parity` counts them.

## How it was compared

- **Reference:** the live shadcn site, Base UI pages: [Calendar](https://ui.shadcn.com/docs/components/base/calendar), [Date Picker](https://ui.shadcn.com/docs/components/base/date-picker) and [Direction](https://ui.shadcn.com/docs/components/base/direction), in a fresh context without cookies or storage. They render the `base-nova` style.
- **RemixCN before:** the deployed site, https://remixcn.com/, built from main at `3e95df0`.
- **RemixCN after:** this PR's commit `8f7aea0`, rebased on main at `3202641`, built with `bun run build:site` and served with `bun run preview:site`, the files the Pages workflow publishes.
- **Capture:** before on 2 December 2026, after on 3 December 2026, headless Chromium 156.0.8078.4, desktop 1280×800 and mobile 390×844, light and dark (each site's own theme setting and the color scheme), reduced motion for the screens and full motion for the motion probe, fonts loaded, each preview scrolled into view.
- **Evidence:** the review-only branch [`review/243-parity`](https://github.com/janhesters/remixcn/tree/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d), so shadcn's screens stay out of main: side-by-side pairs of every example before and after, pairs of each changed state after the same step on both sites, the measured styles, structure, ARIA and Tab order of each pair, the same scripted interactions on both sites, and the scripts that made them.

## Rows

| Component | shadcn | RemixCN | Example map | Screens | Styles and HTML | Scripted | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Calendar | [base/calendar](https://ui.shadcn.com/docs/components/base/calendar) | [calendar](https://remixcn.com/docs/components/calendar/) | [Calendar](#calendar) | [pairs](https://github.com/janhesters/remixcn/tree/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d/measured-after.md) | [interactions](https://github.com/janhesters/remixcn/blob/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d/interact-after.json), [states](https://github.com/janhesters/remixcn/tree/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d/pairs-states) | Pending: [#1633](https://github.com/janhesters/remixcn/issues/1633), [#1636](https://github.com/janhesters/remixcn/issues/1636) |
| Date Picker | [base/date-picker](https://ui.shadcn.com/docs/components/base/date-picker) | [date-picker](https://remixcn.com/docs/components/date-picker/) | [Date Picker](#date-picker) | [pairs](https://github.com/janhesters/remixcn/tree/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d/measured-after.md) | [interactions](https://github.com/janhesters/remixcn/blob/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d/interact-after.json), [states](https://github.com/janhesters/remixcn/tree/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d/pairs-states) | Pending: [#1633](https://github.com/janhesters/remixcn/issues/1633), [#1636](https://github.com/janhesters/remixcn/issues/1636) |
| Direction | [base/direction](https://ui.shadcn.com/docs/components/base/direction) | [direction](https://remixcn.com/docs/components/direction/) | [Direction](#direction) | [pairs](https://github.com/janhesters/remixcn/tree/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d/measured-after.md) | [interactions](https://github.com/janhesters/remixcn/blob/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d/interact-after.json), [states](https://github.com/janhesters/remixcn/tree/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d/pairs-states) | Pending: [#1633](https://github.com/janhesters/remixcn/issues/1633) |

**Now.** The result above is the current one, after the move to Nova. 3 components compared, 0 identical, 3 pending. **Calendar** is held back: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)), and a pressed day doesn't move down 1px ([#1636](https://github.com/janhesters/remixcn/issues/1636)). **Date Picker** is held back: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)), and a pressed day doesn't move down 1px ([#1636](https://github.com/janhesters/remixcn/issues/1636)). **Direction** is held back: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)). [`243.json`](243.json) says what each keeps, and why. The text below is the record of the first comparison. Its *Settled since* lines say what later changes made of it.

At that comparison, no row counted as identical: each still differs in the shared font, radius, grays and control heights that [#232](https://github.com/janhesters/remixcn/issues/232) changes. Each row is rechecked once that lands.

## States after the same step

[`pairs-states`](https://github.com/janhesters/remixcn/tree/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d/pairs-states) shows each changed state on both sites, and [`states.json`](https://github.com/janhesters/remixcn/blob/73f7a2ec0392a53f9057125438a48ca3a8e5ff5d/states/states.json) records it. At desktop size in light, both sites give:

- **Calendar:** the same picked days in every example: the 10th in the lead and RTL, 43 then 7 days in Range, the 15th in Date and time, the 8th in Week numbers, three days in Custom days. January picked in the month dropdown moves the grid to start on the 28th on both.
- **Date Picker:** each popup opens 4px below its trigger, 214px wide where shadcn's is 212px. Demo, Basic, Range and RTL stay open after a pick, and Date of birth and Time close and give focus back to the trigger, on both sites. Escape closes each and gives focus back to its trigger on both. Time's own field takes Arrow Up from 10:30:00 to 11:30:00 on both, and its row puts the trigger at the same place as shadcn's.
- **Direction:** after a made-up password and a press of the login button, neither site shows the password or sends it in a request, and neither URL changes. shadcn's card shows nothing, since its button is outside its form; RemixCN's says that nothing was sent.

They differ where the sections below say: the picked day's text, focus on open, and the Tab stops.

## Steps that don't apply

- **Hover:** days and triggers change only their color on hover, which the measured styles cover. Nothing opens on hover on either site.
- **The month and year lists:** both are native `select`s, whose open list the browser draws outside the page, so no screenshot shows it. The states record the month picked and the grid it moves to.
- **Natural Language and Persian / Hijri:** they had no RemixCN side then. Both have one since, as their rows say.

## Calendar

The page now leads with the demo and shows shadcn's examples in shadcn's order. RemixCN keeps five more examples, which the page renderer places after the matched ones.

| shadcn | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| `calendar-demo`, the lead | `CalendarDemo`, the lead | Fixed | It led with Basic. It now opens on today, picked, with the month and year dropdowns, in a bordered box, as shadcn's. |
| `calendar-hijri`, Persian / Hijri | `CalendarPersian` | Fixed since, in [#1503](https://github.com/janhesters/remixcn/issues/1503) | Persian months, years and digits, over the same days, as [the Nova comparison](../calendar.md#nova-comparison) shows. Values stay Gregorian `YYYY-MM-DD` days. |
| `calendar-basic` | `CalendarBasic` | Same | Bordered, no day picked. |
| `calendar-range` | `CalendarRange` | Fixed | Two months, bordered, where it sat in a Card with disabled days. The same 31 days are picked at the start; a first click leaves 43 days marked and a second 7 on both sites. |
| `calendar-caption`, month and year selector | `CalendarCaption` | Fixed | Added. Both offer 12 months and 101 years, 1926 to 2026, and picking a month moves the grid. The dropdowns have no border and are 43px and 49px wide, where shadcn's are 45px and 55px in Geist. They stand 24px tall, where shadcn's are 20px: 24px is the smallest target WCAG 2.2 AA allows. In forced colors they keep a border. |
| `calendar-presets` | `CalendarWithPresets` | Fixed | The five preset buttons wrap onto rows as they fit and grow to fill each row, and the footer is padded, as shadcn's. "In 2 weeks" picks the same day on both, the 17th on 3 December. Buttons are 32px tall, shadcn's 28px (#232). |
| `calendar-time`, date and time | `CalendarWithTime` | Fixed | The labels read "Start Time" and "End Time", and the footer is padded on the card's color. |
| `calendar-booked-dates` | `CalendarBookedDates` | Fixed | January, with the 12th to the 26th booked, as shadcn's. |
| `calendar-custom-days`, custom cell size | `CalendarCustomDays` | Fixed | Days of the next month no longer show past the last month the year dropdown reaches. react-day-picker 9 hides them, and so does Calendar now, for every caption. |
| `calendar-week-numbers` | `CalendarWeekNumbers` | Fixed | January, as shadcn's. |
| `calendar-rtl` | `CalendarRtl` | Fixed | Arabic, right to left, mirrored arrows. It wrote its numbers in Arabic-Indic digits (١٠); it now writes Latin digits (10), as shadcn's does. |
| — | `CalendarSingle`, `CalendarMultiple`, `CalendarRangeMultipleMonths`, `CalendarInCard`, `CalendarInPopover` | RemixCN only | From earlier RemixCN work; shadcn's page has none of them. |

Sizes now follow the Nova style the docs render: 8px padding and 28px cells (`--cell-size`), where RemixCN had 12px and 32px.

*Settled since:* [#1503](https://github.com/janhesters/remixcn/issues/1503) matched the weekday names, the day's corners and line height, the ends of a range, the arrows, the cursors and the preset buttons to Nova, dimmed the booked days, and added the Persian calendar ([the Nova comparison](../calendar.md#nova-comparison)). [#1481](https://github.com/janhesters/remixcn/issues/1481) gave it shadcn's grays.

Still different:

- **Weekday names** (Remix): "Sun", where shadcn writes "Su". `Intl.DateTimeFormat` has no two-letter form, and Calendar formats every name with it.
- **Today** (accessibility, kept): today's number is bold, so it shows by more than its fill.
- **Tab order** (accessibility, kept): both go from the previous-month button through the month and year dropdowns to the picked day. RemixCN's next-month button stays a Tab stop with `aria-disabled="true"` in December 2026, the last month the dropdown reaches; shadcn's is disabled and skipped.
- **Arrow keys** (observed): the script's Arrow Right, Arrow Down, Page Down, Home and End moved focus on RemixCN (Arrow Right to the next day, End to the 31st), but left it on the picked day on shadcn's page in headless Chromium. Both name the grid by its month. In right-to-left text, Arrow Left moves RemixCN's focus to the next day; shadcn's stays on the previous-month button, where its popup put it.
- **Grid markup** (kept): both expose a `grid` of `gridcell`s named by the month; shadcn draws a `table` with its rows, RemixCN a `table[role=grid]` with `rowgroup`s.
- **Shared** (#232): the day's radius is 10px on shadcn and 4px on RemixCN; the font is Geist on shadcn and the system font on RemixCN; the grays differ slightly.

## Date Picker

| shadcn | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| `date-picker-demo`, the lead | `DatePickerDemo`, the lead | Fixed | The trigger is 212px wide, as shadcn's, where it shrank to its text (111px). |
| `date-picker-basic` | `DatePickerBasic` | Fixed | 176px wide, without the calendar icon, as shadcn's. |
| `date-picker-range` | `DatePickerRange` | Fixed; differs (Remix) | 240px wide with the label "Date Picker Range". The picked range is written the way the locale writes ranges (`formatCivilDateRange`), not as two dates with a dash. |
| `date-picker-dob`, date of birth | `DatePickerDateOfBirth` | Fixed in part | 176px wide; both close the popup once a day is picked and offer month and year dropdowns. The picked day shows as a medium date, where shadcn's shows a numeric one: a numeric date reads differently in different countries. |
| `date-picker-input` | `DatePickerInput` | Fixed; differs (Remix) | Labeled "Subscription Date", 192px wide, and the docs page starts it on 1 June 2025, as shadcn's. It takes typed dates as `YYYY-MM-DD` only, as the Dates contract says, so its value reads `2025-06-01` and its placeholder `YYYY-MM-DD`, where shadcn's read "June 01, 2025". So it also writes the day out below the field ("Sunday, June 1, 2025") and has a clear button. Arrow Down opens the calendar on both. |
| `date-picker-time` | `DatePickerTime` | Fixed | Date and Time sit side by side in a row 320px wide, centered in the preview, where they stacked. On a phone the time field takes 8rem, since Input writes 1rem text below 48rem; shadcn's row narrows the date instead. At 320px with text at 200%, the time wraps onto its own line, so the page doesn't scroll sideways. |
| `date-picker-natural-language` | `DatePickerNaturalLanguage` | Fixed since, in [#1504](https://github.com/janhesters/remixcn/issues/1504) | It reads a date in words, such as "tomorrow" or "in 2 days", as [the Nova comparison](../date-picker.md#nova-comparison) shows. A numeric date such as 03/04/2026 stays an error, where shadcn's guesses. |
| `date-picker-rtl` | `DatePickerRtl` | Fixed | Arabic, right to left. The picked day reads "10 ديسمبر 2026" in Latin digits, as shadcn's "ديسمبر 10, 2026" does, where it read "١٠ ديسمبر ٢٠٢٦". |

*Settled since:* [#1492](https://github.com/janhesters/remixcn/issues/1492) made the triggers and fields 32px tall, [#1489](https://github.com/janhesters/remixcn/issues/1489) gave the popup Nova's corners, edge and motion, and [#1504](https://github.com/janhesters/remixcn/issues/1504) matched Range's padding, wrote dates in the field in words, and added Natural Language ([the Nova comparison](../date-picker.md#nova-comparison)).

Still different:

- **Focus on open** (accessibility, kept): opening a picker focuses the picked day, or today, so the arrow keys work at once. shadcn's focuses the previous-month button.
- **`aria-expanded`** (accessibility, kept): RemixCN's triggers say `true` while the popup is open. shadcn's Basic, Range, Date of birth and Time triggers say `false` while theirs is open; the lead and RTL say `true`.
- **The picked day's text** (Remix): Demo writes "December 10, 2026", where shadcn writes "December 10th, 2026": `Intl` has no ordinal days. Range writes "Jan 8 – 12, 2026", where shadcn writes "Jan 08, 2026 - Jan 12, 2026", as the row above says.
- **Shared** (#232): triggers are 36px tall, where shadcn's are 32px. The Popover has 4px corners and no ring, where shadcn's has 10px corners, a 1px ring and a 0.1s enter animation.

## Direction

| shadcn | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| Lead: the login card of `card-rtl` | `DirectionDemo`, the lead | Fixed | Added. shadcn's Arabic login card, right to left: the title, description, create-account link, email and password fields, the forgot-password link, and the two buttons with shadcn's labels. The card is 384px wide on both; RemixCN's is 392px tall, shadcn's 357px, from the taller controls (#232). |
| — | `DirectionNested`, `DirectionSwitch` | RemixCN only | Direction nested in direction, and a switch between them. |

*Settled since:* the login card has Nova's type and control heights, and [#1620](https://github.com/janhesters/remixcn/issues/1620) matched what was left of its layout ([its batch](../batches/1620/README.md)). Its frame is 2px taller than shadcn's, from Card's border (row 10).

Still different:

- **Title** (accessibility, kept): an `h3`, where shadcn's is a `div`, so the card is reachable by headings.
- **Language** (accessibility, kept): the card sets `lang="ar"`, where shadcn's preview keeps `lang="en"` on Arabic text.
- **Login button** (fixed upstream bug, kept): shadcn's submit button sits in the footer, outside its form, so pressing it does nothing. RemixCN's names the form with `form=`, so the browser checks the fields. The card handles the submit itself: it keeps the fields on the page, sends nothing, and says so in a status line, "هذا مثال، فلم يُرسَل شيء." ("This is an example, so nothing was sent."). The password shows nowhere and goes into no request. Without JavaScript the form posts, so a password never lands in a URL. `test/site-direction.test.e2e.ts` checks it on the static build.
- **Shared** (#232): type and control heights.
