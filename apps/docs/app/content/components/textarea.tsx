import * as examples from '../../../../../registry/examples/textarea-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'textarea',
  keywords: ['multiline', 'text', 'message', 'note', 'form'],
  usage: `import { Textarea } from '#remixcn/ui/textarea.tsx'

<Textarea id="note" name="note" maxLength={500} defaultValue="Thanks for your order." />`,
  usageNotes: () => (
    <P>
      It grows with its text where the browser supports it. Start a <Code>defaultValue</Code> with text, not a line
      break: the HTML parser drops a newline that starts a textarea.
    </P>
  ),
  examples: {
    // Base UI's order, for the demos it shows too.
    order: ['TextareaWithDescription', 'TextareaDisabled', 'TextareaInvalid'],
    module: examples,
  },
  accessibility: () => (
    <List>
      <li>
        Name it with a label, mark an error with <Code>aria-invalid</Code>, and name the error in{' '}
        <Code>aria-describedby</Code>.
      </li>
      <li>Its border and focus ring stay visible in forced colors.</li>
    </List>
  ),
  forms: () => <P>It submits, validates and resets natively, and hydration keeps text typed before it.</P>,
  withoutJavaScript: () => <P>Textarea needs no script.</P>,
})
