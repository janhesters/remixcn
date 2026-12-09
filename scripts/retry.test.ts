import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { judgeRetry, onlyPattern, planRetry, readFilesReport, readTapResults } from './retry.ts'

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
      files: ['test/a.test.e2e.ts', 'test/b.test.e2e.ts', 'test/c.test.e2e.ts'],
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
