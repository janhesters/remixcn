import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { judgeFileRetry, judgeRetry, onlyPattern, planRetry, readFilesReport, readTapResults } from './retry.ts'

/** Output as the runner's `files` reporter prints it, with its colors. */
const failedRun = [
  'Found 3 test file(s) (0 server, 0 browser, 3 e2e)',
  '\u001b[2m▶\u001b[22m \u001b[32mtest/a.test.e2e.ts\u001b[39m (812.40ms) \u001b[2m[e2e:webkit]\u001b[22m',
  '▶ test/b.test.e2e.ts [e2e:webkit]',
  '  ✗ Dialog > keeps focus (a > b)',
  '    Error: locator.focus: Timeout 5000ms exceeded.',
  '      at test/b.test.e2e.ts:12:3',
  '  ✗ Dialog > closes on Escape',
  '    Error: expected true',
  '▶ test/c.test.e2e.ts [e2e:webkit]',
  '  ✗ Menu > opens',
  '    Error: no menu',
  '',
  'Failed tests:',
  '',
  '  1) Dialog > keeps focus (a > b)',
  '  2) Dialog > closes on Escape',
  '  3) Menu > opens',
  '',
  'ℹ files 3',
  'ℹ pass 40',
  'ℹ fail 3',
].join('\n')

describe('readFilesReport', () => {
  it('reads each failed test under its file with its first error, and the totals', () => {
    assert.deepEqual(readFilesReport(failedRun), {
      found: 3,
      files: { 'e2e:webkit': ['test/a.test.e2e.ts', 'test/b.test.e2e.ts', 'test/c.test.e2e.ts'] },
      failures: [
        {
          file: 'test/b.test.e2e.ts',
          name: 'Dialog > keeps focus (a > b)',
          error: 'locator.focus: Timeout 5000ms exceeded.',
        },
        { file: 'test/b.test.e2e.ts', name: 'Dialog > closes on Escape', error: 'expected true' },
        { file: 'test/c.test.e2e.ts', name: 'Menu > opens', error: 'no menu' },
      ],
      passed: 40,
      failed: 3,
    })
  })

  it('reads no totals from a run that never finished', () => {
    let report = readFilesReport('▶ test/a.test.e2e.ts [e2e:webkit]\n  ✗ A > b\n    Error: x\n')
    assert.equal(report.failed, undefined)
    assert.equal(report.failures.length, 1)
  })
})

// Regression: a file that didn't load was retried with --only and its path, which ran none of its six tests; https://github.com/janhesters/remixcn/actions/runs/51314190676/job/158521181431
const paginationFile = 'registry/ui/pagination.test.browser.tsx'
const paginationFailure = `/scripts/${paginationFile}`
const unloadedRun = [
  'Found 2 test file(s) (0 server, 2 browser, 0 e2e)',
  '▶ registry/ui/navigation-menu.test.browser.tsx (5924.00ms) [browser:webkit]',
  `▶ ${paginationFile} [browser:webkit]`,
  `  ✗ ${paginationFailure}`,
  '    Error: Failed to load script: http://localhost:46003/scripts/mock.js (Connection terminated unexpectedly)',
  '          at _Page.onRequestFailed (file:///invented/runner-browser.js:268:27:268:27)',
  '',
  'Failed tests:',
  '',
  `  1) ${paginationFailure}`,
  '     Failed to load script: http://localhost:46003/scripts/mock.js (Connection terminated unexpectedly)',
  '',
  'ℹ files 2',
  'ℹ suites 286',
  'ℹ tests 2154',
  'ℹ pass 2153',
  'ℹ fail 1',
].join('\n')

describe('planRetry', () => {
  it('retries each failed test once, grouped by its file', () => {
    assert.deepEqual(planRetry(readFilesReport(failedRun), { exitCode: 1 }), [
      { file: 'test/b.test.e2e.ts', names: ['Dialog > keeps focus (a > b)', 'Dialog > closes on Escape'] },
      { file: 'test/c.test.e2e.ts', names: ['Menu > opens'] },
    ])
  })

  it("retries nothing it can't name: a crash, a file that didn't load, a worker that died, a missing file or no failed test", () => {
    let crashed = failedRun.split('\nℹ files')[0]!
    let unnamed = failedRun.replace('  ✗ Menu > opens', '  ✗ ')
    let uncounted = failedRun.replace('ℹ fail 3', 'ℹ fail 4')
    let passedAll = failedRun.replace('ℹ fail 3', 'ℹ fail 0').replace(/^ {2}✗ .*$/gm, '')

    assert.equal(
      planRetry(readFilesReport(crashed), { exitCode: 1 }),
      "exited with code 1 without the runner's totals, so it may have crashed",
    )
    assert.equal(
      planRetry(readFilesReport(unnamed), { exitCode: 1 }),
      "1 failure without a test name, such as a file that didn't load",
    )
    assert.equal(
      planRetry(readFilesReport(uncounted), { exitCode: 1 }),
      "the runner counted 4 failed, but named 3 failed tests, so a failure outside a test, such as a worker that crashed, can't be retried",
    )
    assert.equal(
      planRetry(readFilesReport(failedRun), {
        exitCode: 1,
        expectedFiles: ['test/a.test.e2e.ts', 'test/d.test.e2e.ts'],
      }),
      'reported no result for test/d.test.e2e.ts',
    )
    assert.equal(planRetry(readFilesReport(passedAll), { exitCode: 1 }), 'exited with code 1 without a failed test')
  })
})

describe('planRetry for a file that failed as a whole', () => {
  it('retries the whole file once, without a test name to select', () => {
    assert.deepEqual(planRetry(readFilesReport(unloadedRun), { exitCode: 1 }), [
      { file: paginationFile, names: [], fileFailure: paginationFailure },
    ])
  })

  it('keeps the tests the same file named, for the one run of the file to prove', () => {
    let both = unloadedRun
      .replace(`  ✗ ${paginationFailure}`, `  ✗ Pagination > links\n    Error: no link\n  ✗ ${paginationFailure}`)
      .replace('ℹ fail 1', 'ℹ fail 2')

    assert.deepEqual(planRetry(readFilesReport(both), { exitCode: 1 }), [
      { file: paginationFile, names: ['Pagination > links'], fileFailure: paginationFailure },
    ])
  })

  it("retries nothing for a failure named after another file, one that is no test's name, or a file that failed twice", () => {
    let plan = (output: string) => planRetry(readFilesReport(output), { exitCode: 1 })
    let other = unloadedRun.replace(`  ✗ ${paginationFailure}`, '  ✗ /scripts/registry/ui/button.test.browser.tsx')
    let unknown = unloadedRun.replace(`  ✗ ${paginationFailure}`, '  ✗ worker')
    let twice = unloadedRun
      .replace(`  ✗ ${paginationFailure}`, `  ✗ ${paginationFailure}\n  ✗ ${paginationFailure}`)
      .replace('ℹ fail 1', 'ℹ fail 2')

    assert.equal(
      plan(other),
      `"/scripts/registry/ui/button.test.browser.tsx" in ${paginationFile} names neither a test nor that file`,
    )
    assert.equal(plan(unknown), `"worker" in ${paginationFile} names neither a test nor that file`)
    assert.equal(plan(twice), `${paginationFile} failed as a whole more than once`)
  })

  it('still needs the totals and a result for every expected file', () => {
    let report = readFilesReport(unloadedRun)

    assert.equal(
      planRetry({ ...report, failed: 2 }, { exitCode: 1 }),
      "the runner counted 2 failed, but named 1 failed tests, so a failure outside a test, such as a worker that crashed, can't be retried",
    )
    assert.equal(
      planRetry(report, { exitCode: 1, expectedFiles: ['registry/ui/button.test.browser.tsx'] }),
      'reported no result for registry/ui/button.test.browser.tsx',
    )
  })

  it('needs a result in every project for each file the runner found, when nothing else names them', () => {
    let plan = (output: string) => planRetry(readFilesReport(output), { exitCode: 1 })
    let neighbor = '▶ registry/ui/navigation-menu.test.browser.tsx (5924.00ms) [browser:webkit]\n'
    let missing = unloadedRun.replace(neighbor, '')
    let twice = unloadedRun.replace(neighbor, `▶ ${paginationFile} (12.00ms) [browser:webkit]\n`)
    let otherProject = unloadedRun.replace(neighbor, `${neighbor}${neighbor.replace('webkit', 'firefox')}`)
    let uncounted = unloadedRun.replace(/^Found .*\n/, '')

    assert.equal(plan(missing), 'reported results for 1 of the 2 test files it found')
    assert.equal(plan(twice), 'reported results for 1 of the 2 test files it found')
    assert.equal(plan(otherProject), 'reported results for 1 of the 2 test files it found')
    assert.equal(plan(uncounted), "didn't say how many test files it found, so one may have no result")
  })
})

describe('onlyPattern', () => {
  it('selects exactly the named test, whatever characters its name holds', () => {
    let name = 'Dialog > keeps focus (a > b) [x] *.?+^$|{1}\\/'
    let pattern = new RegExp(onlyPattern(name), 'i')

    assert.ok(pattern.test(name))
    assert.ok(!pattern.test(`${name} again`))
    assert.ok(!pattern.test('Dialog'))
  })
})

describe('readTapResults', () => {
  it("reads each test's row by its name, with or without colors and a project, and skips the details under it", () => {
    let output = [
      'TAP version 14',
      '\u001b[32mok 1 - Dialog > keeps focus # e2e:webkit\u001b[39m',
      'not ok 2 - Menu > opens # issue #12 # browser:firefox',
      '  ---',
      '  message: ok 3 - an invented line in an error',
      '  ...',
      'ok 3 - Store > saves',
      '# pass 2',
    ].join('\n')

    assert.deepEqual(readTapResults(output), [
      { name: 'Dialog > keeps focus', passed: true },
      { name: 'Menu > opens # issue #12', passed: false },
      { name: 'Store > saves', passed: true },
    ])
  })
})

describe('judgeRetry', () => {
  let names = ['Dialog > keeps focus', 'Menu > opens']

  it('recovers a test that passes and keeps one that fails again', () => {
    let output =
      'TAP version 14\nok 1 - Dialog > keeps focus # e2e:webkit\nnot ok 2 - Menu > opens # e2e:webkit\n  ---\n'

    assert.deepEqual(judgeRetry(names, output, 1), { recovered: ['Dialog > keeps focus'], failed: ['Menu > opens'] })
    assert.deepEqual(judgeRetry(['Menu > opens'], 'ok 1 - Menu > opens # browser:firefox\n', 0), {
      recovered: ['Menu > opens'],
      failed: [],
    })
  })

  it('counts nothing from a retry without a result, with a name that matched twice, or with an extra test', () => {
    let missing = judgeRetry(names, 'ok 1 - Dialog > keeps focus # e2e:webkit\n', 1)
    let twice = judgeRetry(['Menu > opens'], 'ok 1 - Menu > opens # e2e:webkit\nok 2 - Menu > opens # e2e:webkit\n', 0)
    let extra = judgeRetry(['Menu > opens'], 'ok 1 - Menu > opens # e2e:webkit\nok 2 - Menu > closes # e2e:webkit\n', 0)

    assert.equal(missing.problem, 'no result for "Menu > opens"')
    assert.equal(twice.problem, '"Menu > opens" matched 2 tests')
    assert.equal(extra.problem, 'it also ran "Menu > closes"')
  })

  it('counts nothing from a retry that failed although every test passed', () => {
    let { problem } = judgeRetry(['Menu > opens'], 'ok 1 - Menu > opens # e2e:webkit\n', 1)
    assert.equal(problem, 'it exited with code 1 although every test passed')
  })
})

/** The runner's TAP output for one file, whose rows are given without their numbers, with totals that match them unless given. */
function tapRun(rows: string[], totals: Record<string, number | undefined> = {}) {
  let pending = (kind: string) => rows.filter((row) => row.includes(` # ${kind}`)).length
  let failed = rows.filter((row) => row.startsWith('not ok')).length
  let counts = {
    files: 1,
    tests: rows.length,
    pass: rows.length - failed - pending('SKIP') - pending('TODO'),
    fail: failed,
    skipped: pending('SKIP') || undefined,
    todo: pending('TODO') || undefined,
    ...totals,
  }
  return [
    'Found 1 test file(s) (0 server, 1 browser, 0 e2e)',
    'TAP version 14',
    ...rows.map((row, index) => row.replace(/^(not ok|ok)/, `$1 ${index + 1}`)),
    `1..${rows.length}`,
    ...Object.entries(counts).flatMap(([name, count]) => (count === undefined ? [] : [`# ${name} ${count}`])),
    '# duration_ms 1897.98389',
  ].join('\n')
}

describe('judgeFileRetry', () => {
  let plan = { file: paginationFile, names: [], fileFailure: paginationFailure }
  let withNamed = { ...plan, names: ['Pagination > test 2'] }
  let passing = Array.from({ length: 6 }, (_, index) => `ok - Pagination > test ${index + 1} # browser:webkit`)
  let problem = (output: string, exitCode: number | null = 0) => judgeFileRetry(plan, output, exitCode).problem

  it('recovers the file once every one of its tests ran and passed', () => {
    assert.deepEqual(judgeFileRetry(plan, tapRun(passing), 0), {
      recovered: [paginationFailure],
      failed: [],
      tests: 6,
    })
    assert.deepEqual(judgeFileRetry(withNamed, tapRun(passing), 0).recovered, [
      paginationFailure,
      'Pagination > test 2',
    ])
  })

  it('counts nothing from a retry that ran no tests or skipped one', () => {
    let skippedAll = tapRun([], { tests: 6, skipped: 6 })
    let skippedOne = tapRun([...passing.slice(1), 'ok - Pagination > test 1 # browser:webkit # SKIP slow'])
    let todo = tapRun([...passing.slice(1), 'ok - Pagination > test 1 # browser:webkit # TODO'])

    assert.equal(problem(tapRun([], { files: 0 })), 'it ran no tests')
    assert.equal(problem(skippedAll), "it ran no tests; its totals don't match its results")
    assert.equal(problem(skippedOne), '1 of its tests skipped or still to do')
    assert.equal(problem(todo), '1 of its tests skipped or still to do')
  })

  it("counts nothing from a retry whose totals are missing, repeated or don't match its results", () => {
    let complete = tapRun(passing)
    let mismatch = "its totals don't match its results"

    assert.equal(problem(complete.split('\n1..6')[0]!), 'it reported no complete totals')
    assert.equal(problem(tapRun(passing, { pass: undefined })), 'it reported no complete totals')
    assert.equal(problem(`${complete}\n${complete}`), 'it reported no complete totals')
    assert.equal(problem(tapRun(passing, { tests: 7 })), mismatch)
    assert.equal(problem(tapRun(passing, { pass: 5 })), mismatch)
    assert.equal(problem(tapRun(passing, { fail: 1 })), mismatch)
    assert.equal(problem(tapRun(passing, { files: 2 })), mismatch)
    assert.equal(problem(tapRun(passing, { skipped: 1 })), mismatch)
    assert.equal(problem(complete.replace(/^ok 3 .*\n/m, '')), mismatch)
    assert.equal(problem(complete.replace(/^ok 3 /m, 'ok 2 ')), mismatch)
  })

  it('fails a file that fails as a whole again, or with a failing test', () => {
    let again = tapRun([`not ok - ${paginationFailure} # browser:webkit`])
    let failing = tapRun([...passing.slice(1), 'not ok - Pagination > test 1 # browser:webkit'])

    assert.deepEqual(judgeFileRetry(plan, again, 1), { recovered: [], failed: [paginationFailure], tests: 1 })
    assert.deepEqual(judgeFileRetry(withNamed, failing, 1), {
      recovered: [],
      failed: [],
      tests: 6,
      problem: '"Pagination > test 1" failed',
    })
  })

  it('counts nothing without a result for a test the first run named, or with a nonzero exit', () => {
    let missing = judgeFileRetry({ ...plan, names: ['Pagination > gone'] }, tapRun(passing), 0)

    assert.equal(missing.problem, 'no result for "Pagination > gone"')
    assert.deepEqual(missing.recovered, [])
    assert.equal(problem(tapRun(passing), 1), 'it exited with code 1 although every test passed')
    assert.equal(problem(tapRun(passing), null), 'it exited with code null although every test passed')
  })
})
