import * as examples from '../../../../../registry/examples/marker-example.tsx'
import { Toaster } from '../../../../../registry/ui/sonner.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'marker',
  keywords: ['status', 'divider', 'separator', 'note', 'chat', 'thinking', 'shimmer'],
  usage: `import { css } from 'remix/component'
import { shimmer } from '#remixcn/lib/styles.ts'
import { marker } from '#remixcn/ui/marker.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'

const shimmering = css(shimmer())

<div role="status" mix={marker()}>
  <span mix={marker.icon()}>
    <Spinner decorative />
  </span>
  <span mix={[marker.content(), shimmering]}>Checking the logs…</span>
</div>

<div mix={marker({ variant: 'separator' })}>
  <span mix={marker.content()}>Today</span>
</div>`,
  usageNotes: () => (
    <P>
      Its variants are <Code>default</Code>, <Code>separator</Code> and <Code>border</Code>. On a native link or button,{' '}
      <Code>marker()</Code> keeps the element's role, focus and name.
    </P>
  ),
  examples: { fill: true, module: examples },
  keyboard: [['Tab', 'Reaches a marker that is a link or a button.']],
  accessibility: () => (
    <List>
      <li>
        For a step that runs, such as “Thinking…”, set <Code>role="status"</Code> so each change is announced, and mark
        the spinner <Code>decorative</Code>, since the text says the same.
      </li>
      <li>
        Use the separator variant without a role: its lines are decorative and its text reads as content. Don't add{' '}
        <Code>role="separator"</Code>, which would hide the label.
      </li>
      <li>
        A marker without text needs a name, such as <Code>role="img"</Code> and <Code>aria-label="Synced"</Code>.
      </li>
    </List>
  ),
  withoutJavaScript: () => <P>Marker only renders: it needs no script.</P>,
  edgeCases: () => (
    <P>
      The shimmer turns into plain text with reduced motion and in forced colors, and the text still says the state. On
      a link, <Code>marker()</Code> underlines it; on a button, it drops the native box.
    </P>
  ),
  replaces: [
    ['@base-ui/react', 'The mixins on your own native element, in place of a `render` prop.'],
    ['class-variance-authority', 'The `variant` option, styled with `css()` rules.'],
  ],
  related: ['message', 'trace', 'spinner'],
  extras: () => <Toaster position="top-center" />,
})
