import * as examples from '../../../../../registry/examples/subagent.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'subagent',
  keywords: ['agent', 'nested', 'tool calls', 'run', 'delegate', 'trace', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/subagent installs it in your components directory.
import { SubagentList } from '#remixcn/components/subagent.tsx'

// Inside your client entry, rendered again as the run streams:
<SubagentList runs={runs} announce />`,
  usageNotes: () => (
    <P>
      The runs an agent hands to other agents, each with its model, tools, task, tool calls and result. A run's{' '}
      <Code>steps</Code> hold its tool calls and nested runs in order. With the AI SDK, a run's ID is its tool call's{' '}
      <Code>toolCallId</Code>.
    </P>
  ),
  examples: {
    module: examples,
    alignStart: true,
    only: ['SubagentDemo', 'SubagentExample'],
    titles: { SubagentDemo: 'Demo', SubagentExample: 'Each state' },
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
        <Code>announce</Code>, screen readers hear each change of status.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders each run in its first state. The triggers are native buttons that do nothing until your entry
      runs.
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
    ['lucide-react', 'The icons RemixCN draws itself in `registry/lib/icons.tsx`, and Spinner.'],
  ],
  related: ['trace', 'task', 'tool', 'code-block'],
})
