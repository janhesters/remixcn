import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, tags, text } from '../../test/html.ts'

import {
  countTests,
  formatTestCounts,
  summarizeTestResults,
  TestCase,
  TestResults,
  TestResultsDemo,
  TestResultsStates,
  TestResultsSuites,
} from './test-results.tsx'
import type { TestSuiteResult } from './test-results.tsx'

const suites: TestSuiteResult[] = [
  {
    name: 'cart.test.ts',
    tests: [
      { name: 'adds an item', status: 'passed' },
      { name: 'removes an item', status: 'skipped' },
    ],
  },
  {
    name: 'payment.test.ts',
    tests: [
      { name: 'charges the saved card', status: 'passed' },
      { name: 'retries a declined card', status: 'failed', error: 'Expected 2 charge attempts, received 1' },
    ],
  },
]

/** Each row's trigger text and whether it starts open, in document order. */
function rows(html: string) {
  return [...html.matchAll(/<button[^>]*aria-expanded="(true|false)"[^>]*>([\s\S]*?)<\/button>/g)].map(
    ([, expanded, inner = '']) => `${text(inner)}: ${expanded}`,
  )
}

describe('countTests and formatTestCounts', () => {
  it("count a run's tests and say only the counts that aren't zero", () => {
    let counts = countTests(suites.flatMap((suite) => suite.tests))
    assert.deepEqual(counts, { total: 4, failed: 1, skipped: 1 })
    assert.equal(formatTestCounts(counts), '4 tests, 1 failed, 1 skipped')
    assert.equal(formatTestCounts({ total: 3, failed: 0, skipped: 0 }), '3 tests')
    assert.equal(formatTestCounts({ total: 1, failed: 1, skipped: 0 }), '1 test, 1 failed')
  })
})

describe('summarizeTestResults', () => {
  it('maps a run to its state, status and title', () => {
    let command = 'pnpm test'
    let passing = suites.slice(0, 1)
    assert.deepEqual(summarizeTestResults({ command, running: true, suites }), {
      state: 'running',
      status: 'running',
      title: 'Running pnpm test',
    })
    assert.deepEqual(summarizeTestResults({ command, suites: passing }), {
      state: 'passed',
      title: 'Ran 2 tests, 1 skipped',
      counts: { total: 2, failed: 0, skipped: 1 },
    })
    assert.deepEqual(summarizeTestResults({ command, suites }), {
      state: 'failed',
      status: 'error',
      title: 'Ran 4 tests, 1 failed, 1 skipped',
      counts: { total: 4, failed: 1, skipped: 1 },
    })
    assert.deepEqual(summarizeTestResults({ command, suites: [{ name: 'empty.test.ts', tests: [] }] }), {
      state: 'empty',
      title: 'Found no tests for pnpm test',
      counts: { total: 0, failed: 0, skipped: 0 },
    })
    for (let run of [{ command, error: 'spawn pnpm ENOENT', suites }, { command }]) {
      assert.deepEqual(summarizeTestResults(run), { state: 'error', status: 'error', title: 'Failed to run pnpm test' })
    }
  })
})

describe('TestResults', () => {
  it('opens a failed run and the suites and tests that failed, and keeps the closed suites in the document', async () => {
    let html = await renderToString(<TestResults command="pnpm test" suites={suites} />)

    assert.deepEqual(rows(html), [
      'Ran 4 tests, 1 failed, 1 skipped: true',
      'cart.test.ts, 2 tests, 1 skipped: false',
      'payment.test.ts, 2 tests, 1 failed: true',
      'retries a declined card (failed): true',
    ])
    assert.deepEqual(
      slots(html, 'trace-collapsible-content').map((panel) => panel.has('hidden')),
      [false, true, false, false],
    )
    // The counts say failed; only the test's own line adds the status word.
    assert.match(text(html), /^Ran 4 tests, 1 failed, 1 skippedcart\.test\.ts, 2 tests, 1 skipped/)
    assert.match(text(html), /adds an itemSkipped removes an item/)
    assert.match(text(html), /retries a declined card \(failed\)Expected 2 charge attempts, received 1$/)
  })

  it('keeps a passed run closed', async () => {
    let html = await renderToString(<TestResults command="pnpm test cart" suites={suites.slice(0, 1)} />)

    assert.equal(attributes(html, 'slot:trace-collapsible').get('data-test-results'), 'passed')
    assert.equal(attributes(html, 'slot:trace-collapsible-trigger').get('aria-expanded'), 'false')
    assert.ok(!attributes(html, 'slot:trace-line').has('data-status'))
  })

  it('says in plain text that the tests still run, found nothing or have no results', async () => {
    let cases: Array<[run: Parameters<typeof summarizeTestResults>[0], words: string]> = [
      [{ command: 'pnpm test', running: true }, 'Running pnpm test (in progress)Waiting for results'],
      [{ command: 'pnpm test', suites: [] }, 'Found no tests for pnpm testNo tests matched'],
      [{ command: 'pnpm test' }, 'Failed to run pnpm testNo results'],
    ]
    for (let [run, words] of cases) {
      let html = await renderToString(<TestResults {...run} defaultOpen />)
      assert.equal(text(html), words)
      assert.equal(tags(html, 'pre').length, 0)
    }
  })

  it("opens a run that couldn't start on its error, as text", async () => {
    let html = await renderToString(<TestResults command="pnpm test" error={'<b>spawn</b> pnpm ENOENT'} />)

    assert.equal(attributes(html, 'slot:trace-collapsible-trigger').get('aria-expanded'), 'true')
    assert.equal(tags(html, 'b').length, 0)
    assert.equal(text(html), 'Failed to run pnpm test<b>spawn</b> pnpm ENOENT')
  })

  it('takes defaultOpen for the run, the suite and the failed test', async () => {
    let html = await renderToString(<TestResults command="pnpm test" suites={suites} defaultOpen={false} />)
    assert.equal(slots(html, 'trace-collapsible-trigger')[0]?.get('aria-expanded'), 'false')

    let test = await renderToString(<TestCase test={suites[1]!.tests[1]!} defaultOpen={false} />)
    assert.equal(attributes(test, 'slot:trace-collapsible-trigger').get('aria-expanded'), 'false')

    let withoutError = await renderToString(<TestCase test={{ name: 'flaky', status: 'failed' }} />)
    assert.equal(slots(withoutError, 'trace-collapsible-trigger').length, 0)
    assert.equal(text(withoutError), 'flaky (failed)')
  })
})

describe('the Test Results examples', () => {
  it('render readable results on the server', async () => {
    let demo = text(await renderToString(<TestResultsDemo />))
    assert.match(demo, /^Ran 5 tests, 1 failed/)
    assert.match(demo, /Expected 2 charge attempts, received 1/)
    assert.match(demo, /One test failed\./)

    let grouped = await renderToString(<TestResultsSuites />)
    assert.deepEqual(rows(grouped), [
      'Ran 8 tests, 2 failed, 1 skipped: true',
      'auth.test.ts, 3 tests: false',
      'user-api.test.ts, 3 tests, 1 failed, 1 skipped: true',
      'updates a user profile (failed): true',
      'db.test.ts, 2 tests, 1 failed: true',
      'times out a slow query (failed): true',
    ])

    let states = await renderToString(<TestResultsStates />)
    assert.deepEqual(
      slots(states, 'trace-collapsible').flatMap((row) => row.get('data-test-results') ?? []),
      ['passed', 'running', 'empty', 'error'],
    )
  })
})
