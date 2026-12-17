// RemixCN Terminal mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { createScrollFollow, followScroll } from '#remixcn/lib/scroll-follow.ts'
import type { ScrollFollow } from '#remixcn/lib/scroll-follow.ts'
import { trace } from '#remixcn/lib/trace-mixins.tsx'
import type { TraceStatus } from '#remixcn/lib/trace-mixins.tsx'

/** How a command went so far: what `terminal.trigger()` reads. */
export interface TerminalRunState {
  /** True while the command runs. */
  running?: boolean
  /** The exit code once the command ended: 0 for success. */
  exitCode?: number
  /** Why the command couldn't run, such as a tool error. */
  error?: string
}

/** A command and what it printed so far. */
export interface TerminalRun extends TerminalRunState {
  /** The command line, such as "pnpm build". */
  command: string
  /** The output so far, as plain text. Render it as text, never as HTML. */
  output?: string
}

/** How a command ended, or that it still runs. */
export type TerminalState = 'running' | 'succeeded' | 'exited' | 'failed'

/** What a row says about a command: its state, its Trace status and its title. */
export interface TerminalSummary {
  state: TerminalState
  status?: TraceStatus
  title: string
}

export interface TerminalOutputOptions {
  /** True while more output may arrive: it marks the output busy, and a new run follows its end again. */
  running?: boolean
}

function stateOf({ running, exitCode, error }: TerminalRunState): Omit<TerminalSummary, 'title'> {
  if (running) return { state: 'running', status: 'running' }
  if (error === undefined && exitCode === 0) return { state: 'succeeded' }
  if (error === undefined && exitCode !== undefined) return { state: 'exited', status: 'error' }
  return { state: 'failed', status: 'error' }
}

/**
 * Reads how a command went: running while it runs, succeeded on exit code
 * 0, exited on any other code, and failed when it couldn't run or ended
 * without an exit code. The title says so, such as "Ran pnpm build".
 */
export function summarizeTerminal(run: TerminalRun): TerminalSummary {
  let { command, exitCode } = run
  let summary = stateOf(run)
  let title =
    summary.state === 'running'
      ? `Running ${command}`
      : summary.state === 'succeeded'
        ? `Ran ${command}`
        : summary.state === 'exited'
          ? `${command} exited with code ${exitCode}`
          : `Failed to run ${command}`
  return { ...summary, title }
}

const triggerMixin = createMixin<HTMLButtonElement, [state: TerminalState]>((handle) => (state) => (
  <handle.element data-terminal={state} />
))

/**
 * A command's row trigger on your `<button>`, beside `collapsible.trigger()`:
 * `trace.trigger()` with the command's status, so a running command's title
 * shimmers, one that failed or exited with another code than 0 turns red,
 * and an announcing `trace()` around it reads each change. Put the
 * command's icon, title and status words inside, as a line's.
 */
function terminalTrigger(run: TerminalRunState = {}): MixInput<HTMLButtonElement> {
  let { state, status } = stateOf(run)
  return [trace.trigger({ status }), triggerMixin(state)]
}

const outputRule = css({ maxHeight: '16rem', overflow: 'auto' })

// A scroll toward the end counts once it gets within this many pixels of the
// end there was when it started, which covers rounding at zoom levels.
const aimSlack = 4

/**
 * Follows again once a scroll the reader started toward the end lands where
 * the end was when they started it, also when more lines arrived meanwhile.
 */
function resumeAtAim(node: HTMLElement, follower: ScrollFollow, signal: AbortSignal) {
  let aim = Infinity
  let top = node.scrollTop
  let listen = { passive: true, signal }
  let start = () => void (aim = node.scrollHeight - node.clientHeight)
  for (let type of ['wheel', 'keydown', 'pointerdown', 'touchstart']) node.addEventListener(type, start, listen)
  node.addEventListener(
    'scroll',
    () => {
      let back = node.scrollTop < top
      top = node.scrollTop
      if (back || follower.following) aim = Infinity
      else if (node.scrollTop >= aim - aimSlack) {
        aim = Infinity
        follower.scrollToEnd()
      }
    },
    listen,
  )
}

const outputMixin = createMixin<HTMLElement, [options: TerminalOutputOptions]>((handle) => {
  let follower = createScrollFollow({ signal: handle.signal })
  let running: boolean | undefined
  let watching: AbortController | undefined

  handle.addEventListener('insert', (event) => {
    watching?.abort()
    watching = new AbortController()
    resumeAtAim(event.node, follower, watching.signal)
  })
  handle.addEventListener('remove', () => watching?.abort())

  return ({ running: next = false }) => {
    // A new run starts at its end again, also after the reader scrolled back during the last one.
    if (next && running === false) handle.queueTask(() => follower.scrollToEnd())
    running = next

    return (
      <handle.element
        aria-busy={next ? 'true' : undefined}
        mix={[outputRule, attrs({ 'data-terminal-output': '' }), followScroll(follower)]}
      />
    )
  }
})

/**
 * A command's output on the scroll surface you render, such as Code Block's
 * `<pre>`: it scrolls past 16rem and follows its newest line while the
 * reader is at the end, with `followScroll()` from `scroll-follow.ts`. A
 * wheel, a touch or a key toward older lines keeps the reader's place, and
 * scrolling back to the end follows again, also when the scroll lands where
 * the end was as it started, after more lines arrived. While `running`, it's
 * busy, and a new run starts at its end.
 */
function output(options: TerminalOutputOptions = {}): MixInput<HTMLElement> {
  return outputMixin(options)
}

const emptyRule = css({ margin: 0, color: 'var(--muted-foreground)' })

/** Muted text in a row's detail for a command without output, such as "No output". */
function empty(): MixInput<HTMLElement> {
  return [emptyRule, attrs({ 'data-slot': 'terminal-empty' })]
}

/**
 * Terminal's roles on the elements you render. A command's row is a
 * `collapsible.Context` around its trigger and a `trace.content()` panel
 * that holds its output.
 */
export const terminal = { trigger: terminalTrigger, output, empty }
