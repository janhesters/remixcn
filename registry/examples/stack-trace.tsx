// RemixCN Stack Trace: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import {
  isSafeFrameHref,
  parseStack,
  stackFrameLabel,
  stackTrace,
  stackTraceError,
  stackTraceLabels,
  stackTraceTitle,
} from '#remixcn/lib/stack-trace-mixins.ts'
import type { StackFrame, StackTraceLabels } from '#remixcn/lib/stack-trace-mixins.ts'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { codeBlock, CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { message } from '#remixcn/ui/message.tsx'
import { trace } from '#remixcn/ui/trace.tsx'
import { tool, toolDetail, ToolLine, toolView } from '#remixcn/components/tool.tsx'
import type { ToolPart } from '#remixcn/components/tool.tsx'

export {
  isSafeFrameHref,
  parseStack,
  parseStackFrame,
  stackFrameLabel,
  stackTrace,
  stackTraceError,
  stackTraceLabels,
  stackTraceTitle,
} from '#remixcn/lib/stack-trace-mixins.ts'
export type {
  ParsedStack,
  StackFrame,
  StackTraceLabels,
  StackTraceTitleOptions,
} from '#remixcn/lib/stack-trace-mixins.ts'

// A failed call as one row of a Trace. You render its button and its detail
// inside a collapsible.Context and give them their stackTrace and collapsible
// roles, and stackTraceTitle() says the error. StackTraceDetail draws what
// the stack holds, in that row or in a Tool row's detail.

/** What a stack shows when it opens. */
export interface StackTraceDetailProps {
  /** The stack as text, such as error.stack or a failed tool's errorText. It renders as text. */
  stack: string
  /**
   * The error's type and message, such as String(error), in place of the
   * lines before the first frame. Firefox and Safari leave them out of
   * error.stack, so pass it with their stacks.
   */
  error?: string
  /**
   * Turns your own frames into links, such as to the file at its line in an
   * editor. Return undefined for a frame without a link. A javascript:,
   * data: or vbscript: link renders as text.
   */
  frameHref?: (frame: StackFrame) => string | undefined
  labels?: Partial<StackTraceLabels>
}

/** A crossed circle, the icon of a failed row. */
export function StackTraceIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15 9-6 6M9 9l6 6" />
    </Icon>
  )
}

function FileCodeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5L14 3.5Z" />
      <path d="M14 3.5v5h5M10 12.5l-2 2 2 2M14 12.5l2 2-2 2" />
    </Icon>
  )
}

function LayersIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12.5 9 5 9-5M3 16.5l9 5 9-5" />
    </Icon>
  )
}

function FrameLine(handle: Handle<{ frame: StackFrame }>) {
  return () => (
    <span mix={trace.line()}>
      <span mix={trace.icon()}>
        <FileCodeIcon />
      </span>
      <span mix={trace.title()}>{stackFrameLabel(handle.props.frame)}</span>
    </span>
  )
}

/**
 * What a stack shows when it opens: the error, then your own frames, as
 * lines or links, then the framework frames folded in a row of their own.
 * Put it in the row's `stackTrace.content()`, or in a Tool row's detail in
 * place of a failed call's error, so the row keeps its button when the call
 * fails.
 */
export function StackTraceDetail(handle: Handle<StackTraceDetailProps>) {
  return () => {
    let { stack, error, frameHref, labels } = handle.props
    let frameworkFrames = labels?.frameworkFrames ?? stackTraceLabels.frameworkFrames
    let { frames } = parseStack(stack)
    let message = stackTraceError(stack, error)
    let own = frames.filter((frame) => !frame.internal)
    let framework = frames.filter((frame) => frame.internal)

    return (
      <>
        {message === '' ? null : <p mix={stackTrace.error()}>{message}</p>}
        {frames.length === 0 ? null : (
          <div mix={trace()}>
            {own.map((frame, index) => {
              let href = frameHref?.(frame)
              return href !== undefined && isSafeFrameHref(href) ? (
                <a key={index} href={href}>
                  <FrameLine frame={frame} />
                </a>
              ) : (
                <FrameLine key={index} frame={frame} />
              )
            })}
            {framework.length === 0 ? null : (
              <collapsible.Context>
                <div>
                  <button mix={[trace.trigger(), collapsible.trigger()]}>
                    <span mix={trace.line()}>
                      <span mix={trace.icon()}>
                        <LayersIcon />
                      </span>
                      <span mix={trace.title()}>{frameworkFrames(framework.length)}</span>
                    </span>
                  </button>
                  <div mix={[trace.content(), collapsible.panel()]}>
                    <div mix={codeBlock({ size: 'sm' })}>
                      <CodeBlockContent mix={stackTrace.frames()}>
                        {framework.map((frame) => frame.text).join('\n')}
                      </CodeBlockContent>
                    </div>
                  </div>
                </div>
              </collapsible.Context>
            )}
          </div>
        )}
      </>
    )
  }
}

// The examples. Their rows open and close, so each is a client entry with
// no props. Before the browser runs one, it shows the rows as they start.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const widthStyles = css({ width: '100%', maxWidth: '24rem' })

const invoiceStack = `TypeError: Cannot read properties of undefined (reading 'total')
    at formatInvoice (app/lib/billing.ts:42:31)
    at InvoiceRow (app/ui/public/invoice-row.tsx:18:12)
    at renderComponent (node_modules/@remix-run/component/dist/runtime.js:812:18)
    at diffChildren (node_modules/@remix-run/component/dist/runtime.js:1049:16)
    at flush (node_modules/@remix-run/component/dist/runtime.js:1276:12)`

/** Your frames link to the file at their line; the framework frames fold away. */
export const StackTraceFrames = clientEntry(import.meta.url, function StackTraceFrames() {
  return () => (
    <div mix={[trace(), widthStyles]}>
      <collapsible.Context defaultOpen>
        <div>
          <button mix={[stackTrace.trigger(), collapsible.trigger()]}>
            <span mix={trace.line({ status: 'error' })}>
              <span mix={trace.icon()}>
                <StackTraceIcon />
              </span>
              <span mix={trace.title()}>{stackTraceTitle(invoiceStack)}</span>
            </span>
          </button>
          <div mix={[stackTrace.content(), collapsible.panel()]}>
            <StackTraceDetail
              stack={invoiceStack}
              frameHref={(frame) => (frame.file ? `#${frame.file}:${frame.line}` : undefined)}
            />
          </div>
        </div>
      </collapsible.Context>
    </div>
  )
})

const chatStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(4),
  width: '100%',
  maxWidth: '24rem',
  minHeight: '18rem',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& p': { margin: 0 },
})
const answerStyles = css({ gap: space(4) })
const replayStyles = css({ marginBlockStart: 'auto', alignSelf: 'flex-start' })

const demoQuestion = 'Reset the database and seed it.'
const seedStack = `TypeError: Cannot read properties of undefined (reading 'email')
    at seedUsers (db/seed.ts:27:34)
    at main (db/seed.ts:51:9)
    at Module._compile (node:internal/modules/cjs/loader:1554:14)
    at Object.transformer (node_modules/tsx/dist/register.cjs:3:1104)
    at Module.load (node:internal/modules/cjs/loader:1289:32)
    at process.processTicksAndRejections (node:internal/process/task_queues:105:5)`
const demoCalls: ToolPart[] = [
  {
    id: 'reset',
    state: 'output-available',
    action: 'bun run db:reset',
    input: 'bun run db:reset',
    output: 'Database reset.\n\nApplied migrations:\n  20260912_init\n  20260920_add_profiles',
  },
  { id: 'seed', state: 'output-error', action: 'bun run db:seed', input: 'bun run db:seed', errorText: seedStack },
]
const demoAnswer =
  'The migrations ran, but the seed failed in seedUsers. One fixture has no profile, so its email is undefined.'

/**
 * Two commands played from a script: a reset that works and a seed that
 * throws. The failed call keeps its row, which opens to its stack, so a
 * reader who opened it while it ran keeps their place.
 */
export const StackTraceDemo = clientEntry(import.meta.url, function StackTraceDemo(handle: Handle) {
  let timers: ReturnType<typeof setTimeout>[] = []
  let started = 0
  let finished = 0
  let answered = false

  function stop() {
    timers.forEach(clearTimeout)
    timers = []
  }
  handle.signal.addEventListener('abort', stop)

  function replay() {
    stop()
    started = finished = 0
    answered = false
    void handle.update()
    let at = 0
    let steps: Array<[number, () => void]> = [
      ...demoCalls.flatMap((_, index): Array<[number, () => void]> => [
        [300, () => void (started = index + 1)],
        [900, () => void (finished = index + 1)],
      ]),
      [300, () => void (answered = true)],
    ]
    timers = steps.map(([delay, apply]) => {
      at += delay
      return setTimeout(() => {
        apply()
        void handle.update()
      }, at)
    })
  }

  // A call keeps its row from running to done, so a reader who opened it
  // keeps their place, and a failed call opens to its stack.
  function row(call: ToolPart, index: number, busy: boolean) {
    let done = index < finished
    let part: ToolPart = done ? call : { id: call.id, state: 'input-available', action: call.action, input: call.input }
    let streaming = !done && busy
    let { input, result, failed } = toolDetail(part, toolView(part, { streaming }))

    return (
      <collapsible.Context key={call.id}>
        <div mix={trace()}>
          <button mix={[tool.trigger({ state: part.state, streaming }), collapsible.trigger()]}>
            <ToolLine part={part} streaming={streaming} />
          </button>
          <div mix={[tool.content(), collapsible.panel()]}>
            <div mix={tool.code()}>
              {result === undefined ? null : (
                <div mix={codeBlock.header()}>
                  <span mix={codeBlock.title()}>Input</span>
                </div>
              )}
              <CodeBlockContent wrap mix={tool.text()}>
                {input ?? ''}
              </CodeBlockContent>
            </div>
            {result === undefined ? null : failed ? (
              <StackTraceDetail stack={result} />
            ) : (
              <div mix={tool.code()}>
                <div mix={codeBlock.header()}>
                  <span mix={codeBlock.title()}>Output</span>
                </div>
                <CodeBlockContent wrap mix={tool.text()}>
                  {result}
                </CodeBlockContent>
              </div>
            )}
          </div>
        </div>
      </collapsible.Context>
    )
  }

  return () => {
    let busy = started > 0 && !answered

    return (
      <div mix={chatStyles}>
        {started > 0 ? (
          <div mix={message({ from: 'user' })}>
            <div mix={message.content()}>
              <div mix={bubble({ align: 'end', variant: 'muted' })}>
                <div mix={bubble.content()}>{demoQuestion}</div>
              </div>
            </div>
          </div>
        ) : null}
        {started > 0 ? (
          <div mix={message()}>
            <div mix={[message.content(), answerStyles]}>
              <div mix={trace()}>{demoCalls.slice(0, started).map((call, index) => row(call, index, busy))}</div>
              {answered ? <p>{demoAnswer}</p> : null}
            </div>
          </div>
        ) : null}
        <button
          disabled={busy}
          mix={[
            button({ variant: 'outline', size: 'sm', focusableWhenDisabled: true }),
            replayStyles,
            on('click', replay),
          ]}
        >
          {started > 0 ? 'Replay' : 'Send message'}
        </button>
      </div>
    )
  }
})
