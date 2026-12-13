import * as examples from '../../../../../registry/examples/card-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'card',
  keywords: ['surface', 'panel', 'container', 'box', 'header', 'footer'],
  usage: `import { button } from '#remixcn/ui/button.tsx'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '#remixcn/ui/card.tsx'

<Card>
  <CardHeader>
    <CardTitle level={3}>INV-0042</CardTitle>
    <CardDescription>Due 4 November</CardDescription>
    <CardAction><button mix={button({ variant: 'link' })}>Edit</button></CardAction>
  </CardHeader>
  <CardContent>€1,200.00</CardContent>
  <CardFooter><button mix={button()}>Send</button></CardFooter>
</Card>`,
  usageNotes: () => (
    <P>
      Give the title a <Code>level</Code> that fits the page's outline. The footer is a muted band along the card's
      bottom edge. An image that starts the card reaches its top and side edges; for content edge to edge, undo its
      padding with negative margins of <Code>var(--card-spacing)</Code> and use the same spacing inside.
    </P>
  ),
  examples: {
    // Base UI's lead and order: its demo, then Size, Spacing, Edge to edge, Image and RTL. RemixCN's own examples follow.
    lead: 'CardDemo',
    order: ['CardSmall', 'CardSpacing', 'CardEdgeToEdge', 'CardImage', 'CardRtl'],
    fill: true,
    module: examples,
    titles: { CardSmall: 'Size', CardSpacing: 'Spacing', CardImage: 'Image', CardRtl: 'RTL' },
    props: {
      CardDemo: { action: '/login' },
      CardSpacing: { action: '/login' },
      CardRtl: { action: '/login' },
      CardWithForm: { action: '/invoices' },
    },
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
