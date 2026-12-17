// RemixCN Test Results mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css } from 'remix/component'
import type { MixInput } from 'remix/component'

import { trace } from '#remixcn/lib/trace-mixins.tsx'
import type { TraceStatus } from '#remixcn/lib/trace-mixins.tsx'

export type TestCaseStatus = 'passed' | 'failed' | 'skipped'

/** One test and how it ended. */
export interface TestCaseResult {
  name: string
  status: TestCaseStatus
  /** The failure's message and stack, as plain text. Render it as text, never as HTML. */
  error?: string
}

/** The tests of one file. */
export interface TestSuiteResult {
  name: string
  tests: TestCaseResult[]
}

export interface TestCounts {
  total: number
  failed: number
  skipped: number
}

/** A test run, as the caller knows it so far. */
export interface TestRun {
  /** The command that runs the tests, such as "pnpm test checkout". */
  command: string
  /** The suites once the run ended. */
  suites?: TestSuiteResult[]
  /** True while the tests run. */
  running?: boolean
  /** Why the tests couldn't run, such as a tool error. */
  error?: string
}

/** How a run ended, or that it still runs. */
export type TestRunState = 'running' | 'passed' | 'failed' | 'empty' | 'error'

/** What a run's line says: its state, its Trace status, its title, and the counts once it ran. */
export interface TestRunSummary {
  state: TestRunState
  status?: TraceStatus
  title: string
  counts?: TestCounts
}

export interface TestResultsSummaryOptions {
  /** The run's state, as `summarizeTestResults()` reads it. */
  state: TestRunState
}

export interface TestResultsSuiteOptions {
  /** How many of the suite's tests failed. A suite with a failure turns red. */
  failed?: number
}

export interface TestResultsCaseOptions {
  status: TestCaseStatus
}

/** Counts the tests, and the failed and skipped ones among them. */
export function countTests(tests: readonly TestCaseResult[]): TestCounts {
  return {
    total: tests.length,
    failed: tests.filter((test) => test.status === 'failed').length,
    skipped: tests.filter((test) => test.status === 'skipped').length,
  }
}

/** Says the counts in words, such as "14 tests, 2 failed, 1 skipped". Zero failed or skipped stay out. */
export function formatTestCounts({ total, failed, skipped }: TestCounts): string {
  return [
    `${total} ${total === 1 ? 'test' : 'tests'}`,
    failed > 0 ? `${failed} failed` : '',
    skipped > 0 ? `${skipped} skipped` : '',
  ]
    .filter(Boolean)
    .join(', ')
}

/**
 * Reads how a test run went: running while it runs, an error when it
 * couldn't run or ended without results, empty when it found no tests, and
 * otherwise passed or failed by its tests.
 */
export function summarizeTestResults(run: TestRun): TestRunSummary {
  let { command, suites, running, error } = run
  if (running) return { state: 'running', status: 'running', title: `Running ${command}` }
  if (error !== undefined || suites === undefined) {
    return { state: 'error', status: 'error', title: `Failed to run ${command}` }
  }

  let counts = countTests(suites.flatMap((suite) => suite.tests))
  if (counts.total === 0) return { state: 'empty', title: `Found no tests for ${command}`, counts }
  let title = `Ran ${formatTestCounts(counts)}`
  return counts.failed > 0 ? { state: 'failed', status: 'error', title, counts } : { state: 'passed', title, counts }
}

const runStatus: Record<TestRunState, TraceStatus | undefined> = {
  running: 'running',
  passed: undefined,
  failed: 'error',
  empty: undefined,
  error: 'error',
}

const marked = createMixin<HTMLElement, [name: string, value: string]>((handle) => (name, value) => (
  <handle.element {...{ [name]: value }} />
))

/**
 * A run's row trigger on your `<button>`, beside `collapsible.trigger()`:
 * `trace.trigger()` with the run's status, so it shimmers while the tests
 * run, turns red once one failed or the run couldn't start, and an
 * announcing `trace()` around it reads the change. Put the run's icon,
 * title and status words inside, as a line's.
 */
function summary({ state }: TestResultsSummaryOptions): MixInput<HTMLButtonElement> {
  return [trace.trigger({ status: runStatus[state] }), marked('data-test-results', state)]
}

/** A suite's row trigger on your `<button>`, beside `collapsible.trigger()`: red once one of its tests failed. */
function suite({ failed = 0 }: TestResultsSuiteOptions = {}): MixInput<HTMLButtonElement> {
  return [
    trace.trigger({ status: failed > 0 ? 'error' : undefined }),
    marked('data-test-suite', failed > 0 ? 'failed' : 'passed'),
  ]
}

/**
 * One test's line on the element you render, such as a `<span>`, or inside
 * a failed test's trigger: `trace.line()`, red for a failure.
 */
function testCase({ status }: TestResultsCaseOptions): MixInput<HTMLElement> {
  return [trace.line({ status: status === 'failed' ? 'error' : undefined }), marked('data-test-status', status)]
}

const errorRule = css({ maxHeight: '16rem', overflow: 'auto' })

/** A failure's message and stack on the scroll surface you render, such as Code Block's `<pre>`: it scrolls past 16rem. */
function error(): MixInput<HTMLElement> {
  return [errorRule, attrs({ 'data-test-error': '' })]
}

const emptyRule = css({ margin: 0, color: 'var(--muted-foreground)' })

/** Muted text in a run's detail while it runs, or when it found no tests or couldn't run. */
function empty(): MixInput<HTMLElement> {
  return [emptyRule, attrs({ 'data-slot': 'test-results-empty' })]
}

/**
 * Test Results' roles on the elements you render. A run, a suite and a
 * failed test with its error are each a `collapsible.Context` around a
 * trigger and a `trace.content()` panel.
 */
export const testResults = { summary, suite, case: testCase, error, empty }
