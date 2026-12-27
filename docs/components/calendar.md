# Calendar

A month grid to pick one day, several days, or a range. It counts days as `YYYY-MM-DD` civil dates, so no time zone moves a picked day, and takes its labels, weekday order, and digits from `Intl` in the locale you pass. It ports shadcn's Calendar without react-day-picker or date-fns.

- Source: `registry/ui/calendar.tsx`. Needs `registry/lib/theme.css`, `styles.ts`, `icons.tsx`, `civil-date.ts`, `calendar-day-mixin.ts`, `composite.ts`, `state.ts`, and `registry/ui/button.tsx`.
- Examples: `registry/examples/calendar-example.tsx`. Run them with `bun run calendar-examples`.
- Upstream: shadcn/ui [`calendar.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/calendar.tsx), its [examples](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/examples/calendar-example.tsx), its [docs](https://ui.shadcn.com/docs/components/base/calendar), and [React DayPicker](https://react-day-picker.js.org) for the behavior.

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import type { CivilDate } from '#remixcn/lib/civil-date.ts'
import { Calendar, onCalendarChange } from '#remixcn/ui/calendar.tsx'

export const DueDate = clientEntry(import.meta.url, function DueDate(handle: Handle<{ today: CivilDate }>) {
  let date: CivilDate | null = null

  return () => (
    <Calendar
      today={handle.props.today}
      locale="en-US"
      value={date}
      mix={onCalendarChange((event) => {
        date = event.value as CivilDate | null
        void handle.update()
      })}
    />
  )
})
```

Render it on the server with the user's today and locale:

```tsx
import { todayIn } from '#remixcn/lib/civil-date.ts'

<DueDate today={todayIn(user.timeZone)} />
```

Calendar stays a component, since it builds its grid from data. It runs in the browser inside your client entry, so it takes your functions and mixins, and tells you about each change with an event on its root rather than a callback. The server HTML and the browser match as long as both get the same `today` and `locale`. Without `today`, each works out today on its own clock, and they can disagree around midnight.

## Dates

A civil date is a string such as `'2026-10-30'`, typed `CivilDate`. It's always a Gregorian day. `registry/lib/civil-date.ts` does the arithmetic with integers, so no `Date` parses a string and no host time zone moves a day:

| Function | What it does |
| --- | --- |
| `isCivilDate(value)`, `parseCivilDate(text)` | Accept only real days written `YYYY-MM-DD`, years 0001 to 9999. `parseCivilDate` trims spaces and refuses every other format, such as `03/04/2026`, instead of guessing which day it means |
| `toCivilDate({ year, month, day })`, `dateParts(date)` | Build and split a day. `toCivilDate` throws a `RangeError` for a day that doesn't exist |
| `addDays`, `addMonths`, `addYears` | Move a day. A month later than January 31 is February 28 or 29. Results stop at 0001-01-01 and 9999-12-31 |
| `compareDates`, `daysBetween`, `clampDate` | Compare, count, and bound days |
| `dayOfWeek`, `startOfWeek`, `endOfWeek`, `startOfMonth`, `endOfMonth`, `daysInMonth`, `isLeapYear` | Find the week and month of a day |
| `weekNumber(date, { weekStartsOn, firstWeekContainsDate })` | The week's number: ISO 8601 with Monday and 4, the United States' with Sunday and 1 |
| `weekStartOf(locale)` | The locale's first day of the week, from `Intl.Locale`'s week info. Monday when the engine can't tell |
| `todayIn(timeZone?, now?)` | Today in a time zone, the only function that reads the clock |
| `formatCivilDate`, `formatCivilDateRange`, `toUTCDate` | Format a day or a range for people with `Intl`, in UTC and the Gregorian calendar, so the host's zone and the locale's preferred calendar change nothing |

The functions that deal in months and years take a calendar system last, `'gregory'` (the default) or `'persian'`: `toCivilDate`, `dateParts`, `addMonths`, `addYears`, `startOfMonth`, `endOfMonth`, `daysInMonth`, `isLeapYear`, `weekNumber` and `formatCivilDate`. The days they take and give stay Gregorian. `dateParts('2025-06-12', 'persian')` is `{ year: 1404, month: 3, day: 22 }`, and `formatCivilDate('2025-06-12', 'fa-IR', { dateStyle: 'full' }, 'persian')` is "پنجشنبه ۲۲ خرداد ۱۴۰۴". Persian leap years follow a 33-year cycle, which matches `Intl` and Iran's calendar for the years 1178 to 1502, 1799 to 2124 in Gregorian years. `formatCivilDateRange` writes Gregorian ranges only.

Node's ICU and the browsers' disagree about some spaces: Node puts thin spaces around a range's dash. The formatters write plain spaces, so the server text matches hydration.

## API

### `Calendar`

A `<div data-slot="calendar">` with the previous and next buttons, a caption and a grid per month, and hidden inputs for the form. It takes every `div` prop and `mix`. `mode` picks the value's shape:

| Mode | `value`, `defaultValue` | `CalendarChangeEvent`'s `value` | Form entries under `name` |
| --- | --- | --- | --- |
| `'single'` (default) | `CivilDate \| null` | the day, or `null` once it's unpicked | one, `''` when empty |
| `'multiple'` | `CivilDate[]`, sorted | the sorted days | one per day |
| `'range'` | `{ from, to? } \| null` | the range, `to` missing while it's being picked | two: from and to, `''` for a missing end |

A calendar with `value` shows only that value. Without it, the calendar keeps its own, starting from `defaultValue`.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `locale` | `string` | `'en-US'` | The BCP 47 locale of the labels, weekday order, and digits. It also sets `lang` on the root |
| `calendarSystem` | `'gregory' \| 'persian'` | `'gregory'` | The calendar whose months, years and leap days show. `'persian'` is the Solar Hijri or Jalali calendar. Every date you pass or get stays a Gregorian `CivilDate`. Set `locale` and `dir` for its language, such as `'fa-IR'` and `'rtl'` |
| `dir` | `'ltr' \| 'rtl'` | inherited | The direction. It mirrors the layout and the left and right arrow keys |
| `today` | `CivilDate` | today in `timeZone` | The day it marks and opens on |
| `timeZone` | `string` | the host's | The zone of today when you pass no `today` |
| `month`, `defaultMonth` | `CivilDate` | the first picked day's month, else today's | Any day of the first month shown. Update `month` from `CalendarMonthChangeEvent` |
| `numberOfMonths` | `number` | `1` | Months side by side, stacked below 48rem |
| `pagedNavigation` | `boolean` | `false` | Whether previous and next move by every shown month |
| `reverseMonths` | `boolean` | `false` | Whether the latest month comes first |
| `startMonth`, `endMonth` | `CivilDate` | `min` and `max`, or 100 years back to this December with a year dropdown | The months navigation reaches |
| `min`, `max` | `CivilDate` | | The earliest and latest day that can be picked |
| `disabled` | `CalendarMatcher` | | Days that can't be picked. `true` disables the whole calendar and its form value |
| `hidden` | `CalendarMatcher` | | Days that don't show |
| `required` | `boolean` | `false` | Whether a picked value can't become empty again |
| `minSelected`, `maxSelected` | `number` | | Multiple mode: the fewest days that stay picked, and the most. Once the most are picked, the other days are disabled |
| `minDays`, `maxDays` | `number` | | Range mode: the fewest and most days a range spans, both ends counted. A range outside them starts over at the pressed day |
| `excludeDisabled` | `boolean` | `false` | Range mode: a range that would hold a disabled day starts over at the pressed day |
| `modifiers` | `Record<string, CalendarMatcher>` | | Custom states. Each matching day's cell gets `data-<name>`. Names are lowercase letters, digits, and hyphens |
| `modifierStyles` | `Record<string, MixValue>` | | Mixins for the day buttons of each custom state |
| `showOutsideDays` | `boolean` | `true` | Whether days of the neighboring months fill the first and last weeks |
| `fixedWeeks` | `boolean` | `false` | Whether every month shows six weeks |
| `showWeekNumber` | `boolean` | `false` | Whether a column numbers the weeks, with two digits, as in `01` |
| `hideWeekdays` | `boolean` | `false` | Whether the weekday row is left out |
| `weekStartsOn` | `0`–`6` | the locale's | The first day of the week, 0 for Sunday |
| `firstWeekContainsDate` | `1`–`7` | `4` for Monday weeks, else `1` | The day of January, or of Farvardin, always in week 1 |
| `ISOWeek` | `boolean` | `false` | Monday weeks numbered as in ISO 8601, whatever the locale and calendar system |
| `captionLayout` | `'label' \| 'dropdown' \| 'dropdown-months' \| 'dropdown-years'` | `'label'` | A label, or native selects for the month, the year, or both |
| `hideNavigation`, `disableNavigation` | `boolean` | `false` | Leave out the previous and next buttons, or keep the months, also for the keyboard |
| `buttonVariant` | `ButtonVariant` | `'ghost'` | The look of the previous and next buttons |
| `labels` | `Partial<CalendarLabels>` | English | The text it adds: `previousMonth`, `nextMonth`, `month`, `year`, `weekNumberHeader`, and `weekNumber(week)` |
| `formatters` | `Partial<CalendarFormatters>` | `Intl` | How it writes the `caption`, `monthDropdown`, `yearDropdown`, `weekday`, `day`, `dayLabel`, and `weekNumber`. Each gets the locale, and all but `weekday` and `weekNumber` get the calendar system third |
| `renderDay` | `(day: CalendarDay) => RemixNode` | the day's number | What a day's button shows |
| `footer` | `RemixNode` | | Text below the months, in a polite live region |
| `name`, `form` | `string` | | The form field name and the id of a form outside it |

A `CalendarMatcher` is a day, `{ from, to }` with both ends, `{ before }`, `{ after }`, `{ dayOfWeek: [0, 6] }`, a function `(date) => boolean`, `true`, or a list of them. `matchesDate(date, matcher)` tests one.

Each day is a `CalendarDay`: its `date`, the `month` of its grid, and `outside`, `today`, `selected`, `disabled`, `hidden`, `rangeStart`, `rangeEnd`, `rangeMiddle`, and its `modifiers`.

The root renders `data-mode` and `data-disabled`. Each month has `data-month`, such as `2026-10`, or `1405-08` in the Persian calendar, and is a `<table role="grid">` named by its month, with `aria-multiselectable` in multiple and range mode. Each day's cell is a `gridcell` with `data-day`, `aria-selected`, and `data-outside`, `data-today`, `data-selected`, `data-disabled`, `data-hidden`, `data-range-start`, `data-range-middle`, and `data-range-end`. The CSS variables `--cell-size` and `--cell-radius` size the cells. Set them on the calendar or an ancestor.

### Events

Both are cancelable and bubble from the calendar's root, so you listen with their mixin in the calendar's `mix` or on an ancestor. `preventDefault()` keeps what the calendar shows.

| Event | Mixin | Fields | When |
| --- | --- | --- | --- |
| `CalendarChangeEvent` (`remixcn:calendar-change`) | `onCalendarChange()` | `value`, in the mode's shape; `reason`, `'day-press'` or `'reset'`; `date`, the day pressed, or `undefined` for a reset | A press on a day, by pointer or keyboard, or a form reset, proposes a new value |
| `CalendarMonthChangeEvent` (`remixcn:calendar-month-change`) | `onCalendarMonthChange()` | `month`, the first day of the new first month | The previous and next buttons, the dropdowns, the keyboard or a form reset propose other months |

`value` is typed `CalendarValue`, the union of every mode's shape, so read it as your mode's type, such as `event.value as DateRange | null`.

### `calendar.day(state?)`

The day look on an element you render, the same the calendar gives its own day buttons: `<button mix={calendar.day({ date, today: true })}>30</button>`. It takes a `CalendarDay` or only the states your cell has, `date`, `today`, `outside`, `selected`, `disabled`, `rangeStart`, `rangeEnd` and `rangeMiddle`, and renders `data-slot="calendar-day-button"`, `data-day`, `data-today`, `data-outside`, `data-selected-single`, `data-range-start`, `data-range-middle`, `data-range-end`, `aria-current="date"` for today, and `disabled`. On a native `<button>` it defaults to `type="button"`. Your own attributes win. Use it for days outside a calendar that should look the same, such as a strip of upcoming days. Without JavaScript, only the calendar's own days look disabled, since your button or link may work without a script.

### `getCalendarFocusTarget(root)`

Returns the day button that takes focus inside `root`: the one in the tab order, else a picked, today's, or the first available day. Pass it to a popover's `initialFocus`, as the Date Picker does.

### `addToRange(date, range, options)`

The range after a press on `date`, as the calendar picks it. Exported for your own controls.

### Also exported

The types `CalendarProps`, `CalendarSingleProps`, `CalendarMultipleProps`, `CalendarRangeProps`, `CalendarMode`, `CalendarValue`, `DateRange`, `CalendarMatcher`, `CalendarDay`, `CalendarDayState`, `CalendarCaptionLayout`, `CalendarLabels`, `CalendarFormatters`, `CalendarChangeReason`, `CalendarSystem`, and `RangeOptions`.

## Behavior

- **Keyboard.** One day is in the tab order, through `rovingFocus`'s grid mode from `registry/lib/composite.ts`, which keeps the tab stop while the calendar picks each key's day by date. Arrow keys move a day or a week, Home and End to the edges of the week, Page Up and Page Down a month, and with Shift a year. Enter and Space pick. Focus follows into the next month, straight to the day the key asked for, and stops at the months navigation reaches. Outside days stay out of the tab order, but the arrow keys move by date from one the pointer focused. When focus leaves the days, such as for the Next button, the tab stop goes back to the picked day, today or the month's first day. Moves skip disabled and hidden days; Home and End take the nearest available day in the week. In right-to-left text, the left arrow moves forward.
- **Tab stop.** Once focus leaves the grid, the tab stop returns to the first picked day, else today, else the first available day of the first month.
- **Ranges.** The first press starts a range of one day, or an open one with `minDays` over 1. A later day ends it; an earlier one moves its start; a day inside it moves its end; its start or end makes it one day long; a press on a one-day range clears it, unless it's `required`. This follows react-day-picker 9's `addToRange`.
- **Controlled month.** A calendar with `month` shows only that month. If you keep it, or cancel the `CalendarMonthChangeEvent`, when the keyboard asks for another, focus stays on its day, and a dropdown goes back to the month still shown.
- **Dropdowns.** The month and year are native selects over a label. Picking one moves the grid and keeps focus on the select. In a later month, the first month moves so that grid shows the pick, and each grid offers only the months it can show within the bounds.
- **Changing the mode.** A calendar that keeps its own value converts it when `mode` changes, and so does the value a form reset returns to: one day becomes a list of one or a one-day range, a list keeps its first day or spans its days, and a range keeps its start or lists its ends. A `value` in another mode's shape is read the same way.
- **Forms.** With `name`, hidden inputs hold the value, and `form` names a form outside it. A form reset, after any listener could cancel it, proposes the first month again and then `defaultValue`, or the value a controlled calendar first rendered, with a `CalendarChangeEvent` whose `reason` is `'reset'`. `disabled={true}` disables the inputs, so the form leaves the value out.
- **Without JavaScript.** The server renders the months, today, and the picked days, and the form submits the default value. Days can't be picked, so under `@media (scripting: none)` the buttons and selects look disabled and take no pointer. Use the Date Picker for a form that must work without JavaScript: it shows native date fields there.
- **Locales.** `Intl` writes the labels, digits, and weekday names. Where the short weekday names are whole words, such as in Arabic, Hebrew, and Persian, the headings use the narrow ones, so they fit a cell. English cuts its short names to two letters, "Su", as shadcn shows them, which `Intl` has no form for. Other languages keep `Intl`'s names.
- **Persian calendar.** With `calendarSystem="persian"`, the grid, the caption, the dropdowns, Page Up and Page Down, and the week numbers count Persian months and years: 31 days in the first six months, 30 in the next five, and 29 in Esfand, or 30 in a leap year. The text takes the locale's usual order of day, month and year, its digits and the Persian month names. The value, the events and the form stay Gregorian days, so a server needs no Persian dates.
- **Pressed days.** An enabled day moves down 1px while it's pressed, as every button does, and back once it's released. The grid stays in place, and a disabled day doesn't move. With reduced motion it moves without a transition.
- **The arrows at the last months.** The previous or next button is dimmed there and does nothing, but it keeps focus, so a reader who pressed it to the end isn't sent back to the page's start. It stays in the tab order.
- **Custom content.** A day's button is named by its full date. When `renderDay` adds visible text, add it to the name with `formatters.dayLabel`, so the name holds what the button shows, as the Custom days example does.
- **Narrow screens.** Cells stay at least `--cell-size` wide. A month needs both dimensions, so where it doesn't fit, such as at 320px with text at 200%, the calendar scrolls sideways inside itself and the page doesn't.
- **Several calendars** keep their own state and form values.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Calendar` on react-day-picker's `DayPicker` | `Calendar` | A Remix component; no react-day-picker or date-fns |
| `Date` values | `CivilDate` strings | `YYYY-MM-DD`, so no time zone shifts a day |
| `mode` `'single'`, `'multiple'`, `'range'` | Same | |
| `selected`, `onSelect` | `value`, `defaultValue`, `CalendarChangeEvent` | A cancelable event on the root, with `onCalendarChange()`, replaces the callback. Its `reason` and `date` replace the event and modifiers arguments |
| `required` | Same | |
| `min`, `max` for multiple | `minSelected`, `maxSelected` | Unpicked days are disabled at the maximum |
| `min`, `max` for range | `minDays`, `maxDays` | Count days, both ends included, instead of nights |
| `excludeDisabled` | Same | |
| `month`, `defaultMonth`, `onMonthChange` | `month`, `defaultMonth`, `CalendarMonthChangeEvent` | A cancelable event with `onCalendarMonthChange()`. The default month is the first picked day's, else today's |
| `startMonth`, `endMonth` | Same, plus `min` and `max` | `fromYear`, `toYear`, and the other deprecated bounds aren't ported |
| `numberOfMonths`, `pagedNavigation`, `reverseMonths` | Same | |
| `disabled`, `hidden`, `modifiers` | Same | Matchers take civil dates |
| `modifiersClassNames`, `modifiersStyles`, `classNames`, `styles` | `modifierStyles` and `mix` | Mixins instead of Tailwind classes |
| `showOutsideDays` (shadcn default `true`), `fixedWeeks`, `showWeekNumber`, `hideWeekdays` | Same | |
| `weekStartsOn`, `firstWeekContainsDate`, `ISOWeek` | Same | The default week start comes from `Intl.Locale` |
| `captionLayout` | Same | `'dropdown'` lists the months of the shown year and the years navigation reaches |
| `hideNavigation`, `disableNavigation` | Same | `navLayout` and `animate` aren't ported |
| `locale` (a date-fns `Locale`) | `locale`, a BCP 47 string | `Intl` replaces the locale data |
| `dir` | Same | |
| `today`, `timeZone` | Same | `timeZone` only places today; days have no zone |
| `labels` | `labels` | Plain strings for the previous and next buttons, dropdowns, and week numbers. The day name comes from `formatters.dayLabel` |
| `formatters` | `formatters` | `caption`, `monthDropdown`, `yearDropdown`, `weekday`, `day`, `dayLabel`, `weekNumber`. shadcn's short month dropdown stays the default |
| `footer` | Same | A polite live region |
| `components` (`DayButton`, `Chevron`, `WeekNumber`, and the rest) | `renderDay`, `calendar.day()`, `formatters` | Content and look are props and a mixin; the parts aren't replaceable components |
| `CalendarDayButton` | `calendar.day()` | A mixin on the button you render. Takes a `CalendarDay` or its states instead of `day` and `modifiers` |
| `buttonVariant` | Same | |
| `autoFocus` | `getCalendarFocusTarget()` | Pass it to a popover's `initialFocus` |
| `onDayClick`, `onDayFocus`, `onDayKeyDown`, `onNextClick`, `onPrevClick`, and the other day handlers | Not ported | Use `onCalendarChange()`, `onCalendarMonthChange()`, or your own `mix` on the root |
| `numerals`, `broadcastCalendar`, `useAdditionalWeekYearTokens`, `useAdditionalDayOfYearTokens` | Not ported | The locale's `-u-nu-` extension picks the digits |
| `DayPicker` from `react-day-picker/persian`, with date-fns-jalali | `calendarSystem="persian"` | One component for both. Its language, digits and direction come from `locale` and `dir`, which upstream's import sets to Persian and right to left. The other calendars of react-day-picker aren't ported |
| `data-day` on the button, a locale date string | `data-day`, `YYYY-MM-DD` | The same on server and browser |
| `aria-label` "Today, …, selected" on day buttons | The full date, `aria-current="date"`, and `aria-selected` on the cell | Today and the pick come from ARIA states |
| `<nav aria-label="Navigation bar">` | A plain `div` | Several calendars on a page would each add a landmark |
| The Nova calendar the live docs render: `p-2`, `--cell-size` 1.75rem, `--cell-radius`, and month and year dropdowns without a border (#243) | Same measures, corners and colors (#1503): a day is 10px round, and 8px where it ends a range or a picked row | Today also gets a heavier weight; picked days get edges in forced colors. Each dropdown is 24px tall, where shadcn's is 20px, for WCAG 2.2's target size, reaches 3px past its text on each side, and keeps a border in forced colors. In dark, a picked day keeps its fill under the pointer, where shadcn's loses it. A disabled day is a quarter of its color, as in shadcn, and half of it with more contrast |
| `rtl:**:[.rdp-button_next>svg]:rotate-180` | Chevrons mirror in right-to-left text | |
| react-day-picker 9 leaves outside days before `startMonth` and after `endMonth` blank | Same, with `data-hidden` (#243) | With dropdowns and no limits, that's 100 years back and the end of this year, so December shows no January days |
| Examples: Single, Multiple, Week Numbers, Booked Dates, Range, Range Multiple Months, With Time, With Presets, Custom Days, In Card, In Popover | `CalendarSingle`, `CalendarMultiple`, `CalendarWeekNumbers`, `CalendarBookedDates`, `CalendarRange`, `CalendarRangeMultipleMonths`, `CalendarWithTime`, `CalendarWithPresets`, `CalendarCustomDays`, `CalendarInCard`, `CalendarInPopover` | Dates follow `today` instead of `new Date()` |
| Docs: the demo, Basic, Range, Month and Year Selector, Presets, Date and Time Picker, Booked dates, Custom Cell Size, Week Numbers, RTL | `CalendarDemo` (the lead), `CalendarBasic`, `CalendarRange`, `CalendarCaption`, `CalendarWithPresets`, `CalendarWithTime`, `CalendarBookedDates`, `CalendarCustomDays`, `CalendarWeekNumbers`, `CalendarRtl` | The page shows them in this order, with the dates and borders of the docs' examples |
| Docs: Persian / Hijri / Jalali Calendar | `CalendarPersian` | It names its buttons in Persian. shadcn's loads the Vazirmatn font; RemixCN loads none |
| Docs: Selected Date (With TimeZone) | `today` and `todayIn()` | A civil date can't shift, so no zone is needed for the pick |
| Example: Date Picker Simple, With Dropdowns, With Range | The Date Picker recipe | See [date-picker.md](date-picker.md) |
| `hover:` on a day, and on Previous and Next at the last month they reach | The same, inside `@media (hover: hover)`, as Tailwind's `hover:` is | So a tap on a touch screen leaves none behind (#1653) |

## Accessibility checks

Automated, in Chromium, Firefox, and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- The server HTML has a grid per month named by its month, a `gridcell` per day with `aria-selected`, day buttons named by their full date, `aria-current="date"` on today, and one day in the tab order.
- Arrow keys, Home, End, Page Up, Page Down, and Shift with them move focus as described, across month, year, and leap-day boundaries; focus follows into the next month; disabled and hidden days are skipped; bounds stop it; right-to-left text mirrors the arrows.
- A press picks and unpicks in each mode; a controlled calendar shows only its value; changed props (value, locale, week start, month, disabled days, months shown) render at once.
- The Persian calendar's months and leap years match `Intl` for the years 1200 to 1500; days, months and years are picked by pointer and keyboard across the new year and a leap day, in right-to-left text, with the same grid on the server and in browsers in other time zones.
- Forms submit the value under `name`, and a form reset returns to the default unless a listener cancels it.
- A canceled `CalendarChangeEvent` or `CalendarMonthChangeEvent` keeps the value, the months and focus; both bubble to an ancestor. `calendar.day()` on a plain button renders its states on the server and in the browser, and drops a state it no longer gets.
- A page the server rendered on an earlier day, such as a static page, shows the browser's today once it hydrates: Remix keeps attributes only the server wrote, so Calendar draws its months again when it finds more marks than it drew.
- Server HTML hydrates in place without a changed attribute or text; a browser in UTC+14 or UTC−11 keeps today and every picked day, and submits the day it shows.
- axe-core finds no WCAG 2.2 A or AA violation on the examples, in both themes and before hydration.
- Text keeps 4.5:1 for picked, today, range, outside, and weekday text in both themes.
- The page fits 320px without scrolling sideways, also with text at 200%; the calendar scrolls inside itself and focus scrolls a day into view.
- A pressed day moves down 1px and back, by mouse, by a tap in Chromium, and by Space where the browser marks a button as pressed then, also inside a range and a date picker. A press in the last row never makes the calendar scroll.
- Picked days get solid edges and range days dashed ones in forced colors, and today a heavier, underlined number; the fills fade only without reduced motion.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested.
- Safari itself wasn't run, only Playwright's WebKit. Forced colors were emulated in Chromium, not tested in Windows.
- This isn't an accessibility certification.
