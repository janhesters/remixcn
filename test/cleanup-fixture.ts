// Runs a cleanup fixture, a test file that holds a request open from a browser context of its own,
// through remix test in the current engine, and checks that every cleanup it registers ends within a
// fixed limit, so the file reports. test/button.test.e2e.ts and test/payment-forms.test.e2e.ts run
// theirs (#259, #495).
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { stripVTControlCharacters } from 'node:util'

import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import type { TestContext } from 'remix/test'

import { alive, exited, processTree, signalAll } from './process-tree.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const remix = fileURLToPath(new URL('../node_modules/remix/dist/cli-entry.js', import.meta.url))

/** A fixture runs in a few seconds. A cleanup that waits for its held request never ends by itself. */
export const cleanupLimitMs = 45_000

/** The limit a test that runs a fixture takes, so the fixture's own limit and its stop come first. */
export const cleanupTimeout = { timeout: cleanupLimitMs + 15_000 }

/**
 * Stops the runner under `pid` and every process it started. Playwright launches the browser in a
 * process group of its own, so the runner's group alone misses it. SIGTERM first lets Playwright close
 * the browser and remove its profile, and SIGKILL then stops whatever is left.
 */
async function stopProcessTree(pid: number) {
  let { pids, groups } = processTree(pid)
  signalAll([pid], 'SIGTERM', { group: true })
  if (await exited(pids, 5_000)) return
  signalAll(groups, 'SIGKILL', { group: true })
  if (!(await exited(pids, 2_000))) throw new Error(`Processes ${pids.filter(alive).join(', ')} outlived SIGKILL`)
}

/**
 * Runs `file` of the fixture folder `fixture`, which holds its own remix.json and records its phases
 * with `probe('fixture')`, and asserts that every test it starts finishes its teardown, every cleanup
 * ends, and the run passes within `cleanupLimitMs`.
 */
export async function assertCleanupsEnd(t: TestContext, fixture: string, file: string) {
  let served = await t.serve(await createTestServer(() => new Response()))
  let engine = served.context().browser()!.browserType().name()
  let diagnostics = mkdtempSync(join(tmpdir(), 'remixcn-cleanup-fixture-'))
  // Playwright puts the browser's profile and artifacts in the temporary folder, so they go here too.
  let scratch = join(diagnostics, 'tmp')
  mkdirSync(scratch)
  let args = ['--config', `${fixture}/remix.json`, 'test', '--project', engine]
  // In its own process group, so a signal reaches its worker too.
  let child = spawn(process.execPath, [remix, ...args, `${fixture}/${file}`], {
    cwd: root,
    detached: true,
    env: { ...process.env, REMIXCN_DIAGNOSTICS: diagnostics, TMPDIR: scratch },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let running = () => child.exitCode === null && child.signalCode === null
  let stopped: Promise<void> | undefined
  let stop = () => (stopped ??= stopProcessTree(child.pid!))
  // A stop that fails fails the test with its error, and the scratch folder goes either way.
  t.after(async () => {
    try {
      if (running()) await stop()
      else await stopped
    } finally {
      rmSync(diagnostics, { recursive: true, force: true })
    }
  })
  let output = ''
  child.stdout.setEncoding('utf8').on('data', (chunk: string) => (output += chunk))
  child.stderr.setEncoding('utf8').on('data', (chunk: string) => (output += chunk))
  let closed = new Promise<number | null>((resolve) => child.on('close', resolve))
  let logFile = join(diagnostics, 'phases-fixture.log')
  let readLog = () => (existsSync(logFile) ? readFileSync(logFile, 'utf8') : '')
  // Stopping lets Playwright close the browser, which can end the held cleanup after all, so the
  // records are read when the limit passes, before the stop.
  let atLimit: string | undefined
  let limit = setTimeout(() => {
    if (!running()) return
    atLimit = readLog()
    stop().catch(() => {})
  }, cleanupLimitMs)
  let status = await closed
  clearTimeout(limit)

  let log = atLimit ?? readLog()
  // Each record without its time, so the same cleanup of two tests stays apart.
  let records = log
    .split('\n')
    .filter((line) => !line.startsWith('#'))
    .map((line) => line.replace(/^\S+ /, ''))
  let cleanups = records.filter((record) => / > [^:]+: cleanup /.test(record))
  let pending = cleanups.filter(
    (record) => record.endsWith(': start') && !cleanups.includes(record.replace(/start$/, 'done')),
  )
  assert.deepEqual(pending, [], `cleanups still running after ${cleanupLimitMs / 1000} s:\n${log}`)
  assert.equal(atLimit, undefined, `still running after ${cleanupLimitMs / 1000} s:\n${log}`)
  assert.equal(status, 0, stripVTControlCharacters(output))
  let started = records.filter((record) => record.endsWith(': test start')).length
  assert.ok(started > 0, log)
  assert.equal(records.filter((record) => record.endsWith(': teardown done')).length, started, log)
}
