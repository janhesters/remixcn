import * as examples from '../../../../../registry/examples/queue.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'queue',
  keywords: ['todo', 'todos', 'to do', 'completed', 'agent', 'trace', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/queue installs it in your components directory.
import { Queue } from '#remixcn/components/queue.tsx'

// Inside your client entry, rendered again with each new list:
<Queue todos={todos} running={streaming} announce />`,
  usageNotes: () => (
    <P>
      An agent's todo list, in a To do and a Completed section, each with its count. The AI SDK's todo tools send the
      whole list with each call, so render the last call's list, and set <Code>running</Code> while the agent works.
    </P>
  ),
  examples: {
    module: examples,
    alignStart: true,
    only: ['QueueDemo', 'QueueExample'],
    titles: { QueueDemo: 'Demo', QueueExample: 'With descriptions' },
  },
  keyboard: [
    ['Tab', 'Reaches each section and each todo with a description.'],
    ['Enter, Space', 'Open or close a section or a todo.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Each section and each todo with a description is a native button with <Code>aria-expanded</Code>.
      </li>
      <li>
        A todo's icon says its status: an empty circle, a dotted circle while in progress, a check once done. Only while{' '}
        <Code>running</Code> does the todo in progress shimmer and say “(in progress)”.
      </li>
      <li>
        When a todo moves to the other section, focus moves with it, or to its section's row while that section is
        closed.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders the sections in their first state. The triggers are native buttons that do nothing until your
      entry runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>A section without todos isn't shown.</li>
      <li>Each section and todo keeps its open state, keyed by its ID, while the list updates or reorders.</li>
      <li>
        The titles say “2 to do” and “1 completed”; pass <Code>pendingTitle</Code> and <Code>completedTitle</Code> for
        your words.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'Your own data: `QueueTodo` items, as the todo tools send them.'],
    ['@ai-sdk/react', 'Your client entry, which renders the list again with each call.'],
    ['lucide-react', 'The icons RemixCN draws itself in `registry/lib/icons.tsx`.'],
  ],
  related: ['trace', 'task', 'plan', 'collapsible'],
})
