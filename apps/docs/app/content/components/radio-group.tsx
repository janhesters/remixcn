import * as examples from '../../../../../registry/examples/radio-group-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'radio-group',
  keywords: ['radio', 'option', 'choice', 'single choice', 'radiogroup', 'radioGroup', 'mixin'],
  usage: `import { radio, radioGroup } from '#remixcn/ui/radio-group.tsx'

<div role="radiogroup" aria-label="Billing plan" mix={radioGroup()}>
  <label><input type="radio" name="plan" value="monthly" defaultChecked mix={radio()} /> Monthly</label>
  <label><input type="radio" name="plan" value="yearly" mix={radio()} /> Yearly</label>
</div>`,
  usageNotes: () => (
    <P>
      You render the native radios and give them one <Code>name</Code>, so the browser groups them. Put{' '}
      <Code>radio()</Code> on each <Code>{'<input type="radio">'}</Code> and <Code>radioGroup()</Code> on the element
      around them, a <Code>{'<div role="radiogroup">'}</Code> or a <Code>{'<fieldset>'}</Code> with a legend.{' '}
      <Code>defaultChecked</Code>, <Code>disabled</Code>, <Code>required</Code> and <Code>form</Code> stay on the
      radios. Listen to the native <Code>change</Code> event, which bubbles to the group.
    </P>
  ),
  examples: {
    // Base UI's order, for the demos it shows too: Basic leads, and Grid and Controlled follow them.
    order: [
      'RadioGroupWithDescriptions',
      'RadioGroupChoiceCard',
      'RadioGroupWithFieldset',
      'RadioGroupDisabled',
      'RadioGroupInvalid',
      'RadioGroupRtl',
    ],
    fill: ['RadioGroupGrid'],
    module: examples,
    props: { RadioGroupControlled: { initialValue: 'monthly' } },
    titles: { RadioGroupRtl: 'RTL' },
    descriptions: { RadioGroupControlled: 'A group its owner controls, which shows the current value.' },
  },
  keyboard: [
    ['Tab', 'Moves focus into the group, to the checked radio, and out again.'],
    ['Arrow keys', 'Move to the next or previous radio and check it. The browser decides whether they wrap.'],
    ['Space', 'Checks the focused radio.'],
  ],
  accessibility: () => (
    <List>
      <li>
        <Code>radioGroup()</Code> gives the element the <Code>radiogroup</Code> role when it has none. Name it with{' '}
        <Code>aria-label</Code>, or with a fieldset's legend, and add <Code>aria-required="true"</Code> beside{' '}
        <Code>required</Code> radios.
      </li>
      <li>The radios are native, so the keys and the arrow direction in right-to-left text are the browser's own.</li>
      <li>
        <Code>radio()</Code> draws the radio itself with <Code>appearance: none</Code>. In forced colors its ring and
        dot are drawn in the system's text color, so a checked radio still shows.
      </li>
      <li>
        An invisible area around each 16px radio takes a press or a tap too, also without JavaScript. Two radios share
        the gap between them, so a press there selects the nearer one. Lay radios without visible labels side by side
        with <Code>pressGap('inline', gap)</Code> from <Code>styles.ts</Code>, so they share that gap too.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      The checked radio submits its value under its name, and a reset restores <Code>defaultChecked</Code>. For a group
      its owner controls, write <Code>checked</Code> on each radio and pass the same value to{' '}
      <Code>{'radioGroup({ value })'}</Code>: it checks the radio of that value again after each change, so the owner
      decides. <Code>{'radioGroup({ readOnly: true })'}</Code>, with <Code>{'radio({ readOnly: true })'}</Code> on each
      radio, keeps the selection and still submits it.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      The radios are native: selecting, the arrow keys, Tab, submitting and resetting work before any script runs. A
      controlled group needs its client entry's script. In a read-only group, <Code>{'radio({ readOnly: true })'}</Code>{' '}
      keeps each radio that isn't checked disabled until the script runs, so the checked radio holds the Tab stop and
      submits the value, and nothing can change it. When the checked radio is itself disabled, render the other options
      as <Code>{'<button type="button" role="radio" aria-checked="false">'}</Code> with their labels and{' '}
      <Code>radio()</Code>: Tab still reaches each one by its name, and none can change the selection.
    </P>
  ),
})
