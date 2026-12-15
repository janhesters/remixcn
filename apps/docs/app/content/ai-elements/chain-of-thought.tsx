import * as examples from '../../../../../registry/examples/chain-of-thought.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'chain-of-thought',
  keywords: ['agent', 'steps', 'research', 'search results', 'thinking', 'trace', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/chain-of-thought installs it in your components directory.
import {
  ChainOfThought,
  ChainOfThoughtContent,
  ChainOfThoughtHeader,
  ChainOfThoughtStep,
} from '#remixcn/components/chain-of-thought.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

<div mix={trace()}>
  <ChainOfThought status={running ? 'running' : undefined}>
    <ChainOfThoughtHeader>{running ? 'Researching' : \`Researched in \${steps.length} steps\`}</ChainOfThoughtHeader>
    <ChainOfThoughtContent>
      {steps.map((step) => (
        <ChainOfThoughtStep key={step.id} label={step.label} status={step.status} />
      ))}
    </ChainOfThoughtContent>
  </ChainOfThought>
</div>`,
  usageNotes: () => (
    <P>
      A summary row that opens into the steps an agent took, built on <A to="docs/components/trace/">Trace</A>. The
      parts run inside your client entry, which owns the stream: render them again as each step arrives. Write each
      label in the tense of its status, such as “Searching the web” while it runs and “Searched the web” once it's done.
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
        A status adds color, motion and hidden words to its line, such as “(in progress)” or “(failed)”. Wrap it in{' '}
        <Code>{'<div mix={trace({ announce: true })}>'}</Code> to read each change of status through a polite live
        region.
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
        The summary opens while its status is <Code>running</Code> and closes when the run ends. Once the reader opens
        or closes it, their choice wins until the next run starts.
      </li>
      <li>While it has no steps, the summary is a plain line, not a button.</li>
      <li>
        The steps stay in the document while the summary is closed, so a step the reader opened is still open later.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'Your own data: pass the steps you have.'],
    ['@ai-sdk/react', 'Your client entry, which renders the parts again as the stream arrives.'],
    ['lucide-react', 'The icons RemixCN draws itself in `registry/lib/icons.tsx`, and Spinner.'],
  ],
  related: ['trace', 'reasoning', 'plan', 'badge'],
})
