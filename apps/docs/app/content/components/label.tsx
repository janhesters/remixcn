import * as examples from '../../../../../registry/examples/label-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'label',
  keywords: ['form', 'name', 'caption', 'for'],
  usage: `import { label } from '#remixcn/ui/label.tsx'

<label for="username" mix={label()}>Username</label>
<input id="username" name="username" />`,
  usageNotes: () => (
    <P>
      Point <Code>for</Code> at the control's id, or put the control inside the label. Inside a field, use{' '}
      <Code>field.label()</Code>, which adds the field's layout to <Code>label()</Code>.
    </P>
  ),
  examples: {
    module: examples,
    // Base UI's order, for the demos it shows too: With checkbox leads, and the others follow them.
    order: ['LabelInField', 'LabelRtl'],
    titles: { LabelInField: 'Label in Field', LabelRtl: 'RTL' },
  },
  accessibility: () => (
    <List>
      <li>The label's text names its control, and a click on it focuses or toggles the control.</li>
      <li>It dims with a disabled control.</li>
    </List>
  ),
  withoutJavaScript: () => <P>It needs no script.</P>,
})
