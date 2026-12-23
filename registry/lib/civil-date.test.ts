import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import {
  addDays,
  addMonths,
  addYears,
  clampDate,
  compareDates,
  dateParts,
  dayOfWeek,
  daysBetween,
  daysInMonth,
  endOfMonth,
  endOfWeek,
  formatCivilDate,
  formatCivilDateRange,
  formatWrittenDate,
  isCivilDate,
  isLeapYear,
  maxCivilDate,
  minCivilDate,
  parseCivilDate,
  parseRelativeDate,
  parseWrittenDate,
  startOfMonth,
  startOfWeek,
  toCivilDate,
  todayIn,
  toUTCDate,
  weekNumber,
  weekStartOf,
} from '#remixcn/lib/civil-date.ts'
import type { CivilDate, DateParts } from '#remixcn/lib/civil-date.ts'

// Runs `run` with the host in another time zone, as a server or a visitor far from UTC would be.
function inTimeZone<T>(timeZone: string, run: () => T): T {
  let previous = process.env.TZ
  process.env.TZ = timeZone
  try {
    return run()
  } finally {
    if (previous === undefined) delete process.env.TZ
    else process.env.TZ = previous
  }
}

const hostZones = ['UTC', 'Pacific/Kiritimati', 'Pacific/Pago_Pago', 'America/St_Johns', 'Asia/Kathmandu']

describe('civil dates', () => {
  it('knows the Gregorian leap years', () => {
    assert.equal(isLeapYear(2024), true)
    assert.equal(isLeapYear(2026), false)
    assert.equal(isLeapYear(1900), false)
    assert.equal(isLeapYear(2000), true)
    assert.equal(isLeapYear(2100), false)
    assert.equal(daysInMonth(2024, 2), 29)
    assert.equal(daysInMonth(2026, 2), 28)
    assert.equal(daysInMonth(1900, 2), 28)
    assert.equal(daysInMonth(2000, 2), 29)
    assert.deepEqual(
      Array.from({ length: 12 }, (_, index) => daysInMonth(2026, index + 1)),
      [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31],
    )
  })

  it('accepts only real days written as YYYY-MM-DD', () => {
    for (let value of ['2026-10-30', '2024-02-29', '2000-02-29', '0001-01-01', '9999-12-31']) {
      assert.equal(isCivilDate(value), true, value)
    }
    for (let value of [
      '2026-02-29',
      '1900-02-29',
      '2026-13-01',
      '2026-00-10',
      '2026-04-31',
      '2026-10-00',
      '0000-01-01',
      '2026-1-5',
      '26-10-30',
      '20261030',
      '2026/10/30',
      '2026-10-30T00:00',
      ' 2026-10-30',
      '+002026-10-30',
      '２０２６-10-30',
      '',
      undefined,
      20261030,
    ]) {
      assert.equal(isCivilDate(value), false, String(value))
    }
  })

  it('parses typed ISO dates without guessing other formats', () => {
    assert.equal(parseCivilDate('2026-10-30'), '2026-10-30')
    assert.equal(parseCivilDate('  2024-02-29 \n'), '2024-02-29')
    // Numeric dates that mean different days in different locales are refused.
    assert.equal(parseCivilDate('03/04/2026'), undefined)
    assert.equal(parseCivilDate('04.03.2026'), undefined)
    assert.equal(parseCivilDate('March 4, 2026'), undefined)
    assert.equal(parseCivilDate('2026-02-30'), undefined)
    assert.equal(parseCivilDate(''), undefined)
  })

  it('reads a day with its month in words, in the usual orders and spellings', () => {
    for (let text of [
      'June 01, 2026',
      'June 1 2026',
      '1 June 2026',
      '1. june 2026',
      ' JUNE  1st, 2026 ',
      'Jun 1, 2026',
      '1 Jun. 2026',
      '2026-06-01',
    ])
      assert.equal(parseWrittenDate(text, 'en-US'), '2026-06-01', text)
    assert.equal(parseWrittenDate('September 30, 2026', 'en-US'), '2026-09-30')
    assert.equal(parseWrittenDate('Sept 30, 2026', 'en-US'), '2026-09-30')
    assert.equal(parseWrittenDate('Feb 29 2028', 'en-US'), '2028-02-29')
  })

  it('reads back the day each locale writes, in its own words and digits', () => {
    let locales = ['en-US', 'en-GB', 'de-CH', 'fr-FR', 'es-ES', 'pl-PL', 'tr-TR', 'ru-RU', 'fi-FI', 'vi-VN', 'he-IL']
    locales.push('ja-JP', 'ko-KR', 'zh-CN', 'hi-IN', 'th-TH', 'fa-IR', 'ar-EG', 'ar-SA-u-nu-latn')
    let days: CivilDate[] = ['2025-06-01', '2026-01-31', '2026-05-12', '2026-10-10', '2028-02-29']
    // A year below 1000 keeps four digits, so nobody takes "June 1, 26" for one.
    days.push('0001-01-01', '0026-06-01', '0099-12-31', '0999-06-02', '1000-01-01', '9999-12-31')
    for (let locale of locales) {
      for (let day of days) {
        let text = formatWrittenDate(day, locale)
        assert.equal(parseWrittenDate(text, locale), day, `${locale}: ${text}`)
      }
    }
    assert.equal(formatWrittenDate('0999-06-02', 'en-US'), 'June 02, 0999')
    assert.equal(parseWrittenDate('1. März 2026', 'de-CH'), '2026-03-01')
    assert.equal(parseWrittenDate('March 1, 2026', 'de-CH'), '2026-03-01', 'English works beside the locale')
    assert.equal(parseWrittenDate('1. März 2026', 'en-US'), undefined)
    // Croatian and Polish give the same word to different months.
    assert.equal(parseWrittenDate('5. listopada 2026', 'hr-HR'), '2026-10-05')
    assert.equal(parseWrittenDate('5 listopada 2026', 'pl-PL'), '2026-11-05')
  })

  it('refuses a written day that is numeric, incomplete or not real, in every locale', () => {
    let refused = ['03/04/2026', '3.4.2026', '3. 4. 2026', '2026/06/01', '2026-6-1', '2026-02-30', 'February 30, 2026']
    refused.push(
      'Feb 29 2027',
      'June 2026',
      'June 1',
      'June 1, 26',
      'June 1, 999',
      '1 1 June 2026',
      'June 0, 2026',
      'June 1, 0000',
    )
    refused.push('tomorrow', '2026', '1', '')
    for (let locale of ['en-US', 'en-GB', 'de-CH', 'fi-FI', 'bg-BG', 'sk-SK', 'ja-JP'])
      for (let text of refused) assert.equal(parseWrittenDate(text, locale), undefined, `${locale}: ${text}`)
  })

  it('counts relative days and weeks from the given today, whatever the host clock says', () => {
    let today: CivilDate = '2026-12-30'
    let phrases: Array<[text: string, day: CivilDate]> = [
      ['today', '2026-12-30'],
      ['Tomorrow', '2026-12-31'],
      ['yesterday', '2026-12-29'],
      ['In 2 days', '2027-01-01'],
      ['in two  days', '2027-01-01'],
      ['in 1 day', '2026-12-31'],
      ['2 days ago', '2026-12-28'],
      ['next week', '2027-01-06'],
      ['last week', '2026-12-23'],
      ['in a week', '2027-01-06'],
      ['2 weeks from now', '2027-01-13'],
      ['a week from now', '2027-01-06'],
      ['in 9 weeks', '2027-03-03'],
    ]
    for (let zone of hostZones)
      for (let [text, day] of phrases)
        assert.equal(
          inTimeZone(zone, () => parseRelativeDate(text, today, 'en-US')),
          day,
          text,
        )
    assert.equal(parseRelativeDate('tomorrow', '2028-02-28', 'en-US'), '2028-02-29')
    assert.equal(parseRelativeDate('tomorrow', '2027-02-28', 'en-US'), '2027-03-01')
  })

  it('reads relative days in the words of the locale, and in English beside them', () => {
    let today: CivilDate = '2026-12-30'
    assert.equal(parseRelativeDate('Morgen', today, 'de-CH'), '2026-12-31')
    assert.equal(parseRelativeDate('in 2 Wochen', today, 'de-CH'), '2027-01-13')
    assert.equal(parseRelativeDate('la semaine prochaine', today, 'fr-FR'), '2027-01-06')
    assert.equal(parseRelativeDate('غدًا', today, 'ar-EG'), '2026-12-31')
    assert.equal(parseRelativeDate('خلال ٣ أيام', today, 'ar-EG'), '2027-01-02')
    assert.equal(parseRelativeDate('Tomorrow', today, 'de-CH'), '2026-12-31')
    assert.equal(parseRelativeDate('morgen', today, 'en-US'), undefined)
  })

  it('refuses relative words that name no single day', () => {
    for (let text of [
      'this week',
      'friday',
      'next friday',
      'soon',
      'in many days',
      'in 1.5 days',
      'in 99999 days',
      '2',
      '',
    ])
      assert.equal(parseRelativeDate(text, '2026-12-30', 'en-US'), undefined, text)
  })

  it('builds and splits dates by their parts', () => {
    assert.equal(toCivilDate({ year: 2026, month: 3, day: 4 }), '2026-03-04')
    assert.equal(toCivilDate({ year: 33, month: 12, day: 31 }), '0033-12-31')
    assert.deepEqual(dateParts('2026-03-04'), { year: 2026, month: 3, day: 4 })
    assert.throws(() => toCivilDate({ year: 2026, month: 2, day: 29 }), RangeError)
    assert.throws(() => toCivilDate({ year: 10000, month: 1, day: 1 }), RangeError)
    assert.throws(() => toCivilDate({ year: 2026, month: 1.5, day: 1 }), RangeError)
  })

  it('adds days across month, year and leap-day boundaries', () => {
    assert.equal(addDays('2026-10-30', 1), '2026-10-31')
    assert.equal(addDays('2026-10-31', 1), '2026-11-01')
    assert.equal(addDays('2026-12-31', 1), '2027-01-01')
    assert.equal(addDays('2027-01-01', -1), '2026-12-31')
    assert.equal(addDays('2024-02-28', 1), '2024-02-29')
    assert.equal(addDays('2024-02-29', 1), '2024-03-01')
    assert.equal(addDays('2026-02-28', 1), '2026-03-01')
    assert.equal(addDays('2100-02-28', 1), '2100-03-01')
    assert.equal(addDays('2000-02-28', 1), '2000-02-29')
    assert.equal(addDays('2026-01-01', 365), '2027-01-01')
    assert.equal(addDays('2024-01-01', 366), '2025-01-01')
    assert.equal(addDays('2026-10-30', -7), '2026-10-23')
  })

  it('adds months and years, keeping the day where it fits', () => {
    assert.equal(addMonths('2026-01-31', 1), '2026-02-28')
    assert.equal(addMonths('2024-01-31', 1), '2024-02-29')
    assert.equal(addMonths('2026-03-31', -1), '2026-02-28')
    assert.equal(addMonths('2026-12-15', 1), '2027-01-15')
    assert.equal(addMonths('2026-01-15', -1), '2025-12-15')
    assert.equal(addMonths('2026-10-30', 24), '2028-10-30')
    assert.equal(addMonths('2026-10-30', -22), '2024-12-30')
    assert.equal(addYears('2024-02-29', 1), '2025-02-28')
    assert.equal(addYears('2024-02-29', 4), '2028-02-29')
    assert.equal(addYears('2026-10-30', -1), '2025-10-30')
  })

  it('stays inside the years it can write', () => {
    assert.equal(addDays('9999-12-31', 1), maxCivilDate)
    assert.equal(addDays('0001-01-01', -1), minCivilDate)
    assert.equal(addMonths('9999-12-15', 1), maxCivilDate)
    assert.equal(addYears('0001-06-15', -1), minCivilDate)
  })

  it('compares and counts days', () => {
    assert.equal(compareDates('2026-10-30', '2026-10-31'), -1)
    assert.equal(compareDates('2026-10-30', '2026-10-30'), 0)
    assert.equal(compareDates('2027-01-01', '2026-12-31'), 1)
    assert.equal(daysBetween('2026-10-30', '2026-11-02'), 3)
    assert.equal(daysBetween('2024-03-01', '2024-02-28'), -2)
    assert.equal(daysBetween('2026-01-01', '2027-01-01'), 365)
    assert.equal(clampDate('2026-10-30', '2026-11-01', '2026-12-31'), '2026-11-01')
    assert.equal(clampDate('2027-01-02', '2026-11-01', '2026-12-31'), '2026-12-31')
    assert.equal(clampDate('2026-11-15', undefined, '2026-12-31'), '2026-11-15')
  })

  it('finds the weekday, the month and the week of a day', () => {
    assert.equal(dayOfWeek('1970-01-01'), 4)
    assert.equal(dayOfWeek('2026-10-30'), 5)
    assert.equal(dayOfWeek('2000-01-01'), 6)
    assert.equal(dayOfWeek('0001-01-01'), 1)
    assert.equal(startOfMonth('2026-10-30'), '2026-10-01')
    assert.equal(endOfMonth('2026-02-10'), '2026-02-28')
    assert.equal(endOfMonth('2024-02-10'), '2024-02-29')
    assert.equal(startOfWeek('2026-10-30', 0), '2026-10-25')
    assert.equal(startOfWeek('2026-10-30', 1), '2026-10-26')
    assert.equal(startOfWeek('2026-10-30', 6), '2026-10-24')
    assert.equal(startOfWeek('2026-10-24', 6), '2026-10-24')
    assert.equal(endOfWeek('2026-10-30', 1), '2026-11-01')
    assert.equal(startOfWeek('2027-01-01', 1), '2026-12-28')
  })

  it('numbers ISO weeks, which start on Monday and belong to the year of their Thursday', () => {
    let iso = { weekStartsOn: 1, firstWeekContainsDate: 4 } as const
    assert.equal(weekNumber('2026-10-30', iso), 44)
    assert.equal(weekNumber('2026-01-01', iso), 1)
    assert.equal(weekNumber('2027-01-01', iso), 53)
    assert.equal(weekNumber('2021-01-03', iso), 53)
    assert.equal(weekNumber('2021-01-04', iso), 1)
    assert.equal(weekNumber('2024-12-30', iso), 1)
    assert.equal(weekNumber('2020-12-31', iso), 53)
  })

  it('numbers weeks that start on Sunday with January 1 in week one', () => {
    let us = { weekStartsOn: 0, firstWeekContainsDate: 1 } as const
    assert.equal(weekNumber('2026-01-01', us), 1)
    assert.equal(weekNumber('2026-01-04', us), 2)
    assert.equal(weekNumber('2026-12-26', us), 52)
    // The week of 2027-01-01 already counts as the next year's first.
    assert.equal(weekNumber('2026-12-27', us), 1)
    assert.equal(weekNumber('2026-12-31', us), 1)
    assert.equal(weekNumber('2026-10-30', us), 44)
  })

  it('reads the first day of the week from the locale', () => {
    assert.equal(weekStartOf('en-US'), 0)
    assert.equal(weekStartOf('de-CH'), 1)
    assert.equal(weekStartOf('en-GB'), 1)
    assert.equal(weekStartOf('fa-IR'), 6)
    assert.equal(weekStartOf('not a locale'), 1)
  })

  it('formats a day in the locale without shifting it by the host time zone', () => {
    for (let zone of hostZones) {
      inTimeZone(zone, () => {
        assert.equal(formatCivilDate('2026-01-01', 'en-US', { dateStyle: 'long' }), 'January 1, 2026', zone)
        assert.equal(formatCivilDate('2026-12-31', 'de-CH', { dateStyle: 'long' }), '31. Dezember 2026', zone)
        assert.equal(formatCivilDate('0033-04-03', 'en-US', { year: 'numeric' }), '33', zone)
        assert.equal(toUTCDate('2026-01-01').toISOString(), '2026-01-01T00:00:00.000Z', zone)
      })
    }
  })

  it('formats in the Gregorian calendar the grid shows, whatever the locale prefers', () => {
    assert.equal(formatCivilDate('2026-10-30', 'th-TH', { year: 'numeric', numberingSystem: 'latn' }), '2026')
    assert.equal(formatCivilDate('2026-10-30', 'fa-IR', { month: 'numeric', numberingSystem: 'latn' }), '10')
  })

  it('formats a range of days', () => {
    assert.equal(
      formatCivilDateRange('2026-01-20', '2026-02-09', 'en-US', { dateStyle: 'medium' }),
      // Plain spaces, where Node's ICU writes thin ones and browsers don't.
      'Jan 20 – Feb 9, 2026',
    )
    assert.equal(formatCivilDateRange('2026-01-20', '2026-01-20', 'en-US', { dateStyle: 'medium' }), 'Jan 20, 2026')
  })

  it('tells today in a time zone, not in the host one', () => {
    // 2026-10-30 23:30 in UTC: already Saturday in Kiritimati (UTC+14), still Friday in Pago Pago (UTC-11).
    let now = new Date('2026-10-30T23:30:00Z')
    for (let zone of hostZones) {
      inTimeZone(zone, () => {
        assert.equal(todayIn('UTC', now), '2026-10-30', zone)
        assert.equal(todayIn('Pacific/Kiritimati', now), '2026-10-31', zone)
        assert.equal(todayIn('Pacific/Pago_Pago', now), '2026-10-30', zone)
      })
    }
    assert.equal(
      inTimeZone('Pacific/Kiritimati', () => todayIn(undefined, now)),
      '2026-10-31',
    )
  })

  it('counts Persian months and leap years, whose Esfand has a thirtieth day', () => {
    assert.deepEqual(
      Array.from({ length: 12 }, (_, index) => daysInMonth(1404, index + 1, 'persian')),
      [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 29],
    )
    assert.equal(daysInMonth(1403, 12, 'persian'), 30)
    // Most leap years come four years apart, but 1403 is followed by 1408.
    assert.deepEqual(
      Array.from({ length: 34 }, (_, index) => 1375 + index).filter((year) => isLeapYear(year, 'persian')),
      [1375, 1379, 1383, 1387, 1391, 1395, 1399, 1403, 1408],
    )
  })

  it('reads and writes the Persian date of a day, across its new year', () => {
    let pairs: Array<[CivilDate, DateParts]> = [
      ['2025-03-20', { year: 1403, month: 12, day: 30 }],
      ['2025-03-21', { year: 1404, month: 1, day: 1 }],
      ['2025-06-12', { year: 1404, month: 3, day: 22 }],
      ['2026-03-20', { year: 1404, month: 12, day: 29 }],
      ['2026-03-21', { year: 1405, month: 1, day: 1 }],
      ['1979-02-11', { year: 1357, month: 11, day: 22 }],
    ]
    for (let [date, parts] of pairs) {
      assert.deepEqual(dateParts(date, 'persian'), parts, date)
      assert.equal(toCivilDate(parts, 'persian'), date)
    }
    assert.throws(() => toCivilDate({ year: 1404, month: 12, day: 30 }, 'persian'), RangeError)
    assert.throws(() => toCivilDate({ year: 9400, month: 1, day: 1 }, 'persian'), RangeError)
  })

  it('agrees with Intl on every Persian month start of the years people use', () => {
    let intl = new Intl.DateTimeFormat('en-US-u-ca-persian-nu-latn', {
      timeZone: 'UTC',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
    })
    for (let year = 1200; year <= 1500; year++) {
      for (let month = 1; month <= 12; month++) {
        let parts = intl.formatToParts(toUTCDate(toCivilDate({ year, month, day: 1 }, 'persian')))
        let read = (type: string) => Number(parts.find((part) => part.type === type)?.value)
        assert.deepEqual([read('year'), read('month'), read('day')], [year, month, 1])
      }
    }
  })

  it('moves by Persian months and years, keeping the day where it fits', () => {
    // 31 Shahrivar 1404 to 30 Mehr, 30 Esfand 1403 to 29 Esfand 1404, and to the next leap year.
    assert.equal(addMonths('2025-09-22', 1, 'persian'), '2025-10-22')
    assert.equal(addYears('2025-03-20', 1, 'persian'), '2026-03-20')
    assert.equal(addYears('2025-03-20', 5, 'persian'), '2030-03-20')
    assert.equal(addMonths('2025-03-21', -1, 'persian'), '2025-02-19')
    assert.equal(startOfMonth('2025-06-12', 'persian'), '2025-05-22')
    assert.equal(endOfMonth('2025-06-12', 'persian'), '2025-06-21')
    assert.equal(startOfMonth('2025-03-20', 'persian'), '2025-02-19')
    assert.equal(endOfMonth('2025-03-01', 'persian'), '2025-03-20')
    assert.equal(startOfMonth(minCivilDate, 'persian'), minCivilDate)
    assert.equal(endOfMonth(maxCivilDate, 'persian'), maxCivilDate)
    assert.equal(addMonths(maxCivilDate, 1, 'persian'), maxCivilDate)
    assert.equal(addYears(minCivilDate, -1, 'persian'), minCivilDate)
  })

  it('numbers weeks from 1 Farvardin in the Persian calendar', () => {
    let week = { weekStartsOn: 6, firstWeekContainsDate: 1 } as const
    // 1 Farvardin 1404 was a Friday, the last day of its week.
    assert.equal(weekNumber('2025-03-21', week, 'persian'), 1)
    assert.equal(weekNumber('2025-03-15', week, 'persian'), 1)
    assert.equal(weekNumber('2025-03-14', week, 'persian'), 52)
    assert.equal(weekNumber('2025-03-22', week, 'persian'), 2)
  })

  it('formats Persian dates in the order and digits of the locale, in every host time zone', () => {
    for (let zone of hostZones) {
      inTimeZone(zone, () => {
        let format = (locale: string, options: Intl.DateTimeFormatOptions) =>
          formatCivilDate('2025-06-12', locale, options, 'persian')
        assert.equal(format('fa-IR', { month: 'long', year: 'numeric' }), 'خرداد ۱۴۰۴', zone)
        assert.equal(format('fa-IR', { dateStyle: 'full' }), 'پنجشنبه ۲۲ خرداد ۱۴۰۴', zone)
        assert.equal(format('fa-IR', { day: 'numeric' }), '۲۲', zone)
        assert.equal(format('fa-IR', { weekday: 'narrow' }), 'پ', zone)
        assert.equal(format('en-US', { dateStyle: 'full' }), 'Thursday, Khordad 22, 1404', zone)
        assert.equal(format('de-DE', { dateStyle: 'medium' }), '22.03.1404', zone)
        assert.equal(format('en-US', { year: '2-digit', month: '2-digit', day: '2-digit' }), '03/22/04', zone)
      })
    }
  })
})
