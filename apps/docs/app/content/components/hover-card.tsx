import * as examples from '../../../../../registry/examples/hover-card-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'hover-card',
  keywords: ['preview', 'link preview', 'hover', 'card', 'profile'],
  usage: `import { HoverCard, HoverCardContent, HoverCardTrigger } from '#remixcn/ui/hover-card.tsx'

<HoverCard>
  <HoverCardTrigger href="/customers/acme-labs">Acme Labs</HoverCardTrigger>
  <HoverCardContent>Lab equipment, billed monthly.</HoverCardContent>
</HoverCard>`,
  usageNotes: () => (
    <P>
      A hover card previews what's behind a link for sighted pointer and keyboard users. It opens after the pointer
      rests on the link for <Code>delay</Code> milliseconds, or at once on keyboard focus, and stays open while the
      pointer or focus is on the card, so links in it work.
    </P>
  ),
  examples: { module: examples },
  keyboard: [
    ['Tab', 'Focusing the link opens the card; Tab moves on into it.'],
    ['Escape', 'Closes the card.'],
  ],
  accessibility: () => (
    <List>
      <li>The card is extra: the link itself says where it goes, and works as always.</li>
      <li>Touch never opens it, so a tap follows the link.</li>
      <li>A safe path from the link to the card keeps it open while the pointer crosses the gap.</li>
    </List>
  ),
  withoutJavaScript: () => <P>Until the parts run, and without JavaScript, the link works and no card opens.</P>,
})
