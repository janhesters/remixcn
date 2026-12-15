import * as examples from '../../../../../registry/examples/scroll-area-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'scroll-area',
  keywords: ['scrollbar', 'overflow', 'scroll', 'viewport', 'thumb', 'mixin'],
  usage: `import { css } from 'remix/component'
import { scrollArea } from '#remixcn/ui/scroll-area.tsx'

// Thin system scrollbars, no script:
<div tabIndex={0} role="region" aria-label="Tags" mix={[scrollArea(), css({ height: '18rem' })]}>…</div>

// Thin scrollbars the scroll area draws:
<scrollArea.Context>
  <div mix={[scrollArea(), css({ height: '18rem' })]}>
    <div aria-label="Tags" mix={scrollArea.viewport()}>
      <div mix={scrollArea.content()}>…</div>
    </div>
    <div mix={scrollArea.scrollbar('vertical')}>
      <div mix={scrollArea.thumb()} />
    </div>
  </div>
</scrollArea.Context>`,
  usageNotes: () => (
    <P>
      <Code>scrollArea()</Code> alone makes your element scroll with thin system scrollbars, without a script. For
      shadcn's own scrollbars, wrap the root in <Code>scrollArea.Context</Code>, which holds the state its parts share,
      and render a <Code>scrollArea.viewport()</Code>, a native scroll container, and a{' '}
      <Code>scrollArea.scrollbar()</Code> with its <Code>scrollArea.thumb()</Code> for each axis, as the root's
      children. Inside your client entry, they replace the system's scrollbars for the axes that overflow; an axis
      without one keeps the system's. Add <Code>scrollArea.corner()</Code> where both axes scroll. The root's{' '}
      <Code>data-*</Code> attributes and custom properties, named as Base UI names them, let you style overflow fades.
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
        <Code>aria-label</Code> or <Code>aria-labelledby</Code> on the viewport name it, and it then has{' '}
        <Code>role="region"</Code>. Alone, give <Code>scrollArea()</Code>'s element the role, a name and{' '}
        <Code>tabIndex={'{0}'}</Code>.
      </li>
      <li>
        The scrollbars and the corner are hidden from assistive technology, which scrolls the viewport itself. If an
        axis overflows without its own scrollbar, the system's stay, so the overflow is always reachable. In forced
        colors, the system's scrollbars come back.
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
        Each part joins the nearest <Code>scrollArea.Context</Code>, so nested scroll areas each need their own. A
        viewport, scrollbar, content or thumb outside one is an error. A thumb belongs to the scrollbar that holds it.
      </li>
      <li>
        The scroll area measures the viewport, its direct children and its own text, so a child that grows or joins, or
        text that grows, shows the scrollbar and puts the viewport in the tab order, also without{' '}
        <Code>scrollArea.content()</Code>.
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
