// RemixCN Stack Trace mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { trace } from '#remixcn/lib/trace-mixins.tsx'

/** One line of a stack, with what could be read from it. */
export interface StackFrame {
  /** The line as it came, trimmed. */
  text: string
  /** The function, such as "seedUsers", when the line names one. */
  name?: string
  /** The file or URL, such as "prisma/seed.ts". */
  file?: string
  line?: number
  column?: number
  /** A frame of a dependency or the runtime: from node_modules, node: or internal/, or the engine's own code. */
  internal: boolean
}

export interface ParsedStack {
  /** The error's type and message: every line before the first frame. */
  error: string
  frames: StackFrame[]
}

// V8: "at name (file:1:2)", "at async name (file:1:2)" or "at file:1:2".
const v8Frame = /^at (?:async )?(?:(.+?) \((.+):(\d+):(\d+)\)|(.+):(\d+):(\d+))$/
// Firefox and Safari: "name@file:1:2", with an empty name for an anonymous function
// and a name with a space for Safari's "global code" or Firefox's "setTimeout handler*retry".
const atFrame = /^([^@]*)@(.+):(\d+):(\d+)$/
// A message that ends in a source location, such as "Error: Could not read @ https://x/a.ts:8:3",
// isn't a frame: no engine's name ends in a space or holds a colon and a space.
const messageName = /\s$|:\s/
// A function of the engine: "at JSON.parse (<anonymous>)" in V8, "parse@[native code]" in Safari.
const nativeFrame = /^(?:at (?:async )?(.+?) \((?:<anonymous>|native)\)|([^@]*)@\[native code\])$/
const internalFile = /(?:^|[/\\])node_modules[/\\]|^node:|^internal[/\\]/

function frame(text: string, name: string | undefined, file: string, line: string, column: string): StackFrame {
  return {
    text,
    ...(name ? { name } : {}),
    file,
    line: Number(line),
    column: Number(column),
    internal: internalFile.test(file),
  }
}

/** Reads one line of a stack. A line in no known form keeps its text, and counts as your own code. */
export function parseStackFrame(line: string): StackFrame | undefined {
  let text = line.trim()
  let v8 = v8Frame.exec(text)
  if (v8) {
    return v8[2] !== undefined
      ? frame(text, v8[1], v8[2], v8[3] ?? '', v8[4] ?? '')
      : frame(text, undefined, v8[5] ?? '', v8[6] ?? '', v8[7] ?? '')
  }
  let at = atFrame.exec(text)
  if (at && !messageName.test(at[1] ?? '')) return frame(text, at[1], at[2] ?? '', at[3] ?? '', at[4] ?? '')
  let native = nativeFrame.exec(text)
  if (native) {
    let name = native[1] ?? native[2]
    return { text, ...(name ? { name } : {}), internal: true }
  }
  return undefined
}

/**
 * Splits an error's stack, such as error.stack or a failed tool's
 * errorText, into the error and its frames. The error is every line before
 * the first frame, and empty for a stack that starts with its frames, as
 * Firefox's and Safari's error.stack does. A line after the first frame in
 * no known form, such as "... 3 more", stays as a frame of text.
 */
export function parseStack(stack: string): ParsedStack {
  let lines = stack.replace(/\r\n?/g, '\n').split('\n')
  let first = lines.findIndex((line) => parseStackFrame(line) !== undefined)
  let head = first === -1 ? lines : lines.slice(0, first)
  let frames = (first === -1 ? [] : lines.slice(first))
    .map((line) => line.trim())
    .filter((line) => line !== '')
    .map((line) => parseStackFrame(line) ?? { text: line, internal: false })

  return {
    error: head
      .map((line) => line.trim())
      .filter((line) => line !== '')
      .join('\n'),
    frames,
  }
}

/** Where a frame points, such as "seedUsers in prisma/seed.ts:27". */
export function stackFrameLabel(frame: StackFrame) {
  if (frame.file === undefined) return frame.text
  let place = `${frame.file}:${frame.line}`
  return frame.name ? `${frame.name} in ${place}` : place
}

// A link from stack text could carry a script. Only links that load a page
// or open an app, such as an editor, stay links.
const scriptProtocols = new Set(['javascript:', 'data:', 'vbscript:'])

/**
 * Whether a frame link is safe to render: anything but a javascript:, data:
 * or vbscript: URL. It reads the protocol as the browser's URL parser does,
 * which drops the control characters and spaces around a URL and the tabs and
 * newlines inside it, so "\u0001java\tscript:" is a script too. A link the
 * parser refuses goes nowhere, so it renders as text.
 */
export function isSafeFrameHref(href: string) {
  try {
    return !scriptProtocols.has(new URL(href, 'https://example.invalid/').protocol)
  } catch {
    return false
  }
}

/** The words of the parts. Translate them. */
export interface StackTraceLabels {
  /** Before the error in the title, such as "Failed". */
  failed: string
  /** The row that holds the framework frames. */
  frameworkFrames: (count: number) => string
}

export const stackTraceLabels: StackTraceLabels = {
  failed: 'Failed',
  frameworkFrames: (count) => (count === 1 ? '1 framework frame' : `${count} framework frames`),
}

export interface StackTraceTitleOptions {
  /** The error's type and message, such as String(error), for a stack without them. */
  error?: string
  labels?: Partial<StackTraceLabels>
}

/** The error of a stack, given or read from its lines, without empty lines around it. */
export function stackTraceError(stack: string, error?: string): string {
  return error === undefined ? parseStack(stack).error : error.trim()
}

/** A failed row's title, such as "Failed: TypeError: …" with the error's first line, or "Failed" alone for a stack without one. */
export function stackTraceTitle(stack: string, { error, labels }: StackTraceTitleOptions = {}): string {
  let failed = labels?.failed ?? stackTraceLabels.failed
  let headline = stackTraceError(stack, error).split('\n')[0]
  return headline ? `${failed}: ${headline}` : failed
}

const triggerRule = css({ '&, &:enabled:hover': { color: 'var(--destructive)' } })

/**
 * The failed row's `<button>`, beside `collapsible.trigger()`: Trace's
 * trigger with a chevron, in the destructive color, around a line or a title
 * of its own. Say the failure in words too, as `stackTraceTitle()` does.
 */
function trigger(): MixInput<HTMLButtonElement> {
  return [attrs({ 'data-slot': 'stack-trace-trigger', 'data-status': 'error' }), trace.trigger(), triggerRule]
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const contentRule = css({ display: 'flex', flexDirection: 'column', gap: space(2) })

/** What the row opens to, beside `collapsible.panel()`, which keeps it in the document while closed: the error and its frames, stacked. */
function content(): MixInput<HTMLElement> {
  return [attrs({ 'data-slot': 'stack-trace-content' }), trace.content(), contentRule]
}

const errorRule = css({
  margin: 0,
  color: 'var(--destructive)',
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
})

/** The error's type and message on the element you render, such as a `<p>`, with its line breaks. */
function error(): MixInput<HTMLElement> {
  return [errorRule, attrs({ 'data-slot': 'stack-trace-error' })]
}

const framesRule = css({ maxHeight: '16rem' })

/** The `CodeBlockContent` that holds the framework frames: it scrolls past 16rem. */
function frames(): MixInput<HTMLElement> {
  return framesRule
}

/**
 * Stack Trace's roles on the elements you render: a failed call's trigger
 * and detail, in a `collapsible.Context` that holds whether it's open.
 */
export const stackTrace = { trigger, content, error, frames }
