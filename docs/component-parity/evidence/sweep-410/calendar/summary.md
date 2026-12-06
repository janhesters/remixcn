# calendar: capture summary

Captured 2026-12-06T07:26:50.113Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture calendar`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/calendar, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/calendar/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | CalendarDemo |  |
| Persian / Hijri / Jalali Calendar | #persian--hijri--jalali-calendar | None |  |
| Basic | #basic | CalendarBasic |  |
| Range Calendar | #range-calendar | CalendarRange |  |
| Month and Year Selector | #month-and-year-selector | CalendarCaption |  |
| Presets | #presets | CalendarWithPresets |  |
| Date and Time Picker | #date-and-time-picker | CalendarWithTime |  |
| Booked dates | #booked-dates | CalendarBookedDates |  |
| Custom Cell Size | #custom-cell-size | CalendarCustomDays |  |
| Week Numbers | #week-numbers | CalendarWeekNumbers |  |
| RTL | #rtl | CalendarRtl |  |
| Single | None | CalendarSingle |  |
| Multiple | None | CalendarMultiple |  |
| Range, two months | None | CalendarRangeMultipleMonths |  |
| In card | None | CalendarInCard |  |
| In popover | None | CalendarInPopover |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Persian / Hijri / Jalali Calendar | desktop | n/a | n/a | n/a | n/a |
| Persian / Hijri / Jalali Calendar | mobile | n/a | n/a | n/a | n/a |
| Basic | desktop | no | no | no | yes |
| Basic | mobile | no | no | no | yes |
| Range Calendar | desktop | no | no | no | yes |
| Range Calendar | mobile | no | no | no | yes |
| Month and Year Selector | desktop | no | no | no | yes |
| Month and Year Selector | mobile | no | no | no | yes |
| Presets | desktop | no | no | no | yes |
| Presets | mobile | no | no | no | yes |
| Date and Time Picker | desktop | no | no | no | yes |
| Date and Time Picker | mobile | no | no | no | yes |
| Booked dates | desktop | no | no | no | yes |
| Booked dates | mobile | no | no | no | yes |
| Custom Cell Size | desktop | no | no | no | yes |
| Custom Cell Size | mobile | no | no | no | yes |
| Week Numbers | desktop | no | no | no | yes |
| Week Numbers | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Single | desktop | n/a | n/a | n/a | n/a |
| Single | mobile | n/a | n/a | n/a | n/a |
| Multiple | desktop | n/a | n/a | n/a | n/a |
| Multiple | mobile | n/a | n/a | n/a | n/a |
| Range, two months | desktop | n/a | n/a | n/a | n/a |
| Range, two months | mobile | n/a | n/a | n/a | n/a |
| In card | desktop | n/a | n/a | n/a | n/a |
| In card | mobile | n/a | n/a | n/a | n/a |
| In popover | desktop | n/a | n/a | n/a | n/a |
| In popover | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 10, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 8, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 10, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 8, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Persian / Hijri / Jalali Calendar | desktop-light | rest | light / - | n/a, n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open | n/a |
| Persian / Hijri / Jalali Calendar | desktop-dark | rest | dark / - | n/a, n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open | n/a |
| Persian / Hijri / Jalali Calendar | mobile-light | rest | light / - | n/a, n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open | n/a |
| Persian / Hijri / Jalali Calendar | mobile-dark | rest | dark / - | n/a, n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open | n/a |
| Basic | desktop-light | rest | light / light | 10, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Basic | desktop-dark | rest | dark / dark | 8, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Basic | mobile-light | rest | light / light | 10, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Basic | mobile-dark | rest | dark / dark | 8, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Range Calendar | desktop-light | rest | light / light | 10, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Range Calendar | desktop-dark | rest | dark / dark | 8, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Range Calendar | mobile-light | rest | light / light | 10, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Range Calendar | mobile-dark | rest | dark / dark | 8, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Month and Year Selector | desktop-light | rest | light / light | 10, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Month and Year Selector | desktop-dark | rest | dark / dark | 8, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Month and Year Selector | mobile-light | rest | light / light | 10, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Month and Year Selector | mobile-dark | rest | dark / dark | 8, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Presets | desktop-light | rest | light / light | 15, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Presets | desktop-dark | rest | dark / dark | 12, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Presets | mobile-light | rest | light / light | 16, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Presets | mobile-dark | rest | dark / dark | 13, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Date and Time Picker | desktop-light | rest | light / light | 16, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Date and Time Picker | desktop-dark | rest | dark / dark | 13, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Date and Time Picker | mobile-light | rest | light / light | 16, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Date and Time Picker | mobile-dark | rest | dark / dark | 13, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Booked dates | desktop-light | rest | light / light | 16, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Booked dates | desktop-dark | rest | dark / dark | 13, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Booked dates | mobile-light | rest | light / light | 16, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Booked dates | mobile-dark | rest | dark / dark | 13, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Custom Cell Size | desktop-light | rest | light / light | 16, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Custom Cell Size | desktop-dark | rest | dark / dark | 13, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Custom Cell Size | mobile-light | rest | light / light | 17, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Custom Cell Size | mobile-dark | rest | dark / dark | 14, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Week Numbers | desktop-light | rest | light / light | 16, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Week Numbers | desktop-dark | rest | dark / dark | 13, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Week Numbers | mobile-light | rest | light / light | 16, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Week Numbers | mobile-dark | rest | dark / dark | 13, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| RTL | desktop-light | rest | light / light | 10, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 8, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| RTL | mobile-light | rest | light / light | 10, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 8, n/a | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open | n/a: calendar has no trigger to open |
| Single | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| Single | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| Single | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| Single | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| Multiple | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| Multiple | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| Multiple | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| Multiple | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| Range, two months | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| Range, two months | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| Range, two months | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| Range, two months | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| In card | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| In card | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| In card | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| In card | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| In popover | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| In popover | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| In popover | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |
| In popover | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: calendar has no trigger to open | n/a | n/a: calendar has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Persian / Hijri / Jalali Calendar | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Persian / Hijri / Jalali Calendar | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Persian / Hijri / Jalali Calendar | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Persian / Hijri / Jalali Calendar | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Basic | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Range Calendar | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Range Calendar | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Range Calendar | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Range Calendar | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Month and Year Selector | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Month and Year Selector | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Month and Year Selector | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Month and Year Selector | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Presets | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Presets | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Presets | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Presets | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Date and Time Picker | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Date and Time Picker | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Date and Time Picker | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Date and Time Picker | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Booked dates | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Booked dates | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Booked dates | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Booked dates | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Cell Size | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Cell Size | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Cell Size | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Cell Size | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Week Numbers | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Week Numbers | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Week Numbers | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Week Numbers | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Single | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Single | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Single | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Single | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Range, two months | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Range, two months | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Range, two months | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Range, two months | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In card | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In card | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In card | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In card | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In popover | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In popover | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In popover | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In popover | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
