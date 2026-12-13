import * as examples from '../../../../../registry/examples/input-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'input',
  keywords: ['text field', 'textbox', 'email', 'number', 'date', 'file', 'form'],
  usage: `import { input } from '#remixcn/ui/input.tsx'

<input id="email" name="email" type="email" autocomplete="email" required mix={input()} />`,
  usageNotes: () => (
    <P>
      Use <Code>defaultValue</Code> in server-rendered forms: it's what a reset returns to, and hydration keeps what the
      user typed before it. <Code>value</Code> makes the input controlled: Remix puts it back on every change you don't
      render.
    </P>
  ),
  examples: {
    // Base UI's lead and order: its demo, then Basic to RTL, at its 20rem, and its form at 24rem. RemixCN's own examples follow.
    lead: 'InputDemo',
    order: [
      'InputBasic',
      'InputField',
      'InputFieldGroup',
      'InputDisabled',
      'InputInvalid',
      'InputFile',
      'InputInline',
      'InputGrid',
      'InputRequired',
      'InputBadge',
      'InputInputGroup',
      'InputButtonGroup',
      'InputForm',
      'InputRtl',
    ],
    module: examples,
    titles: {
      InputFieldGroup: 'Field Group',
      InputInputGroup: 'Input Group',
      InputButtonGroup: 'Button Group',
      InputRtl: 'RTL',
    },
    widths: {
      ...Object.fromEntries(
        [
          'InputDemo',
          'InputBasic',
          'InputField',
          'InputFieldGroup',
          'InputDisabled',
          'InputInvalid',
          'InputFile',
          'InputInline',
          'InputRequired',
          'InputBadge',
          'InputInputGroup',
          'InputButtonGroup',
          'InputRtl',
        ].map((name) => [name, '20rem']),
      ),
      InputGrid: '24rem',
      InputForm: '24rem',
    },
    props: { InputFieldGroup: { action: '/subscribe' }, InputForm: { action: '/contacts' } },
  },
  keyboard: [['Tab', 'Moves focus to the input. Every other key is the browser’s own.']],
  accessibility: () => (
    <List>
      <li>
        Give it an id and a label's <Code>for</Code>, or an <Code>aria-label</Code> when no visible text names it.
      </li>
      <li>
        Mark an error with <Code>aria-invalid</Code>, which <Code>input()</Code> writes as the string Remix 3 needs, and
        name it in <Code>aria-describedby</Code>.
      </li>
      <li>Its focus ring and border stay visible in forced colors.</li>
    </List>
  ),
  forms: () => (
    <P>
      It's a native input: submission, validation, reset, <Code>form</Code> and <Code>list</Code> suggestions are the
      browser's own.
    </P>
  ),
  withoutJavaScript: () => <P>It needs no script, and hydration keeps a value typed before it.</P>,
})
