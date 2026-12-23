import * as examples from '../../../../../registry/examples/button-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'button',
  keywords: ['link', 'submit', 'form', 'loading', 'variant', 'icon button'],
  usage: `import { button } from '#remixcn/ui/button.tsx'

<button mix={button({ variant: 'outline', size: 'sm' })}>Archive</button>
<a href="/invoices" mix={button()}>View invoices</a>
<button disabled={saving} mix={button({ focusableWhenDisabled: true })}>Save</button>`,
  usageNotes: () => (
    <P>
      You render the element and <Code>button()</Code> gives it the look, as Remix UI's <Code>button()</Code> does, with
      the look included. On a <Code>{'<button>'}</Code>, <Code>type</Code> is <Code>button</Code> unless you say{' '}
      <Code>submit</Code> or <Code>reset</Code>, so it never sends a form by accident. A link keeps its role and works
      without JavaScript. A button shows the default cursor, as shadcn's does. If you want the pointer, your{' '}
      <Code>@layer app</Code> can say so:{' '}
      <Code>{'button:not(:disabled, [aria-disabled="true"]) { cursor: pointer }'}</Code>.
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
    ['Enter, Space', 'Presses the button. Enter follows a link with button().'],
  ],
  accessibility: () => (
    <List>
      <li>
        Name an icon-only button with <Code>aria-label</Code>, such as "Delete invoice INV-0042". The icons hide
        themselves from assistive technology.
      </li>
      <li>
        While it works, set <Code>disabled</Code> and pass <Code>focusableWhenDisabled: true</Code>: focus stays on the
        button, which says <Code>aria-disabled="true"</Code>, presses do nothing, and a status says when it's done.
      </li>
      <li>
        Colors are shadcn's. For readers who ask for more contrast, text is 4.5:1 or more in every variant, at rest and
        on hover, in both themes.
      </li>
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
      Your element is native and needs no script: it submits, resets and follows links before any script runs. A{' '}
      <Code>focusableWhenDisabled</Code> button is natively disabled until the browser runs it.
    </P>
  ),
})
