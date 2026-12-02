import * as examples from '../../../../../registry/examples/checkbox-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

const people = [
  { id: '1', name: 'Ada Brandt', email: 'ada@example.com', role: 'Admin' },
  { id: '2', name: 'Ben Ortiz', email: 'ben@example.com', role: 'Editor' },
  { id: '3', name: 'Chiara Rossi', email: 'chiara@example.com', role: 'Viewer' },
]

export const page = componentPage({
  name: 'checkbox',
  keywords: ['check', 'tick', 'select all', 'indeterminate', 'mixed', 'boolean'],
  usage: `import { Checkbox } from '#remixcn/ui/checkbox.tsx'

<label>
  <Checkbox name="terms" value="yes" required />
  Accept the terms
</label>`,
  usageNotes: () => (
    <P>
      Checkbox is a native <Code>{'<input type="checkbox">'}</Code>. Put it in a <Code>{'<label>'}</Code>, or point a
      label's <Code>for</Code> at its <Code>id</Code>, and listen to its native <Code>change</Code> event with{' '}
      <Code>on()</Code>.
    </P>
  ),
  examples: {
    // Base UI's order, for the demos it shows too.
    order: ['CheckboxInvalid', 'CheckboxWithDescription', 'CheckboxDisabled', 'CheckboxGroup'],
    module: examples,
    props: { CheckboxSelectAll: { people, selected: ['1', '3'] } },
    titles: { CheckboxSelectAll: 'Select all' },
    descriptions: {
      CheckboxBasic: 'A checkbox with its label.',
      CheckboxWithDescription: 'A label with a description the checkbox points at.',
      CheckboxInvalid: 'An invalid checkbox with its error message, marked by more than color.',
      CheckboxDisabled: 'A disabled checkbox, which the form leaves out.',
      CheckboxWithTitle: 'Checkboxes with a title and a description each, in bordered cards.',
      CheckboxGroup: 'Several checkboxes in a fieldset with its legend.',
    },
  },
  keyboard: [
    ['Tab', 'Moves focus to the checkbox.'],
    ['Space', 'Checks or unchecks it, and clears the mixed state.'],
  ],
  accessibility: () => (
    <List>
      <li>The native input carries the checkbox role, its name from the label, and its checked state.</li>
      <li>
        <Code>indeterminate</Code> sets the input's mixed state, which the browser announces. The form still submits the{' '}
        <Code>checked</Code> value.
      </li>
      <li>
        Mark an invalid box with <Code>aria-invalid="true"</Code> and point <Code>aria-describedby</Code> at its error.
        The red border isn't the only sign.
      </li>
      <li>The box is 16px, smaller than 24px: the label is the larger target.</li>
      <li>In forced colors the system draws its own checkbox, mixed state included.</li>
    </List>
  ),
  forms: () => (
    <P>
      <Code>name</Code>, <Code>value</Code>, <Code>form</Code>, <Code>required</Code>, <Code>disabled</Code>, reset and
      validation are the browser's own. An unchecked box submits nothing, so read a missing name as "off" on the server.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      Everything works before any script runs, apart from the mixed state: HTML has no attribute for it, so the box
      shows its checked value until the browser sets the property.
    </P>
  ),
})
