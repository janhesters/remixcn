import * as examples from '../../../../../registry/examples/select-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'select',
  keywords: ['dropdown', 'listbox', 'picker', 'choose', 'option', 'multiple'],
  usage: `import { field } from '#remixcn/ui/field.tsx'
import { onSelectChange, select } from '#remixcn/ui/select.tsx'

<div mix={field()}>
  <label for="fruit" mix={field.label()}>Favorite fruit</label>
  <select.Context name="fruit" defaultValue="banana">
    <button
      id="fruit"
      mix={[select.trigger(), onSelectChange((event) => console.log(event.value))]}
    >
      <span mix={select.value({ placeholder: 'Select a fruit' })} />
    </button>
    <select.Portal>
      <div mix={select.content()}>
        <div mix={select.scrollButton({ direction: 'up' })} />
        <div mix={select.group()}>
          <div mix={select.label()}>Fruits</div>
          <div mix={select.item({ value: 'apple' })}>Apple</div>
          <div mix={select.item({ value: 'banana' })}>Banana</div>
        </div>
        <div mix={select.scrollButton({ direction: 'down' })} />
      </div>
    </select.Portal>
    <select mix={select.hiddenInput()}>
      <select.Options />
    </select>
  </select.Context>
</div>`,
  usageNotes: () => (
    <P>
      You render every element and give it its role with a mixin: <Code>select.trigger()</Code> on a button,{' '}
      <Code>select.value()</Code> on an empty span inside it, <Code>select.content()</Code> on the list, and{' '}
      <Code>select.item()</Code> on each item. <Code>select.Context</Code> holds the value and the open state, and
      renders nothing. Render the native <Code>{'<select>'}</Code> with <Code>select.hiddenInput()</Code> and{' '}
      <Code>{'<select.Options />'}</Code> last: it holds the form value, and is the control until the script runs.{' '}
      <Code>onSelectChange()</Code> on the trigger, or an element around it, hears each proposed value, and{' '}
      <Code>onSelectOpenChange()</Code> on the list each open change; both can cancel it. The behavior runs inside your
      client entry, so put the select in a component you mark with <Code>clientEntry(...)</Code>, as the examples do.
      For a select that never needs a script, use <A to="docs/components/native-select/">Native Select</A>; to type and
      filter, use <A to="docs/components/combobox/">Combobox</A>.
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
      Give <Code>select.Context</Code> a <Code>name</Code>, and the form gets its value from the native select that{' '}
      <Code>select.hiddenInput()</Code> gives that name. A required select without a choice blocks the form, before and
      after the script runs, and the browser's message points at the trigger. A choice dispatches <Code>input</Code> and{' '}
      <Code>change</Code>, so <Code>new FormData(form)</Code> sees it, and a form reset returns the select to its
      default value.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders your native <Code>{'<select>'}</Code> with an option for every item and an optgroup for every
      labelled group, through <Code>{'<select.Options />'}</Code>, and the trigger waits hidden. An item or group that a
      component of yours renders names its option or optgroup with <Code>label</Code>, since the server reads only the
      text it can see. Without JavaScript, and while the script loads, that select is the control: the browser draws its
      list, checks it, submits and resets it. A choice made in it before the script runs becomes the select's value.
      Rendered outside a client entry, a select stays native.
    </P>
  ),
})
