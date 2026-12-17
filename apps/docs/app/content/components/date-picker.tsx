import * as examples from '../../../../../registry/examples/date-picker.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'date-picker',
  keywords: ['date', 'calendar', 'popover', 'range', 'date of birth', 'time', 'recipe', 'form'],
  usage: `// npx shadcn@latest add @remixcn/date-picker installs it in your components directory.
import { DatePickerBasic, DatePickerInput } from '#remixcn/components/date-picker.tsx'

<form method="post">
  <DatePickerInput today={today} locale={locale} name="start" defaultValue="2026-06-01" required />
  <DatePickerBasic today={today} locale={locale} name="due" />
</form>`,
  usageNotes: () => (
    <>
      <P>
        Date Picker is a recipe, not a component: there is no <Code>DatePicker</Code> part. Each picker composes a{' '}
        <A to="docs/components/field/">Field</A>, a <A to="docs/components/popover/">Popover</A> whose trigger looks
        like a Button, and a <A to="docs/components/calendar/">Calendar</A> that holds the form value. Copy the picker
        you need and change it.
      </P>
      <P>
        Each picker is a client entry. Pass <Code>today</Code>, worked out on the server with <Code>todayIn()</Code>,
        and the <Code>locale</Code>, so the server HTML and the browser agree. They show the day in words and submit it
        as <Code>YYYY-MM-DD</Code>.
      </P>
    </>
  ),
  // shadcn's Input example starts on June 1, 2025.
  examples: { module: examples, props: { DatePickerInput: { defaultValue: '2025-06-01' } } },
  keyboard: [
    ['Enter, Space on the trigger', 'Opens the calendar with focus on the picked day, else today.'],
    ['Arrow Down in the text field', 'Opens the calendar on the typed day.'],
    ['Calendar keys', 'Move and pick as on the Calendar page.'],
    ['Escape', 'Closes the calendar, with focus back on the trigger or the field.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The trigger is named by its label and the day it shows, such as “Date, October 30, 2026”. An empty one says
        “Pick a date”.
      </li>
      <li>
        A typed day that doesn't exist gets <Code>aria-invalid="true"</Code> and an error linked by{' '}
        <Code>aria-describedby</Code> once you leave the field. While the text is a real day, the description repeats it
        in words.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      The pickers with a button submit through the calendar's hidden inputs: one value, or two for a range. The text
      field is the form value itself, so the browser submits it, checks <Code>required</Code> and its pattern, and
      resets it, also without JavaScript. <Code>DatePickerTime</Code> submits its time as <Code>{'<name>-time'}</Code>.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      A native <Code>{'<input type="date">'}</Code> shows in place of each trigger, with a label of the same text and
      the same <Code>name</Code>, and <Code>DatePickerRange</Code> shows two, labeled From and To. The browser submits
      and resets them. The text field works as it is, and its pattern catches other formats. Check on the server that a
      range ends after it starts.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        The text field takes <Code>YYYY-MM-DD</Code> only. It refuses <Code>03/04/2026</Code>, which means March 4 in
        the United States and April 3 in most of Europe, and a day that doesn't exist, such as <Code>2026-02-30</Code>.
      </li>
      <li>Days are civil dates, so a browser in UTC+14 or UTC−11 submits the day it shows.</li>
      <li>The date of birth picker allows no day after today and closes once a day is picked.</li>
    </List>
  ),
  replaces: [
    ['date-fns', '`registry/lib/civil-date.ts`, and `Intl` in the user’s locale for the words.'],
    ['lucide-react', 'The icons RemixCN draws itself in `registry/lib/icons.tsx`.'],
  ],
  related: ['calendar', 'popover', 'input-group', 'field'],
})
