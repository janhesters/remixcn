import * as examples from '../../../../../registry/examples/alert-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'alert',
  keywords: ['callout', 'notice', 'banner', 'message', 'status', 'live region', 'destructive'],
  usage: `import { alert } from '#remixcn/ui/alert.tsx'
import { button } from '#remixcn/ui/button.tsx'

<div role="alert" mix={alert({ variant: 'destructive' })}>
  <h5 mix={alert.title()}>Payment failed</h5>
  <p mix={alert.description()}>The card ending in 4242 was declined.</p>
  <div mix={alert.action()}>
    <button mix={button({ variant: 'destructive', size: 'xs' })}>Retry</button>
  </div>
</div>`,
  usageNotes: () => (
    <P>
      <Code>alert()</Code> and its roles style the elements you render, so you pick the title's heading and the live
      role. Put an icon first, such as one from <Code>icons.tsx</Code>, which{' '}
      <Code>npx shadcn@latest add @remixcn/icons</Code> installs: it takes a column of its own and the alert's color.
      Change the colors with a <Code>css()</Code> in <Code>mix</Code> after <Code>alert()</Code>, or set{' '}
      <Code>--card</Code>, <Code>--card-foreground</Code> and <Code>--destructive</Code> on an ancestor.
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
        <Code>alert()</Code> sets no live role. Write <Code>role="alert"</Code> for a message that must interrupt,{' '}
        <Code>role="status"</Code> for one that can wait, and none for a static callout.
      </li>
      <li>
        For a message that appears later, render the live element before the change and change its text. A live region
        that appears together with its text may not be announced. The Live status example shows it.
      </li>
      <li>
        Pick a title element that fits the page's outline, such as an <Code>h2</Code>, or a <Code>div</Code> to keep it
        out. Icons hide themselves, so the text carries the meaning. Text is 4.5:1 or more in both themes when a reader
        asks for more contrast.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Alert is markup and styles: it shows the same before any script runs. Only the Live status example changes its
      text in the browser.
    </P>
  ),
})
