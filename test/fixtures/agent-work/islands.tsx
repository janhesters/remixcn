// Client entries of the agent-work fixture page only: tasks in Arabic,
// rendered from data in right-to-left text, which open and close once the
// page hydrates, as the English ones do.
import { clientEntry, css } from 'remix/component'
import type { Handle } from 'remix/component'

import { TaskItems } from '#remixcn/components/task.tsx'
import type { TaskData } from '#remixcn/components/task.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

const widthStyles = css({ maxWidth: '24rem' })

/** Tasks from data in a list that announces, with the words after a cancelled title in the page's language. */
export const TranslatedTasks = clientEntry(
  import.meta.url,
  function TranslatedTasks(handle: Handle<{ tasks: TaskData[]; cancelledLabel: string }>) {
    return () => (
      <div mix={[trace({ announce: true }), widthStyles]}>
        <TaskItems tasks={handle.props.tasks} cancelledLabel={handle.props.cancelledLabel} />
      </div>
    )
  },
)
