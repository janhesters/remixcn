// RemixCN Tool: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { tool, toolDetail, toolLabels, toolStatusWords, toolTitle, toolView } from '#remixcn/lib/tool-mixins.ts'
import type { ToolPart, ToolVerbs, ToolViewOptions } from '#remixcn/lib/tool-mixins.ts'
import { bubble } from '#remixcn/ui/bubble.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { codeBlock, CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { collapsible } from '#remixcn/ui/collapsible.tsx'
import { message } from '#remixcn/ui/message.tsx'
import { trace } from '#remixcn/ui/trace.tsx'

export {
  tool,
  toolDetail,
  toolLabels,
  toolStates,
  toolStatusWords,
  toolTitle,
  toolVerbs,
  toolView,
} from '#remixcn/lib/tool-mixins.ts'
export type {
  ToolCodeOptions,
  ToolDetail,
  ToolLabels,
  ToolOptions,
  ToolPart,
  ToolState,
  ToolVerbs,
  ToolView,
  ToolViewOptions,
} from '#remixcn/lib/tool-mixins.ts'

// A tool call as one row of a Trace: a line while there's nothing to show,
// and a trigger that opens its input and result once there is. You render
// the elements inside a collapsible.Context and give them their tool and
// collapsible roles; tool.trigger({ state }) and tool.line({ state }) give
// them the call's status. Give the input from the start, and the row keeps
// its trigger while the call runs, so a Trace that announces reads the
// change from running to done.
//
// Render the rows in your client entry, as ToolDemo does. Before it runs,
// and without JavaScript, they show the state they start in, and the detail
// of a closed row stays in the page, hidden.

/** A terminal prompt, the default icon of a tool call. */
export function ToolIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 7.5 9.5 12 5 16.5M12 17h7" />
    </Icon>
  )
}

export interface ToolLineProps extends ToolViewOptions {
  part: Pick<ToolPart, 'state' | 'action' | 'approved'>
  /** The icon before the title. Defaults to a terminal prompt. */
  icon?: RemixNode
  verbs?: Partial<ToolVerbs>
}

/**
 * A call's line, inside its trigger or alone: the icon, the verb and the
 * action, such as "Ran git status --short", and the hidden status words,
 * on `tool.line()` with the call's state, which colors and shimmers it.
 */
export function ToolLine(handle: Handle<ToolLineProps>) {
  return () => {
    let { part, streaming, waiting, icon, verbs } = handle.props
    let view = toolView(part, { streaming, waiting })

    return (
      <span mix={tool.line({ state: part.state, approved: part.approved, streaming, waiting })}>
        <span mix={trace.icon()}>{icon ?? <ToolIcon />}</span>
        <span mix={trace.title()}>{toolTitle(part, view, verbs)}</span>
        <span mix={trace.status()}>{toolStatusWords(view)}</span>
      </span>
    )
  }
}

// The examples. Their rows open and close, so each is a client entry with
// no props. Before the browser runs one, it shows the rows as they start.

interface RowProps extends ToolViewOptions {
  part: ToolPart
}

/** One call from its data: the line alone while there's nothing to show, then a row that opens to its detail. */
function Row(handle: Handle<RowProps>) {
  return () => {
    let { part, streaming, waiting } = handle.props
    let view = toolView(part, { streaming, waiting })
    let { input, result, failed } = toolDetail(part, view)
    let both = input !== undefined && result !== undefined
    let line = <ToolLine part={part} streaming={streaming} waiting={waiting} />

    if (input === undefined && result === undefined) return line

    let state = { state: part.state, approved: part.approved, streaming, waiting }

    return (
      <collapsible.Context>
        <div mix={trace()}>
          <button mix={[tool.trigger(state), collapsible.trigger()]}>{line}</button>
          <div mix={[tool.content(), collapsible.panel()]}>
            {input === undefined ? null : (
              <div mix={tool.code()}>
                {both ? (
                  <div mix={codeBlock.header()}>
                    <span mix={codeBlock.title()}>{toolLabels.input}</span>
                  </div>
                ) : null}
                <CodeBlockContent wrap mix={tool.text()}>
                  {input}
                </CodeBlockContent>
              </div>
            )}
            {result === undefined ? null : (
              <div mix={tool.code({ failed })}>
                {both ? (
                  <div mix={codeBlock.header()}>
                    <span mix={codeBlock.title()}>{failed ? toolLabels.error : toolLabels.output}</span>
                  </div>
                ) : null}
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
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const widthStyles = css({ width: '100%', maxWidth: '24rem' })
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

/** Every state of a call, side by side, with invented commands. */
export const ToolStates = clientEntry(import.meta.url, function ToolStates() {
  return () => (
    <div mix={[trace(), widthStyles]}>
      <Row
        part={{
          id: 'status',
          state: 'output-available',
          action: 'git status --short',
          output: ' M app/routes/invoices.tsx\n M app/ui/public/invoice-row.tsx',
        }}
      />
      <Row
        part={{
          id: 'dev',
          state: 'output-error',
          action: 'bun run dev',
          errorText: 'Command timed out after 120 seconds.',
        }}
      />
      <Row part={{ id: 'clean', state: 'output-denied', action: 'rm -rf dist' }} />
      <Row part={{ id: 'test', state: 'input-available', action: 'bun run test' }} streaming />
      <Row part={{ id: 'deploy', state: 'approval-requested', action: 'bun run deploy:preview' }} />
      <Row part={{ id: 'format', state: 'input-available', action: 'bun run format' }} waiting />
    </div>
  )
})

/**
 * A call with its input and result in one row, open from the start, with
 * each element and its roles written out.
 */
export const ToolInputOutput = clientEntry(import.meta.url, function ToolInputOutput() {
  return () => (
    <div mix={[trace(), widthStyles]}>
      <collapsible.Context defaultOpen>
        <div mix={trace()}>
          <button mix={[tool.trigger({ state: 'output-available' }), collapsible.trigger()]}>
            <span mix={tool.line({ state: 'output-available' })}>
              <span mix={trace.icon()}>
                <ToolIcon />
              </span>
              <span mix={trace.title()}>Called lookupInvoice</span>
            </span>
          </button>
          <div mix={[tool.content(), collapsible.panel()]}>
            <div mix={tool.code()}>
              <div mix={codeBlock.header()}>
                <span mix={codeBlock.title()}>Input</span>
              </div>
              <CodeBlockContent wrap mix={tool.text()}>
                {'{\n  "number": "2026-114"\n}'}
              </CodeBlockContent>
            </div>
            <div mix={tool.code()}>
              <div mix={codeBlock.header()}>
                <span mix={codeBlock.title()}>Output</span>
              </div>
              <CodeBlockContent wrap mix={tool.text()}>
                {'{\n  "number": "2026-114",\n  "status": "open",\n  "total": "1,240.00 CHF"\n}'}
              </CodeBlockContent>
            </div>
          </div>
        </div>
      </collapsible.Context>
    </div>
  )
})

/**
 * Plays timed steps the way a streamed answer arrives, and renders after
 * each. Starting again or leaving the page stops the steps still waiting.
 */
function createPlayer(handle: Handle) {
  let run: AbortController | undefined
  handle.signal.addEventListener('abort', () => run?.abort())

  return {
    play(steps: Array<[delay: number, apply: () => void]>) {
      run?.abort()
      let controller = new AbortController()
      run = controller
      let at = 0
      let timers = steps.map(([delay, apply]) => {
        at += delay
        return setTimeout(() => {
          apply()
          void handle.update()
        }, at)
      })
      controller.signal.addEventListener('abort', () => timers.forEach(clearTimeout))
    },
  }
}

const demoQuestion = 'Which package managers are installed?'
const demoCalls: ToolPart[] = [
  { id: 'node', state: 'output-available', action: 'node --version', input: 'node --version', output: 'v24.18.0' },
  { id: 'npm', state: 'output-available', action: 'npm --version', input: 'npm --version', output: '11.6.2' },
  {
    id: 'pnpm',
    state: 'output-error',
    action: 'pnpm --version',
    input: 'pnpm --version',
    errorText: 'command not found: pnpm',
  },
]
const demoAnswer = 'Node 24 and npm 11 are installed. pnpm is not.'

/**
 * Three calls played from a script, in a list that announces each change of
 * status. Each row shows its input while it runs and its result once it's
 * done.
 */
export const ToolDemo = clientEntry(import.meta.url, function ToolDemo(handle: Handle) {
  let player = createPlayer(handle)
  let started = 0
  let finished = 0
  let answered = false

  function replay() {
    started = finished = 0
    answered = false
    void handle.update()
    player.play([
      ...demoCalls.flatMap((_, index): Array<[number, () => void]> => [
        [300, () => void (started = index + 1)],
        [700, () => void (finished = index + 1)],
      ]),
      [300, () => void (answered = true)],
    ])
  }

  function partAt(index: number): ToolPart {
    let call = demoCalls[index] as ToolPart
    return index < finished ? call : { id: call.id, state: 'input-available', action: call.action, input: call.input }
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
              <div mix={trace({ announce: true })}>
                {demoCalls.slice(0, started).map((call, index) => (
                  <Row key={call.id} part={partAt(index)} streaming={busy} />
                ))}
              </div>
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
