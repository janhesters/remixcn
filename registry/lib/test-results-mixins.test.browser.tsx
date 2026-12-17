import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { collapsible } from '../ui/collapsible.tsx'
import { trace, traceStatusWords } from '../ui/trace.tsx'
import { summarizeTestResults, testResults } from './test-results-mixins.tsx'
import type { TestRun, TestSuiteResult } from './test-results-mixins.tsx'

// Browser tests run without theme.css, so the container sets the tokens the
// tests measure.
const tokens = {
  '--muted-foreground': 'rgb(100, 100, 100)',
  '--foreground': 'rgb(0, 0, 0)',
  '--destructive': 'rgb(200, 0, 0)',
  '--spacing': '0.25rem',
}

/** Waits for the list's live region: the changes of a render gather in a microtask, then the announcer writes in a task. */
async function spoken(act: (fn: () => unknown) => Promise<void>) {
  for (let i = 0; i < 2; i++) {
    await act(() => new Promise((resolve) => setTimeout(resolve)))
  }
}

const suites: TestSuiteResult[] = [
  {
    name: 'payment.test.ts',
    tests: [
      { name: 'charges the saved card', status: 'passed' },
      { name: 'retries a declined card', status: 'failed', error: 'Expected 2 charge attempts, received 1' },
    ],
  },
]

function summary(run: TestRun) {
  let { state, status, title } = summarizeTestResults(run)
  return (
    <button mix={[testResults.summary({ state }), collapsible.trigger()]}>
      <span mix={trace.title()}>{title}</span>
      {status === 'error' ? null : <span mix={trace.status()}>{traceStatusWords(status)}</span>}
    </button>
  )
}

describe('testResults.summary() on a plain button', () => {
  it("hydrates the server's button and reads the run's results once through an announcing list", async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, summary({ command: 'pnpm test', running: true }), {
      within: (element) => (
        <div style={tokens}>
          <div mix={trace({ announce: true })}>
            <collapsible.Context>{element}</collapsible.Context>
          </div>
        </div>
      ),
      server: true,
    })
    let region = mount.container.querySelector('[data-slot="trace-announcer"]')!
    assert.equal(mount.container.querySelectorAll('button').length, 1, 'one button after hydration')
    assert.equal(mount.element.dataset.testResults, 'running')
    await spoken(mount.act)
    assert.equal(region.textContent, '')

    await mount.update({ element: summary({ command: 'pnpm test', suites }) })
    await spoken(mount.act)
    assert.equal(mount.element.dataset.testResults, 'failed')
    assert.equal(region.textContent, 'Ran 2 tests, 1 failed', 'the counts already say failed')
    assert.equal(getComputedStyle(mount.element).color, 'rgb(200, 0, 0)')

    await mount.update({
      element: summary({
        command: 'pnpm test',
        suites: suites.map((suite) => ({ ...suite, tests: suite.tests.slice(0, 1) })),
      }),
    })
    await spoken(mount.act)
    assert.equal(mount.element.dataset.testResults, 'passed')
    assert.equal(getComputedStyle(mount.element).color, 'rgb(100, 100, 100)')
  })
})

describe('testResults.suite() and testResults.case() on plain elements', () => {
  it('turns a suite with a failure red, and back once it passes', async (t) => {
    let suite = (failed: number) => (
      <button mix={[testResults.suite({ failed }), collapsible.trigger()]}>
        <span mix={trace.title()}>payment.test.ts</span>
      </button>
    )
    let mount = await mountMixins<HTMLButtonElement>(t, suite(1), {
      within: (element) => (
        <div style={tokens}>
          <collapsible.Context>{element}</collapsible.Context>
        </div>
      ),
    })
    assert.equal(getComputedStyle(mount.element).color, 'rgb(200, 0, 0)')

    await mount.update({ element: suite(0) })
    assert.equal(mount.element.dataset.testSuite, 'passed')
    assert.equal(getComputedStyle(mount.element).color, 'rgb(100, 100, 100)')
  })

  it("draws a failed test's line red inside the trigger that opens its error", async (t) => {
    let test = (status: 'passed' | 'failed') => (
      <span mix={testResults.case({ status })}>
        <span mix={trace.title()}>retries a declined card</span>
      </span>
    )
    let mount = await mountMixins(t, test('failed'), {
      within: (element) => (
        <div style={tokens}>
          <collapsible.Context defaultOpen>
            <button mix={[trace.trigger(), collapsible.trigger()]}>{element}</button>
          </collapsible.Context>
        </div>
      ),
    })
    let trigger = mount.element.closest('button')!
    assert.equal(getComputedStyle(trigger).color, 'rgb(200, 0, 0)')

    await mount.update({ element: test('passed') })
    assert.equal(mount.element.dataset.testStatus, 'passed')
    assert.equal(mount.element.hasAttribute('data-status'), false)
  })
})
