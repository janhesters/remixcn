import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, slots, text } from '../../test/html.ts'
import { collapsible } from '../ui/collapsible.tsx'
import { countTests, formatTestCounts, summarizeTestResults, testResults } from './test-results-mixins.tsx'
import type { TestRunState, TestSuiteResult } from './test-results-mixins.tsx'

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
    assert.deepEqual(summarizeTestResults({ command, running: true, suites }), {
      state: 'running',
      status: 'running',
      title: 'Running pnpm test',
    })
    assert.deepEqual(summarizeTestResults({ command, suites: suites.slice(0, 1) }), {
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

describe('testResults on the server', () => {
  it("renders a run's state and status on the caller's button, beside collapsible.trigger()", async () => {
    let states: Array<[state: TestRunState, status: string | undefined]> = [
      ['running', 'running'],
      ['passed', undefined],
      ['failed', 'error'],
      ['empty', undefined],
      ['error', 'error'],
    ]
    for (let [state, status] of states) {
      let html = await renderToString(
        <collapsible.Context defaultOpen={state === 'failed'}>
          <button mix={[testResults.summary({ state }), collapsible.trigger()]}>pnpm test</button>
        </collapsible.Context>,
      )
      let trigger = attributes(html, 'button')

      assert.equal(trigger.get('data-slot'), 'trace-trigger')
      assert.equal(trigger.get('data-test-results'), state)
      assert.equal(trigger.get('data-status'), status)
      assert.equal(trigger.get('aria-expanded'), String(state === 'failed'))
    }
  })

  it('marks a suite failed once one of its tests failed', async () => {
    for (let [failed, mark, status] of [
      [0, 'passed', undefined],
      [2, 'failed', 'error'],
    ] as const) {
      let html = await renderToString(<button mix={testResults.suite({ failed })}>auth.test.ts</button>)
      let trigger = attributes(html, 'button')
      assert.equal(trigger.get('data-test-suite'), mark)
      assert.equal(trigger.get('data-status'), status)
    }
    assert.equal(
      attributes(await renderToString(<button mix={testResults.suite()} />), 'button').get('data-test-suite'),
      'passed',
    )
  })

  it("renders a test's line with its status, red only for a failure", async () => {
    for (let [status, traceStatus] of [
      ['passed', undefined],
      ['skipped', undefined],
      ['failed', 'error'],
    ] as const) {
      let html = await renderToString(<span mix={testResults.case({ status })}>adds an item</span>)
      let line = attributes(html, 'span')
      assert.equal(line.get('data-slot'), 'trace-line')
      assert.equal(line.get('data-test-status'), status)
      assert.equal(line.get('data-status'), traceStatus)
    }
  })

  it("marks a failure's error and the muted note of a run without results, and keeps their text as text", async () => {
    let html = await renderToString(
      <div>
        <pre mix={testResults.error()}>{'<b>spawn</b> pnpm ENOENT'}</pre>
        <p mix={testResults.empty()}>No tests matched</p>
      </div>,
    )
    assert.ok(attributes(html, 'pre').has('data-test-error'))
    assert.equal(slots(html, 'test-results-empty').length, 1)
    assert.equal(text(html), '<b>spawn</b> pnpm ENOENTNo tests matched')
  })
})
