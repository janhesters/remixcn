import * as examples from '../../../../../registry/examples/task.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

export const page = componentPage({
  name: 'task',
  keywords: ['tasks', 'steps', 'progress', 'agent', 'status', 'cancelled', 'trace', 'ai'],
  usage: `// npx shadcn@latest add @remixcn/task installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { TaskList } from '#remixcn/components/task.tsx'
import type { TaskData } from '#remixcn/components/task.tsx'

export const Tasks = clientEntry(import.meta.url, function Tasks(handle: Handle<{ tasks: TaskData[] }>) {
  return () => <TaskList tasks={handle.props.tasks} announce />
})`,
  usageNotes: () => (
    <P>
      The tasks an agent works through, each a row that opens its steps. Render <Code>TaskList</Code> inside your client
      entry with serializable data, and render it again as the work goes on. Write a task's title in the present tense
      while it runs and in the past tense once it's done.
    </P>
  ),
  examples: {
    module: examples,
    alignStart: true,
    only: ['TaskDemo', 'TaskExample'],
    titles: { TaskDemo: 'Demo', TaskExample: 'Each status' },
  },
  keyboard: [
    ['Tab', 'Reaches each task, and each step that is a link.'],
    ['Enter, Space', 'Open or close a task.'],
  ],
  accessibility: () => (
    <List>
      <li>
        Each task is a native button with <Code>aria-expanded</Code>. Its icon repeats its status, so the status never
        rests on color or motion alone, and hidden words say “(in progress)” or “(failed)”.
      </li>
      <li>
        With <Code>announce</Code>, the list reads each change of status through one polite live region, such as “Found
        the project files”.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders each task in its first state, with the running one open. The triggers are native buttons that
      do nothing until your entry runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Tasks and steps are keyed by your IDs, so an update that adds a step, changes a status or reorders the tasks
        keeps each row's element, focus and open state.
      </li>
      <li>
        A task stays open while it runs and closes once it's done, until the reader opens or closes it. A cancelled one
        says “Cancelled”, or your <Code>cancelledLabel</Code>.
      </li>
      <li>
        <Code>getTaskStatus</Code> derives a task's status from its steps when it has none of its own.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'Your own data: `TaskData` with its steps.'],
    ['@ai-sdk/react', 'Your client entry, which renders the list again as the work goes on.'],
    ['lucide-react', 'The icons RemixCN draws itself in `registry/lib/icons.tsx`, and Spinner.'],
  ],
  related: ['trace', 'queue', 'subagent', 'plan'],
})
