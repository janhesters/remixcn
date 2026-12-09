// Reads `remix test` output for check's one retry of a failed browser test in CI (#543).
// @remix-run/test 1.2.1 drives the browsers with Playwright, and its only retry of its own is
// for WebKit's history limit, a SecurityError from pushState or replaceState: after 11 seconds
// it runs that beforeAll hook, or that test when its cleanup passed, once more (#735). So
// check matches Playwright's `retries: 1` itself for every failure the runner reports: it
// reruns each failed test once, alone in its file and project, and reports the test as flaky
// when that retry passes.
import { stripVTControlCharacters } from 'node:util'

/** A test the runner reported as failed, with the file it ran in and the first line of its error. */
export interface FailedTest {
  file: string
  name: string
  error: string
}

/** What the runner's `files` reporter said about a run: the files that reported, the failed tests, and its totals. */
export interface FilesReport {
  files: string[]
  failures: FailedTest[]
  passed?: number
  failed?: number
}

/** The tests to retry, by the file they ran in. */
export interface RetryPlan {
  file: string
  names: string[]
}

/**
 * Reads the `files` reporter: a `▶ <file>` line for each file that reported,
 * each failed test under it as `✗ <suite> > <test>` with its error on the next
 * line, then a list of the failures again, which it skips, and the totals.
 */
export function readFilesReport(output: string): FilesReport {
  let report: FilesReport = { files: [], failures: [] }
  let file: string | undefined
  let listing = true
  let lines = stripVTControlCharacters(output).split('\n')
  for (let [index, line] of lines.entries()) {
    let total = /^ℹ (pass|fail) (\d+)$/.exec(line)
    if (total) {
      let key: 'passed' | 'failed' = total[1] === 'pass' ? 'passed' : 'failed'
      report[key] = (report[key] ?? 0) + Number(total[2])
      continue
    }
    if (line === 'Failed tests:') listing = false
    if (!listing) continue
    let started = /^▶ (.+?)(?: \([\d.]+ms\))?(?: \[[\w:-]+\])?$/.exec(line)
    if (started) {
      file = started[1]!
      report.files.push(file)
      continue
    }
    let failed = /^ {2}✗ (.*)$/.exec(line)
    if (failed && file !== undefined) {
      let error = /^ {4}Error: (.*)$/.exec(lines[index + 1] ?? '')?.[1] ?? ''
      report.failures.push({ file, name: failed[1]!, error })
    }
  }
  return report
}

/**
 * Decides whether a failed run's failures can be retried: each one a named
 * test in a file, every failure the totals count named, and every file the run
 * expected reported. Returns the tests to retry by file, or why it can't.
 */
export function planRetry(
  report: FilesReport,
  { exitCode, expectedFiles }: { exitCode: number | null; expectedFiles?: string[] },
): RetryPlan[] | string {
  if (report.failed === undefined || report.passed === undefined) {
    return `exited with code ${exitCode} without the runner's totals, so it may have crashed`
  }
  let unnamed = report.failures.filter((failure) => failure.name.trim() === '')
  if (unnamed.length > 0) return `${unnamed.length} failure without a test name, such as a file that didn't load`
  if (report.failed !== report.failures.length) {
    return `the runner counted ${report.failed} failed, but named ${report.failures.length} failed tests, so a failure outside a test, such as a worker that crashed, can't be retried`
  }
  if (report.failures.length === 0) return `exited with code ${exitCode} without a failed test`
  let missing = (expectedFiles ?? []).filter((file) => !report.files.includes(file))
  if (missing.length > 0) return `reported no result for ${missing.join(', ')}`

  let plans: RetryPlan[] = []
  for (let { file, name } of report.failures) {
    let plan = plans.find((entry) => entry.file === file)
    if (!plan) plans.push((plan = { file, names: [] }))
    if (!plan.names.includes(name)) plan.names.push(name)
  }
  return plans
}

/** The `--only` pattern that selects exactly the test of this full name, as `suite > test`. */
export function onlyPattern(name: string): string {
  return `^${name.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}$`
}

/** The tests a retry recovered, the ones that failed again, and a problem that makes it count for nothing. */
export interface RetryVerdict {
  recovered: string[]
  failed: string[]
  problem?: string
}

/** A test's result from one TAP row of the runner, such as `not ok 2 - Menu > opens # e2e:webkit`. */
export interface TapResult {
  name: string
  passed: boolean
}

/** Reads each test's TAP row, without its number and the project it ran in, from the runner's `tap` reporter. */
export function readTapResults(output: string): TapResult[] {
  return stripVTControlCharacters(output)
    .split('\n')
    .flatMap((line) => {
      let match = /^(not )?ok \d+ - (.*?)(?: # (?:server|browser|e2e)(?::[\w-]+)?)?$/.exec(line)
      return match ? [{ name: match[2]!, passed: match[1] === undefined }] : []
    })
}

/**
 * Judges a retry from its TAP output: each test it asked for must report
 * exactly once, and nothing else may run. A test that passes recovered, one
 * that fails again failed. A test with no result, one that matched several, an
 * extra test or a failed run without a failed test makes the retry a problem.
 */
export function judgeRetry(names: string[], output: string, exitCode: number | null): RetryVerdict {
  let results = readTapResults(output)

  let verdict: RetryVerdict = { recovered: [], failed: [] }
  let problems: string[] = []
  for (let name of names) {
    let reports = results.filter((result) => result.name === name)
    if (reports.length === 0) problems.push(`no result for "${name}"`)
    else if (reports.length > 1) problems.push(`"${name}" matched ${reports.length} tests`)
    else if (reports[0]!.passed) verdict.recovered.push(name)
    else verdict.failed.push(name)
  }
  let extra = results.filter((result) => !names.includes(result.name)).map((result) => `"${result.name}"`)
  if (extra.length > 0) problems.push(`it also ran ${extra.join(', ')}`)
  if (problems.length === 0 && verdict.failed.length === 0 && exitCode !== 0) {
    problems.push(`it exited with code ${exitCode} although every test passed`)
  }
  return problems.length > 0 ? { ...verdict, problem: problems.join('; ') } : verdict
}
