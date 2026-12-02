# Parity rows: Calendar, Date Picker and Direction (#243)

Draft rows for batch [#243](https://github.com/janhesters/remixcn/issues/243). They move into the checklist's row format once [#240](https://github.com/janhesters/remixcn/issues/240) lands it, and the aggregate runs then.

## How it was compared

- **Reference:** the live shadcn site, Base UI pages: [Calendar](https://ui.shadcn.com/docs/components/base/calendar), [Date Picker](https://ui.shadcn.com/docs/components/base/date-picker) and [Direction](https://ui.shadcn.com/docs/components/base/direction), in a fresh context without cookies or storage. They render the `base-nova` style.
- **RemixCN before:** the deployed site, https://remixcn.com/, built from main at `3e95df0`.
- **RemixCN after:** this PR's commit `c9baa43`, built with `bun run build:site` and served with `bun run preview:site`, the files the Pages workflow publishes.
- **Capture:** 2 December 2026, headless Chromium 156.0.8078.4, desktop 1280×800 and mobile 390×844, light and dark (each site's own theme setting and the color scheme), reduced motion for the screens and full motion for the motion probe, fonts loaded, each preview scrolled into view.
- **Evidence:** the review-only branch [`review/243-parity`](https://github.com/janhesters/remixcn/tree/c759e473167a62908143d181b35325f29adec3c9), so shadcn's screens stay out of main: side-by-side pairs of every example before and after, the measured styles, structure, ARIA and Tab order of each pair, the same scripted interactions on both sites, and the scripts that made them.

## Rows

| Component | shadcn | RemixCN | Example map | Screens | Styles and HTML | Scripted | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Calendar | [base/calendar](https://ui.shadcn.com/docs/components/base/calendar) | [calendar](https://remixcn.com/docs/components/calendar/) | [Calendar](#calendar) | [pairs](https://github.com/janhesters/remixcn/tree/c759e473167a62908143d181b35325f29adec3c9/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/c759e473167a62908143d181b35325f29adec3c9/measured-after.md) | [interactions](https://github.com/janhesters/remixcn/blob/c759e473167a62908143d181b35325f29adec3c9/interact-after.json) | Pending: shared type, radius and Popover (#232) |
| Date Picker | [base/date-picker](https://ui.shadcn.com/docs/components/base/date-picker) | [date-picker](https://remixcn.com/docs/components/date-picker/) | [Date Picker](#date-picker) | [pairs](https://github.com/janhesters/remixcn/tree/c759e473167a62908143d181b35325f29adec3c9/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/c759e473167a62908143d181b35325f29adec3c9/measured-after.md) | [interactions](https://github.com/janhesters/remixcn/blob/c759e473167a62908143d181b35325f29adec3c9/interact-after.json) | Pending: shared control heights and Popover (#232); Natural Language waits for a decision |
| Direction | [base/direction](https://ui.shadcn.com/docs/components/base/direction) | [direction](https://remixcn.com/docs/components/direction/) | [Direction](#direction) | [pairs](https://github.com/janhesters/remixcn/tree/c759e473167a62908143d181b35325f29adec3c9/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/c759e473167a62908143d181b35325f29adec3c9/measured-after.md) | [interactions](https://github.com/janhesters/remixcn/blob/c759e473167a62908143d181b35325f29adec3c9/interact-after.json) | Pending: shared type and control heights (#232) |

No row counts as identical yet: each still differs in the shared font, radius, grays and control heights that [#232](https://github.com/janhesters/remixcn/issues/232) changes. Each row is rechecked once that lands.

Counts: 3 components compared, 0 identical, 3 pending on #232.

## Calendar

The page now leads with the demo and shows shadcn's examples in shadcn's order. RemixCN keeps five more examples, which the page renderer places after the matched ones.

| shadcn | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| `calendar-demo`, the lead | `CalendarDemo`, the lead | Fixed | It led with Basic. It now opens on today, picked, with the month and year dropdowns, in a bordered box, as shadcn's. |
| `calendar-hijri`, Persian / Hijri | — | Differs (Remix) | Not ported: `civil-date.ts` counts days in the Gregorian calendar only, as the Dates contract in AGENTS.md says. |
| `calendar-basic` | `CalendarBasic` | Same | Bordered, no day picked. |
| `calendar-range` | `CalendarRange` | Fixed | Two months, bordered, where it sat in a Card with disabled days. The same 31 days are picked at the start; a first click leaves 43 days marked and a second 7 on both sites. |
| `calendar-caption`, month and year selector | `CalendarCaption` | Fixed | Added. Both offer 12 months and 101 years, 1926 to 2026, and picking a month moves the grid. The dropdowns have no border and are 43px and 49px wide, where shadcn's are 45px and 55px in Geist. They stand 24px tall, where shadcn's are 20px: 24px is the smallest target WCAG 2.2 AA allows. In forced colors they keep a border. |
| `calendar-presets` | `CalendarWithPresets` | Fixed | The five preset buttons wrap onto rows as they fit and grow to fill each row, and the footer is padded, as shadcn's. "In 2 weeks" picks the 16th on both. Buttons are 32px tall, shadcn's 28px (#232). |
| `calendar-time`, date and time | `CalendarWithTime` | Fixed | The labels read "Start Time" and "End Time", and the footer is padded on the card's color. |
| `calendar-booked-dates` | `CalendarBookedDates` | Fixed | January, with the 12th to the 26th booked, as shadcn's. |
| `calendar-custom-days`, custom cell size | `CalendarCustomDays` | Fixed | Days of the next month no longer show past the last month the year dropdown reaches. react-day-picker 9 hides them, and so does Calendar now, for every caption. |
| `calendar-week-numbers` | `CalendarWeekNumbers` | Fixed | January, as shadcn's. |
| `calendar-rtl` | `CalendarRtl` | Same | Arabic, right to left, mirrored arrows. |
| — | `CalendarSingle`, `CalendarMultiple`, `CalendarRangeMultipleMonths`, `CalendarInCard`, `CalendarInPopover` | RemixCN only | From earlier RemixCN work; shadcn's page has none of them. |

Sizes now follow the Nova style the docs render: 8px padding and 28px cells (`--cell-size`), where RemixCN had 12px and 32px.

Still different:

- **Weekday names** (Remix): "Sun", where shadcn writes "Su". `Intl.DateTimeFormat` has no two-letter form, and Calendar formats every name with it.
- **Today** (accessibility, kept): today's number is bold, so it shows by more than its fill.
- **Tab order** (accessibility, kept): both go from the previous-month button through the month and year dropdowns to the picked day. RemixCN's next-month button stays a Tab stop with `aria-disabled="true"` in December 2026, the last month the dropdown reaches; shadcn's is disabled and skipped.
- **Arrow keys** (observed): the script's Arrow Right, Arrow Down, Page Down, Home and End moved focus on RemixCN (Arrow Right to 3 December, End to the 31st), but left it on the picked day on shadcn's page in headless Chromium. Both name the grid by its month.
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
| `date-picker-time` | `DatePickerTime` | Fixed | Date and Time sit side by side in a row 320px wide, where they stacked. On a phone the time field takes 8rem, since Input writes 1rem text below 48rem; shadcn's row narrows the date instead. |
| `date-picker-natural-language` | — | Waits for a decision | Not on this branch. It reads typed English such as "tomorrow", which the Dates contract refuses. A port that refuses numeric dates is on [`review/243-natural-language`](https://github.com/janhesters/remixcn/tree/review/243-natural-language), with its tests, for the PM to decide. |
| `date-picker-rtl` | `DatePickerRtl` | Same | Arabic, right to left. |

Still different:

- **Focus on open** (accessibility, kept): opening a picker focuses the picked day, or today, so the arrow keys work at once. shadcn's focuses the previous-month button.
- **Shared** (#232): triggers are 36px tall, where shadcn's are 32px. The Popover has 4px corners and no ring, where shadcn's has 10px corners, a 1px ring and a 0.1s enter animation.

## Direction

| shadcn | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| Lead: the login card of `card-rtl` | `DirectionDemo`, the lead | Fixed | Added. shadcn's Arabic login card, right to left: the title, description, create-account link, email and password fields, the forgot-password link, and the two buttons with shadcn's labels. The card is 384px wide on both; RemixCN's is 392px tall, shadcn's 357px, from the taller controls (#232). |
| — | `DirectionNested`, `DirectionSwitch` | RemixCN only | Direction nested in direction, and a switch between them. |

Still different:

- **Title** (accessibility, kept): an `h3`, where shadcn's is a `div`, so the card is reachable by headings.
- **Language** (accessibility, kept): the card sets `lang="ar"`, where shadcn's preview keeps `lang="en"` on Arabic text.
- **Login button** (fixed upstream bug, kept): shadcn's submit button sits in the footer, outside its form, so it submits nothing. RemixCN's names the form with `form=`, so it submits the fields and the browser checks them. On the site, the preview's guard catches the submit.
- **Shared** (#232): type and control heights.
