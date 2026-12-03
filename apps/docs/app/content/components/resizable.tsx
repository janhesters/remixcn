import * as examples from '../../../../../registry/examples/resizable-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'resizable',
  keywords: ['panels', 'split', 'splitter', 'layout', 'drag', 'collapse', 'separator'],
  usage: `import { on } from 'remix/component'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  resizableLayoutChangedType,
} from '#remixcn/ui/resizable.tsx'

<ResizablePanelGroup
  orientation="horizontal"
  mix={on(resizableLayoutChangedType, (event) => save(event.layout))}
>
  <ResizablePanel id="sidebar" defaultSize="25%" minSize="12rem" collapsible>
    …
  </ResizablePanel>
  <ResizableHandle withHandle aria-label="Resize the sidebar" />
  <ResizablePanel id="content">…</ResizablePanel>
</ResizablePanelGroup>`,
  usageNotes: () => (
    <>
      <P>
        Panels and handles are direct children of their group; nest a group inside a panel for a two-way layout. A
        string such as <Code>"25%"</Code> counts percent of the group, a number pixels, and strings may say{' '}
        <Code>px</Code>, <Code>rem</Code>, <Code>em</Code>, <Code>vh</Code> or <Code>vw</Code>. Give{' '}
        <Code>defaultSize</Code> in percent, which the server renders exactly.
      </P>
      <P>
        Events replace the library's callbacks: <Code>ResizableLayoutChangeEvent</Code> fires before each change and can
        be cancelled, and <Code>ResizableLayoutChangedEvent</Code> fires once it's done. Pass <Code>layout</Code> to own
        the layout, in place of <Code>setLayout()</Code>, <Code>collapse()</Code> and <Code>expand()</Code>. The group
        stores nothing: keep <Code>event.layout</Code> and pass it back as <Code>defaultLayout</Code>.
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
        Your <Code>mix</Code> on a handle runs first: <Code>preventDefault()</Code> on a <Code>pointerdown</Code>,{' '}
        <Code>keydown</Code> or <Code>dblclick</Code> keeps the handle from acting on it.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders the layout from the panels' percentages. The handles are static separators: not focusable, and
      without a resize cursor. Sizes in other units resolve once the browser has measured the group.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Sizes that can never work fail the render with a <Code>RangeError</Code> that names the panel and the prop: a
        negative size, more than 100%, a minimum above the maximum, or a default outside the bounds.
      </li>
      <li>
        A panel or handle outside its group fails the render with an error that names it. Panel ids are element ids, so
        keep them unique on the page.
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
      'Resizable’s own panels and keys, with layout events and a controlled `layout` in place of the imperative API.',
    ],
  ],
  related: ['sidebar', 'scroll-area', 'separator'],
})
