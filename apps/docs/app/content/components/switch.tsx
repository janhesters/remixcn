import * as examples from '../../../../../registry/examples/switch-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'switch',
  keywords: ['toggle', 'on off', 'boolean', 'setting', 'checkbox'],
  usage: `import { Switch } from '#remixcn/ui/switch.tsx'

<label>
  <Switch name="reminders" defaultChecked />
  Send reminders
</label>`,
  usageNotes: () => (
    <P>
      Switch is a native checkbox with <Code>role="switch"</Code>, drawn as a track. Listen to its native{' '}
      <Code>change</Code> event, as on a checkbox.
    </P>
  ),
  examples: {
    module: examples,
    props: { SwitchControlled: { initiallyOn: true } },
    descriptions: {
      SwitchBasic: 'A switch with its label.',
      SwitchWithDescription: 'A switch in a card with a title and a description it points at.',
      SwitchWithLabel: 'A switch that starts on, named by its label.',
      SwitchDisabled: 'A disabled switch, which the form leaves out.',
      SwitchSizes: 'The small and the default size.',
      SwitchControlled: 'A switch its owner controls, which shows the current state.',
    },
  },
  keyboard: [
    ['Tab', 'Moves focus to the switch.'],
    ['Space', 'Turns it on or off.'],
  ],
  accessibility: () => (
    <List>
      <li>The input carries the switch role, its name from the label, and its on or off state.</li>
      <li>The thumb's position shows the state too, mirrored in right-to-left text, also in forced colors.</li>
    </List>
  ),
  forms: () => (
    <P>
      It submits like a checkbox: its <Code>value</Code> while on, nothing while off. Read a missing name as "off" on
      the server.
    </P>
  ),
  withoutJavaScript: () => <P>Switch is a native checkbox: everything works before any script runs.</P>,
})
