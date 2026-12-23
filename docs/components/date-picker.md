# Date Picker

A Popover with a Calendar inside. There is no `DatePicker` part: the recipe composes Popover, Calendar, Field, and Input Group into pickers you copy and change. They show the picked day in words in the user's locale, and submit it as `YYYY-MM-DD`. Two of them also read a typed day, such as "June 1, 2026" or "in 2 days".

- Source: `registry/examples/date-picker.tsx`, a recipe. Needs `registry/ui/calendar.tsx`, `popover.tsx`, `button.tsx`, `field.tsx`, `input.tsx`, and `input-group.tsx`, and `registry/lib/civil-date.ts` and `icons.tsx`.
- Run the examples with `bun run calendar-examples`.
- Upstream: shadcn/ui's [Date Picker docs](https://ui.shadcn.com/docs/components/base/date-picker) and their [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/components/base/date-picker.mdx), with the `date-picker-*` examples beside it.

## Usage

```tsx
// npx shadcn@latest add @remixcn/date-picker installs it in your components directory.
import { DatePickerBasic, DatePickerInput } from './date-picker.tsx'

<form method="post">
  <DatePickerInput today={today} locale={locale} name="start" defaultValue="2026-06-01" required />
  <DatePickerBasic today={today} locale={locale} name="due" />
</form>
```

Each picker is a client entry. Pass `today`, worked out on the server in the user's time zone with `todayIn()`, and `locale`, so the server HTML and the browser agree.

The pieces:

```text
field() on a <div>
├── field.label() on a <label> for the trigger
├── a <label> and an <input type="date"> with input() (only without JavaScript)
└── popover.Context
    ├── <button> with button() and popover.trigger()
    └── popover.Portal
        └── <div> with popover.content({ initialFocus: getCalendarFocusTarget })
            └── Calendar (name: the form value)
```

## The pickers

| Export | What it is | Props |
| --- | --- | --- |
| `DatePickerDemo` | shadcn's demo: an outline button with a chevron, and a calendar that stays open | `today`, `locale`, `name` |
| `DatePickerBasic` | A labelled field whose trigger shows the day | `today`, `locale`, `name` |
| `DatePickerRange` | A range across two months, written the way the locale writes ranges, such as "Jan 20 – Feb 9, 2026" | `today`, `locale`, `name` |
| `DatePickerDateOfBirth` | Month and year dropdowns, no day after today, and a popover that closes once a day is picked | `today`, `locale`, `name` |
| `DatePickerInput` | A text field for a day with its month in words, or as `YYYY-MM-DD`, with a calendar button and a clear button | `today`, `locale`, `name`, `defaultValue`, `required`, `label` |
| `DatePickerTime` | A day and a native time field side by side | `today`, `locale`, `name` (the time submits as `<name>-time`) |
| `DatePickerNaturalLanguage` | A text field that also reads relative days, such as "tomorrow", "in 2 days" or "next week", with a calendar button and a line that says the day | `today`, `locale`, `name` |
| `DatePickerRtl` | Arabic or Hebrew, right to left, or English, left to right | `today`, `name`, `language: 'ar' \| 'he' \| 'en'` |

## Behavior

- **Trigger.** It names itself from its label and the day it shows: `aria-labelledby` lists the label and the trigger, so a screen reader hears "Date, October 30, 2026". An empty Demo or right-to-left trigger shows "Pick a date" in muted text, as shadcn's do.
- **Focus.** When the popover opens, focus moves to the picked day, else today, else the first available day, through `popover.content({ initialFocus: () => getCalendarFocusTarget(content) })`. The calendar's keys work as in [calendar.md](calendar.md). Escape and a press elsewhere close it, with focus back on the trigger. The date of birth, time, and text field pickers close once a day is picked.
- **Typed days.** `DatePickerInput` reads a day with its month in words, in the order and words of `locale` or in English: "June 01, 2026", "1 Jun 2026", or "1. Juni 2026" in `de-CH`. It reads `YYYY-MM-DD` too. The year needs its four digits, so `June 1, 26` is a typo and the year 999 is `0999`. `parseWrittenDate()` in `civil-date.ts` does the reading, and `formatWrittenDate()` writes a picked day so that it reads back.
- **Relative days.** `DatePickerNaturalLanguage` also reads "today", "tomorrow", "yesterday", "in 2 days", "2 days ago", "next week", "last week", "in 3 weeks" and "2 weeks from now", through `parseRelativeDate()`. It counts from `today`, and a week is 7 days. Without `today`, it counts from the day the server rendered the page, before and after the script runs, so pass it on a page you render ahead of time. `Intl` gives the same phrases in the words of `locale`, such as "morgen". The line below the field says which day it read.
- **What it refuses.** `03/04/2026` means March 4 in the United States and April 3 in most of Europe, so it's refused, not guessed. So are a day without its year, such as "June 1", a day that doesn't exist, such as "February 30, 2026", and words that name no single day, such as "next Friday" or "this week". A required field refuses spaces alone too. Once you leave the field, it gets `aria-invalid="true"`, an error message linked by `aria-describedby`, and a custom validity that blocks the submit. Its form value stays empty meanwhile.
- **Arrow Down** in the text field opens the calendar. Picking a day writes it into the field in words and returns focus there. `DatePickerInput`'s Clear shows once focus is in the field, empties it and keeps focus in it. At rest the whole line up to the calendar button takes a press for the text.
- **Forms.** The pickers with a button submit through the calendar's hidden inputs: one value, or two for a range. Until the script runs, their native date fields hold the same names, so a form gets each value once. A text field shows its day in words, and a hidden input beside it submits `YYYY-MM-DD`. Text typed before the script runs is read once it does; until then the browser holds back a form whose text was changed, so it never sends a day the field doesn't show. A form reset returns every picker to its default.
- **Without JavaScript.** Every picker works. A native `<input type="date">` shows in place of each trigger and text field, with a label of the same text and the same `name`, and the browser submits and resets it: two fields for `DatePickerRange`, labeled From and To in a fieldset named by its label, and one with `max={today}` for `DatePickerDateOfBirth`. Check on the server that a range ends after it starts. Under `@media (scripting: enabled)` the native fields and their labels hide, and they leave once the script runs. Until then, the trigger's label stays on the trigger, so a press on it opens the popover natively.
- **Time zones.** Days are civil dates, so a browser in UTC+14 or UTC−11 submits the day it shows.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| Composition of `Popover` and `Calendar` | Same | `popover.content()` gets `getCalendarFocusTarget` for its initial focus |
| `date-fns` `format(date, "PPP")` | `formatCivilDate(date, locale, { dateStyle: 'long' })` | The user's locale instead of English |
| `format(date, "LLL dd, y")` for ranges | `formatCivilDateRange(from, to, locale, { dateStyle: 'medium' })` | The locale's own range format |
| `date.toLocaleDateString()` | `formatCivilDate(date, locale, { dateStyle: 'medium' })` | The same text on server and browser |
| `lucide-react` icons | `CalendarIcon`, `ChevronDownIcon`, `XIcon` from `icons.tsx` | Lucide's paths |
| `useState` and `onOpenChange` | Component state, `open`, and `onPopoverOpenChange()` | |
| `date-picker-demo` | `DatePickerDemo` | |
| `date-picker-basic` | `DatePickerBasic` | |
| `date-picker-range` | `DatePickerRange` | |
| `date-picker-dob` | `DatePickerDateOfBirth` | Adds `max={today}` |
| `date-picker-input` | `DatePickerInput` | Reads what `new Date(text)` reads without guessing: a month in words or `YYYY-MM-DD`, in the locale too. Adds validation, a clear button and a `YYYY-MM-DD` form value |
| `date-picker-time` | `DatePickerTime` | |
| `date-picker-rtl` | `DatePickerRtl` | Arabic and Hebrew through `Intl` |
| None | `<input type="date">` in place of each trigger without JavaScript | shadcn's pickers need React to pick a day |
| `date-picker-natural-language` (`chrono-node`) | `DatePickerNaturalLanguage` | `parseRelativeDate()` and `parseWrittenDate()` in place of chrono-node: relative days and weeks, and written days. shadcn's keeps the last day while the text says something else; this one submits none |
| calendar-example's Date Picker with Dropdowns, with Range | `DatePickerDateOfBirth`, `DatePickerRange` | |

## Accessibility checks

Automated, in Chromium, Firefox, and WebKit (`bun run test:e2e`):

- Enter on a trigger opens the popover with focus on today; arrows, Home, End, Page Up and Page Down, with Shift too, move focus; Space picks; the trigger names the picked day; Escape closes it with focus back on the trigger; reopening lands on the picked day.
- A pointer picks a range across two months, and the date of birth picker picks a year and month from its dropdowns, keeps focus on the select, and closes with focus on the trigger.
- The text field takes a written day and an ISO day, refuses a day that doesn't exist, a numeric date and a day without its year, opens on Arrow Down with focus on its day, writes the picked day back in words, and clears by pointer and keyboard.
- The natural-language field reads relative and written days from the given today, or from the server's when it's omitted, says which day it read, and refuses other words.
- A form reset returns every field to its default; a required field that is empty or holds only spaces blocks the submit; the form submits the text field, the trigger's day, and both ends of a range.
- Without JavaScript each trigger's native date field shows under its label, with its default days, and the form submits and resets it; a native date field stands in for each text field too.
- Text typed before the script runs is read once it does, and a form whose text was changed waits until then.
- Before the script runs, a trigger opens its popover natively, and a form gets a picker's value once then and once the calendar has taken over.
- A browser in UTC+14 or UTC−11 submits the day it shows.
- axe-core finds no WCAG 2.2 A or AA violation, in both themes and before hydration.

Not checked, so not claimed:

- Screen readers weren't tested, nor Safari itself, nor Windows forced colors.
- This isn't an accessibility certification.
