import * as examples from '../../../../../registry/examples/accordion-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'accordion',
  keywords: ['faq', 'expand', 'collapse', 'disclosure', 'details', 'sections'],
  usage: `import { accordion, onAccordionChange } from '#remixcn/ui/accordion.tsx'

<accordion.Context id="faq" defaultValue={['due']}>
  <div mix={[accordion.root(), onAccordionChange((event) => save(event.value))]}>
    <h3><button mix={accordion.trigger({ value: 'due' })}>When is an invoice due?</button></h3>
    <div mix={accordion.panel({ value: 'due' })}>Thirty days after it goes out.</div>
  </div>
</accordion.Context>`,
  usageNotes: () => (
    <P>
      You render the headings, buttons and panels inside a client entry, and <Code>accordion.Context</Code>, with a
      stable <Code>id</Code>, holds which items are open. Without a <Code>value</Code>, the trigger and panel style a
      native <Code>{'<details name>'}</Code>, which opens one at a time without JavaScript.
    </P>
  ),
  // shadcn's examples lead, in its order, and RemixCN's own follow (#235).
  examples: { module: examples, alignStart: true },
  keyboard: [
    ['Tab, Shift+Tab', 'Move between triggers. They reach a disabled one, which stays as it is.'],
    ['Enter, Space', 'Open or close the focused item.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Each trigger is your native button in the heading level you choose, with <Code>aria-expanded</Code> and{' '}
        <Code>aria-controls</Code>. Each panel is a region named by its trigger.
      </li>
      <li>
        The arrow keys don't move between triggers: the WAI-ARIA Authoring Practices dropped them from accordions, and
        so did Base UI.
      </li>
      <li>Panels open and close with the motion tokens, so they jump for reduced motion.</li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server HTML shows the items that start open, with closed panels hidden in the page, and the triggers do
      nothing. Native <Code>{'<details>'}</Code> items that share a <Code>name</Code> open and close one at a time.
    </P>
  ),
})
