// RemixCN Reasoning mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { trace, traceStatusWords } from '#remixcn/lib/trace-mixins.tsx'
import type { TraceStatus } from '#remixcn/lib/trace-mixins.tsx'

export interface ReasoningOptions {
  /** Whether the model is still thinking. The row's line then shimmers and its status change is announced. */
  streaming?: boolean
  /** Reads the row's status change, such as from thinking to done, through a polite live region. Off by default. */
  announce?: boolean
}

/** Trace's status for a row that streams, or none for one that's done. */
export function reasoningStatus(streaming = false): TraceStatus | undefined {
  return streaming ? 'running' : undefined
}

/** The hidden words after the title, " (in progress)" while it streams, for `trace.status()`. */
export function reasoningStatusWords(streaming = false): string {
  return traceStatusWords(reasoningStatus(streaming))
}

/** Formats seconds as "5s" or "1m 4s". */
export function formatReasoningDuration(seconds: number): string {
  let whole = Math.max(0, Math.round(seconds))
  let minutes = Math.floor(whole / 60)
  return minutes > 0 ? `${minutes}m ${whole % 60}s` : `${whole}s`
}

/**
 * The row, on the element around its trigger and text, such as a `<div>` in
 * a `collapsible.Context`, or around its line alone while there's no text.
 */
function look({ streaming = false, announce }: ReasoningOptions = {}): MixInput<HTMLElement> {
  return [
    trace({ status: reasoningStatus(streaming), announce }),
    attrs({ 'data-streaming': streaming ? '' : undefined }),
  ]
}

export interface ReasoningTriggerOptions {
  /** Whether the model is still thinking, which the button marks with `data-streaming`. */
  streaming?: boolean
  /**
   * How long the model thought, in seconds, which the button marks with
   * `data-seconds` once it's done. A mixin can't add text, so the line inside,
   * such as `ReasoningLine`, shows it.
   */
  seconds?: number
}

/** The row's `<button>`, beside `collapsible.trigger()`, around its line. */
function trigger({ streaming = false, seconds }: ReasoningTriggerOptions = {}): MixInput<HTMLButtonElement> {
  return [
    attrs({
      'data-slot': 'reasoning-trigger',
      'data-streaming': streaming ? '' : undefined,
      'data-seconds': !streaming && seconds !== undefined ? String(Math.max(0, Math.round(seconds))) : undefined,
    }),
    trace.trigger(),
  ]
}

const contentRule = css({ whiteSpace: 'pre-wrap' })

/** The text, beside `collapsible.panel()`, which keeps it in the document while closed. Line breaks stay. */
function content(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'reasoning-content' }), trace.content(), contentRule]
}

/**
 * Reasoning's roles on the elements you render, inside a `collapsible.Context`
 * that holds whether the row is open.
 */
export const reasoning = Object.assign(look, {
  trigger,
  content,
})
