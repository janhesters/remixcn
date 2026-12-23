import * as examples from '../../../../../registry/examples/checkbox-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

const people = [
  { id: '1', name: 'Sarah Chen', email: 'sarah.chen@example.com', role: 'Admin' },
  { id: '2', name: 'Marcus Rodriguez', email: 'marcus.rodriguez@example.com', role: 'User' },
  { id: '3', name: 'Priya Patel', email: 'priya.patel@example.com', role: 'User' },
  { id: '4', name: 'David Kim', email: 'david.kim@example.com', role: 'Editor' },
]

export const page = componentPage({
  name: 'checkbox',
  keywords: ['check', 'tick', 'select all', 'indeterminate', 'mixed', 'boolean'],
  usage: `import { checkbox } from '#remixcn/ui/checkbox.tsx'

<label>
  <input type="checkbox" name="terms" mix={checkbox({ uncheckedValue: 'no' })} /> Accept terms
</label>
<input type="checkbox" aria-label="Select all" mix={checkbox({ indeterminate: true })} />`,
  usageNotes: () => (
    <P>
      <Code>checkbox()</Code> goes on the native <Code>{'<input type="checkbox">'}</Code> you render, and draws its
      check and mixed state on the input itself. Put it in a <Code>{'<label>'}</Code>, or point a label's{' '}
      <Code>for</Code> at its <Code>id</Code>, and listen to its native <Code>change</Code> event with <Code>on()</Code>{' '}
      in the same <Code>mix</Code>.
    </P>
  ),
  examples: {
    // Base UI's order, for the demos it shows too: Demo leads, and With title follows them.
    order: [
      'CheckboxInvalid',
      'CheckboxBasic',
      'CheckboxWithDescription',
      'CheckboxDisabled',
      'CheckboxGroup',
      'CheckboxSelectAll',
      'CheckboxRtl',
    ],
    module: examples,
    fill: ['CheckboxSelectAll'],
    props: { CheckboxSelectAll: { people, selected: ['1'] } },
    titles: { CheckboxSelectAll: 'Select all', CheckboxRtl: 'RTL' },
  },
  keyboard: [
    ['Tab', 'Moves focus to the checkbox.'],
    ['Space', 'Checks or unchecks it, and clears the mixed state.'],
  ],
  accessibility: () => (
    <List>
      <li>The native input carries the checkbox role, its name from the label, and its checked state.</li>
      <li>
        The <Code>indeterminate</Code> option sets the input's mixed state, which the browser announces. The form still
        submits the <Code>checked</Code> value.
      </li>
      <li>
        Mark an invalid box with <Code>aria-invalid="true"</Code> and point <Code>aria-describedby</Code> at its error.
        The red border isn't the only sign.
      </li>
      <li>
        The box is 16px, and an invisible area of 38 by 30px around it takes a press or a tap too, also without
        JavaScript. Give rows of boxes that room or a label each.
      </li>
      <li>In forced colors the system draws its own checkbox, mixed state included.</li>
    </List>
  ),
  forms: () => (
    <P>
      <Code>name</Code>, <Code>value</Code>, <Code>form</Code>, <Code>required</Code>, <Code>disabled</Code>, reset and
      validation are the browser's own. An unchecked box submits nothing, so read a missing name as "off" on the server,
      or set <Code>uncheckedValue</Code>: the form then submits that value under the box's name while it's unchecked,
      from its state when the form builds its data. An empty string is a value too, and a disabled or unnamed box still
      submits nothing. A <Code>readOnly</Code> box takes no name: render a hidden input beside it with the name and the
      value it submits.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      Everything works before any script runs, apart from the mixed state, <Code>uncheckedValue</Code> and{' '}
      <Code>readOnly</Code>. HTML has no attribute for the mixed state, so the box shows its checked value until the
      browser sets the property, an unchecked box submits its unchecked value only once the browser runs it, and a
      read-only box stays disabled until then, while the hidden input beside it submits its value.
    </P>
  ),
})
