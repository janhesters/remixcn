// RemixCN Plan mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { trace, traceStatusWords } from '#remixcn/lib/trace-mixins.tsx'
import type { TraceStatus } from '#remixcn/lib/trace-mixins.tsx'

export const planStepStatuses = ['done', 'active', 'pending'] as const

/** Where a step of the plan stands. */
export type PlanStepStatus = (typeof planStepStatuses)[number]

export interface PlanStepOptions {
  /** Where the step stands. */
  status: PlanStepStatus
  /**
   * Whether the plan still streams, true by default. Pass false once it
   * stopped, so a step left active no longer runs.
   */
  streaming?: boolean
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

function stepTraceStatus({ status, streaming = true }: PlanStepOptions): TraceStatus | undefined {
  if (status === 'pending') return 'pending'
  return status === 'active' && streaming ? 'running' : undefined
}

/**
 * A step's status in words, for `trace.status()` after its title: " (in
 * progress)", " (not started)", " (not finished)" for a step left active once
 * the stream stopped, and '' for a done one.
 */
export function planStepWords(options: PlanStepOptions): string {
  if (options.status === 'active' && options.streaming === false) return ' (not finished)'
  return traceStatusWords(stepTraceStatus(options))
}

/** "2 of 4 done", from the steps' statuses. */
export function planProgress(steps: ReadonlyArray<{ status: PlanStepStatus }>): string {
  let done = steps.filter((step) => step.status === 'done').length
  return `${done} of ${steps.length} done`
}

const rowRule = css({ display: 'flex', flexDirection: 'column', width: '100%', minWidth: 0 })

/** The plan's row on the element you render, such as a `<div>` in a list with `trace()`. */
function look(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'plan' }), rowRule]
}

const headerRule = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  columnGap: space(2),
  rowGap: space(1),
  minWidth: 0,
})

/** The line of a plan with an action: its trigger, then `plan.action()`. */
function header(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'plan-header' }), headerRule]
}

// The trigger takes the room the actions leave, up to its content's width.
// Below 10rem, the actions move under it instead of squeezing its title.
const triggerRule = css({
  ':where([data-slot="plan-header"]) > &': { flex: '1 1 10rem', maxWidth: 'max-content' },
})

/** The plan's line as its `<button>`, beside `collapsible.trigger()`, with Trace's chevron. */
function trigger(): MixInput<HTMLButtonElement> {
  return [attrs({ 'data-slot': 'plan-trigger' }), trace.trigger(), triggerRule]
}

const actionRule = css({
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  gap: space(1),
  marginInlineStart: 'auto',
})

/** Buttons for the plan, such as Edit, after its trigger in `plan.header()`, since a button can't hold another. */
function action(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'plan-action' }), actionRule]
}

const stepList = { display: 'flex', flexDirection: 'column', gap: space(2), listStyle: 'none' } as const
const contentRule = css({ ...stepList, '& > p': { margin: 0 }, '& > ol': { ...stepList, margin: 0, padding: 0 } })

/**
 * The plan's detail beside `collapsible.panel()`: the `<ol>` of its steps, or
 * an element around a description and that `<ol>`.
 */
function content(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'plan-content' }), trace.content(), contentRule]
}

/**
 * One step, on an `<li>`: a line of Trace with its icon, title and
 * `planStepWords()`. An active step shimmers while the plan streams, and one
 * that's pending dims its icon.
 */
function step(options: PlanStepOptions): MixInput<HTMLElement> {
  return [attrs({ 'data-plan-step': options.status }), trace.line({ status: stepTraceStatus(options) })]
}

const footerRule = css({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: space(2),
  marginBlockStart: space(2),
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& > p': { margin: 0 },
})

/** A row under the plan, such as a button that starts it. */
function footer(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'plan-footer' }), footerRule]
}

/**
 * Plan's roles on the elements you render, inside a `collapsible.Context`
 * that holds whether the plan is open.
 */
export const plan = Object.assign(look, {
  header,
  trigger,
  action,
  content,
  step,
  footer,
})
