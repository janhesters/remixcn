// Client entries of the fixture, not examples to copy: a range calendar for
// the form, calendars in other locales and week numberings, a range whose
// events a parent reads, and a calendar that cancels every change.
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import type { CivilDate } from '#remixcn/lib/civil-date.ts'
import { Calendar, onCalendarChange, onCalendarMonthChange } from '#remixcn/ui/calendar.tsx'
import type { DateRange } from '#remixcn/ui/calendar.tsx'

const bordered = css({ border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' })

/** A range the form submits as two values under its name. */
export const FormRange = clientEntry(
  import.meta.url,
  function FormRange(handle: Handle<{ today: CivilDate; name: string; from: CivilDate; to: CivilDate }>) {
    return () => {
      let { today, name, from, to } = handle.props
      return (
        <Calendar
          today={today}
          mode="range"
          name={name}
          defaultValue={{ from, to }}
          role="group"
          aria-label="Stay"
          mix={bordered}
        />
      )
    }
  },
)

/** A calendar in a locale, optionally with week numbers or another week start. */
export const LocaleCalendar = clientEntry(
  import.meta.url,
  function LocaleCalendar(
    handle: Handle<{
      today: CivilDate
      locale: string
      dir?: 'ltr' | 'rtl'
      showWeekNumber?: boolean
      weekStartsOn?: 0 | 1 | 6
    }>,
  ) {
    return () => {
      let { today, locale, dir, showWeekNumber, weekStartsOn } = handle.props
      return (
        <Calendar
          today={today}
          locale={locale}
          dir={dir}
          showWeekNumber={showWeekNumber}
          weekStartsOn={weekStartsOn}
          defaultValue="2026-10-12"
          mix={bordered}
        />
      )
    }
  },
)

/** A range across the Persian new year in English, left to right, with week numbers and form values. */
export const PersianRange = clientEntry(import.meta.url, function PersianRange(handle: Handle<{ today: CivilDate }>) {
  return () => (
    <Calendar
      today={handle.props.today}
      mode="range"
      calendarSystem="persian"
      name="nowruz"
      defaultValue={{ from: '2025-03-19', to: '2025-03-25' }}
      showWeekNumber
      mix={bordered}
    />
  )
})

const statusStyles = css({ margin: 0, minHeight: '1.5em', overflowWrap: 'anywhere' })
// One column that may shrink below the calendar, so the calendar scrolls inside it at 320px.
const stackStyles = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  justifyItems: 'start',
  gap: '0.5rem',
  width: '100%',
  minWidth: 0,
})

/** A range calendar whose events a parent reads as they bubble, shown in a status line. */
export const EventRange = clientEntry(import.meta.url, function EventRange(handle: Handle<{ today: CivilDate }>) {
  let status = 'Nothing picked yet.'
  let month = ''

  return () => (
    <div
      mix={[
        stackStyles,
        onCalendarChange((event) => {
          let range = event.value as DateRange | null
          status = `${event.reason}: ${range?.from ?? 'none'} to ${range?.to ?? 'none'}`
          handle.update()
        }),
        onCalendarMonthChange((event) => {
          month = event.month
          handle.update()
        }),
      ]}
    >
      <Calendar today={handle.props.today} mode="range" aria-label="Trip" mix={bordered} />
      <p role="status" data-status="range" mix={statusStyles}>
        {status}
      </p>
      <p data-status="month" mix={statusStyles}>
        {month ? `Showing ${month}` : 'Showing the first month'}
      </p>
    </div>
  )
})

/** A calendar that cancels every change, so its day and month stay put. */
export const LockedCalendar = clientEntry(
  import.meta.url,
  function LockedCalendar(handle: Handle<{ today: CivilDate }>) {
    let refused = 0

    return () => (
      <div mix={stackStyles}>
        <Calendar
          today={handle.props.today}
          defaultValue="2026-10-12"
          aria-label="Locked"
          mix={[
            bordered,
            onCalendarChange((event) => {
              event.preventDefault()
              refused++
              handle.update()
            }),
            onCalendarMonthChange((event) => {
              event.preventDefault()
              refused++
              handle.update()
            }),
          ]}
        />
        <p role="status" data-status="locked" mix={statusStyles}>
          {refused === 0 ? 'Nothing refused yet.' : `Refused ${refused}`}
        </p>
      </div>
    )
  },
)
