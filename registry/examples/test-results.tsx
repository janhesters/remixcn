// RemixCN Test Results: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle } from 'remix/component'

import { CheckIcon, Icon, XIcon } from '#remixcn/lib/icons.tsx'
import type { IconProps } from '#remixcn/lib/icons.tsx'
import { countTests, formatTestCounts, summarizeTestResults, testResults } from '#remixcn/lib/test-results-mixins.tsx'
import type { TestRun, TestSuiteResult } from '#remixcn/lib/test-results-mixins.tsx'
import { button } from '#remixcn/ui/button.tsx'
import { codeBlock, CodeBlockContent } from '#remixcn/ui/code-block.tsx'
import { collapsible, onCollapsibleChange } from '#remixcn/ui/collapsible.tsx'
import { trace, traceStatusWords } from '#remixcn/ui/trace.tsx'

export { countTests, formatTestCounts, summarizeTestResults, testResults } from '#remixcn/lib/test-results-mixins.tsx'
export type {
  TestCaseResult,
  TestCaseStatus,
  TestCounts,
  TestResultsCaseOptions,
  TestResultsSuiteOptions,
  TestResultsSummaryOptions,
  TestRun,
  TestRunState,
  TestRunSummary,
  TestSuiteResult,
} from '#remixcn/lib/test-results-mixins.tsx'

// Test Results is a test run an agent started: a Trace row whose trigger
// counts what passed and failed, with a row for each suite and a line for
// each test, and the error of each failure in a Code Block. You render each
// element inside a collapsible.Context and give it its testResults role:
// testResults.summary() on the run's button, testResults.suite() on a
// suite's, testResults.case() on a test's line and testResults.error() on a
// failure's pre. The server renders every row with its tests and errors in
// the HTML, so they read before the script runs; the examples are client
// entries.

/** Lucide's flask: the icon of a test run's row. */
export function FlaskConicalIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M10 3.5h4M10.5 3.5v6L5 18.5a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L13.5 9.5v-6M7.5 15h9" />
    </Icon>
  )
}

/** Lucide's file with code: the icon of a suite's row. */
export function FileCodeIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5L14 3.5Z" />
      <path d="M14 3.5v5h5M10 12.5l-2 2 2 2M14 12.5l2 2-2 2" />
    </Icon>
  )
}

/** Lucide's dashed circle: the icon of a skipped test. */
export function CircleDashedIcon(handle: Handle<IconProps>) {
  return () => (
    <Icon {...handle.props}>
      <path d="M10.1 3.2a9 9 0 0 1 3.8 0M17.6 5a9 9 0 0 1 1.9 2.4M20.8 10.1a9 9 0 0 1 0 3.8M19 17.6a9 9 0 0 1-2.4 1.9M13.9 20.8a9 9 0 0 1-3.8 0M6.4 19a9 9 0 0 1-1.9-2.4M3.2 13.9a9 9 0 0 1 0-3.8M5 6.4a9 9 0 0 1 2.4-1.9" />
    </Icon>
  )
}

// The examples. Their tests and failures are invented.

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

const checkoutSuites: TestSuiteResult[] = [
  {
    name: 'cart.test.ts',
    tests: [
      { name: 'adds an item', status: 'passed' },
      { name: 'removes an item', status: 'passed' },
      { name: 'applies a discount code', status: 'passed' },
    ],
  },
  {
    name: 'payment.test.ts',
    tests: [
      { name: 'charges the saved card', status: 'passed' },
      {
        name: 'retries a declined card',
        status: 'failed',
        error: 'Expected 2 charge attempts, received 1\n\n  at retries a declined card (app/payment.test.ts:58:22)',
      },
    ],
  },
]

const checkoutAnswer =
  'One test failed. The payment client does not retry a declined card, so the second charge attempt never happens.'

export interface TestResultsDemoProps {
  /** Milliseconds the tests run while it replays. Defaults to 1500. */
  delay?: number
}

/**
 * A run of the checkout tests with one failure. Replay runs it again: the
 * row runs, then counts the results and opens on the failure, unless the
 * reader opened or closed it during the run, and the list announces the
 * change to screen readers. The run's open state is the example's, which
 * follows the reader through `onCollapsibleChange()` once no listener
 * around the row cancelled the change.
 */
export const TestResultsDemo = clientEntry(
  import.meta.url,
  function TestResultsDemo(handle: Handle<TestResultsDemoProps>) {
    let running = false
    let chosen: boolean | undefined
    let timer: ReturnType<typeof setTimeout> | undefined
    handle.signal.addEventListener('abort', () => clearTimeout(timer))

    function replay() {
      clearTimeout(timer)
      running = true
      chosen = undefined
      void handle.update()
      timer = setTimeout(() => {
        running = false
        void handle.update()
      }, handle.props.delay ?? 1500)
    }

    let follow = onCollapsibleChange((event) => {
      // Listeners around the row hear the change after this one and may still cancel it.
      queueMicrotask(() => {
        if (event.defaultPrevented) return
        chosen = event.open
        void handle.update()
      })
    })

    return () => {
      let suites = running ? undefined : checkoutSuites
      let { state, status, title } = summarizeTestResults({ command: 'pnpm test checkout', running, suites })

      return (
        <div mix={exampleRule}>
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
                {suites === undefined ? (
                  <p mix={testResults.empty()}>Waiting for results</p>
                ) : (
                  <div mix={trace()}>
                    {suites.map((suite) => {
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
                              {suite.tests.map((test) =>
                                test.status === 'failed' ? (
                                  <collapsible.Context key={test.name} defaultOpen>
                                    <button mix={[trace.trigger(), collapsible.trigger()]}>
                                      <span mix={testResults.case({ status: 'failed' })}>
                                        <span mix={trace.icon()}>
                                          <XIcon />
                                        </span>
                                        <span mix={trace.title()}>{test.name}</span>
                                        <span mix={trace.status()}>{traceStatusWords('error')}</span>
                                      </span>
                                    </button>
                                    <div mix={[trace.content(), collapsible.panel()]}>
                                      <div mix={codeBlock({ size: 'sm' })}>
                                        <CodeBlockContent wrap mix={testResults.error()}>
                                          {test.error}
                                        </CodeBlockContent>
                                      </div>
                                    </div>
                                  </collapsible.Context>
                                ) : (
                                  <span key={test.name} mix={testResults.case({ status: test.status })}>
                                    <span mix={trace.icon()}>
                                      <CheckIcon />
                                    </span>
                                    <span mix={trace.title()}>{test.name}</span>
                                  </span>
                                ),
                              )}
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
          {running ? null : <p>{checkoutAnswer}</p>}
          <button
            disabled={running}
            mix={[button({ variant: 'outline', size: 'sm', focusableWhenDisabled: true }), on('click', replay)]}
          >
            Replay
          </button>
        </div>
      )
    }
  },
)

const accountSuites: TestSuiteResult[] = [
  {
    name: 'auth.test.ts',
    tests: [
      { name: 'logs in with valid credentials', status: 'passed' },
      { name: 'rejects an invalid password', status: 'passed' },
      { name: 'refreshes an expired token', status: 'passed' },
    ],
  },
  {
    name: 'user-api.test.ts',
    tests: [
      { name: 'creates a user', status: 'passed' },
      {
        name: 'updates a user profile',
        status: 'failed',
        error: 'Expected status 200, received 500\n\n  at updates a user profile (app/user-api.test.ts:45:12)',
      },
      { name: 'deletes a user', status: 'skipped' },
    ],
  },
  {
    name: 'db.test.ts',
    tests: [
      { name: 'connects to the database', status: 'passed' },
      {
        name: 'times out a slow query',
        status: 'failed',
        error: 'Exceeded timeout of 5000 ms for a test.\n\n  at times out a slow query (app/db.test.ts:22:3)',
      },
    ],
  },
]

/**
 * Suites grouped by file: the run and the suites with a failure start open,
 * a failed test opens on its error, and a skipped one says so.
 */
export const TestResultsSuites = clientEntry(import.meta.url, function TestResultsSuites() {
  return () => {
    let { state, status, title } = summarizeTestResults({ command: 'pnpm test', suites: accountSuites })

    return (
      <div mix={exampleRule}>
        <div mix={trace()}>
          <collapsible.Context defaultOpen={state === 'failed'}>
            <button mix={[testResults.summary({ state }), collapsible.trigger()]}>
              <span mix={trace.icon()}>
                <FlaskConicalIcon />
              </span>
              <span mix={trace.title()}>{title}</span>
              {status === 'error' ? null : <span mix={trace.status()}>{traceStatusWords(status)}</span>}
            </button>
            <div mix={[trace.content(), collapsible.panel()]}>
              <div mix={trace()}>
                {accountSuites.map((suite) => {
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
                          {suite.tests.map((test) =>
                            test.status === 'failed' ? (
                              <collapsible.Context key={test.name} defaultOpen>
                                <button mix={[trace.trigger(), collapsible.trigger()]}>
                                  <span mix={testResults.case({ status: 'failed' })}>
                                    <span mix={trace.icon()}>
                                      <XIcon />
                                    </span>
                                    <span mix={trace.title()}>{test.name}</span>
                                    <span mix={trace.status()}>{traceStatusWords('error')}</span>
                                  </span>
                                </button>
                                <div mix={[trace.content(), collapsible.panel()]}>
                                  <div mix={codeBlock({ size: 'sm' })}>
                                    <CodeBlockContent wrap mix={testResults.error()}>
                                      {test.error}
                                    </CodeBlockContent>
                                  </div>
                                </div>
                              </collapsible.Context>
                            ) : (
                              <span key={test.name} mix={testResults.case({ status: test.status })}>
                                <span mix={trace.icon()}>
                                  {test.status === 'skipped' ? <CircleDashedIcon /> : <CheckIcon />}
                                </span>
                                <span mix={trace.title()}>
                                  {test.status === 'skipped' ? `Skipped ${test.name}` : test.name}
                                </span>
                              </span>
                            ),
                          )}
                        </div>
                      </div>
                    </collapsible.Context>
                  )
                })}
              </div>
            </div>
          </collapsible.Context>
        </div>
      </div>
    )
  }
})

const otherRuns: TestRun[] = [
  { command: 'pnpm test cart', suites: checkoutSuites.slice(0, 1) },
  { command: 'pnpm test reports', running: true },
  { command: 'pnpm test emails', suites: [] },
  { command: 'pnpm test:e2e', error: "Executable doesn't exist: chromium" },
]

/**
 * Every other state: a run that passed, one that runs, one that found no
 * tests, and one that couldn't run, which starts open on its error.
 */
export const TestResultsStates = clientEntry(import.meta.url, function TestResultsStates() {
  return () => (
    <div mix={exampleRule}>
      <div mix={trace()}>
        {otherRuns.map((run) => {
          let { state, status, title } = summarizeTestResults(run)

          return (
            <collapsible.Context key={run.command} defaultOpen={state === 'error'}>
              <button mix={[testResults.summary({ state }), collapsible.trigger()]}>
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
                        <collapsible.Context key={suite.name}>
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
                              {suite.tests.map((test) => (
                                <span key={test.name} mix={testResults.case({ status: test.status })}>
                                  <span mix={trace.icon()}>
                                    <CheckIcon />
                                  </span>
                                  <span mix={trace.title()}>{test.name}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        </collapsible.Context>
                      )
                    })}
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
