# Date Picker parity

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its controls keep no hover look since [#1633](batches/1633/README.md#results) and [#1653](batches/1653/README.md#results). [#1636](batches/1636/README.md) moves a pressed day down 1px, as shadcn's does. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: dates without ordinals and the first focus on the picked day (row 104), a clear button and the day written out below the field (row 150), and every trigger says it's expanded (row 151).

[#1504](https://github.com/janhesters/remixcn/issues/1504) gave Date Picker written and natural-language dates, and settled what its own measures still differed in. The first comparison, with the map of every example, is in [batch #243](rows/243-calendar-date-picker-direction.md#date-picker).

*Settled since:* [#1499](https://github.com/janhesters/remixcn/issues/1499) gave Field Nova's gaps ([measurements](evidence/field/1499/live.md)), so what this page leaves open with it is done.

## Nova comparison

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T13:22:21.040Z` |
| Reference | https://ui.shadcn.com/docs/components/base/date-picker, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova and the docs' Geist font |
| RemixCN | Static builds of main at `f7cdc154f`, before, and of this change on it, after ([PR #1566](https://github.com/janhesters/remixcn/pull/1566)) |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Today | 15 December 2026 on every page, the day shadcn's server rendered |
| Reproduce | [`batches/1504/`](batches/1504/README.md) |

[`summary.md`](evidence/date-picker/1504/summary.md) lists every reading, the ones that match and the ones that don't, and [`date-picker.json`](evidence/date-picker/1504/date-picker.json) holds them as data. Each picture shows shadcn, RemixCN before and RemixCN after side by side at one scale.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| Every example, at rest | [picture](evidence/date-picker/1504/pairs/examples-desktop-light.webp) | [picture](evidence/date-picker/1504/pairs/examples-desktop-dark.webp) | [picture](evidence/date-picker/1504/pairs/examples-phone-light.webp) | [picture](evidence/date-picker/1504/pairs/examples-phone-dark.webp) |
| The typed fields, focused and with 03/04/2026 | [picture](evidence/date-picker/1504/pairs/typed-fields-desktop-light.webp) | [picture](evidence/date-picker/1504/pairs/typed-fields-desktop-dark.webp) | [picture](evidence/date-picker/1504/pairs/typed-fields-phone-light.webp) | [picture](evidence/date-picker/1504/pairs/typed-fields-phone-dark.webp) |
| The demo, Input and Natural Language, open | [picture](evidence/date-picker/1504/pairs/open-calendars-desktop-light.webp) | [picture](evidence/date-picker/1504/pairs/open-calendars-desktop-dark.webp) | [picture](evidence/date-picker/1504/pairs/open-calendars-phone-light.webp) | [picture](evidence/date-picker/1504/pairs/open-calendars-phone-dark.webp) |

### What changed

Sizes are CSS pixels. Every value reads the same at both sizes in both themes, unless the table says otherwise. The IDs are the `date-picker-` rows of the [recorded differences](style-differences.md#to-fix).

| Row | Part | shadcn | Before | After | Measured IDs |
| --- | --- | --- | --- | --- | --- |
| 103 | Natural Language Picker | "In 2 days", with "Your post will be published on December 17, 2026." below | Missing | The same text, day and sentence | `364fd` |
| 149 | Input's value and placeholder | June 01, 2025 | 2025-06-01 and YYYY-MM-DD | June 01, 2025 | — |
| 149 | Input takes June 1, 2026, 1 June 2026 and Jun 1, 2026 | 1 June 2026 | An error | 1 June 2026 | — |
| 150 | Line below Input | None | "Sunday, June 1, 2025" | None | — |
| 150 | Width of the text that takes a press in Input | 162.8px | 130px | 162px at rest, less while a focused field shows its clear button | `4456b` |
| 23 | Range's inline padding, start and end | 8px, 10px | 10px, 10px | 8px, 10px | `0fd1e` |
| 23 | Text of an empty demo or right-to-left picker under the pointer, light | rgb(115, 115, 115) | rgb(10, 10, 10) | rgb(115, 115, 115) | `7cebf` |
| 23 | The same, dark | rgb(161, 161, 161) | rgb(250, 250, 250) | rgb(161, 161, 161) | `24336` |
| 19 | Name of Input's calendar button | Select date | Choose a date | Select date | `db135` |

Four more recorded differences had already gone on main by `f7cdc154f`, and the capture confirms it:

| Part | shadcn | Before and after | Measured ID | Fixed in |
| --- | --- | --- | --- | --- |
| Gap in the open popup | 10px | 10px | `1f794` | [#1489](https://github.com/janhesters/remixcn/issues/1489) |
| Gap in the previous arrow | 6px | 6px | `d5cd9` | [#1503](calendar.md#nova-comparison) |
| Corners of a day | 10px | 10px | `49077` | [#1503](calendar.md#nova-comparison) |
| Cursor over a picker | The arrow | The arrow | `ca710` | [#1490](button.md#nova-measures-1490) |

The buttons that open the calendars measure the same on all three: 212, 176, 240 and 176px wide and 32px tall, with 10px corners and a 1px border in the same color. So does the open calendar, 212×258.28px. Range's two months are 424×258.28px at 1280 and 212×480.56px on a phone.

### Typed text

Each text was typed with real keys into each field at 1280×800, with 15 December 2026 as today. RemixCN's Natural Language read the page's clock then. It now counts from its server's day when it gets no `today`, with the same number of days for each text.

| Typed | shadcn's Input | RemixCN's Input | shadcn's Natural Language | RemixCN's Natural Language |
| --- | --- | --- | --- | --- |
| June 1, 2026 | 1 June 2026 | 1 June 2026 | 1 June 2026 | 1 June 2026 |
| 1 June 2026 and Jun 1, 2026 | 1 June 2026 | 1 June 2026 | — | — |
| 2026-06-01 | 1 June 2026 | 1 June 2026 | 1 June 2026 | 1 June 2026 |
| today, tomorrow, yesterday | — | — | 15, 16, 14 December | The same |
| in 2 days, in two days, 2 days ago | — | — | 17, 17, 13 December | The same |
| next week, last week, in 3 weeks | — | — | 22 December, 8 December, 5 January 2027 | The same |
| 03/04/2026 | 4 March 2026 | An error | 4 March 2026 | An error |
| June 1 | 1 June 2001 | An error | 1 June 2027 | An error |
| February 30, 2026 | 2 March 2026 | An error | Keeps the last day | An error |
| 2026-02-30 | 2 March 2026 | An error | — | — |
| next friday | — | — | 25 December 2026 | An error |
| next month | — | — | 15 January 2027 | An error |
| soon | Keeps the last day | An error | Keeps the last day | An error |

An error means that no day is picked and none is submitted, and the field says what it takes once the reader leaves it. [`civil-date.test.ts`](../../registry/lib/civil-date.test.ts) checks more texts and other languages.

### Pointer, keyboard and touch

- A click at 1280 or a tap on the phone opens each calendar, and picking the 20th writes June 20, 2025 in Input and December 20, 2026 in Natural Language, on both sites.
- Arrow Down opens the calendar from either field on both sites. RemixCN's puts focus on the picked day, so Arrow Right and Enter pick the next one. shadcn's puts it on the previous arrow, two or three Tabs before a day.
- The calendar button takes a press on 24.8×24.4px or more, against 24.6×24.4px or more.

### What still differs

| Row | Difference | Why it stays | Owner |
| --- | --- | --- | --- |
| 24 (`89559`) | The two typed fields are 36px tall, against 32px, and the text takes a press on 34.8px, against 32.8px | Input Group sets their height, and the 0.8px left of the press width comes from its button's inset | [#1492](https://github.com/janhesters/remixcn/issues/1492) |
| 27 | A label sits 12px above its control, against 8px | Field sets it | [#1499](https://github.com/janhesters/remixcn/issues/1499) |
| 23 (`cd7ab`) | On a phone, Time's date button is 160px wide, against 115px, and Natural Language's field 308px, against 260px | The docs' previews have different widths there | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| 104 | Opening focuses the picked day or today, against the previous arrow | The arrow keys work at once. The measurement above confirms it | Kept here |
| 104 | A range reads "Jan 20 – Feb 9, 2026", against "Jan 20, 2026 - Feb 09, 2026" | It's how the locale writes a range | Kept here |
| 149 | A numeric, yearless or impossible date is an error, against a guess | 03/04/2026 is another day in another country, and shadcn's field reads June 1 as 2001 | Kept here |
| 103 | "next friday", "next month" and other words that name no single day are errors | People read "next Friday" as two different days, and a month isn't a day | Kept here |
| 103 | Natural Language's year list goes on for five years, against ending with this one | shadcn's next arrow is off in December, so "in 3 weeks" can't be reached with the pointer | Kept here |
| 150 (`6d050`, `ecc5c`) | Input shows a clear button while its field has focus | It adds a way to empty the field, and the text keeps the whole line at rest | Kept here |
| — | After a pick or Escape, focus returns to the text field, against its button | The reader goes on typing where the day was written | Kept here |
| 151 (`60d67`, `7ae45`) | Every button says `aria-expanded="true"` while its calendar is open, against `false` on Basic, Range, Date of Birth, Input, Time and Natural Language | A screen reader hears that the calendar is open. Nothing on screen changes | Kept here |
| 5 (`98965`, `96f82`) | Focus shows as a 2px outline, against a 3px ring | Forced colors keep outlines and drop shadows ([row 5](prior-decisions.md#decisions)) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| 10 (`317da`, `8b93e`) | The open popup is 2px wider and taller | Its hairline is a border, which forced colors keep, against a shadow. Both paint the same size | Popover |
| 14 (`23d4f`, `7ecb4`) | The buttons have 4px of block padding, against 0px | A label that wraps with large text has room. They're as tall as shadcn's | Button |
| 8 | Text is rgb(10, 10, 10) in light, against black | shadcn's docs page paints its own theme, and Nova's color is RemixCN's | [#1477](https://github.com/janhesters/remixcn/issues/1477) |

## After a tap (#1653)

[#1653](batches/1653/README.md) compared these controls with shadcn's live page, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, on two builds of 27 December 2026: `77bbf33b8` before and `68cefa951` after. This is the hover look each keeps on a phone's screen once a tap left the pointer on it:

| Control | shadcn | Before | After |
| --- | --- | --- | --- |
| A day | Nothing | Fill `rgb(245, 245, 245)`; dark: fill `rgba(38, 38, 38, 0.5)` | **Nothing** |
| A range's middle day | Nothing | Nothing; dark: fill `rgba(38, 38, 38, 0.5)` | **Nothing** |
| Previous at the first month | Nothing | Fill `rgb(245, 245, 245)`; dark: fill `rgba(38, 38, 38, 0.5)` | **Nothing** |
| Next at the last month | Nothing | Fill `rgb(245, 245, 245)`; dark: fill `rgba(38, 38, 38, 0.5)` | **Nothing** |

Each tap still does what it did. The mouse's hover and press, the keyboard's focus and Enter read the same before and after. The pictures show each control and state at one scale, shadcn, before and after:

| 390×844, light | 390×844, dark | 1280×800, light | 1280×800, dark |
| --- | --- | --- | --- |
| [picture](evidence/family/1653/pairs/date-picker-phone-light.webp) | [picture](evidence/family/1653/pairs/date-picker-phone-dark.webp) | [picture](evidence/family/1653/pairs/date-picker-desktop-light.webp) | [picture](evidence/family/1653/pairs/date-picker-desktop-dark.webp) |
