// RemixCN Task mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { spokenText } from '#remixcn/lib/announce.tsx'
import { announceTrace, trace, traceStatusWords } from '#remixcn/lib/trace-mixins.tsx'
import type { TraceStatus } from '#remixcn/lib/trace-mixins.tsx'

export const taskStatuses = ['running', 'done', 'error', 'cancelled'] as const

/** Where the work stands: still running, done, failed, or stopped before it finished. */
export type TaskStatus = (typeof taskStatuses)[number]

export interface TaskOptions {
  /** Where the task stands. Its line takes it, and a list with `trace({ announce: true })` reads a change. */
  status: TaskStatus
  /** Your ID for the task, written as `data-task-id`, so a listener around the list can tell whose change it hears. */
  id?: string
}

export interface TaskTriggerOptions {
  /**
   * Where the task stands, for a trigger that holds its title as text,
   * without a `task()` row around it. Its name then ends with the status
   * words, such as " (failed)", also in the server's HTML.
   */
  status?: TaskStatus
}

export interface TaskStepOptions {
  /** Where the step stands. Its line takes it, and a list that announces reads a change. */
  status: TaskStatus
}

/** The Trace status a line shows. Done and cancelled work shows none: its title and words say it. */
function traceStatus(status?: TaskStatus): TraceStatus | undefined {
  return status === 'running' || status === 'error' ? status : undefined
}

/** The hidden words after a title, for `trace.status()`: " (in progress)", " (failed)", and '' for the others. */
export function taskStatusWords(status?: TaskStatus): string {
  return traceStatusWords(traceStatus(status))
}

/** A task's row on the element you render in a list with `trace()`, around its trigger and steps. */
function look({ status, id }: TaskOptions): MixInput<HTMLElement> {
  return [attrs({ 'data-task-status': status, 'data-task-id': id }), trace({ status: traceStatus(status) })]
}

// A trigger with its own status ends its name with the words, as the
// alternative text of its chevron's content, a zero-width space, which draws
// nothing. Chromium leaves the alternative text of empty content out of a flex
// button's name. An aria-label you give it still names it instead.
const statusRule = css({
  '&[data-task-status="error"]': { color: 'var(--destructive)' },
  ...Object.fromEntries(
    taskStatuses
      .map((status) => [status, taskStatusWords(status)] as const)
      .filter(([, words]) => words)
      .map(([status, words]) => [
        `&[data-task-status="${status}"]::after`,
        { content: `"\\200B" / ${JSON.stringify(words)}` },
      ]),
  ),
})

const triggerStatus = createMixin<HTMLButtonElement, [status?: TaskStatus]>((handle) => {
  let rendered = false
  // The last status, so a change is announced once, and the first render never is.
  let shown: TraceStatus | undefined

  return (status) => {
    let next = traceStatus(status)
    if (rendered && next !== shown) {
      handle.queueTask((node) => {
        // Inside a task() row, the row announces the change.
        if (node.parentElement?.hasAttribute('data-task-status')) return
        let words = node.querySelector('[data-slot="trace-status"]') ? '' : taskStatusWords(status)
        announceTrace(node, spokenText(node) + words)
      })
    }
    rendered = true
    shown = next

    return <handle.element data-task-status={status} mix={statusRule} />
  }
})

/**
 * The task's line as its `<button>`, beside `collapsible.trigger()`, with
 * Trace's chevron. Give it `status` only when it holds its title as text,
 * without a `task()` row and a line around it.
 */
function trigger({ status }: TaskTriggerOptions = {}): MixInput<HTMLButtonElement> {
  return [trace.trigger(), triggerStatus(status)]
}

// Only while it shows, so a closed list stays hidden without the theme's reset.
const stepsRule = css({
  listStyle: 'none',
  '&:not([hidden])': { display: 'flex', flexDirection: 'column', gap: 'calc(var(--spacing) * 2)' },
})

/** The `<ul>` of the task's steps, beside `collapsible.panel()`. Its role keeps it a list in Safari without markers. */
function content(): MixInput<HTMLElement> {
  return [trace.content(), stepsRule, attrs({ role: 'list' })]
}

/** One step on an `<li>`, around its line, or around a link that holds the line. */
function step({ status }: TaskStepOptions): MixInput<HTMLElement> {
  return [attrs({ 'data-step-status': status }), trace({ status: traceStatus(status) })]
}

/**
 * Task's roles on the elements you render, inside a `collapsible.Context`
 * that holds whether the task is open.
 */
export const task = Object.assign(look, {
  trigger,
  content,
  step,
})
