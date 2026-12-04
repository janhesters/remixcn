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
    // Base UI's order, for the demos it shows too: Basic leads, and With label and Controlled follow them.
    order: ['SwitchWithDescription', 'SwitchChoiceCard', 'SwitchDisabled', 'SwitchInvalid', 'SwitchSizes', 'SwitchRtl'],
    module: examples,
    props: { SwitchControlled: { initiallyOn: true } },
    titles: { SwitchRtl: 'RTL' },
    descriptions: { SwitchControlled: 'A switch its owner controls, which shows the current state.' },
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
      the server, or set <Code>uncheckedValue</Code>: the form then submits that value under the switch's name while
      it's off, from its state when the form builds its data. An empty string is a value too, and a disabled or unnamed
      switch still submits nothing.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      Switch is a native checkbox: everything works before any script runs, apart from <Code>uncheckedValue</Code>,
      which a switch that is off submits only once the browser runs it, unless it's read-only.
    </P>
  ),
})
