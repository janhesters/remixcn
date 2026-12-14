import * as examples from '../../../../../registry/examples/hover-card-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'hover-card',
  keywords: ['preview', 'link preview', 'hover', 'card', 'profile'],
  usage: `import { hoverCard } from '#remixcn/ui/hover-card.tsx'

<hoverCard.Context>
  <a href="/customers/acme-labs" mix={hoverCard.trigger()}>Acme Labs</a>
  <hoverCard.Portal>
    <div mix={hoverCard.content({ side: 'bottom' })}>Lab equipment, billed monthly.</div>
  </hoverCard.Portal>
</hoverCard.Context>`,
  usageNotes: () => (
    <P>
      A hover card previews what's behind a link for sighted pointer and keyboard users. You render the link and the
      card, and give them <Code>hoverCard.trigger()</Code> and <Code>hoverCard.content()</Code>. It opens after the
      pointer rests on the link for the trigger's <Code>delay</Code> milliseconds, or at once on keyboard focus, and
      stays open while the pointer or focus is on the card, so links in it work. <Code>hoverCard.Portal</Code> moves the
      card to the end of the page once the script runs; leave it out to keep the card where you put it.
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
