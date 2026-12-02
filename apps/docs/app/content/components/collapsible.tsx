import * as examples from '../../../../../registry/examples/collapsible-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'collapsible',
  keywords: ['expand', 'collapse', 'disclosure', 'show more', 'toggle', 'details'],
  usage: `import { on } from 'remix/component'
import { buttonVariants } from '#remixcn/ui/button.tsx'
import { Collapsible, CollapsibleContent, CollapsibleTrigger, collapsibleChangeType } from '#remixcn/ui/collapsible.tsx'

<Collapsible id="filters" mix={on(collapsibleChangeType, (event) => save(event.open))}>
  <CollapsibleTrigger mix={buttonVariants({ variant: 'ghost', size: 'sm' })}>Filters</CollapsibleTrigger>
  <CollapsibleContent>…</CollapsibleContent>
</Collapsible>`,
  usageNotes: () => (
    <P>
      The trigger handles clicks, so render Collapsible inside a client entry of your app. Give it an <Code>id</Code>{' '}
      that stays the same on the server and in the browser. <Code>keepMounted</Code> keeps a closed panel in the
      document, and <Code>hiddenUntilFound</Code> lets find in page open it.
    </P>
  ),
  examples: { module: examples, alignStart: true },
  keyboard: [
    ['Tab', 'Moves focus to the trigger.'],
    ['Enter, Space', 'Opens or closes the panel.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The trigger is a native button with <Code>aria-expanded</Code> and <Code>aria-controls</Code>.
      </li>
      <li>The panel moves with the motion tokens, so it jumps for reduced motion.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      Before the browser runs it, the server HTML shows the first state: an open panel is there, a closed one isn't, or
      is hidden. The trigger is a <Code>type="button"</Code> that does nothing, so it never submits a form.
    </P>
  ),
})
