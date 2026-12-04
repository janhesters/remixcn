import * as examples from '../../../../../registry/examples/button-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'button',
  keywords: ['link', 'submit', 'form', 'loading', 'variant', 'icon button'],
  usage: `import { Button, buttonVariants } from '#remixcn/ui/button.tsx'

<Button variant="outline">Archive</Button>
<Button type="submit" name="intent" value="send">Send reminder</Button>
<a href="/invoices" mix={buttonVariants({ variant: 'outline' })}>View invoices</a>`,
  usageNotes: () => (
    <P>
      A button's <Code>type</Code> is <Code>button</Code> unless you say <Code>submit</Code> or <Code>reset</Code>, so
      it never sends a form by accident. Give a link a button's look with <Code>buttonVariants()</Code>: it stays a link
      and works without JavaScript.
    </P>
  ),
  examples: {
    // Base UI's demo leads, then its examples in its order, then RemixCN's own (#242).
    lead: 'ButtonDemo',
    order: [
      'ButtonSize',
      'ButtonDefault',
      'ButtonOutline',
      'ButtonSecondary',
      'ButtonGhost',
      'ButtonDestructive',
      'ButtonLink',
      'ButtonIcon',
      'ButtonWithIcon',
      'ButtonRounded',
      'ButtonSpinner',
      'ButtonInGroup',
      'ButtonLogin',
      'ButtonRtl',
    ],
    module: examples,
    titles: {
      ButtonInGroup: 'Button Group',
      ButtonLogin: 'Login link',
      ButtonRtl: 'Right to left',
    },
    props: { ButtonForm: { action: '/invoices/reminders', draftAction: '/invoices/drafts' } },
  },
  keyboard: [
    ['Tab', 'Moves focus to the button, also to a disabled one with focusableWhenDisabled.'],
    ['Enter, Space', 'Presses the button. Enter follows a link styled with buttonVariants().'],
  ],
  accessibility: () => (
    <List>
      <li>
        Name an icon-only button with <Code>aria-label</Code>, such as "Delete invoice INV-0042". The icons hide
        themselves from assistive technology.
      </li>
      <li>
        While it works, set <Code>disabled</Code> with <Code>focusableWhenDisabled</Code>: focus stays on the button,
        presses do nothing, and a status says when it's done.
      </li>
      <li>Text is 4.5:1 or more in every variant, at rest and on hover, in both themes.</li>
    </List>
  ),
  forms: () => (
    <P>
      Set <Code>type="submit"</Code> with <Code>name</Code> and <Code>value</Code> to tell the server which button sent
      the form. <Code>formAction</Code>, <Code>formMethod</Code> and <Code>formNoValidate</Code> override the form for
      that button, and <Code>type="reset"</Code> restores the defaults.
    </P>
  ),
  withoutJavaScript: () => (
    <P>
      Button is a native element and needs no script: it submits, resets and follows links before any script runs. A{' '}
      <Code>focusableWhenDisabled</Code> button is natively disabled until the browser runs it.
    </P>
  ),
})
