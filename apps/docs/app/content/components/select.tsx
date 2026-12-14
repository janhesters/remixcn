import * as examples from '../../../../../registry/examples/select-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'select',
  keywords: ['dropdown', 'listbox', 'picker', 'choose', 'option', 'multiple'],
  usage: `import { field } from '#remixcn/ui/field.tsx'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '#remixcn/ui/select.tsx'

<div mix={field()}>
  <label for="fruit" mix={field.label()}>Favorite fruit</label>
  <Select name="fruit" defaultValue="banana">
    <SelectTrigger id="fruit">
      <SelectValue placeholder="Select a fruit" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Fruits</SelectLabel>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>`,
  usageNotes: () => (
    <P>
      The parts run in the browser inside your client entry: they take your functions and mixins, which can't cross from
      the server into an entry. Put the select in a component you mark with <Code>clientEntry(...)</Code>, as the
      examples do. For a select that never needs a script, use <A to="docs/components/native-select/">Native Select</A>;
      to type and filter, use <A to="docs/components/combobox/">Combobox</A>.
    </P>
  ),
  examples: {
    // Base UI's order, for the demos it shows too.
    order: ['SelectItemAligned', 'SelectWithGroups', 'SelectLargeList', 'SelectDisabled', 'SelectInvalid', 'SelectRtl'],
    fill: ['SelectInline'],
    // As wide as the docs' examples, which fill their preview up to a maximum width.
    widths: {
      SelectBasic: '12rem',
      SelectWithGroups: '12rem',
      SelectLargeList: '16rem',
      SelectDisabled: '12rem',
      SelectInvalid: '12rem',
      SelectRtl: '8rem',
    },
    module: examples,
  },
  keyboard: [
    ['Arrow Down, Arrow Up, Enter, Space', 'Open the list with the chosen item highlighted, or the first.'],
    ['Home, End', 'Open the list, or move, to the first or last item.'],
    ['Letters', 'Choose, or in the open list highlight, the next item that starts with them, as a native select does.'],
    ['Enter, Space', 'Choose the highlighted item. In a multiple select they toggle it, and the list stays open.'],
    ['Alt+Arrow Up', 'Chooses the highlighted item and closes the list.'],
    ['Escape', 'Closes the list without choosing.'],
    ['Tab, Shift+Tab', 'Close the list without choosing and move on.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Focus stays on the trigger, a select-only combobox, and <Code>aria-activedescendant</Code> points at the
        highlighted item, as the WAI-ARIA Authoring Practices describe.
      </li>
      <li>
        The trigger's <Code>id</Code>, <Code>aria-label</Code>, <Code>aria-describedby</Code> and{' '}
        <Code>aria-invalid</Code> go to whichever control shows, so a <Code>{'<label for>'}</Code> names the native
        select before the script runs and the trigger after. Use <Code>for</Code> and an id, or <Code>aria-label</Code>,
        not a label around the select.
      </li>
      <li>Disabled items and the items of a disabled group are skipped.</li>
    </List>
  ),
  forms: () => (
    <P>
      Give <Code>Select</Code> a <Code>name</Code>, and the form gets its value from a native select that keeps that
      name. A required select without a choice blocks the form, before and after the script runs, and the browser's
      message points at the trigger. A choice dispatches <Code>input</Code> and <Code>change</Code>, so{' '}
      <Code>new FormData(form)</Code> sees it, and a form reset returns the select to its default value.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders a native <Code>{'<select>'}</Code> after your parts, with an option for every item and an
      optgroup for every labelled group, and the trigger waits hidden. Without JavaScript, and while the script loads,
      that select is the control: the browser draws its list, checks it, submits and resets it. A choice made in it
      before the script runs becomes the select's value. Rendered outside a client entry, a select stays native.
    </P>
  ),
})
