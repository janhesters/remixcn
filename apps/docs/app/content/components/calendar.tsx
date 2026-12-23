import * as examples from '../../../../../registry/examples/calendar-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'calendar',
  keywords: [
    'date',
    'day',
    'month',
    'range',
    'picker',
    'civil date',
    'week number',
    'locale',
    'persian',
    'jalali',
    'hijri',
  ],
  usage: `import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import type { CivilDate } from '#remixcn/lib/civil-date.ts'
import { Calendar, onCalendarChange } from '#remixcn/ui/calendar.tsx'

export const DueDate = clientEntry(import.meta.url, function DueDate(handle: Handle<{ today: CivilDate }>) {
  let date: CivilDate | null = null

  return () => (
    <Calendar
      today={handle.props.today}
      locale="en-US"
      name="due"
      value={date}
      mix={onCalendarChange((event) => {
        date = event.value as CivilDate | null
        void handle.update()
      })}
    />
  )
})`,
  usageNotes: () => (
    <>
      <P>
        A day is a <Code>CivilDate</Code>, a <Code>YYYY-MM-DD</Code> string, so no time zone moves a picked day. Work
        out <Code>today</Code> on the server with <Code>todayIn(user.timeZone)</Code> and pass it with the{' '}
        <Code>locale</Code>, so the server HTML and the browser agree. <Code>mode</Code> picks one day, several, or a
        range, and <Code>Intl</Code> writes the labels, weekdays and digits.
      </P>
      <P>
        Calendar stays a component, since it builds its grid from data, and runs inside your client entry. Each picked
        value is a cancelable <Code>CalendarChangeEvent</Code>, and each new month a{' '}
        <Code>CalendarMonthChangeEvent</Code>, which you listen for with <Code>onCalendarChange()</Code> and{' '}
        <Code>onCalendarMonthChange()</Code> in its <Code>mix</Code>. To draw a day outside it, such as a strip of
        upcoming days, give your own button <Code>calendar.day()</Code>. To open it from a field, use the{' '}
        <A to="docs/components/date-picker/">Date Picker</A> recipe.
      </P>
      <P>
        <Code>calendarSystem="persian"</Code> shows the Persian calendar, also called Solar Hijri or Jalali, with its
        own months, years and leap days. Give it <Code>locale="fa-IR"</Code> and <Code>dir="rtl"</Code> for Persian
        text. The value, the events and the form stay Gregorian <Code>YYYY-MM-DD</Code> days, so nothing you store
        changes.
      </P>
    </>
  ),
  examples: {
    module: examples,
    // Base UI's page: its demo leads, then its examples in its order.
    lead: 'CalendarDemo',
    order: [
      'CalendarDemo',
      'CalendarPersian',
      'CalendarBasic',
      'CalendarRange',
      'CalendarCaption',
      'CalendarWithPresets',
      'CalendarWithTime',
      'CalendarBookedDates',
      'CalendarCustomDays',
      'CalendarWeekNumbers',
      'CalendarRtl',
    ],
    titles: { CalendarPersian: 'Persian / Hijri / Jalali calendar', CalendarCaption: 'Month and year selector' },
  },
  keyboard: [
    ['Arrow keys', 'A day or a week, into the next month. In right-to-left text Left moves forward.'],
    ['Home, End', 'The start or end of the week.'],
    ['Page Up, Page Down', 'A month back or on. With Shift, a year.'],
    ['Enter, Space', 'Pick the focused day.'],
    ['Tab', 'One day is in the tab order: the first picked day, else today, else the first available day.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Each month is a grid named by its month. Every day is a gridcell with <Code>aria-selected</Code> and a button
        named by its full date; today has <Code>aria-current="date"</Code>.
      </li>
      <li>Moves skip disabled and hidden days, and stop at the months navigation reaches.</li>
      <li>
        When <Code>renderDay</Code> adds visible text, add it to the name with <Code>formatters.dayLabel</Code>, as the
        Custom days example does.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      With <Code>name</Code>, hidden inputs hold the value: one day, each day of a list, or both ends of a range, and{' '}
      <Code>form</Code> names a form outside it. A form reset proposes <Code>defaultValue</Code> again with a{' '}
      <Code>CalendarChangeEvent</Code> whose <Code>reason</Code> is <Code>'reset'</Code>. A disabled calendar leaves its
      value out.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders the months, today and the picked days, and a form submits the default value. Days can't be
      picked, so the buttons and selects look disabled under <Code>@media (scripting: none)</Code>. For a form that must
      work without JavaScript, use the Date Picker, which shows native date fields there.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Typed and parsed days are <Code>YYYY-MM-DD</Code> only. A numeric date such as <Code>03/04/2026</Code> means
        different days in different countries, so <Code>parseCivilDate</Code> refuses it.
      </li>
      <li>
        A browser in UTC+14 or UTC−11 keeps today and every picked day. Without <Code>today</Code>, the server and the
        browser each read their own clock and can disagree around midnight.
      </li>
      <li>
        Where a month doesn't fit, such as at 320px with text at 200%, the calendar scrolls sideways inside itself and
        the page doesn't.
      </li>
    </List>
  ),
  replaces: [
    ['react-day-picker', 'Calendar’s own grid, keys and range rules, which follow DayPicker 9’s `addToRange`.'],
    ['date-fns', '`registry/lib/civil-date.ts`: integer arithmetic on `YYYY-MM-DD` days, and `Intl` for the text.'],
  ],
  related: ['date-picker', 'popover', 'field'],
})
