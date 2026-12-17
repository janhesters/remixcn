// RemixCN Terminal: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { Icon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { summarizeTerminal, terminal } from '#remixcn/lib/terminal-mixins.tsx'
import type { TerminalRun } from '#remixcn/lib/terminal-mixins.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { codeBlock, CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'
import { trace, traceStatusWords } from '#remixcn/ui/trace.tsx'

export { summarizeTerminal, terminal } from '#remixcn/lib/terminal-mixins.tsx'
export type {
  TerminalOutputOptions,
  TerminalRun,
  TerminalRunState,
  TerminalState,
  TerminalSummary,
} from '#remixcn/lib/terminal-mixins.tsx'

// Terminal is a shell command an agent runs, such as a lint, a test run or a
// build: a Trace row whose trigger says what ran and how it ended, and whose
// panel holds the command's output in a Code Block. You render each element
// inside a collapsible.Context and give it its terminal role:
// terminal.trigger() on the row's button and terminal.output() on the
// output's pre, which follows new lines until the reader scrolls back. The
// server renders every row with its output in the HTML, so it reads before
// the script runs; the examples are client entries.

/** Lucide's square terminal, without its square: the icon of a command's row. */
export function TerminalIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M5 7.5 9.5 12 5 16.5M12 17h7" />
    </Icon>
  )
}

// The examples. Their commands and output are invented.

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const exampleRule = css({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: space(4),
  width: '100%',
  maxWidth: '24rem',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '& > p': { margin: 0 },
})

interface ScriptedCommand {
  command: string
  lines: string[]
  exitCode: number
}

const demoCommands: ScriptedCommand[] = [
  {
    command: 'pnpm lint',
    lines: ['> acme-invoices@0.1.0 lint', '> oxlint .', '', 'Found 0 warnings and 0 errors.'],
    exitCode: 0,
  },
  {
    command: 'pnpm test',
    lines: [
      '> acme-invoices@0.1.0 test',
      '> remix test',
      '',
      ' ✓ app/invoices/totals.test.ts (8 tests) 12ms',
      ' ✓ app/invoices/tax.test.ts (6 tests) 9ms',
      ' ✓ app/invoices/numbering.test.ts (4 tests) 3ms',
      ' ✓ app/customers/search.test.ts (7 tests) 18ms',
      ' ✓ app/customers/import.test.ts (5 tests) 41ms',
      ' ✓ app/payments/reminders.test.ts (6 tests) 22ms',
      ' ✓ app/payments/matching.test.ts (9 tests) 35ms',
      ' ✓ app/reports/aging.test.ts (4 tests) 14ms',
      ' ✓ app/reports/export.test.ts (3 tests) 61ms',
      ' ✓ app/settings/currency.test.ts (5 tests) 4ms',
      '',
      ' Test Files  10 passed (10)',
      '      Tests  57 passed (57)',
    ],
    exitCode: 0,
  },
  {
    command: 'pnpm build',
    lines: [
      '> acme-invoices@0.1.0 build',
      '> node build.ts',
      '',
      ' ✓ Compiled 48 modules in 1.8s',
      ' ✓ Wrote 12 routes',
      '',
      'Route                 Size',
      '/                     4.1 kB',
      '/invoices             9.6 kB',
      '/invoices/:id         7.2 kB',
    ],
    exitCode: 0,
  },
]

const demoAnswer = 'Lint and tests pass, and the build wrote all 12 routes.'

/**
 * Plays timed steps, the way a streamed response arrives, and renders after
 * each. Starting again or leaving the page stops the steps still waiting.
 */
function createReplay(handle: Pick<Handle, 'signal' | 'update'>) {
  let run: AbortController | undefined
  handle.signal.addEventListener('abort', () => run?.abort())

  return (steps: Array<[delay: number, apply: () => void]>) => {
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
  }
}

export interface TerminalDemoProps {
  /** Milliseconds between two lines of output while it replays. Defaults to 200. */
  delay?: number
}

/**
 * Three commands an agent ran, with the output they printed. Replay streams
 * them again, line by line: each row opens once its output starts, unless
 * the reader opened or closed it, and the list announces each change of
 * state to screen readers. Each row's open state is the example's, which
 * follows the reader through `onCollapsibleChange()` once no listener
 * around the row cancelled the change.
 */
export const TerminalDemo = clientEntry(import.meta.url, function TerminalDemo(handle: Handle<TerminalDemoProps>) {
  let replay = createReplay(handle)
  // How many commands started, and how many lines the last one printed.
  let started = demoCommands.length
  let printed = Infinity
  let finished = demoCommands.length
  // Each row's open state, and whether the reader chose it during this replay.
  let open = demoCommands.map((_, index) => index === demoCommands.length - 1)
  let chosen = demoCommands.map(() => false)

  function follow(index: number) {
    return onCollapsibleChange((event) => {
      // Listeners around the row hear the change after this one and may still cancel it.
      queueMicrotask(() => {
        if (event.defaultPrevented) return
        open[index] = event.open
        chosen[index] = true
        void handle.update()
      })
    })
  }

  function start() {
    let delay = handle.props.delay ?? 200
    started = printed = finished = 0
    open = open.map(() => false)
    chosen = chosen.map(() => false)
    void handle.update()
    replay([
      ...demoCommands.flatMap(({ lines }, index): Array<[number, () => void]> => [
        [
          delay,
          () => {
            started = index + 1
            printed = 0
          },
        ],
        ...lines.map((): [number, () => void] => [
          delay,
          () => {
            printed++
            if (!chosen[index]) open[index] = true
          },
        ]),
        [delay, () => void (finished = index + 1)],
      ]),
      [delay, () => void (printed = Infinity)],
    ])
  }

  return () => {
    let done = finished === demoCommands.length && printed === Infinity

    return (
      <div mix={exampleRule}>
        <div mix={trace({ announce: true })}>
          {demoCommands.slice(0, started).map(({ command, lines, exitCode }, index) => {
            let last = index === started - 1
            let output = (last && !done ? lines.slice(0, printed) : lines).join('\n')
            let run = { command, running: index >= finished, exitCode: index < finished ? exitCode : undefined }
            let { status, title } = summarizeTerminal(run)

            return (
              <collapsible.Context key={command} open={open[index]}>
                <button mix={[terminal.trigger(run), collapsible.trigger(), follow(index)]}>
                  <span mix={trace.icon()}>
                    <TerminalIcon />
                  </span>
                  <span mix={trace.title()}>{title}</span>
                  <span mix={trace.status()}>{traceStatusWords(status)}</span>
                </button>
                <div mix={[trace.content(), collapsible.panel()]}>
                  {output === '' ? (
                    <p mix={terminal.empty()}>{run.running ? 'Waiting for output' : 'No output'}</p>
                  ) : (
                    <div mix={codeBlock({ size: 'sm' })}>
                      <CodeBlockContent wrap mix={terminal.output({ running: run.running })}>
                        {output}
                      </CodeBlockContent>
                    </div>
                  )}
                </div>
              </collapsible.Context>
            )
          })}
        </div>
        {done ? <p>{demoAnswer}</p> : null}
        <button
          disabled={!done}
          mix={[button({ variant: 'outline', size: 'sm', focusableWhenDisabled: true }), on('click', start)]}
        >
          Replay
        </button>
      </div>
    )
  }
})

const lintOutput = `> acme-invoices@0.1.0 lint
> oxlint .

  × eslint(no-unused-vars): Variable 'total' is declared but never used.
    ╭─[app/invoices/totals.ts:14:7]
 14 │   let total = 0
    ·       ─────
    ╰────

  × eslint(no-undef): 'currency' is not defined.
    ╭─[app/settings/currency.ts:42:5]
 42 │     currency.format(amount)
    ·     ────────
    ╰────

Found 0 warnings and 2 errors.
 ELIFECYCLE  Command failed with exit code 1.`

/** A command that exits with code 1: its row starts open on its output. */
export const TerminalError = clientEntry(import.meta.url, function TerminalError() {
  return () => (
    <div mix={exampleRule}>
      <div mix={trace()}>
        <collapsible.Context>
          <button mix={[terminal.trigger({ exitCode: 0 }), collapsible.trigger()]}>
            <span mix={trace.icon()}>
              <TerminalIcon />
            </span>
            <span mix={trace.title()}>Ran pnpm install</span>
          </button>
          <div mix={[trace.content(), collapsible.panel()]}>
            <div mix={codeBlock({ size: 'sm' })}>
              <CodeBlockContent wrap mix={terminal.output()}>
                Lockfile is up to date, resolution step is skipped
              </CodeBlockContent>
            </div>
          </div>
        </collapsible.Context>
        <collapsible.Context defaultOpen>
          <button mix={[terminal.trigger({ exitCode: 1 }), collapsible.trigger()]}>
            <span mix={trace.icon()}>
              <TerminalIcon />
            </span>
            <span mix={trace.title()}>pnpm lint exited with code 1</span>
            <span mix={trace.status()}>{traceStatusWords('error')}</span>
          </button>
          <div mix={[trace.content(), collapsible.panel()]}>
            <div mix={codeBlock({ size: 'sm' })}>
              <CodeBlockContent wrap mix={terminal.output()}>
                {lintOutput}
              </CodeBlockContent>
            </div>
          </div>
        </collapsible.Context>
      </div>
    </div>
  )
})

const statesRuns: Array<TerminalRun & { open?: boolean }> = [
  { command: 'pnpm dev', running: true, output: '> acme-invoices@0.1.0 dev\n> node --watch server.ts', open: true },
  { command: 'git add app/invoices', exitCode: 0, open: true },
  { command: 'pnpm --version', error: 'command not found: pnpm', open: true },
  {
    command: 'pnpm typecheck',
    exitCode: 2,
    output: "app/invoices/tax.ts(8,3): error TS2322: Type 'string' is not assignable to type 'number'.",
  },
]

/**
 * Every state: running with its first output, exited cleanly without
 * output, not found, and exited with a code. `summarizeTerminal()` gives
 * each title and status, and a tool error shows in place of the output.
 */
export const TerminalStates = clientEntry(import.meta.url, function TerminalStates() {
  return () => (
    <div mix={exampleRule}>
      <div mix={trace()}>
        {statesRuns.map((run) => {
          let { state, status, title } = summarizeTerminal(run)
          let output = run.error ?? run.output ?? ''

          return (
            <collapsible.Context key={run.command} defaultOpen={run.open}>
              <button mix={[terminal.trigger(run), collapsible.trigger()]}>
                <span mix={trace.icon()}>
                  <TerminalIcon />
                </span>
                <span mix={trace.title()}>{title}</span>
                {state === 'failed' ? null : <span mix={trace.status()}>{traceStatusWords(status)}</span>}
              </button>
              <div mix={[trace.content(), collapsible.panel()]}>
                {output === '' ? (
                  <p mix={terminal.empty()}>{run.running ? 'Waiting for output' : 'No output'}</p>
                ) : (
                  <div mix={codeBlock({ size: 'sm' })}>
                    <CodeBlockContent wrap mix={terminal.output({ running: run.running })}>
                      {output}
                    </CodeBlockContent>
                  </div>
                )}
              </div>
            </collapsible.Context>
          )
        })}
      </div>
    </div>
  )
})
