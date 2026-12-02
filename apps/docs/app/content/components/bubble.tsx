import * as examples from '../../../../../registry/examples/bubble-example.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'bubble',
  keywords: ['chat', 'message', 'speech bubble', 'reactions', 'conversation'],
  usage: `import { on } from 'remix/component'
import { Bubble, BubbleContent, BubbleReactions, bubbleContentVariants } from '#remixcn/ui/bubble.tsx'

<Bubble variant="secondary">
  <BubbleContent>I checked the registry output and removed the stale route.</BubbleContent>
  <BubbleReactions role="img" aria-label="Reactions: thumbs up">
    <span>👍</span>
  </BubbleReactions>
</Bubble>

<Bubble variant="muted" align="end">
  <button type="button" mix={[bubbleContentVariants(), on('click', reply)]}>
    I forgot my password
  </button>
</Bubble>`,
  usageNotes: () => (
    <P>
      A bubble sizes to its text, in seven looks, aligned to the start or the end, with reactions on its edge. Stack
      several with <Code>BubbleGroup</Code>, and put each in a <A to="docs/components/message/">Message</A> row with its
      sender. Use <Code>bubbleContentVariants()</Code> on a native link or button, so the whole bubble is one control
      named by its text.
    </P>
  ),
  examples: {
    // Base UI's order, for the demos it shows too.
    order: ['BubbleAlignment', 'BubbleGrouped', 'BubbleLinksAndButtons', 'BubbleWithReactions', 'BubbleShowMore'],
    fill: true,
    module: examples,
  },
  keyboard: [['Tab', 'Reaches a bubble that is a link or a button, and reaction buttons.']],
  accessibility: () => (
    <List>
      <li>
        The variants tell people apart by color. Say who wrote a message in text nearby, and say a failure in the text
        of a destructive bubble.
      </li>
      <li>
        Name a row of emoji once, with <Code>role="img"</Code> and an <Code>aria-label</Code>. Make interactive
        reactions buttons, each with its own name and <Code>aria-pressed</Code>.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>Bubble only renders: it needs no script. Buttons you put in it run once your client entry does.</P>
  ),
  edgeCases: () => (
    <List>
      <li>The reactions overlap the bubble, so leave room above or below it.</li>
      <li>
        For long text, clamp the content with <Code>css()</Code> and toggle it with a Button that has{' '}
        <Code>aria-expanded</Code> and <Code>aria-controls</Code>, as the Show more example does.
      </li>
    </List>
  ),
  replaces: [
    ['@base-ui/react', '`bubbleContentVariants()` on your own native element, in place of a `render` prop.'],
    ['class-variance-authority', 'The `variant` and `align` props, read by each part’s own `css()` rule.'],
  ],
  related: ['message', 'marker', 'attachment'],
})
