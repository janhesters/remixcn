import * as examples from '../../../../../registry/examples/radio-group-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'radio-group',
  keywords: ['radio', 'option', 'choice', 'single choice', 'radiogroup'],
  usage: `import { RadioGroup, RadioGroupItem } from '#remixcn/ui/radio-group.tsx'

<RadioGroup name="plan" defaultValue="monthly" aria-label="Billing plan">
  <label><RadioGroupItem value="monthly" /> Monthly</label>
  <label><RadioGroupItem value="yearly" /> Yearly</label>
</RadioGroup>`,
  usageNotes: () => (
    <P>
      The group hands <Code>name</Code>, <Code>value</Code>, <Code>defaultValue</Code>, <Code>disabled</Code>,{' '}
      <Code>required</Code> and <Code>form</Code> to every radio. Without a <Code>name</Code>, the radios share a
      generated one. Listen to the native <Code>change</Code> event, which bubbles to the group.
    </P>
  ),
  examples: {
    // Base UI's order, for the demos it shows too.
    order: [
      'RadioGroupWithDescriptions',
      'RadioGroupGrid',
      'RadioGroupWithFieldset',
      'RadioGroupDisabled',
      'RadioGroupInvalid',
    ],

    fill: ['RadioGroupGrid'],
    module: examples,
    props: { RadioGroupControlled: { initialValue: 'monthly' } },
    descriptions: {
      RadioGroupBasic: 'Three radios with their labels, one checked from the start.',
      RadioGroupWithDescriptions: 'Radios with a description each, which the radio points at.',
      RadioGroupWithFieldset: 'A group in a fieldset, whose legend names it.',
      RadioGroupGrid: 'Radios in a grid of cards: the whole card is the label.',
      RadioGroupDisabled: 'A disabled group, with a description that says why.',
      RadioGroupInvalid: 'An invalid group with its error message.',
      RadioGroupControlled: 'A group its owner controls, which shows the current value.',
    },
  },
  keyboard: [
    ['Tab', 'Moves focus into the group, to the checked radio, and out again.'],
    ['Arrow keys', 'Move to the next or previous radio and check it. The browser decides whether they wrap.'],
    ['Space', 'Checks the focused radio.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The group has the <Code>radiogroup</Code> role and <Code>aria-required</Code> when required. Name it with{' '}
        <Code>aria-label</Code>, or with a fieldset's legend.
      </li>
      <li>The radios are native, so the keys and the arrow direction in right-to-left text are the browser's own.</li>
      <li>In forced colors the system draws its own radios.</li>
    </List>
  ),
  forms: () => (
    <P>
      The checked radio submits its value under the group's name, and a reset restores <Code>defaultValue</Code>. A
      controlled group (<Code>value</Code>) checks the radio of its value again after each change, so its owner decides.
    </P>
  ),
  withoutJavaScript: () => <P>Radio Group is native radios: everything works before any script runs.</P>,
})
