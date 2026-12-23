import * as examples from '../../../../../registry/examples/kbd-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'kbd',
  keywords: ['keyboard', 'key', 'shortcut', 'hotkey', 'kbd', 'samp'],
  usage: `import { kbd } from '#remixcn/ui/kbd.tsx'

<kbd mix={kbd.group()}>
  <kbd mix={kbd()}>Ctrl</kbd>
  <span>+</span>
  <kbd mix={kbd()}>B</kbd>
</kbd>`,
  usageNotes: () => (
    <P>
      Render the native <Code>{'<kbd>'}</Code> yourself. Put menu items and other output in <Code>{'<samp>'}</Code>{' '}
      inside it.
    </P>
  ),
  examples: {
    fill: ['KbdInControls'],
    module: examples,
    // Base UI's order, for the demos it shows too.
    order: ['KbdCombinations', 'KbdButton', 'KbdTooltip', 'KbdInputGroup', 'KbdRtl'],
  },
  accessibility: () => (
    <List>
      <li>
        A <Code>{'<kbd>'}</Code> takes no <Code>aria-label</Code>. Show a symbol such as ⌘ hidden, with its name in
        visually hidden text and a <Code>title</Code>, as the examples' <Code>Key</Code> component does.
      </li>
      <li>
        Keys keep an outline in forced colors, and their text is 4.5:1 or more in both themes when a reader asks for
        more contrast.
      </li>
    </List>
  ),
  withoutJavaScript: () => <P>Kbd is markup and styles: it needs no script.</P>,
})
