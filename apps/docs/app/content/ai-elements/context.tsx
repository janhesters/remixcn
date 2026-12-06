import * as examples from '../../../../../registry/examples/context.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'context',
  keywords: ['tokens', 'context window', 'usage', 'limit', 'cost', 'model', 'hover card', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/context installs it in your components directory.
import { Context } from '#remixcn/components/context.tsx'

<Context
  usedTokens={usage.input + usage.output}
  maxTokens={128_000}
  usage={{ input: usage.input, output: usage.output, reasoning: usage.reasoning }}
  modelId="gpt-5"
/>`,
  usageNotes: () => (
    <P>
      How much of the model's context window a conversation used, as a button such as “8% context” that opens a card
      with the tokens of each kind. You supply the numbers: the tokens used, such as the AI SDK's{' '}
      <Code>totalUsage</Code>, and the model's window, which the AI SDK doesn't report. The card is a{' '}
      <A to="docs/components/hover-card/">Hover Card</A>; compose <Code>ContextTrigger</Code> and{' '}
      <Code>ContextContent</Code>'s parts to choose what it shows.
    </P>
  ),
  examples: {
    module: examples,
    only: ['ContextExample', 'ContextLimits'],
    titles: { ContextExample: 'Usage', ContextLimits: 'Near, past and without a limit' },
  },
  keyboard: [
    ['Tab', 'Focus on the button opens the card.'],
    ['Escape', 'Closes the card and keeps focus on the button.'],
  ],
  accessibility: () => (
    <List>
      <li>The button's name says the share used. The card opens on hover and on keyboard focus.</li>
      <li>
        The bar is named “Context used”, and its value stops at 100; past the limit the text says the tokens used of the
        limit.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>The server renders the button with the share used. The card opens once your client entry runs.</P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Without a positive limit, the button says “Context” and the card shows the tokens used with no bar.{' '}
        <Code>getContextPercent</Code> is <Code>null</Code> then.
      </li>
      <li>
        Past the limit, the button sets <Code>data-over-limit</Code>. A usage kind you leave out has no row.
      </li>
      <li>
        <Code>formatTokens</Code> writes 980, 8.4k, 128k and 1.2M, the same on the server and in every browser.
      </li>
    </List>
  ),
  related: ['hover-card', 'progress', 'model-selector', 'prompt-input'],
})
