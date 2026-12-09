import { spawn, spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { lanes } from './lanes.ts'
import { isRunning, waitForExit } from './processes.ts'

const check = fileURLToPath(new URL('check.ts', import.meta.url))
const fixtures = fileURLToPath(new URL('../test/fixtures/lanes/', import.meta.url))

function runCheck(fixture: string, args: string[], env: Record<string, string> = {}) {
  let result = spawnSync(process.execPath, [check, ...args], {
    cwd: join(fixtures, fixture),
    encoding: 'utf8',
    env: { ...process.env, CI: '', GITHUB_ACTIONS: '', GITHUB_OUTPUT: '', GITHUB_STEP_SUMMARY: '', ...env },
    // A runner that hangs fails its test instead of stalling the suite.
    timeout: 60_000,
  })
  return { status: result.status, stdout: result.stdout, output: result.stdout + result.stderr }
}

function scratchDirectory(t: { after: (fn: () => void) => void }) {
  let directory = mkdtempSync(join(tmpdir(), 'remixcn-check-'))
  t.after(() => rmSync(directory, { recursive: true, force: true }))
  return directory
}

/** Reads the pid a leak fixture prints, and stops that process after the test if the runner didn't. */
function leakedPid(t: TestContext, stdout: string) {
  let pid = Number(/^leaked (\d+)$/m.exec(stdout)?.[1])
  t.after(() => {
    if (pid > 0 && isRunning(pid)) process.kill(pid, 'SIGKILL')
  })
  return pid
}

describe('check', () => {
  it('fails the typecheck lane on a type error', { timeout: 60_000 }, () => {
    let { status, stdout, output } = runCheck('broken', ['typecheck'])

    assert.equal(status, 1)
    assert.match(output, /error TS2322/)
    assert.match(stdout, /^ {2}✗ typecheck: exited with code 1$/m)
  })

  it('fails the test lane on a failing test', { timeout: 60_000 }, () => {
    let { status, stdout, output } = runCheck('broken', ['test'])

    assert.equal(status, 1)
    assert.match(output, /200 !== 210/)
    assert.match(stdout, /^ {2}✗ test: exited with code 1$/m)
  })

  it('fails a test lane that passes no tests', { timeout: 60_000 }, () => {
    let { status, stdout } = runCheck('empty', ['test'])

    assert.equal(status, 1)
    assert.match(stdout, /^ {2}✗ test: ran no passing tests, so it proves nothing$/m)
  })

  it(
    'stops the processes a lane leaves running and fails it',
    { skip: process.platform !== 'linux', timeout: 60_000 },
    (t) => {
      let { status, stdout } = runCheck('broken', ['lint'])
      let pid = leakedPid(t, stdout)

      assert.equal(status, 1)
      assert.match(stdout, /^ {2}✗ lint: left 1 process running, now stopped:/m)
      assert.ok(pid > 0, stdout)
      assert.ok(!isRunning(pid), `process ${pid} still runs`)
    },
  )

  it(
    "stops a leftover process that holds the lane's output open",
    { skip: process.platform !== 'linux', timeout: 60_000 },
    (t) => {
      let { status, stdout } = runCheck('broken', ['format'])
      let pid = leakedPid(t, stdout)

      assert.equal(status, 1)
      assert.match(stdout, /^ {2}✗ format: left 1 process running, now stopped:/m)
      assert.ok(pid > 0, stdout)
      assert.ok(!isRunning(pid), `process ${pid} still runs`)
    },
  )

  it("stops waiting for output that a process it can't find keeps open", { timeout: 60_000 }, (t) => {
    let { status, stdout } = runCheck('broken', ['secrets'])
    leakedPid(t, stdout)

    assert.equal(status, 1)
    assert.match(stdout, /^ {2}✗ secrets: exited, but a process it started still holds its output open$/m)
  })

  it('tells an unbuilt lane apart from a passing one', { timeout: 60_000 }, () => {
    let { status, stdout } = runCheck('empty', ['format', 'e2e'])

    assert.equal(status, 0)
    assert.match(stdout, /^ {2}✓ format$/m)
    assert.match(stdout, /^ {2}○ e2e: not built yet, no "test:e2e" script yet$/m)
    assert.match(stdout, /^1 passed, 0 failed, 1 not built yet$/m)
  })

  it(
    'fails in CI a lane the job names that cannot run, so the job never passes without its result',
    {
      timeout: 60_000,
    },
    () => {
      let ci = { CI: 'true', GITHUB_ACTIONS: 'true' }
      let static_ = runCheck('empty', ['format', 'lint'], ci)
      let browser = runCheck(
        'empty',
        ['browser', '--project', 'chromium', '--project', 'firefox', '--project', 'webkit'],
        ci,
      )

      assert.equal(static_.status, 1, static_.stdout)
      assert.match(static_.stdout, /^ {2}✓ format$/m)
      assert.match(static_.stdout, /^ {2}✗ lint: not built yet, no "lint" script yet, and CI needs its result$/m)
      assert.match(static_.stdout, /^1 passed, 1 failed, 0 not built yet$/m)
      assert.equal(browser.status, 1, browser.stdout)
      assert.match(
        browser.stdout,
        /^ {2}✗ browser: not built yet, no "test:browser" script yet, and CI needs its result$/m,
      )
      assert.match(browser.stdout, /^0 passed, 1 failed, 0 not built yet$/m)
    },
  )

  it("writes each lane's output to the diagnostics folder", { timeout: 60_000 }, (t) => {
    let diagnostics = scratchDirectory(t)

    let { status } = runCheck('empty', ['format', '--diagnostics', diagnostics])

    assert.equal(status, 0)
    assert.match(readFileSync(join(diagnostics, 'format.log'), 'utf8'), /^formatted$/m)
  })

  it(
    "passes a terminal's Ctrl+C on to the lane's process group",
    { skip: process.platform === 'win32', timeout: 60_000 },
    async (t) => {
      let child = spawn(process.execPath, [check, 'e2e'], {
        cwd: join(fixtures, 'stuck'),
        env: { ...process.env, GITHUB_ACTIONS: '', GITHUB_OUTPUT: '', GITHUB_STEP_SUMMARY: '' },
        stdio: ['ignore', 'pipe', 'pipe'],
      })
      let pids: number[] = []
      t.after(() => {
        for (let pid of [child.pid ?? 0, ...pids]) if (pid > 0 && isRunning(pid)) process.kill(pid, 'SIGKILL')
      })
      let exited = new Promise<number | null>((resolve) => child.on('exit', resolve))
      let stdout = ''
      await new Promise<void>((resolve, reject) => {
        child.on('exit', () => reject(new Error(`check exited first:\n${stdout}`)))
        child.stdout.setEncoding('utf8').on('data', (chunk: string) => {
          stdout += chunk
          let match = /^stuck (\d+) (\d+)$/m.exec(stdout)
          if (!match) return
          pids = match.slice(1).map(Number)
          resolve()
        })
      })

      // As a terminal does on Ctrl+C, to check's own process group, which the lane no longer shares.
      process.kill(child.pid!, 'SIGINT')

      assert.equal(await exited, 130)
      assert.deepEqual(await waitForExit(pids, 5_000), [], 'the lane stops with check')
    },
  )

  it("runs only a shard's own files, and the whole lane's files and glob without a shard", { timeout: 60_000 }, (t) => {
    let diagnostics = scratchDirectory(t)
    let first = runCheck('shards', ['e2e', '--shard', '1/2', '--diagnostics', diagnostics])
    let second = runCheck('shards', ['e2e', '--shard', '2/2'])
    let whole = runCheck('shards', ['e2e'])

    assert.equal(first.status, 0, first.output)
    assert.match(first.stdout, /^files: test\/alpha\.test\.e2e\.ts test\/gamma\.test\.e2e\.ts$/m)
    assert.match(first.stdout, /^▸ e2e \(shard 1\/2\): /m)
    assert.match(first.stdout, /^ {2}✓ e2e \(shard 1\/2\)$/m)
    assert.match(readFileSync(join(diagnostics, 'e2e-shard-1-of-2.log'), 'utf8'), /^files: /m)
    assert.equal(second.status, 0, second.output)
    assert.match(second.stdout, /^files: test\/beta\.test\.e2e\.ts$/m)
    assert.equal(whole.status, 0, whole.output)
    assert.match(
      whole.stdout,
      /^files: test\/alpha\.test\.e2e\.ts test\/beta\.test\.e2e\.ts test\/gamma\.test\.e2e\.ts \*\*\/\*\.test\.e2e\.\{ts,tsx\}$/m,
    )
  })

  it('fails a shard without test files instead of running the whole lane', { timeout: 60_000 }, () => {
    // The fixture's only e2e file lands in shard 1, and its lane's script never ends.
    let { status, stdout } = runCheck('stuck', ['e2e', '--shard', '2/2'])

    assert.equal(status, 1, stdout)
    assert.match(
      stdout,
      /^ {2}✗ e2e \(shard 2\/2\): 2 shards split only 1 test file, so some shard has none and proves nothing$/m,
    )
    assert.doesNotMatch(stdout, /^stuck /m)
  })

  it(
    'fails every shard of a count that leaves one without files, without planning that many',
    { timeout: 60_000 },
    () => {
      let { status, stdout } = runCheck('shards', ['e2e', '--shard', '1/9007199254740991'])

      assert.equal(status, 1, stdout)
      assert.match(
        stdout,
        /^ {2}✗ e2e \(shard 1\/9007199254740991\): 9007199254740991 shards split only 3 test files, so some shard has none and proves nothing$/m,
      )
      assert.doesNotMatch(stdout, /^files: /m)
    },
  )

  it('rejects a shard it cannot read, and a shard of lanes without shards', () => {
    for (let value of ['3/2', '0/2', 'one', '1/9007199254740992']) {
      let { status, output } = runCheck('shards', ['e2e', '--shard', value])
      assert.equal(status, 1, value)
      assert.ok(
        output.includes(`--shard takes a shard and a count of whole numbers, such as 1/2, not "${value}"`),
        output,
      )
      assert.doesNotMatch(output, /^files: /m)
    }

    let { status, output } = runCheck('shards', ['format', '--shard', '1/2'])
    assert.equal(status, 1)
    assert.match(output, /--shard runs one shard of a split lane, and format has no shards/)
    assert.doesNotMatch(output, /formatted/)
  })

  it('fails a requested shard of a lane without test files, which runs unsharded as not built', (t) => {
    let directory = scratchWorkspace(t, { e2e: [] })
    let run = (args: string[]) =>
      spawnSync(process.execPath, [check, ...args], {
        cwd: directory,
        encoding: 'utf8',
        env: { ...process.env, CI: '', GITHUB_ACTIONS: '', GITHUB_OUTPUT: '', GITHUB_STEP_SUMMARY: '' },
        timeout: 30_000,
      })

    let sharded = run(['e2e', '--shard', '1/2'])
    let whole = run(['e2e'])

    assert.equal(sharded.status, 1, sharded.stdout)
    assert.match(
      sharded.stdout,
      /^ {2}✗ e2e: not built yet, no \*\.test\.e2e\.\{ts,tsx\} files yet, so shard 1\/2 has no test files$/m,
    )
    assert.match(sharded.stdout, /^0 passed, 1 failed, 0 not built yet$/m)
    assert.equal(whole.status, 0, whole.stdout)
    assert.match(whole.stdout, /^ {2}○ e2e: not built yet/m)
  })

  it('runs a browser lane in each named project at once, each line after its project', { timeout: 60_000 }, () => {
    let { status, stdout, output } = runCheck('shards', ['e2e', '--project', 'chromium', '--project', 'firefox'])

    assert.equal(status, 0, output)
    assert.match(stdout, /^\[chromium\] files: --project chromium test\/alpha\.test\.e2e\.ts /m)
    assert.match(stdout, /^\[firefox\] files: --project firefox test\/alpha\.test\.e2e\.ts /m)
    assert.match(stdout, /^ {2}✓ e2e \(chromium\)\n {2}✓ e2e \(firefox\)$/m)
    assert.match(stdout, /^2 passed, 0 failed, 0 not built yet$/m)
  })

  it('runs a lane without shards whole beside the shard of a split lane', { timeout: 60_000 }, () => {
    let { status, stdout, output } = runCheck('shards', ['format', 'e2e', '--shard', '2/2'])

    assert.equal(status, 0, output)
    assert.match(stdout, /^formatted$/m)
    assert.match(stdout, /^files: test\/beta\.test\.e2e\.ts$/m)
    assert.match(stdout, /^ {2}✓ format\n {2}✓ e2e \(shard 2\/2\)$/m)
  })

  it('rejects a lane it does not know', () => {
    let { status, output } = runCheck('empty', ['docs'])

    assert.equal(status, 1)
    assert.match(output, /unknown lane "docs"; the lanes are format, lint, typecheck, test, browser, e2e/)
  })
})

/**
 * Writes a workspace in a scratch folder with every lane's script, a server, a
 * browser and the given end-to-end test files, and a Playwright config with the
 * given projects, so check plans it as it plans RemixCN's.
 */
function scratchWorkspace(t: TestContext, options: { e2e?: string[]; projects?: string[]; without?: string[] } = {}) {
  let { e2e = ['alpha', 'beta', 'gamma'], projects = ['chromium', 'firefox', 'webkit'], without = [] } = options
  let directory = scratchDirectory(t)
  let scripts = Object.fromEntries(
    lanes.filter((lane) => !without.includes(lane.script)).map((lane) => [lane.script, 'node files.ts']),
  )
  writeFileSync(join(directory, 'package.json'), JSON.stringify({ name: 'lanes-scratch', type: 'module', scripts }))
  writeFileSync(join(directory, 'files.ts'), "process.stdout.write('ℹ pass 1\\n')\n")
  writeFileSync(
    join(directory, 'playwright.config.ts'),
    `export default { projects: ${JSON.stringify(projects.map((name) => ({ name })))} }\n`,
  )
  for (let file of ['total.test.ts', 'button.test.browser.tsx', ...e2e.map((name) => `${name}.test.e2e.ts`)]) {
    writeFileSync(join(directory, file), 'export {}\n')
  }
  return directory
}

/** Runs the retry fixture's end-to-end test in Chromium, as CI runs a shard, with a scratch folder for its state and the job's summary. */
function runRetry(t: TestContext, env: Record<string, string>) {
  let state = scratchDirectory(t)
  let summary = join(state, 'summary.md')
  writeFileSync(summary, '')
  let result = runCheck(
    'retry',
    ['e2e', '--project', 'chromium', '--shard', '1/1', '--diagnostics', join(state, 'diagnostics')],
    {
      RETRY_STATE: state,
      GITHUB_STEP_SUMMARY: summary,
      ...env,
    },
  )
  return {
    ...result,
    summary: readFileSync(summary, 'utf8'),
    log: readFileSync(join(state, 'diagnostics', 'e2e-chromium-shard-1-of-1.log'), 'utf8'),
  }
}

describe('check in CI', () => {
  it(
    'passes a lane whose failed test passes on its one retry, and reports it as flaky with its first error',
    { timeout: 120_000 },
    (t) => {
      let { status, stdout, output, summary, log } = runRetry(t, { CI: 'true', GITHUB_ACTIONS: 'true' })

      assert.equal(status, 0, output)
      assert.match(output, /^ {2}✗ retry fixture > fails once, then passes$/m)
      assert.match(output, /^ {4}Error: the first attempt fails$/m)
      assert.match(stdout, /^ {2}↻ retry fixture > fails once, then passes$/m)
      assert.match(stdout, /^ok 1 - retry fixture > fails once, then passes # e2e:chromium$/m)
      assert.match(
        stdout,
        /^::warning title=Flaky test::retry fixture > fails once, then passes \(chromium, test\/retry\.test\.e2e\.ts\) failed, then passed on its retry: the first attempt fails$/m,
      )
      assert.match(stdout, /^ {2}✓ e2e \(chromium, shard 1\/1\)$/m)
      assert.match(summary, /^\| e2e \(chromium, shard 1\/1\) \| ✓ with 1 flaky \| 1 \| \d+ \|$/m)
      assert.match(
        summary,
        /^\| retry fixture > fails once, then passes \| chromium \| `test\/retry\.test\.e2e\.ts` \| the first attempt fails \|$/m,
      )
      assert.match(log, /^ok 1 - retry fixture > fails once, then passes # e2e:chromium$/m)
    },
  )

  it(
    'fails a lane whose test fails again on its retry, and still reports the one that recovered',
    { timeout: 120_000 },
    (t) => {
      let { status, stdout, output, summary } = runRetry(t, { CI: 'true', RETRY_PERSISTENT: '1' })

      assert.equal(status, 1, output)
      assert.match(stdout, /^not ok \d+ - retry fixture > fails every time when told to # e2e:chromium$/m)
      assert.match(
        stdout,
        /^ {2}✗ e2e \(chromium, shard 1\/1\): "retry fixture > fails every time when told to" failed again on its retry; 1 flaky, passed on its retry$/m,
      )
      assert.match(summary, /^### Failed again on the retry$/m)
      assert.match(
        summary,
        /^\| retry fixture > fails every time when told to \| chromium \| `test\/retry\.test\.e2e\.ts` \| it fails on every attempt \|$/m,
      )
      assert.match(summary, /^### Flaky: failed, then passed on the retry$/m)
    },
  )

  it('runs a failed test once outside CI', { timeout: 120_000 }, (t) => {
    let { status, stdout, output, summary } = runRetry(t, {})

    assert.equal(status, 1, output)
    assert.doesNotMatch(stdout, /Retrying/)
    assert.match(stdout, /^ {2}✗ e2e \(chromium, shard 1\/1\): exited with code 1$/m)
    assert.match(summary, /^\| e2e \(chromium, shard 1\/1\) \| ✗ exited with code 1 \| 1 \| \d+ \|$/m)
  })
})
