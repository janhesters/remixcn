// RemixCN Task: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { CircleAlertIcon, CircleCheckIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { task, taskStatusWords } from '#remixcn/lib/task-mixins.tsx'
import type { TaskStatus } from '#remixcn/lib/task-mixins.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'
import { Spinner } from '#remixcn/ui/spinner.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

export { task, taskStatuses, taskStatusWords } from '#remixcn/lib/task-mixins.tsx'
export type { TaskOptions, TaskStatus, TaskStepOptions, TaskTriggerOptions } from '#remixcn/lib/task-mixins.tsx'

// A task is a piece of work the agent is doing, with the steps it took so
// far. You render its row, its button and its list of steps inside a
// collapsible.Context, and give them their task and collapsible roles, or let
// TaskItems render the rows from data. Render them in your client entry, as
// TaskDemo does. Before it runs, and without JavaScript, each task shows the
// state it starts in, and a closed one's steps stay in the page, hidden.

export interface TaskStep {
  /** Your ID for the step, unique within its task. */
  id: string
  /** What the step does or did, such as "Reading app/page.tsx" or "Read app/page.tsx". */
  title: string
  status: TaskStatus
  /** Makes the step a link, such as to the file it read. */
  href?: string
}

export interface TaskData {
  /** Your ID for the task, unique within its list. */
  id: string
  /** What the agent is doing while it runs, such as "Updating the page metadata", then what it did. */
  title: string
  steps: TaskStep[]
  /** The task's own status. Leave it out to take it from the steps, as getTaskStatus does. */
  status?: TaskStatus
}

/**
 * A task's status: its own, or else the steps': failed when a step failed,
 * running while a step runs or before the first one, cancelled when a step
 * was cancelled, and done otherwise.
 */
export function getTaskStatus(task: Pick<TaskData, 'steps' | 'status'>): TaskStatus {
  if (task.status) return task.status

  let statuses = new Set(task.steps.map((step) => step.status))
  if (statuses.has('error')) return 'error'
  if (statuses.has('running') || statuses.size === 0) return 'running'
  if (statuses.has('cancelled')) return 'cancelled'
  return 'done'
}

function CircleSlashIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m5.7 18.3 12.6-12.6" />
    </Icon>
  )
}

function StatusIcon(handle: Handle<{ status: TaskStatus }>) {
  return () => {
    let { status } = handle.props
    if (status === 'running') return <Spinner decorative />
    if (status === 'error') return <CircleAlertIcon />
    if (status === 'cancelled') return <CircleSlashIcon />
    return <CircleCheckIcon />
  }
}

export interface TaskLineProps {
  status: TaskStatus
  /** Shows the status as an icon before the title, as a task's own line does. */
  icon?: boolean
  /** The words after a cancelled title. Defaults to "Cancelled". */
  cancelledLabel?: string
  /** The title. */
  children?: RemixNode
}

/**
 * A task's or step's line: its icon, its title, and its status in words. The
 * `task({ status })` or `task.step({ status })` around it gives it its color
 * and shimmer.
 */
export function TaskLine(handle: Handle<TaskLineProps>) {
  return () => {
    let { status, icon = false, cancelledLabel = 'Cancelled', children } = handle.props

    return (
      <span mix={trace.line()}>
        {icon ? (
          <span mix={trace.icon()}>
            <StatusIcon status={status} />
          </span>
        ) : null}
        <span mix={trace.title()}>{children}</span>
        {status === 'cancelled' ? <span mix={trace.description()}>{` ${cancelledLabel}`}</span> : null}
        <span mix={trace.status()}>{taskStatusWords(status)}</span>
      </span>
    )
  }
}

/** One task's row from its data. */
function TaskItem(handle: Handle<{ item: TaskData; cancelledLabel?: string }>) {
  // The reader's own choice, which wins over the status once they made it.
  let choice: boolean | undefined

  let onChoice = onCollapsibleChange((event) => {
    // Listeners around the list hear the event next and may still cancel it.
    queueMicrotask(() => {
      if (event.defaultPrevented || handle.signal.aborted) return
      choice = event.open
      void handle.update()
    })
  })

  return () => {
    let { item, cancelledLabel } = handle.props
    let status = getTaskStatus(item)

    return (
      <collapsible.Context open={choice ?? status === 'running'}>
        <div mix={[task({ id: item.id, status }), onChoice]}>
          <button mix={[task.trigger(), collapsible.trigger()]}>
            <TaskLine icon status={status} cancelledLabel={cancelledLabel}>
              {item.title}
            </TaskLine>
          </button>
          <ul mix={[task.content(), collapsible.panel()]}>
            {item.steps.map((step) => {
              let line = (
                <TaskLine status={step.status} cancelledLabel={cancelledLabel}>
                  {step.title}
                </TaskLine>
              )
              return (
                <li key={step.id} mix={task.step({ status: step.status })}>
                  {step.href ? <a href={step.href}>{line}</a> : line}
                </li>
              )
            })}
          </ul>
        </div>
      </collapsible.Context>
    )
  }
}

export interface TaskItemsProps {
  tasks: readonly TaskData[]
  /** The words after a cancelled task's or step's title. Defaults to "Cancelled". */
  cancelledLabel?: string
}

/**
 * The rows of plain data, keyed by your IDs. Render it inside your list, an
 * element with `trace()`. A task stays open while it runs and closes once
 * it's done, until the reader opens or closes it.
 */
export function TaskItems(handle: Handle<TaskItemsProps>) {
  return () =>
    handle.props.tasks.map((item) => (
      <TaskItem key={item.id} item={item} cancelledLabel={handle.props.cancelledLabel} />
    ))
}

/**
 * Tasks in each status: done, failed, cancelled and running, with each
 * element and its roles written out. The running one starts open.
 */
export const TaskExample = clientEntry(import.meta.url, function TaskExample() {
  let tasks: TaskData[] = [
    {
      id: 'find',
      title: 'Found the project files',
      steps: [
        { id: 'search', title: 'Searched for generateMetadata', status: 'done' },
        { id: 'layout', title: 'Read app/layout.tsx', status: 'done', href: '#app-layout' },
        { id: 'page', title: 'Read app/page.tsx', status: 'done', href: '#app-page' },
      ],
    },
    {
      id: 'update',
      title: 'Failed to update the page metadata',
      steps: [
        { id: 'layout', title: 'Edited app/layout.tsx', status: 'done' },
        { id: 'page', title: 'Failed to edit app/page.tsx', status: 'error' },
      ],
    },
    {
      id: 'images',
      title: 'Optimizing the Open Graph image',
      steps: [{ id: 'resize', title: 'Resizing public/og.png', status: 'cancelled' }],
    },
    {
      id: 'tests',
      title: 'Running the metadata tests',
      steps: [
        { id: 'unit', title: 'Ran the unit tests', status: 'done' },
        { id: 'e2e', title: 'Running the end-to-end tests', status: 'running' },
      ],
    },
  ]

  return () => (
    <div mix={[trace(), css({ maxWidth: '24rem' })]}>
      {tasks.map(({ id, title, steps }) => {
        let status = getTaskStatus({ steps })

        return (
          <collapsible.Context key={id} defaultOpen={status === 'running'}>
            <div mix={task({ id, status })}>
              <button mix={[task.trigger(), collapsible.trigger()]}>
                <TaskLine icon status={status}>
                  {title}
                </TaskLine>
              </button>
              <ul mix={[task.content(), collapsible.panel()]}>
                {steps.map((step) => {
                  let line = <TaskLine status={step.status}>{step.title}</TaskLine>
                  return (
                    <li key={step.id} mix={task.step({ status: step.status })}>
                      {step.href ? <a href={step.href}>{line}</a> : line}
                    </li>
                  )
                })}
              </ul>
            </div>
          </collapsible.Context>
        )
      })}
    </div>
  )
})

interface ScriptedTask {
  id: string
  title: [running: string, done: string]
  steps: Array<[running: string, done: string]>
}

const script: ScriptedTask[] = [
  {
    id: 'find',
    title: ['Finding the project files', 'Found the project files'],
    steps: [
      ['Searching for generateMetadata', 'Searched for generateMetadata'],
      ['Reading app/layout.tsx', 'Read app/layout.tsx'],
      ['Reading app/page.tsx', 'Read app/page.tsx'],
    ],
  },
  {
    id: 'update',
    title: ['Updating the page metadata', 'Updated the page metadata'],
    steps: [
      ['Editing app/layout.tsx', 'Edited app/layout.tsx'],
      ['Editing app/page.tsx', 'Edited app/page.tsx'],
    ],
  },
]

/** Each task takes one tick per step, and one more to finish. */
const scriptTicks = script.reduce((sum, task) => sum + task.steps.length + 1, 0)

/**
 * The tasks after a number of ticks of the script, as a stream would have
 * written them. Stopped, the step that was running is cancelled.
 */
export function scriptedTasks(ticks: number, stopped = false): TaskData[] {
  let left = ticks
  let tasks: TaskData[] = []

  for (let task of script) {
    if (left <= 0) break
    let done = Math.min(left - 1, task.steps.length)
    left -= task.steps.length + 1
    let running: TaskStatus = stopped ? 'cancelled' : 'running'

    tasks.push({
      id: task.id,
      title: task.title[done < task.steps.length ? 0 : 1],
      steps: task.steps.slice(0, done + 1).map(([during, after], index) => ({
        id: `${task.id}-${index}`,
        title: index < done ? after : during,
        status: index < done ? 'done' : running,
      })),
    })
  }

  return tasks
}

/**
 * Plays timed ticks, the way a streamed response arrives. Starting again,
 * stopping or leaving the page drops the ticks still waiting.
 */
function createTicker(signal: AbortSignal, onTick: () => void) {
  let timer: ReturnType<typeof setInterval> | undefined
  let stop = () => clearInterval(timer)
  signal.addEventListener('abort', stop)

  return {
    start(interval: number) {
      stop()
      timer = setInterval(onTick, interval)
    },
    stop,
  }
}

const demoStyles = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 'calc(var(--spacing) * 4)',
  width: '100%',
  maxWidth: '24rem',
})

/**
 * Tasks that update as the agent works, played from a script. A running
 * task opens and closes once it's done, until you open or close it
 * yourself. Stop cancels the step that runs. The list announces each change
 * of status. It starts with the finished run, so the page shows it before
 * the script runs.
 */
export const TaskDemo = clientEntry(
  import.meta.url,
  function TaskDemo(handle: Handle<{ interval?: number; cancelledLabel?: string }>) {
    let ticks = scriptTicks
    let stopped = false
    let running = false
    // A new run starts with new rows, so they follow the status again.
    let run = 0
    let ticker = createTicker(handle.signal, () => {
      ticks++
      if (ticks >= scriptTicks) {
        running = false
        ticker.stop()
      }
      void handle.update()
    })

    function start() {
      run++
      ticks = 1
      stopped = false
      running = true
      ticker.start(handle.props.interval ?? 900)
      void handle.update()
    }

    function stop() {
      ticker.stop()
      stopped = true
      running = false
      void handle.update()
    }

    return () => (
      <div mix={demoStyles}>
        {[
          <div key={run} mix={trace({ announce: true })}>
            <TaskItems tasks={scriptedTasks(ticks, stopped)} cancelledLabel={handle.props.cancelledLabel} />
          </div>,
        ]}
        <button mix={[button({ variant: 'outline', size: 'sm' }), on('click', () => (running ? stop() : start()))]}>
          {running ? 'Stop' : 'Run again'}
        </button>
      </div>
    )
  },
)
