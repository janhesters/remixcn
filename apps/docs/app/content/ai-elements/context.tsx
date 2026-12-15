import * as examples from '../../../../../registry/examples/context.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/context installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { contextMeter, formatTokens, getContextPercent, isContextOverLimit } from '#remixcn/components/context.tsx'
import { hoverCard } from '#remixcn/ui/hover-card.tsx'
import { progress } from '#remixcn/ui/progress.tsx'

interface ContextUsedProps {
  input: number
  output: number
  /** The model's context window, or 0 when you don't know it. */
  limit: number
}

export const ContextUsed = clientEntry(import.meta.url, function ContextUsed(handle: Handle<ContextUsedProps>) {
  return () => {
    let { input, output, limit } = handle.props
    let used = input + output
    let percent = getContextPercent(used, limit)

    return (
      <hoverCard.Context>
        <button mix={contextMeter.trigger({ overLimit: isContextOverLimit(used, limit) })}>
          {percent === null ? 'Context' : \`\${percent}% context\`}
        </button>
        <hoverCard.Portal>
          <div mix={contextMeter.content()}>
            <div mix={contextMeter.header()}>
              <span mix={contextMeter.title()}>Context</span>
              <span mix={contextMeter.used()}>
                {formatTokens(used)} / {percent === null ? '?' : formatTokens(limit)}
              </span>
            </div>
            {percent === null ? null : (
              <div aria-label="Context used" mix={progress({ value: Math.min(percent, 100) })}>
                <div mix={progress.indicator()} />
              </div>
            )}
            <dl mix={contextMeter.body()}>
              <div mix={contextMeter.row()}>
                <dt>Input</dt>
                <dd>{formatTokens(input)}</dd>
              </div>
              <div mix={contextMeter.row()}>
                <dt>Output</dt>
                <dd>{formatTokens(output)}</dd>
              </div>
            </dl>
          </div>
        </hoverCard.Portal>
      </hoverCard.Context>
    )
  }
})`

export const page = componentPage({
  name: 'context',
  keywords: ['tokens', 'context window', 'usage', 'limit', 'cost', 'model', 'hover card', 'ai'],
  usage,
  usageNotes: () => (
    <P>
      How much of the model's context window a conversation used, as a button such as “8% context” that opens a card
      with the tokens of each kind. You render the button and the card, and <Code>contextMeter</Code>'s mixins give them
      their look; <Code>contextMeter.trigger()</Code> also makes the button a{' '}
      <A to="docs/components/hover-card/">Hover Card</A> trigger, so the card's open state lives in{' '}
      <Code>hoverCard.Context</Code> and each change is an <Code>onHoverCardOpenChange()</Code> event. You supply the
      numbers: the tokens used, such as the AI SDK's <Code>totalUsage</Code>, and the model's window, which the AI SDK
      doesn't report. <Code>getContextPercent</Code> and <Code>formatTokens</Code> turn them into the text.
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
    <P>
      The server renders the button with the share used, and the card hidden in the page. The card opens once your
      client entry runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Without a positive limit, the button says “Context” and the card shows the tokens used with no bar.{' '}
        <Code>getContextPercent</Code> is <Code>null</Code> then.
      </li>
      <li>
        Past the limit, pass <Code>{'contextMeter.trigger({ overLimit: true })'}</Code> and the button sets{' '}
        <Code>data-over-limit</Code>. A usage kind you leave out has no row.
      </li>
      <li>
        <Code>formatTokens</Code> writes 980, 8.4k, 128k and 1.2M, the same on the server and in every browser.
      </li>
    </List>
  ),
  related: ['hover-card', 'progress', 'model-selector', 'prompt-input'],
})
