import * as examples from '../../../../../registry/examples/chain-of-thought.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/chain-of-thought installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { chainOfThought, chainOfThoughtStatusWords } from '#remixcn/components/chain-of-thought.tsx'
import type { ChainOfThoughtStatus } from '#remixcn/components/chain-of-thought.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

interface ResearchProps {
  running: boolean
  steps: { id: string; label: string; status: ChainOfThoughtStatus }[]
}

export const Research = clientEntry(import.meta.url, function Research(handle: Handle<ResearchProps>) {
  // The reader's choice. Until they make one, the summary is open while it runs.
  let choice: boolean | undefined
  let onChoice = onCollapsibleChange((event) => {
    // Listeners around the summary hear the event next and may still cancel it.
    queueMicrotask(() => {
      if (event.defaultPrevented) return
      choice = event.open
      void handle.update()
    })
  })

  return () => {
    let { running, steps } = handle.props

    return (
      <collapsible.Context open={choice ?? running}>
        <div mix={chainOfThought({ status: running ? 'running' : 'done', announce: true })}>
          <button mix={[chainOfThought.header(), collapsible.trigger(), onChoice]}>
            {running ? 'Researching' : \`Researched in \${steps.length} steps\`}
          </button>
          <ol mix={[chainOfThought.content(), collapsible.panel()]}>
            {steps.map(({ id, label, status }) => (
              <li key={id} mix={chainOfThought.step({ status })}>
                <span mix={trace.line()}>
                  <span mix={trace.title()}>{label}</span>
                  <span mix={trace.status()}>{chainOfThoughtStatusWords(status)}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </collapsible.Context>
    )
  }
})`

export const page = componentPage({
  name: 'chain-of-thought',
  keywords: ['agent', 'steps', 'research', 'search results', 'thinking', 'trace', 'ai'],
  usage,
  usageNotes: () => (
    <P>
      A summary that opens into the steps an agent took. You render the elements: <Code>chainOfThought</Code>'s mixins
      give them their look and status, <A to="docs/components/collapsible/">Collapsible</A>'s open and close them, and{' '}
      <A to="docs/components/trace/">Trace</A>'s style a step's line, or a row with detail. Each open and close is an{' '}
      <Code>onCollapsibleChange()</Code> event that bubbles, and that you may cancel. Write each label in the tense of
      its status, such as “Searching the web” while it runs and “Searched the web” once it's done.
    </P>
  ),
  examples: {
    module: examples,
    // Every example that shows a panel, now or after its run; Empty has none.
    alignStart: [
      'ChainOfThoughtDemo',
      'ChainOfThoughtFinished',
      'ChainOfThoughtInProgress',
      'ChainOfThoughtFailed',
      'ChainOfThoughtCollapsed',
    ],
    only: [
      'ChainOfThoughtDemo',
      'ChainOfThoughtFinished',
      'ChainOfThoughtInProgress',
      'ChainOfThoughtFailed',
      'ChainOfThoughtCollapsed',
      'ChainOfThoughtEmpty',
    ],
    titles: { ChainOfThoughtDemo: 'Demo' },
  },
  keyboard: [
    ['Tab', 'Reaches the summary, each step with detail and each link step. Plain lines aren’t tab stops.'],
    ['Enter, Space', 'Open or close the summary or a step.'],
  ],
  accessibility: () => (
    <List>
      <li>
        The summary and each step with detail are native buttons with <Code>aria-expanded</Code>. A link step is a
        native link.
      </li>
      <li>
        A status adds color and motion to its line. Say it in words too, with <Code>trace.status()</Code> and{' '}
        <Code>chainOfThoughtStatusWords()</Code>, such as “(in progress)” or “(failed)”.
      </li>
      <li>
        <Code>{'chainOfThought({ announce: true })'}</Code> reads each change of status through a polite live region.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The rows show their first state, open or closed, and their buttons do nothing until your entry runs. Link steps
      work at once.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Your entry owns the open state. The examples open the summary while it runs and close it when the run ends,
        unless the reader chose, and forget that choice when the next run starts. Apply a change once its event has
        finished, as the usage does, so a listener around the summary can still cancel it.
      </li>
      <li>A step's change bubbles through the summary too, so listen on the summary's button to hear only its own.</li>
      <li>While there are no steps, render the summary's line without a button, since there is nothing to open.</li>
      <li>The steps stay in the document while the summary is closed, so a step the reader opened stays open.</li>
    </List>
  ),
  replaces: [
    ['ai', 'Your own data: pass the steps you have.'],
    ['@ai-sdk/react', 'Your client entry, which renders the parts again as the stream arrives.'],
    [
      'lucide-react',
      'Lucide’s icons as inline SVG in `registry/lib/icons.tsx`, icons of the pattern’s own, and Spinner.',
    ],
  ],
  related: ['trace', 'collapsible', 'reasoning', 'plan', 'badge'],
})
