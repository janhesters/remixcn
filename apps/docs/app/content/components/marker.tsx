import * as examples from '../../../../../registry/examples/marker-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'marker',
  keywords: ['status', 'divider', 'separator', 'note', 'chat', 'thinking', 'shimmer'],
  usage: `import { css } from 'remix/component'
import { shimmer } from '#remixcn/lib/styles.ts'
import { Marker, MarkerContent, MarkerIcon } from '#remixcn/ui/marker.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'

const shimmering = css(shimmer())

<Marker role="status">
  <MarkerIcon>
    <Spinner decorative />
  </MarkerIcon>
  <MarkerContent mix={shimmering}>Checking the logs…</MarkerContent>
</Marker>

<Marker variant="separator">
  <MarkerContent>Today</MarkerContent>
</Marker>`,
  usageNotes: () => (
    <P>
      A marker is a line of status, a note, or a labelled divider in a conversation, such as “Explored 4 files” or
      “Today”. Its variants are <Code>default</Code>, <Code>separator</Code> and <Code>border</Code>. Use{' '}
      <Code>markerVariants()</Code> on a native link or button for a marker that does something.
    </P>
  ),
  examples: {
    module: examples,
    alignStart: ['MarkerLinksAndButtons'],
    // shadcn's demo is w-full max-w-sm, so the steps it opens can't widen it.
    widths: { MarkerLinksAndButtons: '24rem' },
  },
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
      The shimmer turns into plain text with reduced motion and in forced colors, and the text still says the state.
      With <Code>markerVariants()</Code>, a link is underlined and a button drops its native box.
    </P>
  ),
  replaces: [
    ['@base-ui/react', '`markerVariants()` on your own native element, in place of a `render` prop.'],
    ['class-variance-authority', 'The `variant` prop and `markerVariants()`, styled with `css()` rules.'],
  ],
  related: ['message', 'trace', 'spinner'],
})
