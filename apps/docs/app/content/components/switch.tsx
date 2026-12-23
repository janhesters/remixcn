import * as examples from '../../../../../registry/examples/switch-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'switch',
  keywords: ['toggle', 'on off', 'boolean', 'setting', 'checkbox'],
  usage: `import { switchControl } from '#remixcn/ui/switch.tsx'

<label>
  <input type="checkbox" role="switch" name="reminders" mix={switchControl({ size: 'sm', uncheckedValue: 'off' })} />
  Send reminders
</label>`,
  usageNotes: () => (
    <P>
      <Code>switchControl()</Code> goes on the native checkbox you render with <Code>role="switch"</Code>, and draws it
      as a track with its thumb. <Code>switch</Code> is a reserved word, hence the name. Listen to its native{' '}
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
      <li>
        An invisible area around the track, 54 by 32px, or 46 by 28px for the small size, takes a press or a tap too,
        also without JavaScript.
      </li>
    </List>
  ),
  forms: () => (
    <P>
      It submits like a checkbox: its <Code>value</Code> while on, nothing while off. Read a missing name as "off" on
      the server, or set <Code>uncheckedValue</Code>: the form then submits that value under the switch's name while
      it's off, from its state when the form builds its data. An empty string is a value too, and a disabled or unnamed
      switch still submits nothing. A <Code>readOnly</Code> switch takes no name: render a hidden input beside it with
      the name and the value it submits.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      A switch is a native checkbox: everything works before any script runs, apart from <Code>uncheckedValue</Code>,
      which a switch that is off submits only once the browser runs it, and <Code>readOnly</Code>: a read-only switch
      stays disabled until then, while the hidden input beside it submits its value.
    </P>
  ),
})
