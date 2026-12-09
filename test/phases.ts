// Named phase records for end-to-end tests, so a test that fails or never
// finishes says where it was, down to the browser operation or the cleanup it
// waited on. Each record is appended at once from the test's own process, so it
// survives a page that stopped answering and a lane that check stops at its
// deadline. When check runs a lane with --diagnostics, the records go to
// phases-<file>.log in that folder, and a failed test's browser traces to
// traces/, which CI checks for credentials and uploads after a failed lane. A
// failed test's error also names the last phase it reached and the operations
// still pending.
import { execFileSync } from 'node:child_process'
import { appendFileSync, mkdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

import type { BrowserContext, Page } from 'playwright'
import { it as runnerIt } from 'remix/test'
import type { TestContext } from 'remix/test'

type TestFn = (t: TestContext) => void | Promise<void>
type Options = Exclude<Parameters<typeof runnerIt>[1], TestFn>

interface Recorder {
  file: string
  test: string
  /** The last phase recorded. Status records, such as the watchdog's, leave it as it is. */
  last: string
  /** The browser operations that started and haven't settled yet, by number. */
  pending: Map<number, string>
  failed: boolean
  /** Records a phase of the test. */
  record(phase: string): void
  /** Records a status, such as a page event or the watchdog's, without changing the last phase. */
  note(status: string): void
}

const recorders = new WeakMap<TestContext, Recorder>()
const directory = () => process.env.REMIXCN_DIAGNOSTICS

/**
 * Records the phases and steps of `wrapper`, a context a probed test wraps around its own `t`, such as
 * one whose t.serve() fails, in `t`'s records. Outside a probed test it does nothing.
 */
export function shareRecorder(t: TestContext, wrapper: TestContext): void {
  let recorder = recorders.get(t)
  if (recorder) recorders.set(wrapper, recorder)
}

/** Records a phase of the running test. Outside a probed test it does nothing. */
export function phase(t: TestContext, name: string) {
  recorders.get(t)?.record(name)
}

function note(t: TestContext, status: string) {
  recorders.get(t)?.note(status)
}

/** The operations still pending, as a record's suffix, or nothing when none is. */
function pendingOf(recorder: Recorder | undefined) {
  let pending = [...(recorder?.pending.values() ?? [])]
  return pending.length > 0 ? `; pending: ${pending.join(', ')}` : ''
}

/** Longest value an assertion's record shows. */
const valueLimit = 4_000

function show(value: unknown) {
  let text: string
  try {
    text = JSON.stringify(value) ?? String(value)
  } catch {
    text = String(value)
  }
  return text.length > valueLimit ? `${text.slice(0, valueLimit)}…` : text
}

/** An assertion's actual and expected values, which a message such as "Objects not deeply equal" leaves out. */
function assertionValues(error: unknown) {
  if (!(error instanceof Error) || !('actual' in error) || !('expected' in error)) return ''
  return `\nactual: ${show(error.actual)}\nexpected: ${show(error.expected)}`
}

function firstLine(error: unknown) {
  return (error instanceof Error ? error.message : String(error)).split('\n')[0]
}

function revision() {
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  } catch {
    return process.env.GITHUB_SHA ?? 'unknown'
  }
}

/**
 * The command that ran the tests. remix test runs each end-to-end file in a
 * worker process it starts, so that is the runner's command, where the system
 * lists it.
 */
function command() {
  let own = process.argv
  if (own[1]?.endsWith('worker-process.js')) {
    try {
      own = readFileSync(`/proc/${process.ppid}/cmdline`, 'utf8').split('\0').filter(Boolean)
    } catch {
      // Without /proc, the worker's own command says which runner ran it.
    }
  }
  return own.join(' ').replaceAll(`${process.cwd()}/`, '')
}

// Playwright objects whose operations are recorded, and whose results are followed.
const followed = new Set(['Page', 'Frame', 'Locator', 'FrameLocator', 'Keyboard', 'Mouse', 'Touchscreen', 'Clock'])

function describeArgument(value: unknown): string {
  if (typeof value === 'string') return JSON.stringify(value.length > 40 ? `${value.slice(0, 40)}…` : value)
  if (typeof value === 'function') return 'fn'
  if (value === null || typeof value !== 'object') return String(value)
  return Array.isArray(value) ? '[…]' : '{…}'
}

/** A Playwright class's name, without the underscores and digits its bundle adds, such as `_Locator` or `Keyboard2`. */
function className(value: object) {
  return (value.constructor?.name ?? '').replace(/^_+|\d+$/g, '')
}

function follow(t: TestContext, value: unknown, label: string): unknown {
  if (typeof value !== 'object' || value === null || !followed.has(className(value))) return value
  let own = String(value)
  return recordActions(t, value, className(value) === 'Locator' && !own.startsWith('[object') ? own : label)
}

/** Numbers each recorded operation, so two of the same call stay apart while pending. */
let actions = 0

/**
 * Records an operation's start as a phase of the running test and keeps it
 * pending, and returns the function that records its end, or its error.
 */
function begin(t: TestContext, kind: string, name: string) {
  let recorder = recorders.get(t)
  let number = (actions += 1)
  recorder?.pending.set(number, name)
  phase(t, `${kind}: ${name} start`)
  return (error?: { error: unknown }) => {
    recorder?.pending.delete(number)
    phase(t, `${kind}: ${name} ${error ? `failed: ${firstLine(error.error)}` : 'done'}`)
  }
}

/**
 * Records a step the test awaits outside a recorded page, such as creating a
 * fixture, a server, a browser context or a CDP session: its start before it
 * waits, then its end or its error. A test stuck on the step leaves its start
 * as its last record.
 */
export async function step<T>(t: TestContext, name: string, run: () => Promise<T>): Promise<T> {
  let end = begin(t, 'step', name)
  try {
    let result = await run()
    end()
    return result
  } catch (error) {
    end({ error })
    throw error
  }
}

/**
 * Wraps a Playwright page, frame, locator, keyboard, mouse or touchscreen, so
 * each operation that waits on the browser records its start, and its end or
 * its error, as a phase of the running test. A test stuck on an operation
 * leaves its start as its last record.
 */
export function recordActions<T extends object>(t: TestContext, target: T, label: string): T {
  return new Proxy(target, {
    get(object, key) {
      let value: unknown = Reflect.get(object, key, object)
      // Playwright's own fields stay as they are: locator.and() and or() compare the other locator's _frame with
      // their own, so a wrapped frame fails with "Locators must belong to the same frame" (#655).
      if (typeof key === 'symbol' || key.startsWith('_')) return value
      if (typeof value !== 'function') return follow(t, value, `${label}.${key}`)
      let method = value as (...args: unknown[]) => unknown
      return (...args: unknown[]) => {
        let call = `${label}.${key}(${args.map(describeArgument).join(', ')})`
        let result = method.apply(object, args)
        if (!(result instanceof Promise)) return follow(t, result, call)
        let end = begin(t, 'action', call)
        result.then(
          () => end(),
          (error: unknown) => end({ error }),
        )
        return result.then((resolved) => follow(t, resolved, call))
      }
    },
  })
}

/** How long a page may take to answer before the watchdog records that it stopped answering. */
const answerMs = 2_000

/**
 * Records a page's lifecycle for the running test: its browser and version,
 * navigations, load, crashes, page errors, console errors, failed requests and
 * closing. With `watchdog`, it also records every two seconds whether the
 * page's main thread still answers; leave it off for a page without
 * JavaScript, which never answers an evaluation. Returns the page with its
 * operations recorded, as `recordActions` does: use that page in the test.
 */
export function watchPage(t: TestContext, page: Page, { label = 'page', watchdog = true } = {}): Page {
  let record = (name: string) => note(t, `${label}: ${name}`)
  let browser = page.context().browser()
  record(`opened in ${browser?.browserType().name() ?? 'an unknown engine'} ${browser?.version() ?? ''}`.trim())
  page.on(
    'framenavigated',
    (frame) => frame === page.mainFrame() && record(`navigated to ${new URL(frame.url()).pathname}`),
  )
  page.on('load', () => record('load'))
  page.on('crash', () => record('crashed'))
  page.on('close', () => record('closed'))
  page.on('pageerror', (error) => record(`page error: ${error.message}`))
  page.on('console', (message) => message.type() === 'error' && record(`console error: ${message.text()}`))
  page.on('requestfailed', (request) => {
    record(`request failed: ${new URL(request.url()).pathname} (${request.failure()?.errorText ?? 'no reason'})`)
  })

  if (watchdog) {
    let stopped = false
    let silent = false
    let watch = async () => {
      while (!stopped && !page.isClosed()) {
        let answer = await Promise.race([
          page
            .evaluate(() => true)
            .then(
              () => 'answered',
              () => 'failed',
            ),
          delay(answerMs, 'silent', { ref: false }),
        ])
        if (stopped || page.isClosed()) return
        // A check that failed, such as on a page that closes or navigates, says nothing about its main thread.
        if (answer !== 'failed') {
          if (answer === 'silent' && !silent) {
            record(`main thread hasn't answered for ${answerMs / 1000} s${pendingOf(recorders.get(t))}`)
          }
          if (answer === 'answered' && silent) record('main thread answers again')
          silent = answer === 'silent'
        }
        await delay(answerMs, undefined, { ref: false })
      }
    }
    void watch()
    t.after(function stopWatchdog() {
      stopped = true
    })
  }
  return recordActions(t, page, label)
}

function slug(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80)
}

/** How long stopping a trace may take, as long as a navigation may. */
const traceStopMs = 10_000

/** Stops tracing `context`, and keeps the trace in traces/ when the test failed. */
async function keepTrace(t: TestContext, context: BrowserContext, label: string) {
  let recorder = recorders.get(t)
  if (!recorder) return
  let record = (name: string) => phase(t, `trace (${label}): ${name}`)
  let folder = directory()
  let engine = context.browser()?.browserType().name() ?? 'browser'
  let path =
    recorder.failed && folder
      ? join(folder, 'traces', `${recorder.file}--${slug(recorder.test)}--${label}--${engine}.zip`)
      : undefined
  try {
    if (path) mkdirSync(join(folder!, 'traces'), { recursive: true })
    // Bounded like a navigation, so a browser that stopped answering can't hold the teardown.
    let stopped = await Promise.race([
      context.tracing.stop(path ? { path } : {}).then(() => true),
      delay(traceStopMs, false, { ref: false }),
    ])
    if (!stopped) record(`not saved: stopping it took longer than ${traceStopMs / 1000} s`)
    else if (path) record(`saved to traces/${path.split('/').at(-1)}`)
  } catch (error) {
    record(`not saved: ${firstLine(error)}`)
  }
}

async function startTrace(t: TestContext, context: BrowserContext, label: string) {
  let title = `${recorders.get(t)?.test ?? 'test'} (${label})`
  await context.tracing.start({ title, screenshots: true, snapshots: true })
}

/**
 * Traces one browser context of the test, and keeps the trace of a failed test
 * in the diagnostics folder's traces/, named by the test and the `label`. Call
 * it before anything registers the context's cleanup, such as before
 * t.serve() or before the context's close, so its teardown stops the trace
 * before the context closes. Trace each context a test exercises with its own
 * label. A trace holds every browser operation with its timing and DOM
 * snapshots, but not the test's own assertions, which the phase log and the
 * lane's log keep.
 */
export function traceOnFailure(t: TestContext, { label = 'page' } = {}) {
  let context: BrowserContext | undefined
  t.after(async function stopTrace() {
    if (context) await keepTrace(t, context, label)
  })
  return {
    /** Starts tracing the page's context, when there is a diagnostics folder to keep a trace in. */
    async start(page: Page) {
      if (!directory()) return
      context = page.context()
      await startTrace(t, context, label)
    },
  }
}

/**
 * Traces `context` as `label`, when there is a diagnostics folder to keep a
 * trace in, for a context whose cleanup was registered before it opened, such
 * as one of several a single cleanup closes. Returns the function that stops
 * the trace and keeps a failed test's: call it in that cleanup, before the
 * context closes.
 */
export async function traceContext(t: TestContext, context: BrowserContext, label: string) {
  if (!directory()) return async () => {}
  await startTrace(t, context, label)
  return () => keepTrace(t, context, label)
}

/**
 * Where a function was called, from a stack its callee made: the file, relative to the working directory,
 * and the line, such as where a cleanup was registered with t.after.
 */
export function registeredAt(stack: string | undefined) {
  let frame = stack?.split('\n')[2] ?? ''
  let match = /\(?(?:file:\/\/)?([^()\s?]+?)(?:\?[^:()\s]*)?:(\d+)(?::\d+)*\)?$/.exec(frame.trim())
  return match ? `${relative(process.cwd(), match[1])}:${match[2]}` : 'an unknown place'
}

/**
 * The test's context, with each cleanup recorded by its number and identity
 * when it starts and when it ends or fails: the function's name, if it has
 * one, and where it was registered. t.serve() registers the runner's own
 * cleanup, which closes its page and server, so that one is recorded too.
 */
function recordCleanups(t: TestContext, recorder: Recorder): TestContext {
  let count = 0
  let run = async (name: string, fn: () => unknown) => {
    recorder.record(`${name}: start`)
    try {
      await fn()
      recorder.record(`${name}: done`)
    } catch (error) {
      recorder.record(`${name}: failed: ${firstLine(error)}`)
      throw error
    }
  }
  return new Proxy(t, {
    get(target, key) {
      if (key === 'after') {
        return (fn: () => unknown) => {
          let place = registeredAt(new Error().stack)
          let name = `cleanup ${(count += 1)} (${fn.name ? `${fn.name}, ` : ''}registered at ${place})`
          target.after(() => run(name, fn))
        }
      }
      if (key === 'serve') {
        return async (server: Parameters<TestContext['serve']>[0]) => {
          let name = `cleanup ${(count += 1)} (t.serve's own, which closes its page and server)`
          let served = false
          // The runner registers its cleanup as t.serve() returns, so it runs between these two.
          target.after(() => served && recorder.record(`${name}: start`))
          let page = await target.serve(server)
          served = true
          target.after(() => recorder.record(`${name}: done`))
          return page
        }
      }
      return Reflect.get(target, key, target)
    },
  })
}

/** Each file's log writer, so its tests and its suite hooks share one header and one file. */
const logs = new Map<string, (line: string) => void>()

/**
 * The writer of `file`'s log, phases-<file>.log in the diagnostics folder, which
 * starts with the revision, the Node version and the command. Without a
 * diagnostics folder it writes nothing.
 */
function logOf(file: string) {
  let known = logs.get(file)
  if (known) return known
  let folder = directory()
  let path = folder ? join(folder, `phases-${file}.log`) : undefined
  let headed = false
  let write = (line: string) => {
    if (!path) return
    if (!headed) {
      headed = true
      appendFileSync(
        path,
        `# ${new Date().toISOString()} revision ${revision()}, node ${process.version}, command: ${command()}\n`,
      )
    }
    appendFileSync(path, `${line}\n`)
  }
  logs.set(file, write)
  return write
}

/** How long a suite hook may go without a step starting or ending before its log names the steps it waits on. */
const quietMs = 15_000

/** Records the steps of one suite hook, which, unlike a test, gets no test context. */
export interface HookSteps {
  /**
   * Records a step the hook awaits, such as packing a package or starting a
   * server: its start before it waits, then its end or its error. Steps may
   * run side by side; a hook stuck on one leaves its start as the step's last
   * record, and a failed hook names every step still pending.
   */
  step<T>(name: string, run: () => T | Promise<T>): Promise<T>
}

/**
 * Wraps a suite hook of `file`, such as its beforeAll or afterAll, so it records
 * its start, each step it awaits, and its end or its error with the steps
 * still pending, in the same log as the file's tests, under `name`, such as
 * "beforeAll (suite setup)". A hook that times out or never finishes says
 * where it was, apart from any test or cleanup: once no step has started or
 * ended for 15 seconds, the log names the steps still pending.
 */
export function probeHook(file: string, name: string, fn: (hook: HookSteps) => Promise<void>): () => Promise<void> {
  let write = logOf(file)
  return async () => {
    let pending = new Map<number, string>()
    let steps = 0
    let lastRecord = Date.now()
    let quietNoted = false
    let line = (text: string) => {
      lastRecord = Date.now()
      quietNoted = false
      write(`${new Date().toISOString()} ${file} > ${name}: ${text}`)
    }
    let quiet = setInterval(() => {
      if (quietNoted || pending.size === 0 || Date.now() - lastRecord < quietMs) return
      line(`no step started or ended for ${quietMs / 1000} s; pending: ${[...pending.values()].join(', ')}`)
      quietNoted = true
    }, 1_000)
    quiet.unref()
    let hook: HookSteps = {
      async step(step, run) {
        let number = (steps += 1)
        pending.set(number, step)
        line(`step: ${step} start`)
        try {
          let result = await run()
          line(`step: ${step} done`)
          return result
        } catch (error) {
          line(`step: ${step} failed: ${firstLine(error)}`)
          throw error
        } finally {
          pending.delete(number)
        }
      },
    }
    line('hook start')
    try {
      await fn(hook)
      line('hook end')
    } catch (error) {
      let still = pending.size > 0 ? `; pending: ${[...pending.values()].join(', ')}` : ''
      line(`hook failed${still}: ${firstLine(error)}`)
      throw error
    } finally {
      clearInterval(quiet)
    }
  }
}

/**
 * Wraps remix test's `it` for one test file, so each test records its start,
 * its end or its error with the assertion's full output and the operations
 * still pending, each cleanup, and its teardown, and a failure names its last
 * phase. The log starts with the revision, the Node version and the command.
 */
export function probe(file: string): typeof runnerIt {
  let write = logOf(file)

  let wrap =
    (name: string, fn: TestFn): TestFn =>
    async (t) => {
      let line = (text: string) => write(`${new Date().toISOString()} ${file} > ${name}: ${text}`)
      let recorder: Recorder = {
        file,
        test: name,
        last: 'test start',
        pending: new Map(),
        failed: false,
        record(phase_) {
          recorder.last = phase_
          line(phase_)
        },
        note: line,
      }
      let probed = recordCleanups(t, recorder)
      recorders.set(t, recorder)
      recorders.set(probed, recorder)
      recorder.record('test start')
      try {
        await fn(probed)
        recorder.record('test end')
      } catch (error) {
        recorder.failed = true
        let message = error instanceof Error ? error.message : String(error)
        let last = recorder.last
        let pending = pendingOf(recorder)
        let output = `${message}${assertionValues(error)}`
        recorder.record(`failed in phase "${last}"${pending}: ${output.replaceAll('\n', '\n    ')}`)
        if (error instanceof Error) error.message = `${message}\n[last phase: ${last}${pending}]`
        throw error
      } finally {
        // Registered last, so it runs after the test's own cleanups.
        t.after(() => recorder.record('teardown done'))
        recorder.record('teardown start')
      }
    }

  let probed = (name: string, ...rest: [TestFn] | [Options, TestFn]) =>
    rest.length === 1 ? runnerIt(name, wrap(name, rest[0])) : runnerIt(name, rest[0], wrap(name, rest[1]))
  return Object.assign(probed as typeof runnerIt, {
    skip: runnerIt.skip,
    only: (name: string, fn: TestFn) => runnerIt.only(name, wrap(name, fn)),
    todo: runnerIt.todo,
  })
}
