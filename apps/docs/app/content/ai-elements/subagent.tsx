import * as examples from '../../../../../registry/examples/subagent.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/subagent installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { SubagentItems } from '#remixcn/components/subagent.tsx'
import type { SubagentRun } from '#remixcn/components/subagent.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

export const Runs = clientEntry(import.meta.url, function Runs(handle: Handle<{ runs: SubagentRun[] }>) {
  return () => (
    <div mix={trace({ announce: true })}>
      <SubagentItems steps={handle.props.runs} />
    </div>
  )
})`

export const page = componentPage({
  name: 'subagent',
  keywords: ['agent', 'nested', 'tool calls', 'run', 'delegate', 'trace', 'mixin', 'ai'],
  usage,
  usageNotes: () => (
    <>
      <P>
        You render the <A to="docs/components/trace/">Trace</A> list, and <Code>SubagentItems</Code> fills it with the
        runs an agent hands to other agents. A run's <Code>steps</Code> hold its tool calls and nested runs in order.
        With the AI SDK, a run's ID is its tool call's <Code>toolCallId</Code>.
      </P>
      <P>
        Or write a row yourself, as Details below does: <Code>{'subagent({ status })'}</Code> on the row gives its line
        the status, and <Code>subagent.trigger()</Code> and <Code>subagent.content()</Code> go beside{' '}
        <A to="docs/components/collapsible/">Collapsible</A>'s trigger and panel. Its <Code>collapsible.Context</Code>{' '}
        takes <Code>open</Code> or <Code>defaultOpen</Code>.
      </P>
      <P>
        Each open and close is an <Code>onCollapsibleChange()</Code> event that bubbles to your list, and that you may
        cancel. <Code>subagentId(event)</Code> names the run it's about.
      </P>
    </>
  ),
  examples: {
    module: examples,
    alignStart: true,
    only: ['SubagentDemo', 'SubagentExample', 'SubagentDetails'],
    titles: { SubagentDemo: 'Demo', SubagentExample: 'Each state', SubagentDetails: 'Details' },
  },
  keyboard: [
    ['Tab', 'Reaches each run and each tool call with output.'],
    ['Enter, Space', 'Open or close a run or a call.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Each run and each call with output is a native button with <Code>aria-expanded</Code>, named by its title and
        duration, such as “Ran the research agent 48s”.
      </li>
      <li>
        Running shimmers and says “(in progress)”, failed turns red and says “(failed)”, and the icon repeats it. With{' '}
        <Code>{'trace({ announce: true })'}</Code> around the rows, screen readers hear each change of status.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders each run in its first state, open, with a closed call's output hidden in the page. The triggers
      are native buttons that do nothing until your entry runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        A run starts open, so its calls show as they come, and keeps the reader's choice from then on. A nested run
        keeps its own.
      </li>
      <li>
        Calls and runs are keyed by your IDs, so new calls and reorders keep each row's element and open state. A failed
        call's output shows in a red Code Block.
      </li>
      <li>A run with no task, details, steps or result is a plain line.</li>
    </List>
  ),
  replaces: [
    ['ai', 'Your own data: `SubagentRun` with its steps.'],
    ['@ai-sdk/react', 'Your client entry, which renders the runs again as they stream.'],
    [
      'lucide-react',
      'Lucide’s icons as inline SVG in `registry/lib/icons.tsx`, icons of the pattern’s own, and Spinner.',
    ],
  ],
  related: ['trace', 'task', 'tool', 'code-block'],
})
