import * as examples from '../../../../../registry/examples/card-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'card',
  keywords: ['surface', 'panel', 'container', 'box', 'header', 'footer'],
  usage: `import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'

<Card>
  <CardHeader>
    <CardTitle level={3}>INV-0042</CardTitle>
    <CardDescription>Due 4 November</CardDescription>
    <CardAction><Button variant="link">Edit</Button></CardAction>
  </CardHeader>
  <CardContent>€1,200.00</CardContent>
  <CardFooter><Button>Send</Button></CardFooter>
</Card>`,
  usageNotes: () => (
    <P>
      Give the title a <Code>level</Code> that fits the page's outline. An image that starts the card reaches its top
      and side edges; for content edge to edge, remove its padding and use <Code>var(--card-spacing)</Code> inside.
    </P>
  ),
  examples: {
    // Base UI's order, for the demos it shows too.
    order: ['CardSizes', 'CardCustomSpacing', 'CardEdgeToEdge', 'CardWithImage'],
    fill: true,
    module: examples,
    props: { CardWithForm: { action: '/invoices' } },
  },
  accessibility: () => (
    <List>
      <li>
        A card is no landmark by default. To make one, add <Code>role="region"</Code> and <Code>aria-labelledby</Code>{' '}
        pointing at its title, as the form example does.
      </li>
      <li>Descriptions are 4.5:1 or more in both themes.</li>
    </List>
  ),
  forms: () => <P>A form around a card's parts submits from its footer's submit button, like any native form.</P>,
  withoutJavaScript: () => <P>Card is markup and styles: it needs no script.</P>,
})
