// RemixCN Queue: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { CircleCheckIcon, Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { queue, queueStatusWords } from '#remixcn/lib/queue-mixins.tsx'
import type { QueueStatusOptions, QueueTodoStatus } from '#remixcn/lib/queue-mixins.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

export { queue, queueStatusWords, queueTodoStatuses } from '#remixcn/lib/queue-mixins.tsx'
export type {
  QueueItemOptions,
  QueueOptions,
  QueueSectionOptions,
  QueueStatusOptions,
  QueueTodoStatus,
} from '#remixcn/lib/queue-mixins.tsx'

// The agent's todo list, in two sections: what is left and what is done. You
// render the list, its sections and its todos, each that opens inside a
// collapsible.Context, and give them their queue and collapsible roles, or
// let QueueSections render the sections from data. Render them in your client
// entry, as QueueDemo does. Before it runs, and without JavaScript, the
// sections show the state they start in, and closed ones stay in the page,
// hidden.

export interface QueueTodo {
  /** Your ID for the todo, unique within the list. */
  id: string
  title: string
  /** More about the todo. A todo with one opens to show it. */
  description?: string
  status: QueueTodoStatus
}

export type QueueSection = 'pending' | 'completed'

function ListTodoIcon() {
  return () => (
    <Icon>
      <rect x="3" y="5" width="6" height="6" rx="1" />
      <path d="M13 6h8M13 12h8M13 18h8M3 17l2 2 4-4" />
    </Icon>
  )
}

function ListChecksIcon() {
  return () => (
    <Icon>
      <path d="m3 7 2 2 4-4M3 17l2 2 4-4M13 6h8M13 12h8M13 18h8" />
    </Icon>
  )
}

/** A todo's icon: an empty circle, one with a dot while it's in progress, and a check once it's done. */
function TodoIcon(handle: Handle<IconProps & { status: QueueTodoStatus }>) {
  return () => {
    let { status, ...props } = handle.props
    if (status === 'completed') return <CircleCheckIcon {...props} />
    return (
      <Icon {...props}>
        <circle cx="12" cy="12" r="9" />
        {status === 'in_progress' ? <circle cx="12" cy="12" r="2.5" fill="currentColor" /> : null}
      </Icon>
    )
  }
}

export interface QueueSectionLineProps {
  section: QueueSection
  /** The title, such as "2 to do". */
  children?: RemixNode
}

/** A section's line, inside its trigger: a list icon and its title. */
export function QueueSectionLine(handle: Handle<QueueSectionLineProps>) {
  return () => (
    <span mix={trace.line()}>
      <span mix={trace.icon()}>{handle.props.section === 'completed' ? <ListChecksIcon /> : <ListTodoIcon />}</span>
      <span mix={trace.title()}>{handle.props.children}</span>
    </span>
  )
}

export interface QueueLineProps extends QueueStatusOptions {
  /** The title. */
  children?: RemixNode
}

/**
 * A todo's line: its status icon, its title, and " (in progress)" in hidden
 * words while the agent works on it. The `queue.item()` around it gives it
 * its shimmer.
 */
export function QueueLine(handle: Handle<QueueLineProps>) {
  return () => {
    let { status, running, children } = handle.props

    return (
      <span mix={trace.line()}>
        <span mix={trace.icon()}>
          <TodoIcon status={status} />
        </span>
        <span mix={trace.title()}>{children}</span>
        <span mix={trace.status()}>{queueStatusWords({ status, running })}</span>
      </span>
    )
  }
}

export interface QueueSectionsProps {
  todos: readonly QueueTodo[]
  /**
   * Whether the agent still works on the list. The todo in progress
   * shimmers, and screen readers hear it's in progress, only while it does.
   */
  running?: boolean
  /** The sections that start open. Defaults to both. */
  defaultOpen?: readonly QueueSection[]
  /** The title of the section of todos left. Defaults to "2 to do". */
  pendingTitle?: (count: number) => string
  /** The title of the section of todos done. Defaults to "1 completed". */
  completedTitle?: (count: number) => string
}

/**
 * The section of todos left and the one of todos done from plain data, keyed
 * by your IDs. Render it inside your list, an element with `queue()`. A
 * section without todos isn't shown. A todo that moves to the other section
 * is a new row there, and keeps its description open if the reader opened it.
 */
export function QueueSections(handle: Handle<QueueSectionsProps>) {
  // The todos whose description the reader opened, by ID.
  let opened = new Set<string>()

  function onTodoChange(id: string) {
    return onCollapsibleChange((event) => {
      // Listeners around the list hear the event next and may still cancel it.
      queueMicrotask(() => {
        if (event.defaultPrevented || handle.signal.aborted) return
        if (event.open) opened.add(id)
        else opened.delete(id)
        void handle.update()
      })
    })
  }

  return () => {
    let {
      todos,
      running = false,
      defaultOpen = ['pending', 'completed'],
      pendingTitle = (count) => `${count} to do`,
      completedTitle = (count) => `${count} completed`,
    } = handle.props
    for (let id of opened) if (!todos.some((todo) => todo.id === id)) opened.delete(id)

    let sections = [
      { name: 'pending', title: pendingTitle, todos: todos.filter((todo) => todo.status !== 'completed') },
      { name: 'completed', title: completedTitle, todos: todos.filter((todo) => todo.status === 'completed') },
    ] as const

    return sections.map(({ name, title, todos }) =>
      todos.length === 0 ? null : (
        <collapsible.Context key={name} defaultOpen={defaultOpen.includes(name)}>
          <div mix={queue.section({ name })}>
            <button mix={[queue.trigger(), collapsible.trigger()]}>
              <QueueSectionLine section={name}>{title(todos.length)}</QueueSectionLine>
            </button>
            <ul mix={[queue.content(), collapsible.panel()]}>
              {todos.map(({ id, title, description, status }) => {
                let line = (
                  <QueueLine status={status} running={running}>
                    {title}
                  </QueueLine>
                )
                return (
                  <collapsible.Context key={id} open={opened.has(id)}>
                    <li mix={[queue.item({ id, status, running }), onTodoChange(id)]}>
                      {description ? <button mix={[queue.trigger(), collapsible.trigger()]}>{line}</button> : line}
                      {description ? <div mix={[queue.description(), collapsible.panel()]}>{description}</div> : null}
                    </li>
                  </collapsible.Context>
                )
              })}
            </ul>
          </div>
        </collapsible.Context>
      ),
    )
  }
}

/**
 * Todos with descriptions, with each element and its roles written out: each
 * todo with a description opens to show it. The completed section starts
 * closed.
 */
export const QueueExample = clientEntry(import.meta.url, function QueueExample() {
  let left: QueueTodo[] = [
    {
      id: 'focus-ring',
      title: 'Fix the focus ring on the select trigger',
      description: 'It is clipped by overflow: hidden on the field.',
      status: 'in_progress',
    },
    { id: 'snapshots', title: 'Update the registry snapshots', status: 'pending' },
    {
      id: 'combobox-tests',
      title: 'Add tests for the combobox',
      description: 'Typing, clearing and keyboard selection.',
      status: 'pending',
    },
  ]
  let done: QueueTodo[] = [
    {
      id: 'guide',
      title: 'Write the migration guide',
      description: 'Cover the renamed props and the new data attributes.',
      status: 'completed',
    },
    { id: 'changeset', title: 'Add a changeset', status: 'completed' },
  ]

  function renderTodo({ id, title, description, status }: QueueTodo) {
    let line = (
      <QueueLine status={status} running>
        {title}
      </QueueLine>
    )
    return (
      <collapsible.Context key={id}>
        <li mix={queue.item({ id, status, running: true })}>
          {description ? <button mix={[queue.trigger(), collapsible.trigger()]}>{line}</button> : line}
          {description ? <div mix={[queue.description(), collapsible.panel()]}>{description}</div> : null}
        </li>
      </collapsible.Context>
    )
  }

  return () => (
    <div mix={[queue(), css({ maxWidth: '24rem' })]}>
      <collapsible.Context defaultOpen>
        <div mix={queue.section({ name: 'pending' })}>
          <button mix={[queue.trigger(), collapsible.trigger()]}>
            <QueueSectionLine section="pending">{left.length} to do</QueueSectionLine>
          </button>
          <ul mix={[queue.content(), collapsible.panel()]}>{left.map(renderTodo)}</ul>
        </div>
      </collapsible.Context>
      <collapsible.Context>
        <div mix={queue.section({ name: 'completed' })}>
          <button mix={[queue.trigger(), collapsible.trigger()]}>
            <QueueSectionLine section="completed">{done.length} completed</QueueSectionLine>
          </button>
          <ul mix={[queue.content(), collapsible.panel()]}>{done.map(renderTodo)}</ul>
        </div>
      </collapsible.Context>
    </div>
  )
})

const script = [
  { id: 'tokens', title: 'Add a dark variant to the theme tokens' },
  { id: 'cookie', title: 'Read the theme from a cookie' },
  { id: 'toggle', title: 'Add a toggle to the settings page' },
  { id: 'contrast', title: 'Check contrast on the charts' },
]

/** The list once the agent finished `current` todos and works on the next one. */
export function scriptedTodos(current: number): QueueTodo[] {
  return script.map((todo, index) => ({
    ...todo,
    status: index < current ? 'completed' : index === current ? 'in_progress' : 'pending',
  }))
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
 * A todo list the agent works through, played from a script: each todo
 * moves to the completed section once it's done. Stop leaves the todo in
 * progress where it is. It starts with the finished list, so the page shows
 * it before the script runs.
 */
export const QueueDemo = clientEntry(import.meta.url, function QueueDemo(handle: Handle<{ interval?: number }>) {
  let current = script.length
  let running = false
  let timer: ReturnType<typeof setInterval> | undefined
  let stopTimer = () => clearInterval(timer)
  handle.signal.addEventListener('abort', stopTimer)

  function start() {
    stopTimer()
    current = 0
    running = true
    timer = setInterval(() => {
      current++
      if (current >= script.length) stop()
      else void handle.update()
    }, handle.props.interval ?? 1400)
    void handle.update()
  }

  function stop() {
    stopTimer()
    running = false
    void handle.update()
  }

  return () => (
    <div mix={demoStyles}>
      <div mix={queue({ announce: true })}>
        <QueueSections todos={scriptedTodos(current)} running={running} />
      </div>
      <button mix={[button({ variant: 'outline', size: 'sm' }), on('click', () => (running ? stop() : start()))]}>
        {running ? 'Stop' : 'Run again'}
      </button>
    </div>
  )
})
