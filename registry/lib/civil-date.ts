// RemixCN Civil dates: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md

// Days as people write them on a calendar, YYYY-MM-DD, without a time or a
// time zone. Arithmetic counts days in the proleptic Gregorian calendar with
// integers, so no Date parses a string and no host time zone moves a day.
// The functions that deal in months and years also take 'persian', for a
// calendar that shows the Persian (Solar Hijri) one. The days themselves stay
// Gregorian, so a stored value means the same day in both.
// Only todayIn() reads the clock, in the time zone you name, and the
// formatters hand Intl a UTC midnight that they also format in UTC.

/** A day as YYYY-MM-DD, such as '2026-10-30'. isCivilDate() and parseCivilDate() check that it exists. */
export type CivilDate = `${number}-${number}-${number}`

/** A day of the week: 0 is Sunday, 1 is Monday, through 6, Saturday. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6

/** The calendar whose months and years a function counts in: Gregorian, or Persian (Solar Hijri, Jalali). */
export type CalendarSystem = 'gregory' | 'persian'

export interface DateParts {
  year: number
  /** 1 to 12. */
  month: number
  /** 1 to the last day of the month. */
  day: number
}

/** The first day these functions can write, and where arithmetic stops. */
export const minCivilDate: CivilDate = '0001-01-01'
/** The last day these functions can write, and where arithmetic stops. */
export const maxCivilDate: CivilDate = '9999-12-31'

// A Persian year has 365 days, and a leap one 366. The Persian leap years
// follow a 33-year cycle, which gives the days Intl and Iran's own calendar
// have from 1178 to 1502, 1799 to 2124 in Gregorian years. Further away, the
// equinox that sets them moves some by a year.
const mod = (value: number, divisor: number) => ((value % divisor) + divisor) % divisor

/** Whether the year has a leap day: February 29, or 30 Esfand in the Persian calendar. */
export function isLeapYear(year: number, system: CalendarSystem = 'gregory'): boolean {
  if (system === 'persian') return mod(25 * year + 11, 33) < 8
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

const monthLengths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

/** The number of days in a month, 1 to 12, of a year. */
export function daysInMonth(year: number, month: number, system: CalendarSystem = 'gregory'): number {
  if (system === 'persian') {
    if (!Number.isInteger(month) || month < 1 || month > 12) return Number.NaN
    return month <= 6 ? 31 : month <= 11 || isLeapYear(year, system) ? 30 : 29
  }
  return month === 2 && isLeapYear(year) ? 29 : (monthLengths[month - 1] ?? Number.NaN)
}

const pattern = /^(\d{4})-(\d{2})-(\d{2})$/

function isRealDay({ year, month, day }: DateParts) {
  return (
    [year, month, day].every(Number.isInteger) &&
    year >= 1 &&
    year <= 9999 &&
    month >= 1 &&
    month <= 12 &&
    day >= 1 &&
    day <= daysInMonth(year, month)
  )
}

/** Whether the value is a day that exists, written as YYYY-MM-DD with a year from 0001 to 9999. */
export function isCivilDate(value: unknown): value is CivilDate {
  if (typeof value !== 'string') return false
  let match = pattern.exec(value)
  return match !== null && isRealDay({ year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) })
}

/**
 * Reads a day someone typed: ISO 8601's YYYY-MM-DD, with spaces around it
 * allowed. Anything else is `undefined`, also numeric dates such as 03/04/2026
 * that mean different days in different locales, so no day is guessed.
 * parseWrittenDate() also takes a month in words.
 */
export function parseCivilDate(text: string): CivilDate | undefined {
  let trimmed = text.trim()
  return isCivilDate(trimmed) ? trimmed : undefined
}

const pad = (value: number, length: number) => String(value).padStart(length, '0')

function writeDate({ year, month, day }: DateParts): CivilDate {
  return `${pad(year, 4)}-${pad(month, 2)}-${pad(day, 2)}` as CivilDate
}

/** Writes a day from its parts, in the Gregorian or the Persian calendar. Throws a RangeError for a day that doesn't exist. */
export function toCivilDate(parts: DateParts, system: CalendarSystem = 'gregory'): CivilDate {
  if (system === 'persian') {
    let { year, month, day } = parts
    let real = [year, month, day].every(Number.isInteger) && day >= 1 && day <= daysInMonth(year, month, system)
    let dayNumber = real ? fromPersian(parts) : Number.NaN
    if (dayNumber >= firstDayNumber && dayNumber <= lastDayNumber) return writeDate(fromDayNumber(dayNumber))
  } else if (isRealDay(parts)) {
    return writeDate(parts)
  }
  throw new RangeError(`Not a day: ${parts.year}-${parts.month}-${parts.day}`)
}

/** The year, month and day of a day, in the Gregorian or the Persian calendar. */
export function dateParts(date: CivilDate, system: CalendarSystem = 'gregory'): DateParts {
  let parts = { year: Number(date.slice(0, 4)), month: Number(date.slice(5, 7)), day: Number(date.slice(8, 10)) }
  return system === 'persian' ? toPersian(toDayNumber(parts)) : parts
}

// Days since 1970-01-01, and back, by Howard Hinnant's algorithms
// (https://howardhinnant.github.io/date_algorithms.html), which count
// 400-year eras so leap rules need no table.
function toDayNumber({ year, month, day }: DateParts): number {
  let y = month <= 2 ? year - 1 : year
  let era = Math.floor(y / 400)
  let yearOfEra = y - era * 400
  let dayOfYear = Math.floor((153 * (month + (month > 2 ? -3 : 9)) + 2) / 5) + day - 1
  let dayOfEra = yearOfEra * 365 + Math.floor(yearOfEra / 4) - Math.floor(yearOfEra / 100) + dayOfYear
  return era * 146097 + dayOfEra - 719468
}

function fromDayNumber(dayNumber: number): DateParts {
  let z = dayNumber + 719468
  let era = Math.floor(z / 146097)
  let dayOfEra = z - era * 146097
  let yearOfEra = Math.floor(
    (dayOfEra - Math.floor(dayOfEra / 1460) + Math.floor(dayOfEra / 36524) - Math.floor(dayOfEra / 146096)) / 365,
  )
  let dayOfYear = dayOfEra - (365 * yearOfEra + Math.floor(yearOfEra / 4) - Math.floor(yearOfEra / 100))
  let shiftedMonth = Math.floor((5 * dayOfYear + 2) / 153)
  let day = dayOfYear - Math.floor((153 * shiftedMonth + 2) / 5) + 1
  let month = shiftedMonth < 10 ? shiftedMonth + 3 : shiftedMonth - 9
  return { year: yearOfEra + era * 400 + (month <= 2 ? 1 : 0), month, day }
}

// 1 Farvardin of a Persian year, as days since 1970-01-01.
function persianYearStart(year: number): number {
  return 365 * (year - 1) + Math.floor((8 * year + 21) / 33) - 492268
}

// The first six Persian months have 31 days, the others 30.
function fromPersian({ year, month, day }: DateParts): number {
  return persianYearStart(year) + (month - 1) * 30 + Math.min(month - 1, 6) + day - 1
}

function toPersian(dayNumber: number): DateParts {
  let year = Math.floor((dayNumber - persianYearStart(1)) / 365.2424) + 1
  while (dayNumber < persianYearStart(year)) year--
  while (dayNumber >= persianYearStart(year + 1)) year++
  let dayOfYear = dayNumber - persianYearStart(year)
  let month = dayOfYear < 186 ? Math.floor(dayOfYear / 31) + 1 : Math.floor((dayOfYear - 6) / 30) + 1
  return { year, month, day: dayNumber - fromPersian({ year, month, day: 1 }) + 1 }
}

const firstDayNumber = toDayNumber(dateParts(minCivilDate))
const lastDayNumber = toDayNumber(dateParts(maxCivilDate))

function fromClampedDayNumber(dayNumber: number): CivilDate {
  return toCivilDate(fromDayNumber(Math.min(Math.max(dayNumber, firstDayNumber), lastDayNumber)))
}

/** The day `days` later, or earlier for a negative number. */
export function addDays(date: CivilDate, days: number): CivilDate {
  return fromClampedDayNumber(toDayNumber(dateParts(date)) + Math.trunc(days))
}

/** The same day `months` later or earlier, or that month's last day when it is shorter: January 31 plus a month is February 28 or 29. */
export function addMonths(date: CivilDate, months: number, system: CalendarSystem = 'gregory'): CivilDate {
  let { year, month, day } = dateParts(date, system)
  let index = year * 12 + (month - 1) + Math.trunc(months)
  let nextYear = Math.floor(index / 12)
  let nextMonth = index - nextYear * 12 + 1
  let next = { year: nextYear, month: nextMonth, day: Math.min(day, daysInMonth(nextYear, nextMonth, system)) }
  if (system === 'persian') return fromClampedDayNumber(fromPersian(next))
  if (nextYear < 1) return minCivilDate
  if (nextYear > 9999) return maxCivilDate
  return toCivilDate(next)
}

/** The same day `years` later or earlier; a leap day becomes the day before it in other years, such as February 28. */
export function addYears(date: CivilDate, years: number, system: CalendarSystem = 'gregory'): CivilDate {
  return addMonths(date, Math.trunc(years) * 12, system)
}

/** -1 when `a` comes before `b`, 1 when after, and 0 for the same day. */
export function compareDates(a: CivilDate, b: CivilDate): -1 | 0 | 1 {
  // YYYY-MM-DD sorts as text.
  return a < b ? -1 : a > b ? 1 : 0
}

/** The number of days from `from` to `to`: negative when `to` comes first. */
export function daysBetween(from: CivilDate, to: CivilDate): number {
  return toDayNumber(dateParts(to)) - toDayNumber(dateParts(from))
}

/** The day, moved into the days from `min` to `max`. Either bound may be left out. */
export function clampDate(date: CivilDate, min?: CivilDate, max?: CivilDate): CivilDate {
  if (min && date < min) return min
  if (max && date > max) return max
  return date
}

/** The day of the week, from 0 for Sunday to 6 for Saturday. */
export function dayOfWeek(date: CivilDate): Weekday {
  // 1970-01-01 was a Thursday.
  return ((((toDayNumber(dateParts(date)) + 4) % 7) + 7) % 7) as Weekday
}

export function startOfMonth(date: CivilDate, system: CalendarSystem = 'gregory'): CivilDate {
  return addDays(date, 1 - dateParts(date, system).day)
}

export function endOfMonth(date: CivilDate, system: CalendarSystem = 'gregory'): CivilDate {
  let { year, month, day } = dateParts(date, system)
  return addDays(date, daysInMonth(year, month, system) - day)
}

/** The first day of the day's week, for weeks that start on `weekStartsOn`. */
export function startOfWeek(date: CivilDate, weekStartsOn: Weekday): CivilDate {
  return addDays(date, -((dayOfWeek(date) - weekStartsOn + 7) % 7))
}

/** The last day of the day's week, for weeks that start on `weekStartsOn`. */
export function endOfWeek(date: CivilDate, weekStartsOn: Weekday): CivilDate {
  return addDays(startOfWeek(date, weekStartsOn), 6)
}

export interface WeekNumbering {
  weekStartsOn: Weekday
  /**
   * The day of January that is always in week 1: 4 for ISO 8601 weeks, which
   * belong to the year of their Thursday, and 1 where the week holding
   * January 1 is week 1, as in the United States.
   */
  firstWeekContainsDate: 1 | 2 | 3 | 4 | 5 | 6 | 7
}

/**
 * The number of the day's week in its week-numbering year, from 1 to 53. In
 * the Persian calendar, that year starts on 1 Farvardin.
 */
export function weekNumber(
  date: CivilDate,
  { weekStartsOn, firstWeekContainsDate }: WeekNumbering,
  system: CalendarSystem = 'gregory',
): number {
  // A week belongs to the year that holds its day number 8 - firstWeekContainsDate.
  let offset = 7 - firstWeekContainsDate
  let anchor = addDays(startOfWeek(date, weekStartsOn), offset)
  let newYear = addMonths(startOfMonth(anchor, system), 1 - dateParts(anchor, system).month, system)
  let anchorWeekday = (weekStartsOn + offset) % 7
  let firstAnchor = addDays(newYear, (anchorWeekday - dayOfWeek(newYear) + 7) % 7)
  return Math.floor(daysBetween(firstAnchor, anchor) / 7) + 1
}

interface WeekInfo {
  firstDay: number
}

interface LocaleWithWeekInfo extends Intl.Locale {
  getWeekInfo?(): WeekInfo
  weekInfo?: WeekInfo
}

/**
 * The day a week starts on in the locale, from Intl: Sunday in en-US, Monday
 * in de-CH, Saturday in fa-IR. Monday, as in ISO 8601, when the locale is
 * invalid or the engine can't tell.
 */
export function weekStartOf(locale: string): Weekday {
  try {
    let info = new Intl.Locale(locale) as LocaleWithWeekInfo
    let firstDay = (info.getWeekInfo?.() ?? info.weekInfo)?.firstDay
    // Intl counts 1 for Monday to 7 for Sunday.
    if (firstDay !== undefined && firstDay >= 1 && firstDay <= 7) return (firstDay % 7) as Weekday
  } catch {}
  return 1
}

/**
 * Today, in a time zone such as 'Europe/Zurich', or in the host's when you
 * leave it out. A server renders the user's today only when it knows their
 * time zone, so pass the day it worked out to the calendar.
 */
export function todayIn(timeZone?: string, now: Date = new Date()): CivilDate {
  let parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    calendar: 'gregory',
    numberingSystem: 'latn',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(now)
  let part = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((entry) => entry.type === type)?.value)
  return toCivilDate({ year: part('year'), month: part('month'), day: part('day') })
}

/** Midnight UTC at the start of the day, for APIs that take a Date. Format it in UTC too. */
export function toUTCDate(date: CivilDate): Date {
  let { year, month, day } = dateParts(date)
  let utc = new Date(0)
  // setUTCFullYear keeps years 1 to 99, which Date.UTC() moves to the 1900s.
  utc.setUTCFullYear(year, month - 1, day)
  return utc
}

const formatters = new Map<string, Intl.DateTimeFormat>()

function getFormatter(locale: string, options: Intl.DateTimeFormatOptions, system: CalendarSystem = 'gregory') {
  let key = JSON.stringify([locale, options, system])
  let formatter = formatters.get(key)
  if (!formatter) {
    // The caller names the calendar, whichever one the locale prefers.
    formatter = new Intl.DateTimeFormat(locale, { ...options, calendar: system, timeZone: 'UTC' })
    formatters.set(key, formatter)
  }
  return formatter
}

// Engines disagree about spaces: Node's ICU puts thin spaces around a range's
// dash where browsers put plain ones. A server render must match hydration,
// so thin and narrow no-break spaces become plain spaces.
const odd = /[\u2009\u202f]/g
const plainSpaces = (text: string) => text.replace(odd, ' ')

const isNumber = (text: string) => /^\p{Nd}+$/u.test(text)

// A day whose day, month and year have one, one and four digits, to see which ones a pattern pads or cuts.
const patternDay: CivilDate = '2001-02-03'

// Intl knows the Persian month names but writes a Persian date in a generic
// order with an era, such as "۱۴۰۴ خرداد" or "Khordad 1404 AP". So the locale's
// Gregorian pattern gives the order, the separators and the weekday, and the
// Persian day, month and year take their places in it, in its digits.
function formatPersian(date: CivilDate, locale: string, options: Intl.DateTimeFormatOptions) {
  let formatter = getFormatter(locale, options)
  let { numberingSystem } = formatter.resolvedOptions()
  let persian = dateParts(date, 'persian')
  let sample = new Map(formatter.formatToParts(toUTCDate(patternDay)).map((part) => [part.type, part.value]))
  let digits = (value: number, minimumIntegerDigits: number) =>
    new Intl.NumberFormat(locale, { numberingSystem, minimumIntegerDigits, useGrouping: false }).format(value)
  let write = (type: 'day' | 'month') => digits(persian[type], (sample.get(type) ?? '').length === 2 ? 2 : 1)
  let named = (part: 'month' | 'era', width: 'long' | 'short' | 'narrow') =>
    getFormatter(locale, { [part]: width, numberingSystem }, 'persian')
      .formatToParts(toUTCDate(date))
      .find(({ type }) => type === part)?.value ?? ''
  let monthWidth = (): 'long' | 'short' | 'narrow' => {
    let { month, dateStyle } = options
    if (month === 'long' || month === 'short' || month === 'narrow') return month
    return dateStyle === 'medium' || dateStyle === 'short' ? 'short' : 'long'
  }

  return formatter
    .formatToParts(toUTCDate(date))
    .map(({ type, value }) => {
      if (type === 'day') return isNumber(value) ? write('day') : value
      if (type === 'month') return isNumber(value) ? write('month') : named('month', monthWidth())
      if (type === 'year')
        return sample.get('year')?.length === 2 ? digits(persian.year % 100, 2) : digits(persian.year, 1)
      if (type === 'era') return named('era', options.era ?? 'short')
      return value
    })
    .join('')
}

/**
 * Formats a day for people in the locale, such as { dateStyle: 'long' } for
 * "October 30, 2026". With 'persian', the day, month and year are the Persian
 * calendar's, such as "Aban 8, 1405".
 */
export function formatCivilDate(
  date: CivilDate,
  locale: string,
  options: Intl.DateTimeFormatOptions,
  system: CalendarSystem = 'gregory',
): string {
  if (system === 'persian') return plainSpaces(formatPersian(date, locale, options))
  return plainSpaces(getFormatter(locale, options).format(toUTCDate(date)))
}

/**
 * Writes a day the way parseWrittenDate reads it back, such as "June 01, 2026",
 * for a field someone edits. The year always has four digits, so a day in the
 * year 999 is "June 01, 0999", and a short year such as 26 stays a typo.
 */
export function formatWrittenDate(date: CivilDate, locale: string): string {
  let formatter = getFormatter(locale, { day: '2-digit', month: 'long', year: 'numeric' })
  let { numberingSystem } = formatter.resolvedOptions()
  let year = new Intl.NumberFormat(locale, { numberingSystem, minimumIntegerDigits: 4, useGrouping: false })
  return plainSpaces(
    formatter
      .formatToParts(toUTCDate(date))
      .map(({ type, value }) => (type === 'year' ? year.format(dateParts(date).year) : value))
      .join(''),
  )
}

/** The words of a typed day, so case, punctuation, spacing and an English ordinal don't matter. */
function paddedWordsOf(text: string, locale: string) {
  let { numberingSystem } = getFormatter(locale, {}).resolvedOptions()
  let digits = new Intl.NumberFormat(locale, { numberingSystem, useGrouping: false }).format(9876543210)
  let latin = new Map([...digits].reverse().map((digit, value) => [digit, String(value)]))
  return (
    [...text.normalize('NFC').toLocaleLowerCase(locale)]
      .map((character) => latin.get(character) ?? character)
      .join('')
      .replace(/\p{Cf}/gu, '')
      .replace(/[.,،\s]+/gu, ' ')
      .replace(/(\d)(?:st|nd|rd|th)(?!\p{L})/gu, '$1')
      // Engines disagree about English's short September.
      .replace(/(?<!\p{L})sept(?!\p{L})/gu, 'sep')
      .trim()
  )
}

const withoutLeadingZeros = (words: string) => words.replace(/(?<!\d)0+(?=\d)/g, '')

/** Those words, so leading zeros don't matter either. */
const wordsOf = (text: string, locale: string) => withoutLeadingZeros(paddedWordsOf(text, locale))

/** Whether the locale writes the month so nobody takes it for the day: as a word, or with a word right after its number. */
function namesMonth(locale: string, options: Intl.DateTimeFormatOptions) {
  let parts = getFormatter(locale, options).formatToParts(toUTCDate(patternDay))
  let index = parts.findIndex(({ type }) => type === 'month')
  return !isNumber(parts[index]?.value ?? '') || /^\p{L}/u.test(parts[index + 1]?.value ?? '')
}

/**
 * Reads a day someone typed with its month in words, such as "June 1, 2026",
 * "1 Jun 2026" or, in 'de-CH', "1. Juni 2026", or as YYYY-MM-DD. It takes the
 * locale's words and order, and English beside them. Anything else is
 * `undefined`: a numeric date such as 03/04/2026, which means different days
 * in different countries, a day without its four-digit year, and one that
 * doesn't exist.
 */
export function parseWrittenDate(text: string, locale: string): CivilDate | undefined {
  let iso = parseCivilDate(text)
  if (iso) return iso
  // Only a day that some locale writes exactly this way counts, so every number and word in the text is accounted for.
  for (let written of [locale, 'en-US', 'en-GB']) {
    let padded = paddedWordsOf(text, written)
    let words = withoutLeadingZeros(padded)
    let digits = padded.match(/\d+/g) ?? []
    let numbers = digits.map(Number)
    let years = digits.filter((number) => number.length === 4).map(Number)
    if (years.length !== 1) continue
    for (let name of ['long', 'short'] as const) {
      let options = { day: 'numeric', month: name, year: 'numeric' } as const
      if (!namesMonth(written, options)) continue
      for (let day of new Set(numbers)) {
        for (let month = 1; month <= 12; month++) {
          let parts = { year: years[0]!, month, day }
          if (!isRealDay(parts)) continue
          let date = toCivilDate(parts)
          if (wordsOf(formatCivilDate(date, written, options), written) === words) return date
        }
      }
    }
  }
  return undefined
}

const englishNumbers = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']

/** "in two days", "a week from now" and the like, the way Intl writes them: "in 2 days", "in 1 week". */
function plainEnglish(words: string) {
  return words
    .replace(/^(in )?(an?|[a-z]+)(?= (?:day|week)s?\b)/, (all, start: string | undefined, word: string) => {
      let number = /^an?$/.test(word) ? 1 : englishNumbers.indexOf(word) + 1
      return number ? `${start ?? ''}${number}` : all
    })
    .replace(/^(\d+ (?:day|week)s?) from now$/, 'in $1')
}

/**
 * Reads a day someone typed as a number of days or weeks from `today`, such as
 * "tomorrow", "in 2 days", "next week" (7 days on) or "2 weeks ago", in the
 * locale's words, from Intl, or in English. It never reads the clock. Words
 * that name no single day, such as "this week" or "next Friday", are
 * `undefined`.
 */
export function parseRelativeDate(text: string, today: CivilDate, locale: string): CivilDate | undefined {
  for (let written of [locale, 'en']) {
    let words = wordsOf(text, written)
    if (written === 'en') words = plainEnglish(words)
    let typed = words.match(/\d+/)?.[0]
    if (typed && typed.length > 4) continue
    let amounts = typed ? [Number(typed), -Number(typed)] : [0, 1, -1, 2, -2]
    for (let numeric of ['auto', 'always'] as const) {
      let format = new Intl.RelativeTimeFormat(written, { numeric })
      for (let [unit, days] of [
        ['day', 1],
        ['week', 7],
      ] as const) {
        for (let amount of amounts) {
          if (unit === 'week' && amount === 0) continue
          if (wordsOf(format.format(amount, unit), written) === words) return addDays(today, amount * days)
        }
      }
    }
  }
  return undefined
}

/** Formats the days from `from` to `to` the way the locale writes a range, such as "Jan 20 – Feb 9, 2026", in the Gregorian calendar. */
export function formatCivilDateRange(
  from: CivilDate,
  to: CivilDate,
  locale: string,
  options: Intl.DateTimeFormatOptions,
): string {
  return plainSpaces(getFormatter(locale, options).formatRange(toUTCDate(from), toUTCDate(to)))
}
