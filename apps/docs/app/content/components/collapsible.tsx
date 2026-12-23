import * as examples from '../../../../../registry/examples/collapsible-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'collapsible',
  keywords: ['expand', 'collapse', 'disclosure', 'show more', 'toggle', 'details', 'find in page'],
  usage: `import { button } from '#remixcn/ui/button.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'

<collapsible.Context id="filters">
  <div mix={onCollapsibleChange((event) => save(event.open))}>
    <button mix={[button({ variant: 'ghost', size: 'sm' }), collapsible.trigger()]}>Filters</button>
    <div mix={collapsible.panel({ hiddenUntilFound: true })}>…</div>
  </div>
</collapsible.Context>`,
  usageNotes: () => (
    <P>
      You render the button and the panel, and <Code>collapsible.Context</Code> holds the state they share. The trigger
      handles clicks, so render them inside a client entry of your app. Give the Context an <Code>id</Code> that stays
      the same on the server and in the browser. A closed panel stays in the page, hidden, and{' '}
      <Code>hiddenUntilFound</Code> lets find in page open it.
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
        The trigger is your native button, with <Code>aria-expanded</Code> and <Code>aria-controls</Code> from{' '}
        <Code>collapsible.trigger()</Code>.
      </li>
      <li>
        The panel opens and closes at once. Give it a transition of its <Code>height</Code> with the motion tokens to
        move it, and it still jumps for reduced motion.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server HTML shows the first state, with a closed panel hidden in the page, so find in page reaches a{' '}
      <Code>hiddenUntilFound</Code> one, and with a stable <Code>id</Code> it stays open once the script runs. The
      trigger is a <Code>type="button"</Code> that does nothing, so it never submits a form.
    </P>
  ),
})
