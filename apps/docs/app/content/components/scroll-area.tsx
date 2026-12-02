import * as examples from '../../../../../registry/examples/scroll-area-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'scroll-area',
  keywords: ['scrollbar', 'overflow', 'scroll', 'viewport', 'thumb'],
  usage: `import { css } from 'remix/component'
import { ScrollArea, ScrollBar } from '#remixcn/ui/scroll-area.tsx'

<ScrollArea aria-label="Photos" mix={css({ width: '24rem' })}>
  <div mix={css({ display: 'flex', gap: '1rem' })}>…</div>
  <ScrollBar orientation="horizontal" />
</ScrollArea>`,
  usageNotes: () => (
    <P>
      The content sits in a native <Code>overflow: auto</Code> viewport, so the browser keeps scrolling it. In the
      browser, inside your client entry, the scroll area draws a thin scrollbar for each axis that overflows and hides
      the native ones. It draws a vertical <Code>ScrollBar</Code> by itself; add{' '}
      <Code>{'<ScrollBar orientation="horizontal" />'}</Code> for the other axis. The root's <Code>data-*</Code>{' '}
      attributes and custom properties, named as Base UI names them, let you style overflow fades.
    </P>
  ),
  examples: {
    fill: true,
    module: examples,
    descriptions: {
      ScrollAreaVertical: 'A list of tags taller than its area, with the vertical scrollbar.',
      ScrollAreaHorizontal: 'A row of artworks wider than its area, with a horizontal scrollbar.',
    },
  },
  keyboard: [
    ['Tab', 'A viewport that scrolls is in the tab order; one with nothing to scroll leaves it.'],
    ['Arrow keys, Page Up, Page Down, Home, End, Space', 'Scroll the focused viewport, natively.'],
  ],
  accessibility: () => (
    <List>
      <li>
        <Code>aria-label</Code> or <Code>aria-labelledby</Code> on <Code>ScrollArea</Code> name the viewport, which then
        has <Code>role="region"</Code>.
      </li>
      <li>
        If an axis overflows and has no <Code>ScrollBar</Code>, the native scrollbars stay, so the overflow is always
        reachable. In forced colors, the native scrollbars come back.
      </li>
      <li>Scroll chaining stays on: at an edge, the wheel and touch scroll the page.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>The content scrolls with the system's scrollbars. The keyboard, the wheel, touch and focus all work.</P>
  ),
  edgeCases: () => (
    <List>
      <li>
        A <Code>ScrollBar</Code> anywhere but inside a <Code>ScrollArea</Code> fails the render. Its children are drawn
        beside the viewport, not inside it.
      </li>
      <li>
        The state attributes, such as <Code>data-scrolling</Code> and <Code>--scroll-area-overflow-y-end</Code>, are
        written on scroll, outside renders, so scrolling stays cheap.
      </li>
    </List>
  ),
  replaces: [
    [
      '@base-ui/react',
      'A native overflow viewport with thin scrollbars the browser part draws, and Base UI’s data attributes and custom properties.',
    ],
  ],
  related: ['resizable', 'message-scroller', 'table'],
})
