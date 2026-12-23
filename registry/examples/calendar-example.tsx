// RemixCN Calendar examples: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { addDays, dateParts, dayOfWeek, formatCivilDate, todayIn, toCivilDate } from '#remixcn/lib/civil-date.ts'
import type { CivilDate } from '#remixcn/lib/civil-date.ts'
import { CalendarIcon, ClockIcon } from '#remixcn/lib/icons.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { Calendar, onCalendarChange, onCalendarMonthChange } from '#remixcn/ui/calendar.tsx'
import type { CalendarCaptionLayout, CalendarLabels, DateRange } from '#remixcn/ui/calendar.tsx'
import { card } from '#remixcn/ui/card.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'
import { popover } from '#remixcn/ui/popover.tsx'

// Each example is a client entry, so its calendar runs in the browser. Pass
// `today` from the server, worked out in the user's time zone, so the server
// HTML and the browser agree on it. Without it, each works out its own.

export interface CalendarExampleProps {
  /** Today as YYYY-MM-DD. */
  today?: CivilDate
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const bordered = css({ border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' })
const fitCard = css({ width: 'fit-content', maxWidth: '100%', marginInline: 'auto', paddingBlock: 0 })
const flushContent = css({ paddingInline: 0 })
const presetsStyles = css({ display: 'flex', flexWrap: 'wrap', gap: space(2) })
// The buttons of a row share it evenly, and none gets narrower than its label.
const presetStyles = css({ flex: '1 1 0%', minWidth: 'max-content' })
const timeFooterStyles = css({ backgroundColor: 'var(--card)' })
// The clock addon says what the field is for, so the browser's own picker icon goes.
const timeInputStyles = css({
  appearance: 'none',
  '&::-webkit-calendar-picker-indicator': { display: 'none', appearance: 'none' },
})
const largeCells = css({
  '--cell-size': space(10),
  '@media (min-width: 48rem)': { '--cell-size': space(12) },
})
const booked = css({ textDecoration: 'line-through', '@media (prefers-contrast: more)': { opacity: 1 } })
// A booked day is struck through and half as dim as another disabled day, and not dimmed for more contrast.
const bookedCells = css({ '& [data-booked]': { opacity: 1 } })
const flushPopover = css({ width: 'auto', padding: 0 })

function year(today: CivilDate) {
  return dateParts(today).year
}

function inThisMonth(today: CivilDate, day: number) {
  let { year: y, month } = dateParts(today)
  return toCivilDate({ year: y, month, day })
}

/** Today picked, with month and year dropdowns. */
export const CalendarDemo = clientEntry(import.meta.url, function CalendarDemo(handle: Handle<CalendarExampleProps>) {
  let today = handle.props.today ?? todayIn()
  let date: CivilDate | null = today

  return () => (
    <Calendar
      today={handle.props.today ?? today}
      value={date}
      captionLayout="dropdown"
      mix={[
        bordered,
        onCalendarChange((event) => {
          date = event.value as CivilDate | null
          void handle.update()
        }),
      ]}
    />
  )
})

const persianLabels: Partial<CalendarLabels> = {
  previousMonth: 'ماه قبل',
  nextMonth: 'ماه بعد',
  month: 'ماه',
  year: 'سال',
  weekNumberHeader: 'هفته',
  weekNumber: (week) => `هفته ${week}`,
}

/** The Persian calendar, also called Solar Hijri or Jalali, in Persian: its months, leap years, digits and Saturday weeks. */
export const CalendarPersian = clientEntry(
  import.meta.url,
  function CalendarPersian(handle: Handle<CalendarExampleProps & { captionLayout?: CalendarCaptionLayout }>) {
    // 22 Khordad 1404. The value stays a Gregorian day.
    let date: CivilDate | null = '2025-06-12'

    return () => (
      <Calendar
        today={handle.props.today}
        value={date}
        calendarSystem="persian"
        locale="fa-IR"
        labels={persianLabels}
        dir="rtl"
        captionLayout={handle.props.captionLayout}
        mix={[
          bordered,
          css({ padding: space(3), '--cell-size': space(8) }),
          onCalendarChange((event) => {
            date = event.value as CivilDate | null
            void handle.update()
          }),
        ]}
      />
    )
  },
)

/** One day, with the border shadcn's docs give it. */
export const CalendarBasic = clientEntry(import.meta.url, function CalendarBasic(handle: Handle<CalendarExampleProps>) {
  return () => <Calendar today={handle.props.today} mix={bordered} />
})

/** A range across two months. */
export const CalendarRange = clientEntry(import.meta.url, function CalendarRange(handle: Handle<CalendarExampleProps>) {
  let today = handle.props.today ?? todayIn()
  let from = toCivilDate({ year: year(today), month: 1, day: 12 })
  let range: DateRange | null = { from, to: addDays(from, 30) }

  return () => (
    <Calendar
      today={handle.props.today ?? today}
      mode="range"
      defaultMonth={from}
      value={range}
      numberOfMonths={2}
      mix={[
        bordered,
        onCalendarChange((event) => {
          range = event.value as DateRange | null
          void handle.update()
        }),
      ]}
    />
  )
})

/** Month and year dropdowns, to reach a month far away. */
export const CalendarCaption = clientEntry(
  import.meta.url,
  function CalendarCaption(handle: Handle<CalendarExampleProps>) {
    return () => <Calendar today={handle.props.today} captionLayout="dropdown" mix={bordered} />
  },
)

const presets = [
  { label: 'Today', days: 0 },
  { label: 'Tomorrow', days: 1 },
  { label: 'In 3 days', days: 3 },
  { label: 'In a week', days: 7 },
  { label: 'In 2 weeks', days: 14 },
]

/** Buttons that pick a day relative to today and show its month. */
export const CalendarWithPresets = clientEntry(
  import.meta.url,
  function CalendarWithPresets(handle: Handle<CalendarExampleProps>) {
    let today = handle.props.today ?? todayIn()
    let date: CivilDate | null = toCivilDate({ year: year(today), month: 2, day: 12 })
    let month: CivilDate = inThisMonth(today, 1)

    return () => (
      <div
        mix={[card({ size: 'sm' }), css({ width: 'fit-content', maxWidth: 'min(100%, 300px)', marginInline: 'auto' })]}
      >
        <div mix={card.content()}>
          <Calendar
            today={handle.props.today ?? today}
            value={date}
            month={month}
            fixedWeeks
            mix={[
              css({ padding: 0, '--cell-size': space(9.5) }),
              onCalendarChange((event) => {
                date = event.value as CivilDate | null
                void handle.update()
              }),
              onCalendarMonthChange((event) => {
                month = event.month
                void handle.update()
              }),
            ]}
          />
        </div>
        <div mix={[card.footer(), presetsStyles]}>
          {presets.map((preset) => (
            <button
              key={preset.days}
              mix={[
                button({ variant: 'outline', size: 'sm' }),
                presetStyles,
                on('click', () => {
                  date = addDays(today, preset.days)
                  month = date
                  void handle.update()
                }),
              ]}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    )
  },
)

/** A day, and the times it starts and ends in native time fields. */
export const CalendarWithTime = clientEntry(
  import.meta.url,
  function CalendarWithTime(handle: Handle<CalendarExampleProps>) {
    let today = handle.props.today ?? todayIn()
    let date: CivilDate | null = inThisMonth(today, 12)
    let from = `${handle.id}-from`
    let to = `${handle.id}-to`

    return () => (
      <div mix={[card({ size: 'sm' }), css({ width: 'fit-content', maxWidth: '100%', marginInline: 'auto' })]}>
        <div mix={card.content()}>
          <Calendar
            today={handle.props.today ?? today}
            value={date}
            mix={[
              css({ padding: 0 }),
              onCalendarChange((event) => {
                date = event.value as CivilDate | null
                void handle.update()
              }),
            ]}
          />
        </div>
        <div mix={[card.footer(), timeFooterStyles]}>
          <div mix={field.group()}>
            <div mix={field()}>
              <label for={from} mix={field.label()}>
                Start Time
              </label>
              <div mix={inputGroup()}>
                <input
                  id={from}
                  type="time"
                  step={1}
                  defaultValue="10:30:00"
                  mix={[inputGroup.control(), timeInputStyles]}
                />
                <div mix={inputGroup.addon()}>
                  <ClockIcon />
                </div>
              </div>
            </div>
            <div mix={field()}>
              <label for={to} mix={field.label()}>
                End Time
              </label>
              <div mix={inputGroup()}>
                <input
                  id={to}
                  type="time"
                  step={1}
                  defaultValue="12:30:00"
                  mix={[inputGroup.control(), timeInputStyles]}
                />
                <div mix={inputGroup.addon()}>
                  <ClockIcon />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  },
)

/** Booked days can't be picked and are struck through. */
export const CalendarBookedDates = clientEntry(
  import.meta.url,
  function CalendarBookedDates(handle: Handle<CalendarExampleProps>) {
    let today = handle.props.today ?? todayIn()
    let date: CivilDate | null = toCivilDate({ year: year(today), month: 1, day: 6 })
    let bookedDates = Array.from({ length: 15 }, (_, index) =>
      addDays(toCivilDate({ year: year(today), month: 1, day: 12 }), index),
    )

    return () => (
      <div mix={[card(), fitCard]}>
        <div mix={[card.content(), flushContent]}>
          <Calendar
            today={handle.props.today ?? today}
            defaultMonth={date ?? undefined}
            value={date}
            disabled={bookedDates}
            modifiers={{ booked: bookedDates }}
            modifierStyles={{ booked }}
            mix={[
              bookedCells,
              onCalendarChange((event) => {
                date = event.value as CivilDate | null
                void handle.update()
              }),
            ]}
          />
        </div>
      </div>
    )
  },
)

const dayNumber = (date: CivilDate) => formatCivilDate(date, 'en-US', { day: 'numeric' })
const price = (date: CivilDate) => ([0, 6].includes(dayOfWeek(date)) ? '$120' : '$100')

/** Larger cells with a price under each day of the month, and month and year dropdowns. */
export const CalendarCustomDays = clientEntry(
  import.meta.url,
  function CalendarCustomDays(handle: Handle<CalendarExampleProps>) {
    let today = handle.props.today ?? todayIn()
    let from = toCivilDate({ year: year(today), month: 12, day: 8 })
    let range: DateRange | null = { from, to: addDays(from, 10) }

    return () => (
      <div mix={[card(), fitCard]}>
        <div mix={[card.content(), flushContent]}>
          <Calendar
            today={handle.props.today ?? today}
            mode="range"
            defaultMonth={from}
            value={range}
            captionLayout="dropdown"
            formatters={{
              monthDropdown: (month, locale) => formatCivilDate(month, locale, { month: 'long' }),
              // The name starts with what the button shows, so speech input finds it by its price too.
              dayLabel: (day, locale) => {
                let date = formatCivilDate(day.date, locale, { dateStyle: 'full' })
                return day.outside ? date : `${dayNumber(day.date)} ${price(day.date)}, ${date}`
              },
            }}
            renderDay={(day) => (
              <>
                {dayNumber(day.date)} {day.outside ? null : <span>{price(day.date)}</span>}
              </>
            )}
            mix={[
              largeCells,
              onCalendarChange((event) => {
                range = event.value as DateRange | null
                void handle.update()
              }),
            ]}
          />
        </div>
      </div>
    )
  },
)

/** A column of week numbers. */
export const CalendarWeekNumbers = clientEntry(
  import.meta.url,
  function CalendarWeekNumbers(handle: Handle<CalendarExampleProps>) {
    let today = handle.props.today ?? todayIn()
    let date: CivilDate | null = toCivilDate({ year: year(today), month: 1, day: 12 })

    return () => (
      <div mix={[card(), fitCard]}>
        <div mix={[card.content(), flushContent]}>
          <Calendar
            today={handle.props.today ?? today}
            defaultMonth={date ?? undefined}
            value={date}
            showWeekNumber
            mix={onCalendarChange((event) => {
              date = event.value as CivilDate | null
              void handle.update()
            })}
          />
        </div>
      </div>
    )
  },
)

const rtlLabels: Record<'ar' | 'he' | 'en', Partial<CalendarLabels>> = {
  ar: {
    previousMonth: 'الشهر السابق',
    nextMonth: 'الشهر التالي',
    month: 'الشهر',
    year: 'السنة',
    weekNumberHeader: 'الأسبوع',
    weekNumber: (week) => `الأسبوع ${week}`,
  },
  he: {
    previousMonth: 'החודש הקודם',
    nextMonth: 'החודש הבא',
    month: 'חודש',
    year: 'שנה',
    weekNumberHeader: 'שבוע',
    weekNumber: (week) => `שבוע ${week}`,
  },
  en: {},
}

/** Right to left, in Arabic or Hebrew, with month and year dropdowns. In English, it reads left to right. */
export const CalendarRtl = clientEntry(
  import.meta.url,
  function CalendarRtl(handle: Handle<CalendarExampleProps & { language?: 'ar' | 'he' | 'en' }>) {
    let today = handle.props.today ?? todayIn()
    let date: CivilDate | null = today
    let locales = { ar: 'ar-SA-u-nu-latn', he: 'he-IL', en: 'en-US' }

    return () => {
      let language = handle.props.language ?? 'ar'
      return (
        <Calendar
          today={handle.props.today ?? today}
          value={date}
          locale={locales[language]}
          labels={rtlLabels[language]}
          dir={language === 'en' ? 'ltr' : 'rtl'}
          captionLayout="dropdown"
          mix={[
            bordered,
            css({ '--cell-size': space(9) }),
            onCalendarChange((event) => {
              date = event.value as CivilDate | null
              void handle.update()
            }),
          ]}
        />
      )
    }
  },
)

/** One day the example controls, with month and year dropdowns. */
export const CalendarSingle = clientEntry(
  import.meta.url,
  function CalendarSingle(handle: Handle<CalendarExampleProps>) {
    let today = handle.props.today ?? todayIn()
    let date: CivilDate | null = inThisMonth(today, 12)

    return () => (
      <div mix={[card(), fitCard]}>
        <div mix={[card.content(), flushContent]}>
          <Calendar
            today={handle.props.today ?? today}
            value={date}
            captionLayout="dropdown"
            mix={onCalendarChange((event) => {
              date = event.value as CivilDate | null
              void handle.update()
            })}
          />
        </div>
      </div>
    )
  },
)

/** Any number of days. */
export const CalendarMultiple = clientEntry(
  import.meta.url,
  function CalendarMultiple(handle: Handle<CalendarExampleProps>) {
    return () => (
      <div mix={[card(), fitCard]}>
        <div mix={[card.content(), flushContent]}>
          <Calendar today={handle.props.today} mode="multiple" />
        </div>
      </div>
    )
  },
)

const spanishLabels: Partial<CalendarLabels> = {
  previousMonth: 'Mes anterior',
  nextMonth: 'Mes siguiente',
  month: 'Mes',
  year: 'Año',
  weekNumberHeader: 'Semana',
  weekNumber: (week) => `Semana ${week}`,
}

/** A range across three months in Spanish, six weeks each. */
export const CalendarRangeMultipleMonths = clientEntry(
  import.meta.url,
  function CalendarRangeMultipleMonths(handle: Handle<CalendarExampleProps>) {
    let today = handle.props.today ?? todayIn()
    let from = toCivilDate({ year: year(today), month: 4, day: 12 })
    let range: DateRange | null = { from, to: addDays(from, 60) }

    return () => (
      <div mix={[card(), fitCard]}>
        <div mix={[card.content(), flushContent]}>
          <Calendar
            today={handle.props.today ?? today}
            mode="range"
            defaultMonth={from}
            value={range}
            numberOfMonths={3}
            locale="es"
            labels={spanishLabels}
            fixedWeeks
            mix={onCalendarChange((event) => {
              range = event.value as DateRange | null
              void handle.update()
            })}
          />
        </div>
      </div>
    )
  },
)

/** A calendar in a card, which it leaves its background to. */
export const CalendarInCard = clientEntry(
  import.meta.url,
  function CalendarInCard(handle: Handle<CalendarExampleProps>) {
    return () => (
      <div mix={[card(), fitCard]}>
        <div mix={[card.content(), flushContent]}>
          <Calendar today={handle.props.today} />
        </div>
      </div>
    )
  },
)

/** A calendar in a popover. The Date Picker recipe builds on it. */
export const CalendarInPopover = clientEntry(
  import.meta.url,
  function CalendarInPopover(handle: Handle<CalendarExampleProps>) {
    return () => (
      <popover.Context>
        <button mix={[button({ variant: 'outline' }), popover.trigger()]}>
          <CalendarIcon data-icon="inline-start" />
          Open calendar
        </button>
        <popover.Portal>
          <div aria-label="Calendar" mix={[popover.content({ align: 'start' }), flushPopover]}>
            <Calendar today={handle.props.today} />
          </div>
        </popover.Portal>
      </popover.Context>
    )
  },
)
