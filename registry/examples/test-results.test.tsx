import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { slots, tags, text } from '../../test/html.ts'

import { TestResultsDemo, TestResultsStates, TestResultsSuites } from './test-results.tsx'

/** Each row's trigger text and whether it starts open, in document order. */
function rows(html: string) {
  return [...html.matchAll(/<button[^>]*aria-expanded="(true|false)"[^>]*>([\s\S]*?)<\/button>/g)].map(
    ([, expanded, inner = '']) => `${text(inner)}: ${expanded}`,
  )
}

describe('the Test Results examples', () => {
  it('render readable results on the server', async () => {
    let demo = text(await renderToString(<TestResultsDemo />))
    assert.match(demo, /^Ran 5 tests, 1 failed/)
    assert.match(demo, /Expected 2 charge attempts, received 1/)
    assert.match(demo, /One test failed\./)
  })

  it('open the run, the suites that failed and each failed test on its error, and keep the closed suites in the page', async () => {
    let grouped = await renderToString(<TestResultsSuites />)
    assert.deepEqual(rows(grouped), [
      'Ran 8 tests, 2 failed, 1 skipped: true',
      'auth.test.ts, 3 tests: false',
      'user-api.test.ts, 3 tests, 1 failed, 1 skipped: true',
      'updates a user profile (failed): true',
      'db.test.ts, 2 tests, 1 failed: true',
      'times out a slow query (failed): true',
    ])
    assert.match(text(grouped), /creates a userupdates a user profile \(failed\)Expected status 200, received 500/)
    assert.match(text(grouped), /Skipped deletes a user/)
    assert.ok(text(grouped).includes('refreshes an expired token'), 'a closed suite stays in the page for find in page')
    assert.deepEqual(
      tags(grouped).flatMap((tag) => tag.attributes.get('data-test-status') ?? []),
      ['passed', 'passed', 'passed', 'passed', 'failed', 'skipped', 'passed', 'failed'],
    )
  })

  it('say in plain text that the tests still run, found nothing or could not run', async () => {
    let states = await renderToString(<TestResultsStates />)
    assert.deepEqual(
      tags(states).flatMap((tag) => tag.attributes.get('data-test-results') ?? []),
      ['passed', 'running', 'empty', 'error'],
    )
    assert.deepEqual(rows(states), [
      'Ran 3 tests: false',
      'cart.test.ts, 3 tests: false',
      'Running pnpm test reports (in progress): false',
      'Found no tests for pnpm test emails: false',
      'Failed to run pnpm test:e2e: true',
    ])
    assert.equal(slots(states, 'test-results-empty').length, 2)
    assert.match(text(states), /Waiting for results.*No tests matched.*Executable doesn't exist: chromium/s)
  })
})
