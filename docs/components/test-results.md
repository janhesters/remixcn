# Test Results

A test run an agent starts, as a Trace row. Its trigger counts what passed and failed. Open it for a row per suite, a line per test, and each failure's error. You render the rows' elements, and `testResults`' mixins give them their look on top of Trace, Collapsible and Code Block, as shadcn's page composes them.

- Source: `registry/examples/test-results.tsx`, an AI Elements pattern that installs as a recipe. It exposes `testResults`, its roles and the counting helpers from `registry/lib/test-results-mixins.tsx`, which builds on `registry/lib/trace-mixins.tsx`. The examples use `registry/ui/trace.tsx`, `code-block.tsx`, `collapsible.tsx` and `button.tsx`, and `registry/lib/icons.tsx`.
- Run the examples with `bun run terminal-examples` (http://localhost:4433/), which serves Terminal and Test Results together.
- Upstream: shadcn/ui's [Test Results page](https://ui.shadcn.com/docs/ai-elements/base/test-results), its [source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/ai-elements/base/test-results.mdx), and the `test-results-demo` and `test-results-suites` examples.

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, XIcon } from '#remixcn/lib/icons.tsx'
import {
  CircleDashedIcon,
  countTests,
  FileCodeIcon,
  FlaskConicalIcon,
  formatTestCounts,
  summarizeTestResults,
  testResults,
} from '#remixcn/components/test-results.tsx'
import type { TestRun } from '#remixcn/components/test-results.tsx'
import { codeBlock, CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'
import { trace, traceStatusWords } from '#remixcn/ui/trace.tsx'

export const TestRunRow = clientEntry(import.meta.url, function TestRunRow(handle: Handle<{ run: TestRun }>) {
  // What the reader chose during this run. Without a choice, a run that failed or couldn't start opens.
  let chosen: boolean | undefined
  let wasRunning = false

  let follow = onCollapsibleChange((event) => {
    // Listeners around the row hear the change after this one and may still cancel it.
    queueMicrotask(() => {
      if (event.defaultPrevented) return
      chosen = event.open
      void handle.update()
    })
  })

  return () => {
    let { run } = handle.props
    let { state, status, title } = summarizeTestResults(run)
    if (run.running && !wasRunning) chosen = undefined
    wasRunning = run.running ?? false

    return (
      <div mix={trace({ announce: true })}>
        <collapsible.Context open={chosen ?? (state === 'failed' || state === 'error')}>
          <button mix={[testResults.summary({ state }), collapsible.trigger(), follow]}>
            <span mix={trace.icon()}>
              <FlaskConicalIcon />
            </span>
            <span mix={trace.title()}>{title}</span>
            {status === 'error' ? null : <span mix={trace.status()}>{traceStatusWords(status)}</span>}
          </button>
          <div mix={[trace.content(), collapsible.panel()]}>
            {state === 'running' ? (
              <p mix={testResults.empty()}>Waiting for results</p>
            ) : state === 'empty' ? (
              <p mix={testResults.empty()}>No tests matched</p>
            ) : state === 'error' ? (
              run.error ? (
                <div mix={codeBlock({ size: 'sm' })}>
                  <CodeBlockContent wrap mix={testResults.error()}>
                    {run.error}
                  </CodeBlockContent>
                </div>
              ) : (
                <p mix={testResults.empty()}>No results</p>
              )
            ) : (
              <div mix={trace()}>
                {(run.suites ?? []).map((suite) => {
                  let counts = countTests(suite.tests)
                  return (
                    <collapsible.Context key={suite.name} defaultOpen={counts.failed > 0}>
                      <button mix={[testResults.suite({ failed: counts.failed }), collapsible.trigger()]}>
                        <span mix={trace.icon()}>
                          <FileCodeIcon />
                        </span>
                        <span mix={trace.title()}>
                          {suite.name}, {formatTestCounts(counts)}
                        </span>
                      </button>
                      <div mix={[trace.content(), collapsible.panel()]}>
                        <div mix={trace()}>
                          {suite.tests.map((test) => {
                            let failed = test.status === 'failed'
                            let skipped = test.status === 'skipped'
                            let line = (
                              <span key={test.name} mix={testResults.case({ status: test.status })}>
                                <span mix={trace.icon()}>
                                  {failed ? <XIcon /> : skipped ? <CircleDashedIcon /> : <CheckIcon />}
                                </span>
                                <span mix={trace.title()}>{skipped ? `Skipped ${test.name}` : test.name}</span>
                                {failed ? <span mix={trace.status()}>{traceStatusWords('error')}</span> : null}
                              </span>
                            )
                            if (!failed || !test.error) return line

                            return (
                              <collapsible.Context key={test.name} defaultOpen>
                                <button mix={[trace.trigger(), collapsible.trigger()]}>{line}</button>
                                <div mix={[trace.content(), collapsible.panel()]}>
                                  <div mix={codeBlock({ size: 'sm' })}>
                                    <CodeBlockContent wrap mix={testResults.error()}>
                                      {test.error}
                                    </CodeBlockContent>
                                  </div>
                                </div>
                              </collapsible.Context>
                            )
                          })}
                        </div>
                      </div>
                    </collapsible.Context>
                  )
                })}
              </div>
            )}
          </div>
        </collapsible.Context>
      </div>
    )
  }
})
```

The server renders every row with its tests and errors in the HTML: a failed run and its failing files start open, so they read before your entry runs, and closed rows stay in the page, hidden.

```text
collapsible.Context: the run
├── <button mix={[testResults.summary({ state }), collapsible.trigger()]}>: "Ran 4 tests, 1 failed"
└── <div mix={[trace.content(), collapsible.panel()]}>
    └── trace()
        └── collapsible.Context: a suite, open when a test failed
            ├── <button mix={[testResults.suite({ failed }), collapsible.trigger()]}>
            └── trace.content() > trace()
                ├── <span mix={testResults.case({ status })}>: a passed or skipped test
                └── collapsible.Context: a failure
                    ├── <button mix={[trace.trigger(), collapsible.trigger()]}> > testResults.case({ status: 'failed' })
                    └── trace.content() > CodeBlockContent mix={testResults.error()}
```

## States

`summarizeTestResults(run)` gives the state, the Trace status, the title and the counts:

| The run | `state` | `status` | Title | Detail |
| --- | --- | --- | --- | --- |
| Runs | `running` | `running` | Running pnpm test | Waiting for results |
| Every test passed or was skipped | `passed` | none | Ran 3 tests, 1 skipped | The suites |
| A test failed | `failed` | `error` | Ran 5 tests, 1 failed | The suites, open |
| No tests | `empty` | none | Found no tests for pnpm test | No tests matched |
| Couldn't run (`error`), or no suites | `error` | `error` | Failed to run pnpm test | The error, open |

The run stays one row from its start to its results, so its trigger stays in place and an announcing Trace reads the change. Titles that count failures need no hidden "failed"; a failed test's line adds it.

## Roles

| Mixin | On | Gives |
| --- | --- | --- |
| `testResults.summary({ state })` | The run's `<button>`, beside `collapsible.trigger()` | `trace.trigger({ status })` with the run's status, and `data-test-results` with its state: a shimmering title while the tests run, red once one failed or the run couldn't start, and in an announcing `trace()`, the change read once |
| `testResults.suite({ failed })` | A suite's `<button>`, beside `collapsible.trigger()` | `trace.trigger()`, red once one of its tests failed, and `data-test-suite`: `passed` or `failed` |
| `testResults.case({ status })` | A test's line, such as a `<span>`, alone or in a failure's `trace.trigger()` | `trace.line()`, red for a failure, and `data-test-status` |
| `testResults.error()` | A failure's scroll surface, such as Code Block's `<pre>` | A 16rem limit |
| `testResults.empty()` | A `<p>` in the run's panel | Muted text, such as "Waiting for results" or "No tests matched" |

`countTests` and `formatTestCounts` say the counts, such as "14 tests, 2 failed, 1 skipped", leaving out zeros. Put the icon, title and status words in each trigger and line with `trace.icon()`, `trace.title()` and `trace.status()`; `FlaskConicalIcon`, `FileCodeIcon` and `CircleDashedIcon` are the run's, a suite's and a skipped test's icons. Each row's open state lives in its `collapsible.Context`: `defaultOpen` for a row that starts open, or `open` from your state, such as the usage's and the demo's, which opens a failed run unless the reader opened or closed it during that run. Each open or close is a bubbling, cancelable `CollapsibleChangeEvent` from the trigger, which `onCollapsibleChange()` reads, in place of shadcn's `onOpenChange`. A closed row keeps its rows in the document, so they open as the reader left them.

Types: `TestCaseResult` (`name`, `status`: `passed`, `failed` or `skipped`, `error`), `TestSuiteResult` (`name`, `tests`), `TestRun`, `TestRunState`, `TestRunSummary`, `TestCounts` and the options of each role.

### The examples

| Export | What it shows | Props |
| --- | --- | --- |
| `TestResultsDemo` | shadcn's demo: the checkout tests with one failure. Replay runs them again | `delay`: milliseconds the tests run, 1500 |
| `TestResultsSuites` | Three suites, two failures and a skipped test | |
| `TestResultsStates` | Passed, running, no tests found, and couldn't run | |

## Source and behavior map

| shadcn | RemixCN |
| --- | --- |
| A TraceCollapsible for the run and each suite, `defaultOpen` on failures, `keepMounted` contents | A `collapsible.Context` for the run and each suite, with `testResults.summary()` and `testResults.suite()`: the same, with closed contents always kept in the document |
| `TestRow`: a failed test as a row with its error, a skipped one titled "Skipped …" | `testResults.case()`, in a row of its own with `testResults.error()` for a failure |
| `countTests` and `formatCounts` | `countTests` and `formatTestCounts`, with "1 test" in the singular |
| While running, a line; after, a new row | One row throughout, so an announcing list reads the change, and a reader's choice holds until the next run |
| `onOpenChange` | `CollapsibleChangeEvent`, which bubbles from the trigger and can be cancelled |
| lucide's FlaskConical, FileCode, Check, X and CircleDashed | Lucide's `Check` and `X` from `icons.tsx`, and three icons of its own |

AI SDK Elements' durations, progress bar and per-suite stats aren't ported, as shadcn's page leaves them out.

## Accessibility checks

- Each row's trigger is a native button named by its title, so Enter and Space open it, and failures say so in words, not only in red.
- Errors render as text in a focusable Code Block that scrolls past 16rem.
- `registry/lib/test-results-mixins.test.browser.tsx` mounts each mixin on a plain element. `test/terminal.test.e2e.ts` checks keyboard use, a change a listener cancels, the announced results, the server HTML with and without JavaScript, axe's WCAG 2.2 A and AA rules in both themes, and reflow at 320px with text at 200%.
