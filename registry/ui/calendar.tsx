// RemixCN Calendar: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css, on, ref } from 'remix/component'
import type { Handle, MixInput, MixValue, Props, RemixNode } from 'remix/component'

import {
  addDays,
  addMonths,
  addYears,
  clampDate,
  dateParts,
  dayOfWeek,
  daysBetween,
  endOfMonth,
  endOfWeek,
  formatCivilDate,
  isCivilDate,
  startOfMonth,
  startOfWeek,
  todayIn,
  weekNumber,
  weekStartOf,
} from '#remixcn/lib/civil-date.ts'
import type { CalendarSystem, CivilDate, Weekday } from '#remixcn/lib/civil-date.ts'
export type { CalendarSystem } from '#remixcn/lib/civil-date.ts'
import { calendarDayMixin } from '#remixcn/lib/calendar-day-mixin.ts'
import type { CalendarDayState } from '#remixcn/lib/calendar-day-mixin.ts'
export type { CalendarDayState } from '#remixcn/lib/calendar-day-mixin.ts'
import { rovingFocus } from '#remixcn/lib/composite.ts'
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from '#remixcn/lib/icons.tsx'
import { controllable, defineChangeEvent } from '#remixcn/lib/state.ts'
import type { ChangeEventOf } from '#remixcn/lib/state.ts'
import { mergeStyles, moreContrast } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import type { ButtonVariant } from '#remixcn/ui/button.tsx'

// A month grid of days to pick one day, several, or a range from. It counts
// days as YYYY-MM-DD civil dates, so no time zone moves a day, and takes its
// labels, weekday order and digits from Intl in the locale you pass. The
// server renders the same grid the browser does, as long as both get the
// same locale and today. It shows Gregorian months, or Persian ones with
// calendarSystem="persian"; the days it takes and gives stay the same.
//
// The days are buttons in an ARIA grid with one tab stop, through
// rovingFocus's grid mode: arrow keys move a day or a week, Home and End to
// the start or end of the week, Page Up and Page Down a month, with Shift a
// year, and focus follows into the next month. Each proposed value or month
// is a cancelable event on the root. A name puts the value in hidden inputs,
// which a form submits and a form reset returns to the default. The calendar
// runs inside your client entry, so it takes your functions and mixins.
// Without JavaScript it shows its months and submits its default value, and
// its buttons look disabled.

export type CalendarMode = 'single' | 'multiple' | 'range'

/** A range of days from `from` to `to`, both included. `to` is missing while the range is being picked. */
export interface DateRange {
  from: CivilDate
  to?: CivilDate
}

/**
 * Days to match: a day, a list, an interval with both ends included, the
 * days before or after a day, weekdays, a function, `true` for every day, or
 * a list of any of them.
 */
export type CalendarMatcher =
  | boolean
  | CivilDate
  | { from: CivilDate; to: CivilDate }
  | { before: CivilDate }
  | { after: CivilDate }
  | { dayOfWeek: readonly Weekday[] }
  | ((date: CivilDate) => boolean)
  | readonly CalendarMatcher[]

/** Whether the day matches the matcher. */
export function matchesDate(date: CivilDate, matcher: CalendarMatcher | undefined): boolean {
  if (matcher === undefined || matcher === false) return false
  if (matcher === true) return true
  if (typeof matcher === 'string') return matcher === date
  if (typeof matcher === 'function') return matcher(date)
  if (Array.isArray(matcher)) return matcher.some((entry) => matchesDate(date, entry))
  let found = false
  if ('from' in matcher && 'to' in matcher) {
    let [from, to] = matcher.from <= matcher.to ? [matcher.from, matcher.to] : [matcher.to, matcher.from]
    found ||= date >= from && date <= to
  }
  if ('before' in matcher) found ||= date < matcher.before
  if ('after' in matcher) found ||= date > matcher.after
  if ('dayOfWeek' in matcher) found ||= matcher.dayOfWeek.includes(dayOfWeek(date))
  return found
}

export interface RangeOptions {
  /** Whether the range can't become empty again. */
  required?: boolean
  /** The fewest days a range spans, both ends included. A shorter range starts over at the pressed day. */
  minDays?: number
  /** The most days a range spans, both ends included. A longer range starts over at the pressed day. */
  maxDays?: number
}

/**
 * The range after a press on `date`, as react-day-picker picks it: the first
 * press starts a range of one day, or an open one when `minDays` asks for
 * more; a later day ends it; an earlier day moves its start; a press on its
 * start or end moves the other end there; and a press on a range of one day
 * clears it, unless it's required.
 */
export function addToRange(date: CivilDate, range: DateRange | null | undefined, options: RangeOptions = {}) {
  let { required = false, minDays = 0, maxDays = 0 } = options
  let from = range?.from
  let to = range?.to
  let open = minDays > 1
  let next: DateRange | null

  if (!from) {
    next = open ? { from: date } : { from: date, to: date }
  } else if (!to) {
    if (date === from) next = open ? (required ? { from } : null) : { from, to: date }
    else if (date < from) next = { from: date, to: from }
    else next = { from, to: date }
  } else if (date === from && date === to) {
    next = required ? { from, to } : null
  } else if (date === from) {
    next = open ? { from: date } : { from: date, to: date }
  } else if (date === to) {
    next = open ? { from: date } : { from: date, to: date }
  } else if (date < from) {
    next = { from: date, to }
  } else {
    next = { from, to: date }
  }

  if (next?.to) {
    let days = daysBetween(next.from, next.to) + 1
    if ((maxDays > 0 && days > maxDays) || (minDays > 1 && days < minDays)) next = { from: date }
  }
  return next
}

/** What a day is: its date, the month whose grid shows it, and its states. */
export interface CalendarDay {
  date: CivilDate
  /** The first day of the month whose grid shows this cell. */
  month: CivilDate
  /** Whether the day belongs to the month before or after the grid's own. */
  outside: boolean
  today: boolean
  selected: boolean
  disabled: boolean
  hidden: boolean
  rangeStart: boolean
  rangeEnd: boolean
  rangeMiddle: boolean
  /** The names of the custom modifiers the day matches. */
  modifiers: string[]
}

export type CalendarCaptionLayout = 'label' | 'dropdown' | 'dropdown-months' | 'dropdown-years'

/** The text the calendar adds for assistive technology. Pass translations with `labels`. */
export interface CalendarLabels {
  previousMonth: string
  nextMonth: string
  /** The month dropdown's name. */
  month: string
  /** The year dropdown's name. */
  year: string
  /** The name of the week number column. */
  weekNumberHeader: string
  /** The name of a week number cell, such as "Week 44". */
  weekNumber: (week: number) => string
}

/** How the calendar writes dates. Each gets the locale and, for a date, the calendar system, and returns text. */
export interface CalendarFormatters {
  /** The month above a grid, "October 2026" by default. It also names the grid. */
  caption: (month: CivilDate, locale: string, system: CalendarSystem) => string
  /** A month in the month dropdown, "Oct" by default. */
  monthDropdown: (month: CivilDate, locale: string, system: CalendarSystem) => string
  /** A year in the year dropdown, "2026" by default. */
  yearDropdown: (year: CivilDate, locale: string, system: CalendarSystem) => string
  /**
   * A weekday heading: two letters in English, such as "Fr", and the locale's
   * short name elsewhere, or its narrow one where the short one is a word,
   * such as in Arabic.
   */
  weekday: (date: CivilDate, locale: string) => string
  /** The number on a day, "30" by default, in the locale's digits. */
  day: (date: CivilDate, locale: string, system: CalendarSystem) => string
  /** The name of a day's button, "Friday, October 30, 2026" by default. */
  dayLabel: (day: CalendarDay, locale: string, system: CalendarSystem) => string
  /** A week number, in two of the locale's digits. */
  weekNumber: (week: number, locale: string) => string
}

/** Why the value changed: a press on a day, by pointer or keyboard, or a form reset. */
export type CalendarChangeReason = 'day-press' | 'reset'

/** A value in any mode: a day or `null`, a sorted list of days, or a range or `null`. */
export type CalendarValue = CivilDate | null | CivilDate[] | DateRange

/**
 * Proposes a new value, in the calendar's mode, on its root: `date` is the
 * day pressed, or `undefined` for a reset. It bubbles, and `preventDefault()`
 * keeps the current value.
 */
export const CalendarChangeEvent = defineChangeEvent(
  'remixcn:calendar-change',
  (value: CalendarValue, reason: CalendarChangeReason, date?: CivilDate) => ({ value, reason, date }),
)
export type CalendarChangeEvent = ChangeEventOf<typeof CalendarChangeEvent>

/** Listens for CalendarChangeEvent on the element it's mixed into and inside it, such as the Calendar. */
export const onCalendarChange = CalendarChangeEvent.on

/**
 * Proposes another first month, the first day of it, on the calendar's root.
 * It bubbles, and `preventDefault()` keeps the months shown.
 */
export const CalendarMonthChangeEvent = defineChangeEvent('remixcn:calendar-month-change', (month: CivilDate) => ({
  month,
}))
export type CalendarMonthChangeEvent = ChangeEventOf<typeof CalendarMonthChangeEvent>

/** Listens for CalendarMonthChangeEvent on the element it's mixed into and inside it. */
export const onCalendarMonthChange = CalendarMonthChangeEvent.on

interface CalendarCommonProps extends Omit<Props<'div'>, 'children' | 'dir' | 'hidden' | 'defaultValue'> {
  /** The BCP 47 locale of the labels, weekday order and digits, such as 'de-CH'. Defaults to 'en-US' on the server and in the browser alike. */
  locale?: string
  /**
   * The calendar whose months, years and leap days show: `'gregory'` (the
   * default) or `'persian'`, the Solar Hijri or Jalali calendar. Every date
   * you pass or get stays a Gregorian `YYYY-MM-DD` day. Pass `locale` and
   * `dir` for its language, such as 'fa-IR' and 'rtl'.
   */
  calendarSystem?: CalendarSystem
  /** The text direction. It mirrors the layout and the left and right arrow keys. Inherited when left out. */
  dir?: 'ltr' | 'rtl'
  /**
   * Today, which the calendar marks and opens on. Pass the day the server
   * worked out for the user, such as todayIn(userTimeZone), so the server
   * HTML and the browser agree. Defaults to today in `timeZone`.
   */
  today?: CivilDate
  /** The time zone today is in when you don't pass `today`, such as 'Europe/Zurich'. Defaults to the host's. */
  timeZone?: string
  /** Any day of the first month shown, for a calendar whose month you control. Update it from `CalendarMonthChangeEvent`. */
  month?: CivilDate
  /** Any day of the first month shown at first. Defaults to the first selected day's month, else today's. */
  defaultMonth?: CivilDate
  /** How many months show side by side (defaults to 1). */
  numberOfMonths?: number
  /** Whether next and previous move by all the shown months instead of one. */
  pagedNavigation?: boolean
  /** Whether the months show from the latest to the earliest. */
  reverseMonths?: boolean
  /** Any day of the earliest month to navigate to. Defaults to `min`'s month, or 100 years back with a year dropdown. */
  startMonth?: CivilDate
  /** Any day of the latest month to navigate to. Defaults to `max`'s month, or the end of this year with a year dropdown. */
  endMonth?: CivilDate
  /** The earliest day that can be picked. */
  min?: CivilDate
  /** The latest day that can be picked. */
  max?: CivilDate
  /** Days that can't be picked, or `true` to disable the whole calendar and its form value. */
  disabled?: CalendarMatcher
  /** Days that don't show at all. */
  hidden?: CalendarMatcher
  /** Custom states by name, such as { booked: [...] }. Each matching day gets a data-<name> attribute. */
  modifiers?: Record<string, CalendarMatcher>
  /** Mixins for the day buttons of each custom modifier, such as { booked: css({ textDecoration: 'line-through' }) }. */
  modifierStyles?: Record<string, MixValue>
  /** Whether the days of the months before and after fill the first and last weeks (defaults to `true`). */
  showOutsideDays?: boolean
  /** Whether every month shows six weeks, so its height doesn't change. */
  fixedWeeks?: boolean
  /** Whether a column numbers the weeks. */
  showWeekNumber?: boolean
  /** Whether the weekday headings are left out. */
  hideWeekdays?: boolean
  /** The first day of the week, 0 for Sunday to 6 for Saturday. Defaults to the locale's, from Intl. */
  weekStartsOn?: Weekday
  /** The day of the year's first month that is always in week 1: 4 for ISO weeks. Defaults to 4 when weeks start on Monday, else 1. */
  firstWeekContainsDate?: 1 | 2 | 3 | 4 | 5 | 6 | 7
  /** Whether weeks start on Monday and are numbered as in ISO 8601, whatever the locale and calendar system. */
  ISOWeek?: boolean
  /** A label above each month, or dropdowns to choose its month, year or both. */
  captionLayout?: CalendarCaptionLayout
  /** Whether the previous and next buttons are left out. */
  hideNavigation?: boolean
  /** Whether the shown months stay put, also for the keyboard. */
  disableNavigation?: boolean
  /** The Button variant of the previous and next buttons (defaults to `'ghost'`). */
  buttonVariant?: ButtonVariant
  /** Translations of the labels the calendar adds. */
  labels?: Partial<CalendarLabels>
  /** How dates are written. */
  formatters?: Partial<CalendarFormatters>
  /** What a day's button shows. Defaults to its number. Its name stays the full date. */
  renderDay?: (day: CalendarDay) => RemixNode
  /** Text below the months, in a polite live region, such as the picked day. */
  footer?: RemixNode
  /** The form field name. A form submits the value under it: see the docs for each mode. */
  name?: string
  /** The id of the form the value belongs to, when the calendar sits outside it. */
  form?: string
  /** Whether the selection can't become empty again once there is one. */
  required?: boolean
}

export interface CalendarSingleProps extends CalendarCommonProps {
  /** One day (the default). */
  mode?: 'single'
  /** The picked day, for a calendar you control: `null` for none. Update it from `CalendarChangeEvent`. */
  value?: CivilDate | null
  /** The day picked at first, and again after a form reset. */
  defaultValue?: CivilDate | null
}

export interface CalendarMultipleProps extends CalendarCommonProps {
  /** Any number of days. */
  mode: 'multiple'
  /** The picked days, for a calendar you control. Update them from `CalendarChangeEvent`. */
  value?: readonly CivilDate[]
  /** The days picked at first, and again after a form reset. */
  defaultValue?: readonly CivilDate[]
  /** The fewest days that stay picked: a press won't unpick below it. */
  minSelected?: number
  /** The most days that can be picked. Once reached, the other days are disabled. */
  maxSelected?: number
}

export interface CalendarRangeProps extends CalendarCommonProps {
  /** A range of days. */
  mode: 'range'
  /** The picked range, for a calendar you control: `null` for none. Update it from `CalendarChangeEvent`. */
  value?: DateRange | null
  /** The range picked at first, and again after a form reset. */
  defaultValue?: DateRange | null
  /** The fewest days a range spans, both ends included. */
  minDays?: number
  /** The most days a range spans, both ends included. */
  maxDays?: number
  /** Whether a range that would hold a disabled day starts over at the pressed day instead. */
  excludeDisabled?: boolean
}

export type CalendarProps = CalendarSingleProps | CalendarMultipleProps | CalendarRangeProps

// Every mode's props in one shape, for reading them without narrowing.
type AnyCalendarProps = CalendarCommonProps & {
  mode?: CalendarMode
  value?: unknown
  defaultValue?: unknown
  minSelected?: number
  maxSelected?: number
  minDays?: number
  maxDays?: number
  excludeDisabled?: boolean
}

const defaultLabels: CalendarLabels = {
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  month: 'Month',
  year: 'Year',
  weekNumberHeader: 'Week',
  weekNumber: (week) => `Week ${week}`,
}

const numberFormats = new Map<string, Intl.NumberFormat>()

const weekdayWidths = new Map<string, 'short' | 'narrow'>()

// A column is one cell wide. The short names fit in most locales, such as
// "Mon" or "Mo", but are whole words in others, such as Arabic, Hebrew and
// Persian, which then get the narrow ones. Intl decides on the server and
// in the browser alike.
function weekdayWidth(locale: string) {
  let width = weekdayWidths.get(locale)
  if (!width) {
    let names = Array.from({ length: 7 }, (_, index) =>
      formatCivilDate(addDays('2026-01-04', index), locale, { weekday: 'short' }),
    )
    width = names.every((name) => [...name].length <= 4) ? 'short' : 'narrow'
    weekdayWidths.set(locale, width)
  }
  return width
}

const isEnglish = (locale: string) => new Intl.Locale(locale).language === 'en'

const defaultFormatters: CalendarFormatters = {
  caption: (month, locale, system) => formatCivilDate(month, locale, { month: 'long', year: 'numeric' }, system),
  monthDropdown: (month, locale, system) => formatCivilDate(month, locale, { month: 'short' }, system),
  yearDropdown: (year, locale, system) => formatCivilDate(year, locale, { year: 'numeric' }, system),
  weekday: (date, locale) => {
    let name = formatCivilDate(date, locale, { weekday: weekdayWidth(locale) })
    // Intl has no two-letter form, which shadcn shows. In English, it's the start of the short one.
    return isEnglish(locale) ? name.slice(0, 2) : name
  },
  day: (date, locale, system) => formatCivilDate(date, locale, { day: 'numeric' }, system),
  dayLabel: (day, locale, system) => formatCivilDate(day.date, locale, { dateStyle: 'full' }, system),
  weekNumber: (week, locale) => {
    let format = numberFormats.get(locale)
    if (!format) numberFormats.set(locale, (format = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 })))
    return format.format(week)
  },
}

// A locale Intl refuses, such as a raw Accept-Language header, would throw
// while rendering, so the calendar falls back to en-US.
function validLocale(locale: string | undefined) {
  if (!locale) return 'en-US'
  try {
    return new Intl.Locale(locale).toString()
  } catch {
    return 'en-US'
  }
}

function validDate(value: unknown): CivilDate | undefined {
  return isCivilDate(value) ? value : undefined
}

// The days a value of any mode holds: one day, a list, or a range's ends.
function datesOf(value: unknown): CivilDate[] {
  if (isCivilDate(value)) return [value]
  if (Array.isArray(value)) return value.filter(isCivilDate)
  if (typeof value === 'object' && value !== null) {
    let { from, to } = value as Partial<DateRange>
    return [from, to].filter(isCivilDate)
  }
  return []
}

/**
 * The value in the shape of `mode`, from a value of any mode, so a calendar
 * whose mode changes keeps its days: a single day becomes a list of one or a
 * one-day range, a list keeps its first day or spans its days as a range,
 * and a range keeps its start or lists its ends. A range with one end stays
 * open. Days that don't exist are dropped.
 */
function normalizeValue(mode: CalendarMode, value: unknown): CalendarValue {
  let dates = [...new Set(datesOf(value))].sort()
  if (mode === 'multiple') return dates
  if (mode === 'single') return dates[0] ?? null
  // Only a range with one end stays open, being picked.
  let range = typeof value === 'object' && value !== null && !Array.isArray(value)
  let from = dates[0]
  let to = dates[dates.length - 1]
  if (from === undefined || to === undefined) return null
  if (range && datesOf(value).length === 1) return { from }
  return { from, to }
}

function sameValue(a: CalendarValue, b: CalendarValue) {
  return JSON.stringify(a) === JSON.stringify(b)
}

function firstSelected(value: CalendarValue): CivilDate | undefined {
  if (value === null) return undefined
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value[0]
  return value.from
}

/** The seven days of the week that starts on `start`. */
function weekDates(start: CivilDate): CivilDate[] {
  return Array.from({ length: 7 }, (_, day) => addDays(start, day))
}

/** The first days of a month's grid's weeks, from its first week to its last, or six weeks. */
function monthWeekStarts(
  month: CivilDate,
  weekStartsOn: Weekday,
  fixedWeeks: boolean,
  system: CalendarSystem,
): CivilDate[] {
  let first = startOfWeek(month, weekStartsOn)
  let last = endOfWeek(endOfMonth(month, system), weekStartsOn)
  let count = fixedWeeks ? 6 : (daysBetween(first, last) + 1) / 7
  return Array.from({ length: count }, (_, week) => addDays(first, week * 7))
}

type Move = { by: 'day' | 'week' | 'month' | 'year'; step: 1 | -1 } | { by: 'week-start' | 'week-end'; step: 1 | -1 }

function moveFor(event: KeyboardEvent, rtl: boolean): Move | undefined {
  let forward = rtl ? 'ArrowLeft' : 'ArrowRight'
  let backward = rtl ? 'ArrowRight' : 'ArrowLeft'
  if (event.altKey || event.ctrlKey || event.metaKey) return undefined
  switch (event.key) {
    case forward:
      return { by: 'day', step: 1 }
    case backward:
      return { by: 'day', step: -1 }
    case 'ArrowDown':
      return { by: 'week', step: 1 }
    case 'ArrowUp':
      return { by: 'week', step: -1 }
    case 'Home':
      return { by: 'week-start', step: 1 }
    case 'End':
      return { by: 'week-end', step: -1 }
    case 'PageDown':
      return { by: event.shiftKey ? 'year' : 'month', step: 1 }
    case 'PageUp':
      return { by: event.shiftKey ? 'year' : 'month', step: -1 }
  }
  return undefined
}

function applyMove(date: CivilDate, move: Move, weekStartsOn: Weekday, system: CalendarSystem): CivilDate {
  switch (move.by) {
    case 'day':
      return addDays(date, move.step)
    case 'week':
      return addDays(date, move.step * 7)
    case 'month':
      return addMonths(date, move.step, system)
    case 'year':
      return addYears(date, move.step, system)
    case 'week-start':
      return startOfWeek(date, weekStartsOn)
    case 'week-end':
      return endOfWeek(date, weekStartsOn)
  }
}

/**
 * The day a key moves focus to, skipping days that can't take it, or
 * `undefined` when there is none before the bounds. Home and End look for
 * the nearest available day inside the week.
 */
function nextFocusDate(
  from: CivilDate,
  move: Move,
  weekStartsOn: Weekday,
  system: CalendarSystem,
  bounds: { start?: CivilDate; end?: CivilDate },
  unavailable: (date: CivilDate) => boolean,
): CivilDate | undefined {
  let candidate = clampDate(applyMove(from, move, weekStartsOn, system), bounds.start, bounds.end)
  // Home and End land on the week's edge, then walk back toward the day.
  let walk: Move = move.by === 'week-start' || move.by === 'week-end' ? { by: 'day', step: move.step } : move
  for (let attempt = 0; attempt < 366; attempt++) {
    if (candidate === from) return undefined
    if (!unavailable(candidate)) return candidate
    let next = clampDate(applyMove(candidate, walk, weekStartsOn, system), bounds.start, bounds.end)
    if (next === candidate) return undefined
    candidate = next
  }
  return undefined
}

// The day buttons that can take focus, outside days too, so the arrow keys
// work from one a pointer focused, and the in-month ones the tab stop starts on.
const dayItems = '[data-slot="calendar-day-button"]'
const preferredDays = [
  ':is([data-selected-single], [data-range-start], [data-range-middle], [data-range-end]):not([data-outside])',
  '[data-today]:not([data-outside])',
  ':not([data-outside])',
]

/** The day button that takes focus when keyboard focus enters the calendar: the tab stop, else a picked, today's or the first available day. */
export function getCalendarFocusTarget(root: ParentNode): HTMLElement | null {
  let days = [...root.querySelectorAll<HTMLElement>(dayItems)].filter((day) => !day.matches(':disabled'))
  let preferred = preferredDays.map((selector) => days.find((day) => day.matches(selector)))
  return days.find((day) => day.getAttribute('tabindex') === '0') ?? preferred.find(Boolean) ?? null
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const cell = 'var(--cell-size, calc(var(--spacing) * 7))'
const cellRadius = 'var(--cell-radius, var(--radius-md))'
const textSm: Styles = { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' }
const small: Styles = { fontSize: '0.8rem', fontWeight: 400, color: 'var(--muted-foreground)' }
const hoverFill = 'light-dark(var(--muted), color-mix(in oklab, var(--muted) 50%, transparent))'
// Without JavaScript, nothing can be picked, so the controls look disabled.
const inertWithoutScript: Styles = {
  '@media (scripting: none)': { opacity: 0.5, pointerEvents: 'none' },
}

const rootStyles = css({
  boxSizing: 'border-box',
  width: 'fit-content',
  maxWidth: '100%',
  // A month is a grid that needs both dimensions: on a narrow screen with
  // large text, the calendar scrolls sideways inside itself, never the page.
  // It never scrolls down, also when a pressed day moves past its bottom edge.
  overflowX: 'auto',
  overflowY: 'hidden',
  padding: space(2),
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
  ':where([data-slot="card-content"], [data-slot="popover-content"]) &': { backgroundColor: 'transparent' },
})
const monthsStyles = css({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  gap: space(4),
  // Never narrower than the grids, so the captions and arrows scroll with them.
  minWidth: 'max-content',
  '@media (min-width: 48rem)': { flexDirection: 'row' },
})
const navStyles = css({
  position: 'absolute',
  insetInline: 0,
  top: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: space(1),
  // The buttons take presses; the row between them lets them reach the caption below.
  pointerEvents: 'none',
})

// One rule per variant, so each renders right after Button's own rule for it
// and its size wins over Button's (see AGENTS.md, Layers and overrides).
const navButtonRules = new Map<ButtonVariant, MixValue>()
function navButtonStyles(variant: ButtonVariant) {
  let rule = navButtonRules.get(variant)
  if (!rule) {
    let styles: Styles = {
      '@media (hover: hover)': {
        '&[data-variant="ghost"][aria-disabled="true"]:hover': {
          backgroundColor: hoverFill,
          color: 'var(--foreground)',
        },
      },
    }
    styles[`&[data-variant="${variant}"]`] = mergeStyles(
      {
        width: cell,
        height: cell,
        gap: space(1.5),
        padding: 0,
        pointerEvents: 'auto',
        userSelect: 'none',
        cursor: 'default',
        // As in shadcn, an arrow at the end of the months is dimmed and still answers a pointer.
        '&[aria-disabled="true"]': { opacity: 0.5 },
        '&[aria-disabled="true"]:active': { transform: 'translateY(1px)' },
        '&:dir(rtl) svg': { transform: 'scaleX(-1)' },
      },
      inertWithoutScript,
    )
    rule = css(styles)
    navButtonRules.set(variant, rule)
  }
  return rule
}

// Button cancels a press on an aria-disabled button, so the browser gives it no
// focus. shadcn's arrow takes it, and Tab then goes on from there.
function focusDisabledArrow(event: PointerEvent) {
  let arrow = event.target instanceof Element ? event.target.closest<HTMLElement>('button[aria-disabled="true"]') : null
  arrow?.focus({ preventScroll: true, focusVisible: false })
}

const monthStyles = css({ display: 'flex', flexDirection: 'column', gap: space(4) })
const captionStyles = css({
  boxSizing: 'border-box',
  display: 'flex',
  minHeight: cell,
  width: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  paddingInline: cell,
})
const captionLabelStyles = css({ ...textSm, fontWeight: 500, userSelect: 'none', overflowWrap: 'anywhere' })
const dropdownsStyles = css({
  ...textSm,
  display: 'flex',
  flexWrap: 'wrap',
  minHeight: cell,
  width: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  gap: space(1.5),
  fontWeight: 500,
})
// Borderless, as shadcn's docs draw it. Forced colors keep a border, so the select still reads as a control.
const dropdownRootStyles = css({
  position: 'relative',
  borderRadius: cellRadius,
  '&:has(select:focus-visible)': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '@media (forced-colors: active)': { border: '1px solid CanvasText' },
})
const dropdownStyles = css(
  mergeStyles(
    {
      position: 'absolute',
      insetBlock: 0,
      // Half the gap between the two selects on each side, so a press between them reaches one.
      insetInline: space(-0.75),
      width: `calc(100% + ${space(1.5)})`,
      margin: 0,
      opacity: 0,
      font: 'inherit',
      backgroundColor: 'var(--popover)',
      color: 'var(--popover-foreground)',
    },
    inertWithoutScript,
  ),
)
const dropdownLabelStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: space(1),
  // 24px tall, so the select it covers meets WCAG 2.2's target size; shadcn's line box is 20px.
  height: space(6),
  borderRadius: cellRadius,
  whiteSpace: 'nowrap',
  userSelect: 'none',
  '& svg': { width: '0.875rem', height: '0.875rem', color: 'var(--muted-foreground)' },
  ':where([data-slot="calendar-dropdown-root"]:has(select:disabled)) &': { opacity: 0.5 },
})
const gridStyles = css({ display: 'flex', flexDirection: 'column', width: '100%', borderCollapse: 'collapse' })
const rowGroupStyles = css({ display: 'flex', flexDirection: 'column' })
const weekdaysStyles = css({ display: 'flex' })
const weekdayStyles = css({
  ...small,
  flex: '1 1 0%',
  minWidth: cell,
  padding: 0,
  overflow: 'hidden',
  borderRadius: cellRadius,
  textAlign: 'center',
  userSelect: 'none',
})
const weekStyles = css({ display: 'flex', width: '100%', marginTop: space(2) })
const weekNumberStyles = css({
  ...small,
  flex: '1 1 0%',
  minWidth: cell,
  padding: 0,
  userSelect: 'none',
  textAlign: 'center',
  '& > span': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    aspectRatio: '1 / 1',
  },
})
const startCorners = { borderStartStartRadius: cellRadius, borderEndStartRadius: cellRadius }
const endCorners = { borderStartEndRadius: cellRadius, borderEndEndRadius: cellRadius }
const dayStyles = css({
  position: 'relative',
  flex: '1 1 0%',
  minWidth: cell,
  padding: 0,
  textAlign: 'center',
  userSelect: 'none',
  borderRadius: 0,
  // Today's fill is the cell's, as in shadcn: square behind a picked day, whose round corners show it.
  '&[data-today]': { borderRadius: cellRadius, backgroundColor: 'var(--muted)' },
  // The band between a range's ends.
  '&[data-range-middle], &[data-range-start]:not([data-range-end]), &[data-range-end]:not([data-range-start])': {
    backgroundColor: 'var(--muted)',
  },
  '&[data-range-start]': startCorners,
  '&[data-range-end]': endCorners,
  '&[data-range-middle]:first-of-type': startCorners,
  '&[data-range-middle]:last-child': endCorners,
  '&[data-today][data-selected]': { borderRadius: 0 },
  '&[data-hidden]': { visibility: 'hidden' },
  // shadcn dims a disabled day's cell and its button, which leaves a quarter of its color.
  '&:where([data-disabled])': { opacity: 0.5 },
  ...moreContrast({ '&:where([data-disabled])': { opacity: 1 } }),
  '@media (forced-colors: active)': { '&:where([data-disabled])': { opacity: 1 } },
})

// Only the Calendar's own days need its script to pick; a caller's day may be a link or a submit button.
const ownDayStyles = css(inertWithoutScript)
const footerStyles = css({ ...textSm, marginTop: space(3) })

/**
 * The roles of a calendar's parts on elements you render. `calendar.day()`
 * gives a button shadcn's day look, with the data attributes of the states
 * you pass, such as a `CalendarDay` or `{ today: true }`: the Calendar draws
 * its own days with it, and you can draw days outside one, such as a strip
 * of upcoming days. On a native `<button>`, it defaults to type="button".
 * Your own attributes win.
 */
export const calendar = {
  day: (state: CalendarDayState = {}): MixInput<HTMLElement> => calendarDayMixin(state),
}

const calendarPropNames = new Set<string>([
  'mode',
  'value',
  'defaultValue',
  'minSelected',
  'maxSelected',
  'minDays',
  'maxDays',
  'excludeDisabled',
  'locale',
  'calendarSystem',
  'dir',
  'today',
  'timeZone',
  'month',
  'defaultMonth',
  'numberOfMonths',
  'pagedNavigation',
  'reverseMonths',
  'startMonth',
  'endMonth',
  'min',
  'max',
  'disabled',
  'hidden',
  'modifiers',
  'modifierStyles',
  'showOutsideDays',
  'fixedWeeks',
  'showWeekNumber',
  'hideWeekdays',
  'weekStartsOn',
  'firstWeekContainsDate',
  'ISOWeek',
  'captionLayout',
  'hideNavigation',
  'disableNavigation',
  'buttonVariant',
  'labels',
  'formatters',
  'renderDay',
  'footer',
  'name',
  'form',
  'required',
  'lang',
  'mix',
])

// The props that reach the root element: yours, without the calendar's own.
function withoutCalendarProps(props: AnyCalendarProps): Props<'div'> {
  return Object.fromEntries(Object.entries(props).filter(([key]) => !calendarPropNames.has(key))) as Props<'div'>
}

interface View {
  mode: CalendarMode
  value: CalendarValue
  first: CivilDate
  count: number
  weekStartsOn: Weekday
  system: CalendarSystem
  focusBounds: { start?: CivilDate; end?: CivilDate }
  unavailable: (date: CivilDate) => boolean
  dir: 'ltr' | 'rtl' | undefined
  /** How many days it marked as today, outside or picked. */
  marks: number
}

const onServer = typeof document === 'undefined'

function todayOf(props: AnyCalendarProps) {
  return validDate(props.today) ?? todayIn(props.timeZone)
}

function systemOf(props: AnyCalendarProps): CalendarSystem {
  return props.calendarSystem === 'persian' ? 'persian' : 'gregory'
}

function startOfYear(date: CivilDate, system: CalendarSystem) {
  return addMonths(startOfMonth(date, system), 1 - dateParts(date, system).month, system)
}

// A shown month as its year and month, such as "2026-10", or "1405-08" in the Persian calendar.
function monthName(month: CivilDate, system: CalendarSystem) {
  let { year, month: number } = dateParts(month, system)
  return `${String(year).padStart(4, '0')}-${String(number).padStart(2, '0')}`
}

function monthCount(props: AnyCalendarProps) {
  return Math.max(1, Math.floor(props.numberOfMonths ?? 1))
}

// The months navigation can reach, and the first month clamped into them. Year dropdowns need an end on both sides.
function navigationOf(props: AnyCalendarProps, today: CivilDate) {
  let count = monthCount(props)
  let system = systemOf(props)
  let start = validDate(props.startMonth) ?? validDate(props.min)
  let end = validDate(props.endMonth) ?? validDate(props.max)
  if ((props.captionLayout ?? 'label') !== 'label') {
    start ??= addYears(startOfYear(today, system), -100, system)
    end ??= addMonths(startOfYear(today, system), 11, system)
  }
  start = start && startOfMonth(start, system)
  end = end && startOfMonth(end, system)
  let lastFirst = end && addMonths(end, 1 - count, system)
  let clamp = (month: CivilDate) => {
    let first = startOfMonth(month, system)
    if (lastFirst && first > lastFirst) first = lastFirst
    if (start && first < start) first = start
    return first
  }
  return { start, end, lastFirst, clamp }
}

/**
 * shadcn's Calendar without react-day-picker: one month or several, for one
 * day, several days or a range, with outside days, week numbers, month and
 * year dropdowns, and disabled, hidden and custom days.
 */
export function Calendar(handle: Handle<CalendarProps>) {
  let props = () => handle.props as AnyCalendarProps
  let mode = () => props().mode ?? 'single'
  let root: HTMLElement | null = null
  let view: View
  let initial = props()
  // A controlled calendar resets to the value it first rendered. Values in another mode's shape are read in the current one.
  let resetValue: unknown = initial.value !== undefined ? initial.value : initial.defaultValue
  // The reason and day of the change being proposed, for its event.
  let proposal: { reason: CalendarChangeReason; date?: CivilDate } = { reason: 'day-press' }

  let valueState = controllable<unknown>({
    value: () => props().value,
    defaultValue: initial.defaultValue ?? null,
    change: (next) => new CalendarChangeEvent(next as CalendarValue, proposal.reason, proposal.date),
    update: () => void handle.update(),
    equal: (a, b) => sameValue(normalizeValue(mode(), a), normalizeValue(mode(), b)),
  })

  let today = todayOf(initial)
  let initialMonth = navigationOf(initial, today).clamp(
    validDate(initial.defaultMonth) ?? firstSelected(normalizeValue(mode(), valueState.value)) ?? today,
  )
  let monthState = controllable<CivilDate>({
    value: () => validDate(props().month),
    defaultValue: initialMonth,
    change: (next) => new CalendarMonthChangeEvent(next),
    update: () => void handle.update(),
  })

  function setValue(next: CalendarValue, reason: CalendarChangeReason, date?: CivilDate) {
    if (!root || sameValue(next, view.value)) return
    proposal = { reason, date }
    valueState.set(next, root)
  }

  // Proposes `next`'s month as the first one shown, and returns whether it was accepted.
  function setMonth(next: CivilDate) {
    let first = startOfMonth(next, view.system)
    if (!root || first === view.first) return false
    return monthState.set(first, root)
  }

  function press(day: CalendarDay) {
    let { mode, value } = view
    if (day.disabled) return
    let { required = false, minSelected = 0, maxSelected = 0, minDays, maxDays, excludeDisabled, disabled } = props()
    let next: CalendarValue
    if (mode === 'multiple') {
      let dates = value as CivilDate[]
      if (dates.includes(day.date)) {
        if (dates.length <= Math.max(minSelected, required ? 1 : 0)) return
        next = dates.filter((date) => date !== day.date)
      } else {
        if (maxSelected > 0 && dates.length >= maxSelected) return
        next = [...dates, day.date].sort()
      }
    } else if (mode === 'range') {
      next = addToRange(day.date, value as DateRange | null, { required, minDays, maxDays })
      if (excludeDisabled && next?.to) {
        let length = daysBetween(next.from, next.to)
        for (let offset = 0; offset <= length; offset++) {
          if (matchesDate(addDays(next.from, offset), disabled)) {
            next = { from: day.date }
            break
          }
        }
      }
    } else {
      next = value === day.date ? (required ? value : null) : day.date
    }
    setValue(next, 'day-press', day.date)
  }

  function findDayButton(date: CivilDate) {
    return root?.querySelector<HTMLElement>(
      `[data-slot="calendar-day"][data-day="${date}"]:not([data-outside]) > [data-slot="calendar-day-button"]`,
    )
  }

  // rovingFocus's grid mode: the day a key moves to, by date, into the months not shown too.
  function moveFrom(item: HTMLElement, event: KeyboardEvent) {
    let date = item.dataset.day
    if (!isCivilDate(date)) return undefined
    let rtl = (view.dir ?? getComputedStyle(item).direction) === 'rtl'
    let move = moveFor(event, rtl)
    if (!move) return undefined
    let next = nextFocusDate(date, move, view.weekStartsOn, view.system, view.focusBounds, view.unavailable)
    if (!next) return null
    let shown = findDayButton(next)
    if (shown) return shown

    let first = startOfMonth(next, view.system)
    if (first > view.first) first = addMonths(first, 1 - view.count, view.system)
    // An owner that keeps its month leaves the day out of view: focus stays.
    if (!setMonth(first)) return null
    return handle.update().then(() => findDayButton(next))
  }

  // The form its value belongs to: the one `form` names, else the one around it.
  function ownForm() {
    let { name, form } = props()
    if (!name || !root) return null
    let found = form ? root.ownerDocument.getElementById(form) : root.closest('form')
    return found instanceof HTMLFormElement ? found : null
  }

  // A form reset returns the hidden inputs' form to its defaults. The
  // calendar follows once the reset has finished, since a listener may still
  // cancel it, and proposes its first month and value again.
  function onReset(event: Event) {
    let form = ownForm()
    if (!form || event.target !== form) return
    let timer = setTimeout(() => {
      if (handle.signal.aborted || event.defaultPrevented) return
      setMonth(initialMonth)
      setValue(normalizeValue(view.mode, resetValue), 'reset')
    })
    handle.signal.addEventListener('abort', () => clearTimeout(timer), { once: true })
  }

  // Hydration never removes an attribute only the server wrote, so a page
  // rendered on an earlier day would show two todays. A calendar with more
  // marks than it drew draws its months again.
  let redraws = 0
  let hasStaleMarks = () =>
    ['data-today', 'data-outside', 'data-selected'].reduce(
      (count, mark) => count + (root?.querySelectorAll(`[data-slot="calendar-day"][${mark}]`).length ?? 0),
      0,
    ) > view.marks

  handle.queueTask(() => {
    document.addEventListener('reset', onReset, { capture: true, signal: handle.signal })
    if (!hasStaleMarks()) return
    redraws++
    void handle.update()
  })

  return () => {
    let {
      mode = 'single',
      maxSelected = 0,
      locale: localeProp,
      dir,
      pagedNavigation = false,
      reverseMonths = false,
      min,
      max,
      disabled,
      hidden,
      modifiers = {},
      modifierStyles = {},
      showOutsideDays = true,
      fixedWeeks = false,
      showWeekNumber = false,
      hideWeekdays = false,
      weekStartsOn: weekStartsOnProp,
      firstWeekContainsDate: firstWeekProp,
      ISOWeek = false,
      captionLayout = 'label',
      hideNavigation = false,
      disableNavigation = false,
      buttonVariant = 'ghost',
      labels: labelsProp,
      formatters: formattersProp,
      renderDay,
      footer,
      name,
      form,
      lang,
      mix,
    } = handle.props as AnyCalendarProps
    let rootProps = withoutCalendarProps(handle.props as AnyCalendarProps)
    let locale = validLocale(localeProp)
    let labels = { ...defaultLabels, ...labelsProp }
    let format = { ...defaultFormatters, ...formattersProp }
    let count = monthCount(handle.props as AnyCalendarProps)
    let today = todayOf(handle.props as AnyCalendarProps)
    let allDisabled = disabled === true
    let value = normalizeValue(mode, valueState.value)

    let weekStartsOn: Weekday = ISOWeek ? 1 : (weekStartsOnProp ?? weekStartOf(locale))
    let firstWeekContainsDate = ISOWeek ? 4 : (firstWeekProp ?? (weekStartsOn === 1 ? 4 : 1))

    let dropdown = captionLayout !== 'label'
    let system = systemOf(handle.props as AnyCalendarProps)
    let {
      start: navStart,
      end: navEnd,
      lastFirst,
      clamp: clampMonth,
    } = navigationOf(handle.props as AnyCalendarProps, today)
    let first = clampMonth(monthState.value)
    let months = Array.from({ length: count }, (_, index) => addMonths(first, index, system))
    let last = addMonths(first, count - 1, system)
    let canGoBack = !disableNavigation && !allDisabled && (!navStart || first > navStart)
    let canGoForward = !disableNavigation && !allDisabled && (!lastFirst || first < lastFirst)
    let step = pagedNavigation ? count : 1

    let selectedSet = new Set(Array.isArray(value) ? value : [])
    let range = mode === 'range' ? (value as DateRange | null) : null
    let maxReached = mode === 'multiple' && maxSelected > 0 && selectedSet.size >= maxSelected
    let isSelected = (date: CivilDate) => {
      if (mode === 'multiple') return selectedSet.has(date)
      if (mode === 'range')
        return Boolean(range && (range.to ? date >= range.from && date <= range.to : date === range.from))
      return value === date
    }
    let isHidden = (date: CivilDate) => matchesDate(date, hidden)
    let isDisabled = (date: CivilDate) =>
      allDisabled ||
      matchesDate(date, disabled) ||
      Boolean(min && date < min) ||
      Boolean(max && date > max) ||
      (maxReached && !selectedSet.has(date))
    let unavailable = (date: CivilDate) => isDisabled(date) || isHidden(date)
    let modifierNames = Object.keys(modifiers).filter((key) => /^[a-z][a-z0-9-]*$/.test(key))

    let beyondNavigation = (date: CivilDate) =>
      Boolean((navStart && date < navStart) || (navEnd && date > endOfMonth(navEnd, system)))

    let dayOf = (date: CivilDate, month: CivilDate): CalendarDay => {
      let outside = startOfMonth(date, system) !== month
      let selected = isSelected(date)
      let rangeEnds = Boolean(range && selected)
      return {
        date,
        month,
        outside,
        today: date === today,
        selected,
        disabled: isDisabled(date),
        // react-day-picker 9 leaves the days before and after the months navigation reaches blank.
        hidden: isHidden(date) || (outside && (!showOutsideDays || beyondNavigation(date))),
        rangeStart: rangeEnds && date === range!.from,
        rangeEnd: rangeEnds && date === (range!.to ?? range!.from),
        rangeMiddle: rangeEnds && date !== range!.from && date !== (range!.to ?? range!.from),
        modifiers: modifierNames.filter((key) => matchesDate(date, modifiers[key])),
      }
    }

    let grids = months.map((month) => ({
      month,
      weeks: monthWeekStarts(month, weekStartsOn, fixedWeeks, system).map((start) => ({
        start,
        days: weekDates(start).map((date) => dayOf(date, month)),
      })),
    }))
    // The server writes the tab stop rovingFocus starts on: a picked day, today, or the first available.
    let reachable = (day: CalendarDay) => !day.outside && !day.hidden && !day.disabled
    let inView = grids.flatMap((grid) => grid.weeks.flatMap((week) => week.days).filter(reachable))
    let target = [inView.find((day) => day.selected), inView.find((day) => day.today), inView[0]].find(Boolean)

    view = {
      mode,
      value,
      first,
      count,
      weekStartsOn,
      system,
      dir,
      marks: grids
        .flatMap(({ weeks }) => weeks.flatMap(({ days }) => days))
        .reduce((marks, day) => marks + Number(day.today) + Number(day.outside) + Number(day.selected), 0),
      unavailable,
      focusBounds: disableNavigation
        ? { start: first, end: endOfMonth(last, system) }
        : { start: navStart, end: navEnd && endOfMonth(navEnd, system) },
    }

    // The months grid `index` can show: the first grid's bounds, moved by its place.
    let gridBounds = (index: number) => ({
      start: navStart && addMonths(navStart, index, system),
      end: lastFirst && addMonths(lastFirst, index, system),
    })
    let monthOptions = (month: CivilDate, index: number) => {
      let firstMonth = startOfYear(month, system)
      let { start, end } = gridBounds(index)
      return Array.from({ length: 12 }, (_, offset) => {
        let option = addMonths(firstMonth, offset, system)
        let outOfBounds = Boolean((start && option < start) || (end && option > end))
        return { option, outOfBounds }
      })
    }
    let yearOptions = (index: number) => {
      let { start = first, end = first } = gridBounds(index)
      let firstYear = startOfYear(start, system)
      let length = dateParts(end, system).year - dateParts(start, system).year + 1
      return Array.from({ length }, (_, offset) => addYears(firstYear, offset, system))
    }
    // A dropdown shows the month or year of its own grid: the first grid moves
    // so that grid shows the pick, then stays within the months it may reach.
    // Each dropdown marks its option selected, so an older Remix 3 server
    // writes the choice into the HTML, and takes the grid's month as its value,
    // so Remix 3.3 shows it after hydrating a pick made before the script ran.
    // A canceled change leaves the dropdown on the month still shown.
    let pick = (select: HTMLSelectElement, shown: string, index: number, next: CivilDate) => {
      if (!setMonth(clampMonth(addMonths(next, -index, system)))) select.value = shown
    }

    let caption = (month: CivilDate, index: number) => {
      let text = format.caption(month, locale, system)
      if (!dropdown) {
        return (
          <span data-slot="calendar-caption-label" aria-live="polite" mix={captionLabelStyles}>
            {text}
          </span>
        )
      }
      let { year: shownYear, month: shownMonth } = dateParts(month, system)
      let monthSelect =
        captionLayout === 'dropdown' || captionLayout === 'dropdown-months' ? (
          <span data-slot="calendar-dropdown-root" mix={dropdownRootStyles}>
            <select
              data-slot="calendar-dropdown"
              aria-label={labels.month}
              value={String(shownMonth)}
              disabled={allDisabled || disableNavigation}
              mix={[
                dropdownStyles,
                on('change', (event) => {
                  let next = addMonths(month, Number(event.currentTarget.value) - shownMonth, system)
                  pick(event.currentTarget, String(shownMonth), index, next)
                }),
              ]}
            >
              {monthOptions(month, index).map(({ option, outOfBounds }) => (
                <option
                  key={option}
                  value={String(dateParts(option, system).month)}
                  selected={option === month}
                  disabled={outOfBounds}
                >
                  {format.monthDropdown(option, locale, system)}
                </option>
              ))}
            </select>
            <span data-slot="calendar-caption-label" aria-hidden="true" mix={dropdownLabelStyles}>
              {format.monthDropdown(month, locale, system)}
              <ChevronDownIcon />
            </span>
          </span>
        ) : (
          <span mix={captionLabelStyles}>{format.monthDropdown(month, locale, system)}</span>
        )
      let yearSelect =
        captionLayout === 'dropdown' || captionLayout === 'dropdown-years' ? (
          <span data-slot="calendar-dropdown-root" mix={dropdownRootStyles}>
            <select
              data-slot="calendar-dropdown"
              aria-label={labels.year}
              value={String(shownYear)}
              disabled={allDisabled || disableNavigation}
              mix={[
                dropdownStyles,
                on('change', (event) => {
                  let next = addYears(month, Number(event.currentTarget.value) - shownYear, system)
                  pick(event.currentTarget, String(shownYear), index, next)
                }),
              ]}
            >
              {yearOptions(index).map((option) => (
                <option
                  key={option}
                  value={String(dateParts(option, system).year)}
                  selected={dateParts(option, system).year === shownYear}
                >
                  {format.yearDropdown(option, locale, system)}
                </option>
              ))}
            </select>
            <span data-slot="calendar-caption-label" aria-hidden="true" mix={dropdownLabelStyles}>
              {format.yearDropdown(month, locale, system)}
              <ChevronDownIcon />
            </span>
          </span>
        ) : (
          <span mix={captionLabelStyles}>{format.yearDropdown(month, locale, system)}</span>
        )
      return (
        <div data-slot="calendar-dropdowns" mix={dropdownsStyles}>
          {monthSelect}
          {yearSelect}
        </div>
      )
    }

    let weekdays = weekDates(startOfWeek(first, weekStartsOn))
    let shown = reverseMonths ? [...grids].reverse() : grids
    let hiddenInputs: { name: string; value: string }[] = []
    if (name) {
      if (mode === 'multiple') hiddenInputs = (value as CivilDate[]).map((date) => ({ name, value: date }))
      else if (mode === 'range')
        hiddenInputs = [range?.from ?? '', range?.to ?? ''].map((date) => ({ name, value: date }))
      else hiddenInputs = [{ name, value: (value as CivilDate | null) ?? '' }]
    }

    return (
      <div
        data-slot="calendar"
        data-mode={mode}
        data-disabled={allDisabled ? '' : undefined}
        dir={dir}
        lang={lang ?? locale}
        {...rootProps}
        mix={[
          rootStyles,
          rovingFocus({ items: dayItems, preferred: preferredDays, resetOnLeave: 'items', grid: moveFrom }),
          mix,
          ref((node) => (root = node)),
        ]}
      >
        <div key={redraws} data-slot="calendar-months" mix={monthsStyles}>
          {hideNavigation ? null : (
            <div
              data-slot="calendar-nav"
              mix={[navStyles, on<HTMLDivElement, 'pointerdown'>('pointerdown', focusDisabledArrow, true)]}
            >
              <button
                type="button"
                data-slot="calendar-previous"
                aria-label={labels.previousMonth}
                aria-disabled={canGoBack ? undefined : 'true'}
                mix={[
                  button({ variant: buttonVariant, size: 'icon' }),
                  navButtonStyles(buttonVariant),
                  on('click', () => {
                    if (canGoBack) setMonth(clampMonth(addMonths(first, -step, system)))
                  }),
                ]}
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                data-slot="calendar-next"
                aria-label={labels.nextMonth}
                aria-disabled={canGoForward ? undefined : 'true'}
                mix={[
                  button({ variant: buttonVariant, size: 'icon' }),
                  navButtonStyles(buttonVariant),
                  on('click', () => {
                    if (canGoForward) setMonth(clampMonth(addMonths(first, step, system)))
                  }),
                ]}
              >
                <ChevronRightIcon />
              </button>
            </div>
          )}
          {shown.map(({ month, weeks }) => {
            let index = months.indexOf(month)
            return (
              <div key={index} data-slot="calendar-month" data-month={monthName(month, system)} mix={monthStyles}>
                <div data-slot="calendar-caption" mix={captionStyles}>
                  {caption(month, index)}
                </div>
                <table
                  role="grid"
                  data-slot="calendar-grid"
                  aria-label={format.caption(month, locale, system)}
                  aria-multiselectable={mode === 'single' ? undefined : 'true'}
                  mix={gridStyles}
                >
                  {hideWeekdays ? null : (
                    <thead aria-hidden="true" mix={rowGroupStyles}>
                      <tr data-slot="calendar-weekdays" mix={weekdaysStyles}>
                        {showWeekNumber ? (
                          <th
                            data-slot="calendar-week-number-header"
                            aria-label={labels.weekNumberHeader}
                            mix={weekdayStyles}
                          ></th>
                        ) : null}
                        {weekdays.map((date) => (
                          <th key={date} data-slot="calendar-weekday" scope="col" mix={weekdayStyles}>
                            {format.weekday(date, locale)}
                          </th>
                        ))}
                      </tr>
                    </thead>
                  )}
                  <tbody role="rowgroup" mix={rowGroupStyles}>
                    {weeks.map((week) => {
                      let week1 = weekNumber(
                        week.start,
                        { weekStartsOn, firstWeekContainsDate },
                        ISOWeek ? 'gregory' : system,
                      )
                      return (
                        <tr key={week.start} role="row" data-slot="calendar-week" mix={weekStyles}>
                          {showWeekNumber ? (
                            <th
                              role="rowheader"
                              scope="row"
                              data-slot="calendar-week-number"
                              aria-label={labels.weekNumber(week1)}
                              mix={weekNumberStyles}
                            >
                              <span>{format.weekNumber(week1, locale)}</span>
                            </th>
                          ) : null}
                          {week.days.map((day) => {
                            let tabbable = day.date === target?.date && day.month === target.month
                            return (
                              <td
                                key={day.date}
                                role="gridcell"
                                data-slot="calendar-day"
                                data-day={day.date}
                                data-outside={day.outside ? '' : undefined}
                                data-today={day.today ? '' : undefined}
                                data-selected={day.selected ? '' : undefined}
                                data-disabled={day.disabled ? '' : undefined}
                                data-hidden={day.hidden ? '' : undefined}
                                data-range-start={day.rangeStart ? '' : undefined}
                                data-range-end={day.rangeEnd ? '' : undefined}
                                data-range-middle={day.rangeMiddle ? '' : undefined}
                                aria-selected={day.selected ? 'true' : undefined}
                                {...Object.fromEntries(day.modifiers.map((key) => [`data-${key}`, '']))}
                                mix={dayStyles}
                              >
                                {day.hidden ? null : (
                                  <button
                                    {...(onServer ? { tabIndex: tabbable ? 0 : -1 } : {})}
                                    aria-label={format.dayLabel(day, locale, system)}
                                    mix={[
                                      calendar.day(day),
                                      ownDayStyles,
                                      day.modifiers.map((key) => modifierStyles[key]),
                                      on('click', () => press(day)),
                                    ]}
                                  >
                                    {renderDay ? renderDay(day) : format.day(day.date, locale, system)}
                                  </button>
                                )}
                              </td>
                            )
                          })}
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )
          })}
        </div>
        {footer === undefined ? null : (
          <div data-slot="calendar-footer" role="status" aria-live="polite" mix={footerStyles}>
            {footer}
          </div>
        )}
        {hiddenInputs.map((entry, index) => (
          <input key={index} type="hidden" name={entry.name} value={entry.value} form={form} disabled={allDisabled} />
        ))}
      </div>
    )
  }
}
