// RemixCN Queue mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { trace, traceStatusWords } from '#remixcn/lib/trace-mixins.tsx'
import type { TraceStatus } from '#remixcn/lib/trace-mixins.tsx'

export const queueTodoStatuses = ['pending', 'in_progress', 'completed'] as const

/** The statuses of the AI SDK's todo tools: waiting, being worked on, or done. */
export type QueueTodoStatus = (typeof queueTodoStatuses)[number]

export interface QueueOptions {
  /** Reads each todo that starts or stops through a polite live region, as Trace does. Off by default. */
  announce?: boolean
}

export interface QueueSectionOptions {
  /** The section's name, such as `pending`, written as `data-queue-section`. */
  name: string
}

export interface QueueStatusOptions {
  status: QueueTodoStatus
  /** Whether the agent still works on the list. Only then does the todo in progress shimmer and say so. */
  running?: boolean
}

export interface QueueItemOptions extends QueueStatusOptions {
  /** Your ID for the todo, unique within the list, so keyboard focus finds it in its new section. */
  id: string
}

function traceStatus({ status, running = false }: QueueStatusOptions): TraceStatus | undefined {
  return running && status === 'in_progress' ? 'running' : undefined
}

/** A todo's hidden words, for `trace.status()` after its title: " (in progress)" while the agent works on it, else ''. */
export function queueStatusWords(options: QueueStatusOptions): string {
  return traceStatusWords(traceStatus(options))
}

const triggerSlot = '[data-slot="trace-trigger"]'

/** The ID of the todo in `root` whose trigger has keyboard focus. */
function focusedTodo(root: HTMLElement) {
  let active = root.ownerDocument.activeElement
  if (!active || !root.contains(active) || !active.matches(triggerSlot)) return undefined
  return active.closest('[data-todo-id]')?.getAttribute('data-todo-id') ?? undefined
}

/** Focuses the todo's trigger again once the update left focus nowhere, as when the todo moved to another section. */
function refocus(root: HTMLElement, id: string) {
  let document = root.ownerDocument
  let active = document.activeElement
  if (active && active !== document.body && active.isConnected) return
  let item = [...root.querySelectorAll('[data-todo-id]')].find((todo) => todo.getAttribute('data-todo-id') === id)
  let trigger = item?.querySelector<HTMLElement>(triggerSlot)
  trigger?.focus()
  if (!item || document.activeElement === trigger) return
  item.closest('[data-queue-section]')?.querySelector<HTMLElement>(`:scope > ${triggerSlot}`)?.focus()
}

const keepFocus = createMixin<HTMLElement>(
  (handle) => {
    let root: HTMLElement | undefined
    handle.addEventListener('insert', (event) => {
      root = event.node
    })
    handle.addEventListener('remove', () => {
      root = undefined
    })

    return () => {
      // The render still sees the rows as they were.
      let focused = root && focusedTodo(root)
      if (focused !== undefined) handle.queueTask((node) => refocus(node, focused))
      return <handle.element />
    }
  },
  { ssr: false },
)

/**
 * The todo list on the element you render, such as a `<div>` around its
 * sections. When a focused todo moves to another section, focus moves with
 * it, or to the section's row while that's closed.
 */
function look({ announce }: QueueOptions = {}): MixInput<HTMLElement> {
  return [trace({ announce }), keepFocus()]
}

/** A section on the element you render around its row and its todos, inside a `collapsible.Context`. */
function section({ name }: QueueSectionOptions): MixInput<HTMLElement> {
  return attrs({ 'data-queue-section': name })
}

/** A section's or todo's line as its `<button>`, beside `collapsible.trigger()`, with Trace's chevron. */
function trigger(): MixInput<HTMLButtonElement> {
  return trace.trigger()
}

// Only while it shows, so a closed list stays hidden without the theme's reset.
const listRule = css({
  listStyle: 'none',
  '&:not([hidden])': { display: 'flex', flexDirection: 'column', gap: 'calc(var(--spacing) * 2)' },
})

/** The `<ul>` of a section's todos, beside `collapsible.panel()`. Its role keeps it a list in Safari without markers. */
function content(): MixInput<HTMLElement> {
  return [trace.content(), listRule, attrs({ role: 'list' })]
}

/** One todo on an `<li>`, around its line, or around a trigger that holds the line and its description. */
function item({ id, ...options }: QueueItemOptions): MixInput<HTMLElement> {
  return [attrs({ 'data-todo-id': id, 'data-todo-status': options.status }), trace({ status: traceStatus(options) })]
}

/** A todo's description, beside `collapsible.panel()` in a `collapsible.Context` around the todo. */
function description(): MixInput<HTMLElement> {
  return trace.content()
}

/** Queue's roles on the elements you render. A `collapsible.Context` around each section and todo holds whether it's open. */
export const queue = Object.assign(look, {
  section,
  trigger,
  content,
  item,
  description,
})
