import * as examples from '../../../../../registry/examples/bubble-example.tsx'
import { Toaster } from '../../../../../registry/ui/sonner.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'bubble',
  keywords: ['chat', 'message', 'speech bubble', 'reactions', 'conversation'],
  usage: `import { on } from 'remix/component'
import { bubble } from '#remixcn/ui/bubble.tsx'

<div mix={bubble({ variant: 'secondary' })}>
  <div mix={bubble.content()}>I checked the registry output.</div>
  <div role="img" aria-label="Reactions: thumbs up" mix={bubble.reactions()}>
    <span>👍</span>
  </div>
</div>

<div mix={bubble({ variant: 'muted', align: 'end' })}>
  <button type="button" mix={[bubble.content(), on('click', reply)]}>
    I forgot my password
  </button>
</div>`,
  usageNotes: () => (
    <P>
      Stack bubbles with <Code>bubble.group()</Code>, and put each in a <A to="docs/components/message/">Message</A> row
      with its sender. On a native link or button, <Code>bubble.content()</Code> makes the whole bubble one control
      named by its text.
    </P>
  ),
  examples: {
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
        For long text, show the start and toggle the rest with a Button that has <Code>aria-expanded</Code> and{' '}
        <Code>aria-controls</Code>, as the Show more example does.
      </li>
    </List>
  ),
  replaces: [
    ['@base-ui/react', 'The mixins on your own native element, in place of a `render` prop.'],
    ['class-variance-authority', 'The `variant` and `align` options, read by each part’s own `css()` rule.'],
  ],
  related: ['message', 'marker', 'attachment'],
  extras: () => <Toaster position="top-center" />,
})
