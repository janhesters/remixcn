// RemixCN Tool mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { spokenText } from '#remixcn/lib/announce.tsx'
import { mergeStyles, shimmer } from '#remixcn/lib/styles.ts'
import { announceTrace, trace, traceStatusWords } from '#remixcn/lib/trace-mixins.tsx'
import type { TraceStatus } from '#remixcn/lib/trace-mixins.tsx'
import { codeBlock } from '#remixcn/ui/code-block.tsx'

/** The states of a tool call, with the AI SDK's names for its tool parts. */
export const toolStates = [
  'input-streaming',
  'input-available',
  'approval-requested',
  'approval-responded',
  'output-available',
  'output-error',
  'output-denied',
] as const

export type ToolState = (typeof toolStates)[number]

/** A tool call as plain data, such as one an AI SDK tool part maps to. Every text renders as text. */
export interface ToolPart {
  /** The call's id, such as the AI SDK's toolCallId. Key rows by it. */
  id: string
  state: ToolState
  /** What the call does, in a few words, such as the command "git status --short". The title puts a verb before it. */
  action: string
  /** The call's input as text, such as the command or its JSON arguments. */
  input?: string
  /** The call's result as text, for output-available. */
  output?: string
  /** What went wrong, for output-error. */
  errorText?: string
  /** The person's answer, for approval-responded. */
  approved?: boolean
}

/** The verb before the action in each title. Translate them, or name another kind of tool, such as "Read". */
export interface ToolVerbs {
  running: string
  done: string
  failed: string
  denied: string
  waiting: string
  approval: string
}

export const toolVerbs: ToolVerbs = {
  running: 'Running',
  done: 'Ran',
  failed: 'Failed to run',
  denied: 'Denied',
  waiting: 'Waiting to run',
  approval: 'Waiting for approval to run',
}

/** The labels above the input and the result, shown when a row holds both. */
export interface ToolLabels {
  input: string
  output: string
  error: string
}

export const toolLabels: ToolLabels = { input: 'Input', output: 'Output', error: 'Error' }

/** How a row shows a call: the line's status, the verb of its title, and the result its detail holds. */
export interface ToolView {
  status?: TraceStatus
  verb: keyof ToolVerbs
  result?: 'output' | 'error'
}

export interface ToolViewOptions {
  /** Whether the chat still streams the message. A call without output fails once it stops, unless it's waiting. */
  streaming?: boolean
  /** The call runs in the browser and its output hasn't come back yet, so it waits instead of failing. */
  waiting?: boolean
}

/**
 * Maps a call's state to how its row shows it. A pending approval and a
 * call that runs in the browser wait; a denied call is done, without a
 * status; a call without output fails once the chat stops streaming.
 */
export function toolView(part: Pick<ToolPart, 'state' | 'approved'>, options: ToolViewOptions = {}): ToolView {
  switch (part.state) {
    case 'output-available':
      return { verb: 'done', result: 'output' }
    case 'output-error':
      return { status: 'error', verb: 'failed', result: 'error' }
    case 'output-denied':
      return { verb: 'denied' }
    case 'approval-requested':
      return { status: 'pending', verb: 'approval' }
    case 'approval-responded':
      return part.approved ? { status: 'running', verb: 'running' } : { verb: 'denied' }
    case 'input-streaming':
    case 'input-available':
      if (options.streaming) return { status: 'running', verb: 'running' }
      if (options.waiting) return { status: 'pending', verb: 'waiting' }
      return { status: 'error', verb: 'failed' }
  }
}

/** A row's title, such as "Ran git status --short": the verb of its view before the action. */
export function toolTitle(part: Pick<ToolPart, 'action'>, view: ToolView, verbs: Partial<ToolVerbs> = {}): string {
  return `${{ ...toolVerbs, ...verbs }[view.verb]} ${part.action}`
}

/** The hidden words after a row's title, such as " (failed)", for `trace.status()`. */
export function toolStatusWords(view: ToolView): string {
  return traceStatusWords(view.status)
}

/** The text a row's detail holds: the input, then the output or the error its view shows. Empty text is left out. */
export interface ToolDetail {
  input?: string
  result?: string
  /** Whether the result is the call's error. */
  failed: boolean
}

/** What a row's detail holds. With neither input nor result, the row is its line alone. */
export function toolDetail(part: ToolPart, view: ToolView): ToolDetail {
  let failed = view.result === 'error'
  let result = view.result === 'output' ? part.output : failed ? part.errorText : undefined
  return { input: part.input || undefined, result: result || undefined, failed }
}

export interface ToolOptions extends ToolViewOptions {
  /** The call's state. It gives the element its status, which colors and shimmers it and is announced when it changes. */
  state: ToolState
  /** The person's answer, for approval-responded. */
  approved?: boolean
}

const traceLine = '[data-slot="trace-line"]'

function statusOf({ state, approved, streaming, waiting }: ToolOptions) {
  return toolView({ state, approved }, { streaming, waiting }).status
}

/**
 * Reads a trigger's status changes through the nearest Trace around it that
 * announces, unless the trigger holds a line, which reads its own. The
 * first render never is.
 */
const announceTrigger = createMixin<HTMLElement, [status: TraceStatus | undefined]>((handle) => {
  let rendered = false
  let shown: TraceStatus | undefined

  return (status) => {
    if (!rendered) {
      rendered = true
      shown = status
    } else if (status !== shown) {
      shown = status
      handle.queueTask((node) => {
        if (node.querySelector(traceLine)) return
        let words = node.querySelector('[data-slot="trace-status"]') ? '' : traceStatusWords(status)
        announceTrace(node, spokenText(node) + words)
      })
    }
    return handle.element
  }
})

// A trigger with text of its own, not a line, takes the call's color and
// shimmer itself. A line inside takes them from its own status.
const ownText = `:not(:has(${traceLine}))`
const triggerRule = css(
  mergeStyles(
    { '&[data-status="error"], &[data-status="error"]:enabled:hover': { color: 'var(--destructive)' } },
    shimmer(`&[data-status="running"]${ownText}`),
  ),
)

/**
 * The call's `<button>`, beside `collapsible.trigger()`, in a
 * `collapsible.Context` with its detail: Trace's row trigger with a chevron,
 * which shows the call's state. Its text, or a `ToolLine` inside it, keeps
 * its node while the call goes from running to done, so a Trace that
 * announces reads the change.
 */
function trigger(options: ToolOptions): MixInput<HTMLButtonElement> {
  let status = statusOf(options)
  return [
    attrs({ 'data-slot': 'tool-trigger', 'data-tool-state': options.state, 'data-status': status }),
    trace.trigger(),
    triggerRule,
    announceTrigger(status),
  ]
}

/**
 * The call's line on the element you render, such as a `<span>`, inside its
 * trigger or alone while there's nothing to show: Trace's line with the
 * call's status, which colors it and is announced when it changes.
 */
function line(options: ToolOptions): MixInput<HTMLElement> {
  return [attrs({ 'data-tool-state': options.state }), trace.line({ status: statusOf(options) })]
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const contentRule = css({ display: 'flex', flexDirection: 'column', gap: space(2) })

/** The detail beside `collapsible.panel()`, which keeps it in the document while closed: the input and result, stacked. */
function content(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'tool-content' }), trace.content(), contentRule]
}

export interface ToolCodeOptions {
  /** Draws the block in the destructive colors, for an error. */
  failed?: boolean
}

/**
 * The input, result or error on the element you render, such as a `<div>`:
 * a small Code Block, destructive once `failed`. Put a `codeBlock.header()`
 * with its label in it when the row holds both, then the text in a
 * `CodeBlockContent` with `wrap` and `tool.text()`.
 */
function code({ failed = false }: ToolCodeOptions = {}): MixInput<HTMLElement> {
  return codeBlock({ variant: failed ? 'destructive' : 'default', size: 'sm' })
}

const textRule = css({ maxHeight: '16rem' })

/** The `CodeBlockContent` of a `tool.code()` block: it scrolls past 16rem. */
function text(): MixInput<HTMLElement> {
  return textRule
}

/**
 * Tool's roles on the elements you render: a call's trigger and detail in a
 * `collapsible.Context` that holds whether it's open, or its line alone, in
 * a `trace()` list.
 */
export const tool = { trigger, line, content, code, text }
