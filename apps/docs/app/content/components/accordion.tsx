import * as examples from '../../../../../registry/examples/accordion-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'accordion',
  keywords: ['faq', 'expand', 'collapse', 'disclosure', 'details', 'sections'],
  usage: `import { on } from 'remix/component'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, accordionChangeType } from '#remixcn/ui/accordion.tsx'

<Accordion id="faq" defaultValue={['due']} mix={on(accordionChangeType, (event) => remember(event.value))}>
  <AccordionItem value="due">
    <AccordionTrigger>When is an invoice due?</AccordionTrigger>
    <AccordionContent>Thirty days after it goes out.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="reminders">
    <AccordionTrigger>Do customers get reminders?</AccordionTrigger>
    <AccordionContent>Three days before the due date.</AccordionContent>
  </AccordionItem>
</Accordion>`,
  usageNotes: () => (
    <P>
      Render it inside a client entry of your app. Give the accordion an <Code>id</Code> that stays the same on the
      server and in the browser, since its triggers and panels point at each other. <Code>multiple</Code> lets several
      items stay open, and <Code>hiddenUntilFound</Code> lets the browser's find in page open a closed one.
    </P>
  ),
  examples: {
    module: examples,
    alignStart: true,
    // Base UI's order, for the demos it shows too.
    order: ['AccordionMultiple', 'AccordionWithDisabled', 'AccordionWithBorders'],
  },
  keyboard: [
    ['Tab, Shift+Tab', 'Move between triggers. Disabled triggers leave the tab order.'],
    ['Enter, Space', 'Open or close the focused item.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Each trigger is a native button in a heading, with <Code>aria-expanded</Code> and <Code>aria-controls</Code>.
        Each panel is a region named by its trigger.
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
      Before the browser runs it, the server HTML shows the items that start open, and the triggers do nothing.
      Hydration keeps that state.
    </P>
  ),
})
