# Calendar parity

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its controls keep no hover look since [#1633](batches/1633/README.md#results) and [#1653](batches/1653/README.md#results). [#1636](batches/1636/README.md) moves a pressed day down 1px, as shadcn's does. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: today shows in bold too (row 102), and the month and year menus are native selects (row 148).

[#1503](https://github.com/janhesters/remixcn/issues/1503) matched Calendar to shadcn's Nova style and added the Persian calendar. The first comparison, with the map of every example, is in [batch #243](rows/243-calendar-date-picker-direction.md#calendar).

## Nova comparison

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T08:15:22.510Z` |
| Reference | https://ui.shadcn.com/docs/components/base/calendar and https://ui.shadcn.com/docs/components/base/date-picker, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova and the docs' Geist font |
| RemixCN | Static builds of main at `460cb1bda`, before, and of this change on it, after ([PR #1542](https://github.com/janhesters/remixcn/pull/1542)) |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Today | 15 December 2026 on every page, the day shadcn's server rendered |
| Reproduce | [`batches/1503/`](batches/1503/README.md) |

[`summary.md`](evidence/calendar/1503/summary.md) lists every reading, the ones that match and the ones that don't, and [`calendar.json`](evidence/calendar/1503/calendar.json) holds them as data. Each picture shows shadcn, RemixCN before and RemixCN after side by side at one scale.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| The demo, Persian, Basic and Presets | [picture](evidence/calendar/1503/pairs/first-examples-desktop-light.webp) | [picture](evidence/calendar/1503/pairs/first-examples-desktop-dark.webp) | [picture](evidence/calendar/1503/pairs/first-examples-phone-light.webp) | [picture](evidence/calendar/1503/pairs/first-examples-phone-dark.webp) |
| Range, Booked dates and Custom Cell Size | [picture](evidence/calendar/1503/pairs/second-examples-desktop-light.webp) | [picture](evidence/calendar/1503/pairs/second-examples-desktop-dark.webp) | [picture](evidence/calendar/1503/pairs/second-examples-phone-light.webp) | [picture](evidence/calendar/1503/pairs/second-examples-phone-dark.webp) |
| Date and Time Picker, Week Numbers and RTL | [picture](evidence/calendar/1503/pairs/third-examples-desktop-light.webp) | [picture](evidence/calendar/1503/pairs/third-examples-desktop-dark.webp) | [picture](evidence/calendar/1503/pairs/third-examples-phone-light.webp) | [picture](evidence/calendar/1503/pairs/third-examples-phone-dark.webp) |
| Under the pointer and with keyboard focus | [picture](evidence/calendar/1503/pairs/states-desktop-light.webp) | [picture](evidence/calendar/1503/pairs/states-desktop-dark.webp) | [picture](evidence/calendar/1503/pairs/states-phone-light.webp) | [picture](evidence/calendar/1503/pairs/states-phone-dark.webp) |
| The Date Picker, open | [picture](evidence/calendar/1503/pairs/open-picker-desktop-light.webp) | [picture](evidence/calendar/1503/pairs/open-picker-desktop-dark.webp) | [picture](evidence/calendar/1503/pairs/open-picker-phone-light.webp) | [picture](evidence/calendar/1503/pairs/open-picker-phone-dark.webp) |

### What changed

Sizes are CSS pixels. Every value reads the same at both sizes in both themes, unless the table says otherwise. The IDs are the `calendar-` rows of the [recorded differences](style-differences.md#to-fix).

| Row | Part | shadcn | Before | After | Measured IDs |
| --- | --- | --- | --- | --- | --- |
| 100 | Persian example | Khordad 1404, right to left, Persian digits, 32px days | Missing | The same month, days, digits and size | `6ecf3` |
| 101 | English weekday names | Su Mo Tu We Th Fr Sa | Sun Mon Tue Wed Thu Fri Sat | Su Mo Tu We Th Fr Sa | — |
| 23 | Corners of a day | 10px | 8px | 10px | `a3e55` |
| 23 | Corners of a picked range's days at a row's start and end | 8px on the outer side | 0px | 8px on the outer side | `6fa2a`, `4578f` |
| 23 | Corners of a picked day in the last column | 10px 8px 8px 10px | 8px | 10px 8px 8px 10px | `07d0b` |
| 23 | Line height of a day | 14px | 20px | 14px | `9149f` |
| 23 | Gap in an arrow button | 6px | 0px | 6px | `c49ed` |
| 23 | Weekday row, with 20px lines around it | 18.28px tall | 18.28px | 18.28px, and it follows the page's line height as shadcn's does | `395f6`, `df977`, `ff902`, `9bf7e`, `5c460` |
| 23 | Preset buttons' widths, 1280 wide | 87, 87, 87, 134, 134px | 73, 95, 91, 130, 136px | 86, 86, 86, 133, 133px | `f5de5` |
| 23 | Week numbers | 01, 02 | 1, 2 | 01, 02 | — |
| 23 | Custom Cell Size in December | The next arrow is off, and no day of January shows | The arrow is on, and January's first days show | As shadcn's | — |
| 15 | Cursor over days, arrows and selects | The arrow | The hand | The arrow | `f8a4a` |
| 15 | Cursor over an arrow that's off | The arrow | Not-allowed | The arrow | `42c52` |
| 102 | An arrow that's off, under the pointer | Muted fill | No change | Muted fill | `f3058`, `41aad` |
| 102 | The same, pressed | Moves down 1px | No change | Moves down 1px | `49e46` |
| 102 | A click or tap on it | Focuses it | Drops the focus | Focuses it | `5e83d`, `6308a`, `8e2e5`, `b92a2` |
| 148 | Area that takes the month select's press, in one font | 42.91×20px | 42.91×24px | 48.91×24px | — |
| 148 | The year select's | 49.16×20px | 49.16×24px | 55.16×24px | — |
| `1487-booked-day` | A booked day | 50% | 100% | 50%, and 100% with more contrast | `1487-booked-day` |
| — | A page rendered on an earlier day | One today | Two todays, and two picked days in the demo | One today | — |

`88055`, `04049`, `11f35`, `ce539`, `f999b`, `03742`, `32646`, `8b1ff`, `ecd61`, `56435` and `8fcfc` came from comparing pages built on different days: shadcn's marked the 15th as today and RemixCN's the 22nd or 23rd. With one today on every page, only its bold number is left, which row 102 keeps. `3e640` paired Custom Cell Size's controls by names that differ. Both sites show the same ones.

### Persian calendar

A walk by mouse and by touch gives the same months and days on both sites: it opens on خرداد ۱۴۰۴ with 12 June 2025 picked, three months back is اسفند ۱۴۰۳, a leap month of 30 days, whose last day picks 20 March 2025, and the next month, فروردین ۱۴۰۴, starts on 21 March 2025. RemixCN keeps the value a Gregorian day, and [`civil-date.test.ts`](../../registry/lib/civil-date.test.ts) compares its Persian years, months and leap days with `Intl`'s.

### Pointer, keyboard and touch

- A press in the middle of a day and one pixel inside each edge picks it, 5 of 5, with the mouse and by touch, on all three.
- Enter on the picked day unpicks it, the arrows move the month, and the two selects move it to March 2024, on all three.

### What still differs

| Row | Difference | Why it stays | Owner |
| --- | --- | --- | --- |
| 102 (`52099`, `baba5`) | Today's number is bold, and an arrow that's off keeps its Tab stop | Today shows by more than its fill. A keyboard reader who reaches the last month keeps the focus on the arrow, where shadcn's drops out of the Tab order | Kept here |
| 148 | The selects are 24px tall, against 20px, with a border in forced colors | 24px is the smallest target WCAG 2.2 AA allows. At rest they look the same, and each takes a press on at least shadcn's width and height | Kept here |
| 102 (`cb0aa`, `6fcff`) | A picked day keeps its fill under the pointer in dark. shadcn's turns to the faint fill of any other day | Right after a click the pointer is still on the day, so shadcn's doesn't show that the click picked it ([dark states](evidence/calendar/1503/pairs/states-desktop-dark.webp)) | Kept here |
| 100 | Persian weekday names are ش ی د س چ پ ج, against ش ۱ش ۲ش ۳ش ۴ش ۵ش ج | They're the locale's own short names, from `Intl`. Both are in use | Kept here |
| 100 | The picked Persian day fills 32×32px, against 30×30px inside a clear 1px border | shadcn's example ships an older copy of its Calendar. Both take a press on 32×32px, and RemixCN's matches its other examples | Kept here |
| 23 (`58613`, `6f851`, `29c4d`, `42cee`) | On a phone, shadcn's preset card is 260px wide, cuts the calendar off and wraps its buttons in pairs, 114px each. RemixCN's is 300px, shows all of it, and keeps the desktop's three and two | In a card of 260px and one font, both sites draw three buttons and then two, 68, 78, 74, 114 and 114px at shadcn and 66, 78, 74, 113 and 113px at RemixCN, whose card has a 1px border where shadcn's draws a ring | Kept here |
| 5 | Focus shows as a 2px outline, against a 3px ring | Forced colors keep outlines and drop shadows ([row 5](prior-decisions.md#decisions)) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| — | A range's days have borders in forced colors | Forced colors drop the fills, so shadcn's range doesn't show | Kept here |
| — | The docs page's text has a line height of 1.5, against 1.75, so a weekday row is 19.19px tall there, against 22.39px, and shadcn's page draws its text and primary color in pure black | The page around the example sets it. In a popover and in one text style, both are 18.28px. Pinned Nova's colors are RemixCN's | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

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
| [picture](evidence/family/1653/pairs/calendar-phone-light.webp) | [picture](evidence/family/1653/pairs/calendar-phone-dark.webp) | [picture](evidence/family/1653/pairs/calendar-desktop-light.webp) | [picture](evidence/family/1653/pairs/calendar-desktop-dark.webp) |
