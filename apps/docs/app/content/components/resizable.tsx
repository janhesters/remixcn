import * as examples from '../../../../../registry/examples/resizable-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'resizable',
  keywords: ['panels', 'split', 'splitter', 'layout', 'drag', 'collapse', 'separator'],
  usage: `import { onResizableLayoutChanged, resizable } from '#remixcn/ui/resizable.tsx'

<resizable.Context direction="horizontal">
  <div mix={[resizable.group(), onResizableLayoutChanged((event) => save(event.layout))]}>
    <nav id="sidebar" mix={resizable.panel({ defaultSize: '25%', minSize: '12rem', collapsible: true })}>
      …
    </nav>
    <div aria-label="Resize the sidebar" mix={resizable.handle({ withHandle: true })} />
    <main id="content" mix={resizable.panel()}>…</main>
  </div>
</resizable.Context>`,
  usageNotes: () => (
    <>
      <P>
        You render each element and mix in its role: <Code>resizable.group()</Code> on the element that holds the
        panels, <Code>resizable.panel()</Code> on each panel and <Code>resizable.handle()</Code> on each line between
        two, all inside <Code>resizable.Context</Code>. Panels and handles are direct children of their group; nest a
        Context and its group inside a panel for a two-way layout. A panel's <Code>id</Code> names it in the layout, and
        one without gets a generated id.
      </P>
      <P>
        A string such as <Code>"25%"</Code> counts percent of the group, a number pixels, and strings may say{' '}
        <Code>px</Code>, <Code>rem</Code>, <Code>em</Code>, <Code>vh</Code> or <Code>vw</Code>. The server renders each
        panel's <Code>defaultSize</Code> in its own unit.
      </P>
      <P>
        Events replace the library's callbacks: <Code>ResizableLayoutChangeEvent</Code> fires before each change and can
        be cancelled, and <Code>ResizableLayoutChangedEvent</Code> fires once it's done. Pass <Code>layout</Code> to the
        Context to own the layout, in place of <Code>setLayout()</Code>, <Code>collapse()</Code> and{' '}
        <Code>expand()</Code>. The Context stores nothing: keep <Code>event.layout</Code> and pass it back as{' '}
        <Code>defaultLayout</Code>.
      </P>
      <P>
        A press works up to 5px beside a line, and 12px on a touch screen. Where the lines of nested groups meet, one
        drag moves both. A double click puts a panel back to its default size.
      </P>
    </>
  ),
  examples: {
    fill: true,
    module: examples,
    descriptions: {
      ResizableHorizontal: 'Two panels side by side, split by a line you drag or move with the arrow keys.',
      ResizableVertical: 'Two panels stacked, split by a line you move up and down.',
      ResizableWithHandle: 'A handle with a grip on its line, `withHandle`.',
      ResizableNested:
        'One panel beside two stacked ones: a vertical group inside a panel of a horizontal one, each line with a grip.',
    },
  },
  keyboard: [
    ['Arrow Left, Arrow Right', 'In a horizontal group, move the line 5% that way, mirrored in right-to-left text.'],
    ['Arrow Up, Arrow Down', 'In a vertical group, move the line 5% that way.'],
    [
      'Home, End',
      'Shrink or grow the panel before the line as far as it goes. At its minimum, Home collapses a collapsible panel.',
    ],
    ['Enter', 'Collapse a collapsible panel next to the line, and restore it again.'],
    ['F6, Shift+F6', 'The next or previous handle of the group.'],
    ['Escape, while dragging', 'Puts the layout back as it was when the drag started.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Once it runs, each handle is a focusable <Code>role="separator"</Code> with <Code>aria-valuenow</Code>,{' '}
        <Code>aria-valuemin</Code>, <Code>aria-valuemax</Code>, and <Code>aria-controls</Code> pointing at the panel
        before it. Name each handle with <Code>aria-label</Code>.
      </li>
      <li>
        Mix your own listeners in before <Code>resizable.handle()</Code> to run first: <Code>preventDefault()</Code> on
        a <Code>pointerdown</Code>, <Code>keydown</Code> or <Code>dblclick</Code> keeps the handle from acting on it.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders the layout in CSS: each panel's default size, or its share of the Context's layout, within its
      minimum and maximum, and the panels fill the group. A collapsible panel below halfway to its minimum renders
      collapsed and out of reach. The handles are static separators: not focusable, and without a resize cursor.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Sizes that can never work fail the panel's render with a <Code>RangeError</Code> that names the panel and the
        prop: a negative size, more than 100%, a minimum above the maximum, or a default outside the bounds.
      </li>
      <li>
        A group, panel or handle outside its <Code>resizable.Context</Code> fails its render with an error that names
        it. Panel ids are element ids, so keep them unique on the page.
      </li>
      <li>
        A panel that joins takes its default size or an equal share, and the others shrink in proportion. When one
        leaves, the others share its space.
      </li>
    </List>
  ),
  replaces: [
    [
      'react-resizable-panels',
      'Resizable’s own Context and role mixins, with layout events and a controlled `layout` in place of the imperative API.',
    ],
  ],
  related: ['sidebar', 'scroll-area', 'separator'],
})
