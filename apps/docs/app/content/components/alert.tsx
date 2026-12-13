import * as examples from '../../../../../registry/examples/alert-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'alert',
  keywords: ['callout', 'notice', 'banner', 'message', 'status', 'live region', 'destructive'],
  usage: `import { Alert, AlertAction, AlertDescription, AlertTitle } from '#remixcn/ui/alert.tsx'
import { button } from '#remixcn/ui/button.tsx'

<Alert variant="destructive">
  <AlertTitle>Payment failed</AlertTitle>
  <AlertDescription>The card ending in 4242 was declined.</AlertDescription>
  <AlertAction>
    <button mix={button({ variant: 'destructive', size: 'xs' })}>Retry</button>
  </AlertAction>
</Alert>`,
  usageNotes: () => (
    <P>
      Put an icon first, such as one from <Code>icons.tsx</Code>, which{' '}
      <Code>npx shadcn@latest add @remixcn/icons</Code> installs: it takes a column of its own and the alert's color.
      Change the colors with a <Code>css()</Code> in <Code>mix</Code>, or set <Code>--card</Code>,{' '}
      <Code>--card-foreground</Code> and <Code>--destructive</Code> on an ancestor.
    </P>
  ),
  // shadcn's alerts are 28rem wide (max-w-md), and its examples lead, in its order (#235).
  examples: {
    module: examples,
    widths: Object.fromEntries(
      [
        'AlertDemo',
        'AlertBasic',
        'AlertDestructive',
        'AlertWithActions',
        'AlertCustomColors',
        'AlertRtl',
        'AlertWithIcons',
        'AlertLiveStatus',
      ].map((name) => [name, '28rem']),
    ),
  },
  accessibility: () => (
    <List>
      <li>
        A default alert has no live role, and a destructive one has <Code>role="alert"</Code>. <Code>live</Code> picks{' '}
        <Code>status</Code>, <Code>alert</Code> or none.
      </li>
      <li>
        For a message that appears later, render the alert with <Code>live="polite"</Code> before the change and change
        its text. A live region that appears together with its text may not be announced. The Live status example shows
        it.
      </li>
      <li>Icons hide themselves, so the text carries the meaning. Text is 4.5:1 or more in both themes.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Alert is markup and styles: it shows the same before any script runs. Only the Live status example changes its
      text in the browser.
    </P>
  ),
})
