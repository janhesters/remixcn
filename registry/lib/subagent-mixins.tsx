// RemixCN Subagent mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { spokenText } from '#remixcn/lib/announce.tsx'
import { announceTrace, trace, traceStatusWords } from '#remixcn/lib/trace-mixins.tsx'
import type { TraceStatus } from '#remixcn/lib/trace-mixins.tsx'
import { badge } from '#remixcn/ui/badge.tsx'

export const subagentStatuses = ['running', 'done', 'error', 'cancelled'] as const

/** Where the work stands: still running, done, failed, or stopped before it finished. */
export type SubagentStatus = (typeof subagentStatuses)[number]

/** The Trace status a row shows. Done and cancelled work shows none: its title and words say it. */
function traceStatus(status?: SubagentStatus): TraceStatus | undefined {
  return status === 'running' || status === 'error' ? status : undefined
}

/** The hidden words after a title, such as " (failed)", for `trace.status()`. Done and cancelled work has none. */
export function subagentStatusWords(status: SubagentStatus): string {
  return traceStatusWords(traceStatus(status))
}

export interface SubagentOptions {
  /** Where the run or call stands. It colors the row's line, and a change is announced. */
  status: SubagentStatus
}

/**
 * The row of one run or tool call, on the element around its trigger and
 * detail, or around its line alone while there's nothing to open. Keep the
 * element when the line becomes a trigger, and a Trace that announces still
 * reads the new status.
 */
function look({ status }: SubagentOptions): MixInput<HTMLElement> {
  return [attrs({ 'data-subagent-status': status }), trace({ status: traceStatus(status) })]
}

export interface SubagentTriggerOptions {
  /**
   * Where the run stands, for a trigger that holds only its text, in no
   * `subagent()` row. Its name then ends with the status words, such as
   * " (failed)", also in the server's HTML. It turns red once it failed, and
   * a change is announced.
   */
  status?: SubagentStatus
}

// A trigger with its own status ends its name with the words, as the
// alternative text of its chevron's content, a zero-width space, as Task's
// does. A trigger that holds a line with its own words keeps only those, and
// an aria-label you give it still names it instead.
const triggerRule = css({
  '&[data-subagent-status="error"]': { color: 'var(--destructive)' },
  ...Object.fromEntries(
    subagentStatuses
      .map((status) => [status, subagentStatusWords(status)] as const)
      .filter(([, words]) => words)
      .map(([status, words]) => [
        `&[data-subagent-status="${status}"]:not(:has([data-slot="trace-status"]))::after`,
        { content: `"\\200B" / ${JSON.stringify(words)}` },
      ]),
  ),
})

const triggerMixin = createMixin<HTMLButtonElement, [options: SubagentTriggerOptions]>((handle) => {
  let rendered = false
  let shown: SubagentStatus | undefined

  return ({ status }) => {
    if (rendered && status !== shown) {
      // A row around it that says the same words is read once with it.
      handle.queueTask((node) => {
        let words = node.querySelector('[data-slot="trace-status"]') ? '' : traceStatusWords(traceStatus(status))
        announceTrace(node, spokenText(node) + words)
      })
    }
    rendered = true
    shown = status

    return (
      <handle.element
        data-subagent-status={status}
        mix={[attrs({ 'data-slot': 'subagent-trigger' }), trace.trigger(), triggerRule]}
      />
    )
  }
})

/** A row's `<button>`, beside `collapsible.trigger()`, around its line or its text. */
function trigger(options: SubagentTriggerOptions = {}): MixInput<HTMLButtonElement> {
  return triggerMixin(options)
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const contentRule = css({
  '&:not([hidden])': { display: 'flex', flexDirection: 'column', gap: space(3) },
  '& > p': { margin: 0, whiteSpace: 'pre-wrap' },
})

/** A row's detail beside `collapsible.panel()`, stacked: the model and tools, the task, the steps and the result. */
function content(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'subagent-content' }), trace.content(), contentRule]
}

const detailsRule = css({ display: 'flex', flexWrap: 'wrap', gap: space(1.5) })

/** The badges of a run's model and tools, in a row that wraps. */
function details(): MixInput<HTMLElement> {
  return [detailsRule, attrs({ 'data-slot': 'subagent-details' })]
}

const toolRule = css({ fontFamily: 'var(--font-mono)' })

/** A badge with the name of a tool the run may use. */
function tool(): MixInput<HTMLElement> {
  return [badge({ variant: 'outline' }), toolRule]
}

const outputRule = css({ maxHeight: '16rem' })

/** The `CodeBlockContent` of a call's output: it scrolls past 16rem. */
function output(): MixInput<HTMLElement> {
  return outputRule
}

/**
 * Subagent's roles on the elements you render, inside a `collapsible.Context`
 * that holds whether the row is open, and a `trace()` list around the rows.
 */
export const subagent = Object.assign(look, {
  trigger,
  content,
  details,
  tool,
  output,
})
