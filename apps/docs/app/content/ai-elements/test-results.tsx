import * as examples from '../../../../../registry/examples/test-results.tsx'
import { componentPage } from '../../component-page.tsx'
import { A, Code, List, P } from '../../ui.tsx'

/** A complete client entry, which test/cli.test.ts compiles and renders in a clean app. */
export const usage = `// npx shadcn@latest add @remixcn/test-results installs it in your components directory.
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
                                <span mix={trace.title()}>{skipped ? \`Skipped \${test.name}\` : test.name}</span>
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
})`

export const page = componentPage({
  name: 'test-results',
  keywords: ['tests', 'suites', 'failed', 'passed', 'skipped', 'ci', 'trace', 'ai'],
  usage,
  usageNotes: () => (
    <P>
      A test run an agent started, as one row of a <A to="docs/components/trace/">Trace</A> from its start to its
      results: “Running pnpm test”, then “Ran 5 tests, 1 failed”, opening into a row per file and a line per test. You
      render each button, line and error in a <Code>collapsible.Context</Code>, and <Code>testResults</Code>' mixins
      give them their look: <Code>testResults.summary()</Code> and <Code>testResults.suite()</Code> color and announce a
      row's state, <Code>testResults.case()</Code> marks a test, and <Code>testResults.error()</Code> limits a failure's
      error. <Code>summarizeTestResults()</Code> gives the state, the status and the title. Each open or close is an{' '}
      <Code>onCollapsibleChange()</Code> event that bubbles from the button, in place of <Code>onOpenChange</Code>.
    </P>
  ),
  examples: {
    module: examples,
    alignStart: true,
    only: ['TestResultsDemo', 'TestResultsSuites', 'TestResultsStates'],
    titles: { TestResultsDemo: 'Demo', TestResultsSuites: 'Suites', TestResultsStates: 'States' },
  },
  keyboard: [
    ['Tab', 'Reaches the run, each file, each failure and its error, which scrolls by keyboard.'],
    ['Enter, Space', 'Open or close a row.'],
  ],
  accessibility: () => (
    <List>
      <li>Each row's trigger is a native button named by its title, and failures say so in words, not only in red.</li>
      <li>
        The run stays one row, so an announcing Trace reads the change from running to its results. Errors render as
        text in a focusable Code Block.
      </li>
    </List>
  ),
  withoutJavaScript: () => (
    <P>
      The server renders every row with its tests and errors in the HTML: a failed run and its failing files start open,
      so they read before your entry runs, and closed rows stay in the page, hidden, until it runs.
    </P>
  ),
  edgeCases: () => (
    <List>
      <li>
        Open a failed run from your state, unless the reader opened or closed it during that run, as the demo does with{' '}
        <Code>onCollapsibleChange()</Code>. A file with a failure starts open.
      </li>
      <li>
        No tests says “Found no tests for …”, and a run that couldn't start shows its <Code>error</Code>, open.
      </li>
      <li>A skipped test's title starts with “Skipped”.</li>
    </List>
  ),
  replaces: [
    ['ai', 'Your own data: the suites and their tests.'],
    ['@ai-sdk/react', 'Your client entry, which passes the results once the run ends.'],
    ['lucide-react', 'Lucide’s icons as inline SVG in `registry/lib/icons.tsx`, and icons of the pattern’s own.'],
  ],
  related: ['trace', 'terminal', 'code-block', 'collapsible'],
})
