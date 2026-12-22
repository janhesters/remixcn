import * as examples from '../../../../../registry/examples/task.tsx'
import { componentPage } from '../../component-page.tsx'
import { Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/task installs it in your components directory.
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { TaskItems } from '#remixcn/components/task.tsx'
import type { TaskData } from '#remixcn/components/task.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

export const Tasks = clientEntry(import.meta.url, function Tasks(handle: Handle<{ tasks: TaskData[] }>) {
  return () => (
    <div mix={trace({ announce: true })}>
      <TaskItems tasks={handle.props.tasks} />
    </div>
  )
})`

export const page = componentPage({
  name: 'task',
  keywords: ['tasks', 'steps', 'progress', 'agent', 'status', 'cancelled', 'trace', 'mixin', 'ai'],
  usage,
  usageNotes: () => (
    <>
      <P>
        The tasks an agent works through, each a row that opens its steps. You render the list, and{' '}
        <Code>TaskItems</Code> renders its rows from serializable data. Render it again as the work goes on. Write a
        task's title in the present tense while it runs and in the past tense once it's done.
      </P>
      <P>
        Or write the rows yourself, as Each status below does: put a <Code>collapsible.Context</Code> around an element
        with <Code>{'task({ status })'}</Code>, give its button <Code>task.trigger()</Code> and{' '}
        <Code>collapsible.trigger()</Code>, its <Code>{'<ul>'}</Code> <Code>task.content()</Code> and{' '}
        <Code>collapsible.panel()</Code>, and each <Code>{'<li>'}</Code> <Code>{'task.step({ status })'}</Code>.
      </P>
    </>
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
        With <Code>{'trace({ announce: true })'}</Code>, the list reads each change of status through one polite live
        region, such as “Found the project files”.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders each task in its first state, with the running one open and a closed one's steps hidden in the
      page. The triggers are native buttons that do nothing until your entry runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Tasks and steps are keyed by your IDs, so an update that adds a step, changes a status or reorders the tasks
        keeps each row's element, focus and open state.
      </li>
      <li>
        <Code>TaskItems</Code> keeps a task open while it runs and closes it once it's done, until the reader opens or
        closes it. A cancelled one says “Cancelled”, or your <Code>cancelledLabel</Code>.
      </li>
      <li>
        Each open and close is an <Code>onCollapsibleChange()</Code> event that bubbles to your list and that you may
        cancel. <Code>data-task-id</Code> on the row around its target names the task.
      </li>
      <li>
        <Code>getTaskStatus</Code> derives a task's status from its steps when it has none of its own.
      </li>
    </List>
  ),
  replaces: [
    ['ai', 'Your own data: `TaskData` with its steps.'],
    ['@ai-sdk/react', 'Your client entry, which renders the list again as the work goes on.'],
    [
      'lucide-react',
      'Lucide’s icons as inline SVG in `registry/lib/icons.tsx`, icons of the pattern’s own, and Spinner.',
    ],
  ],
  related: ['trace', 'collapsible', 'queue', 'subagent', 'plan'],
})
