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
const root = fileURLToPath(new URL('..', import.meta.url))

function runCheck(fixture: string, args: string[], env: Record<string, string> = {}, node: string[] = []) {
  let result = spawnSync(process.execPath, [...node, check, ...args], {
    cwd: join(fixtures, fixture),
    encoding: 'utf8',
    env: { ...process.env, GITHUB_ACTIONS: '', GITHUB_OUTPUT: '', GITHUB_STEP_SUMMARY: '', ...env },
    // A runner that hangs fails its test instead of stalling the suite.
    timeout: 30_000,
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

  it("writes each lane's output to the diagnostics folder", { timeout: 60_000 }, (t) => {
    let diagnostics = scratchDirectory(t)

    let { status } = runCheck('empty', ['format', '--diagnostics', diagnostics])

    assert.equal(status, 0)
    assert.match(readFileSync(join(diagnostics, 'format.log'), 'utf8'), /^formatted$/m)
  })

  it(
    'stops a lane that runs past its deadline, with every process it started, and keeps its log',
    { skip: process.platform !== 'linux', timeout: 60_000 },
    (t) => {
      let diagnostics = scratchDirectory(t)
      let started = performance.now()

      let { status, stdout } = runCheck('stuck', ['e2e', '--diagnostics', diagnostics], {
        REMIXCN_LANE_DEADLINE_MS: '1000',
      })
      let pids = (/^stuck (\d+) (\d+)$/m.exec(stdout) ?? []).slice(1).map(Number)
      t.after(() => {
        for (let pid of pids) if (pid > 0 && isRunning(pid)) process.kill(pid, 'SIGKILL')
      })

      assert.equal(status, 1)
      assert.match(
        stdout,
        /^ {2}✗ e2e: ran past its deadline of 1 s; check stopped its process group and 3 processes: \d+ bun run test:e2e[^;]*; /m,
      )
      assert.equal(pids.length, 2, stdout)
      for (let pid of pids) assert.ok(!isRunning(pid), `process ${pid} still runs`)
      assert.ok(performance.now() - started < 20_000, 'stopped soon after the deadline')
      let log = readFileSync(join(diagnostics, 'e2e.log'), 'utf8')
      assert.match(log, /^stuck \d+ \d+$/m)
      assert.match(log, /^e2e ran past its deadline of 1 s, so check stops it\.$/m)
    },
  )

  it(
    'stops a lane past its deadline on a system where it cannot list the processes the lane started',
    { skip: process.platform === 'win32', timeout: 60_000 },
    (t) => {
      let started = performance.now()

      let { status, stdout } = runCheck('stuck', ['e2e'], { REMIXCN_LANE_DEADLINE_MS: '1000' }, [
        '--import',
        join(fixtures, 'no-proc.ts'),
      ])
      let pids = (/^stuck (\d+) (\d+)$/m.exec(stdout) ?? []).slice(1).map(Number)
      t.after(() => {
        for (let pid of pids) if (pid > 0 && isRunning(pid)) process.kill(pid, 'SIGKILL')
      })

      assert.equal(status, 1, stdout)
      assert.match(
        stdout,
        /^ {2}✗ e2e: ran past its deadline of 1 s; check stopped its process group \d+, but can't list processes that left that group here$/m,
      )
      // The fixture's script and the process it started, both in the lane's group.
      assert.equal(pids.length, 2, stdout)
      for (let pid of pids) assert.ok(!isRunning(pid), `process ${pid} still runs`)
      assert.ok(performance.now() - started < 20_000, 'finished soon after the deadline')
    },
  )

  it(
    "stops a lane at the deadline CI passes in place of the lane's own",
    { skip: process.platform === 'win32', timeout: 60_000 },
    (t) => {
      let started = performance.now()

      let { status, stdout } = runCheck('stuck', ['e2e', '--deadline-minutes', '0.02'])
      let pids = (/^stuck (\d+) (\d+)$/m.exec(stdout) ?? []).slice(1).map(Number)
      t.after(() => {
        for (let pid of pids) if (pid > 0 && isRunning(pid)) process.kill(pid, 'SIGKILL')
      })

      assert.equal(status, 1, stdout)
      assert.match(stdout, /^ {2}✗ e2e: ran past its deadline of 1\.2 s; check stopped its process group/m)
      for (let pid of pids) assert.ok(!isRunning(pid), `process ${pid} still runs`)
      assert.ok(performance.now() - started < 20_000, 'stopped soon after the deadline')
    },
  )

  it('rejects a deadline that is not a positive number of minutes', () => {
    let { status, output } = runCheck('empty', ['format', '--deadline-minutes', '0'])

    assert.equal(status, 1)
    assert.match(output, /--deadline-minutes takes a positive number of minutes, not "0"/)
    assert.doesNotMatch(output, /formatted/)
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
    assert.match(stdout, /^ {2}✗ e2e: shard 2\/2 has no test files, so it proves nothing$/m)
    assert.doesNotMatch(stdout, /^stuck /m)
  })

  it('rejects a shard it cannot read, and a lane without shards', () => {
    for (let value of ['3/2', '0/2', 'one']) {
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
        env: { ...process.env, GITHUB_ACTIONS: '', GITHUB_OUTPUT: '', GITHUB_STEP_SUMMARY: '' },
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

/** Plans a workspace as CI does, and reads the matrix and the run summary it writes. */
function plan(t: TestContext, cwd: string) {
  let output = join(scratchDirectory(t), 'output')
  let summary = join(scratchDirectory(t), 'summary.md')
  writeFileSync(output, '')
  writeFileSync(summary, '')
  let result = spawnSync(process.execPath, [check, '--plan'], {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, GITHUB_ACTIONS: 'true', GITHUB_OUTPUT: output, GITHUB_STEP_SUMMARY: summary },
    timeout: 30_000,
  })
  let matrix = /^matrix=(.*)$/m.exec(readFileSync(output, 'utf8'))?.[1]
  return {
    status: result.status,
    output: result.stdout + result.stderr,
    matrix: matrix ? (JSON.parse(matrix) as Array<{ name: string; shard?: string; artifact: string }>) : undefined,
    summary: readFileSync(summary, 'utf8'),
  }
}

describe('check --plan', () => {
  it(
    'lists every lane as one CI matrix, with two e2e shards in Chromium, three each in Firefox and WebKit, and the files of each',
    { timeout: 60_000 },
    (t) => {
      let { status, output, matrix, summary } = plan(t, scratchWorkspace(t))

      assert.equal(status, 0, output)
      assert.deepEqual(
        matrix?.map((entry) => entry.name),
        [
          'format',
          'lint',
          'typecheck',
          'test (Node 24.3.0)',
          'test (Node 26.13.0)',
          'browser (chromium)',
          'browser (firefox)',
          'browser (webkit)',
          'e2e (chromium, shard 1/2)',
          'e2e (chromium, shard 2/2)',
          'e2e (firefox, shard 1/3)',
          'e2e (firefox, shard 2/3)',
          'e2e (firefox, shard 3/3)',
          'e2e (webkit, shard 1/3)',
          'e2e (webkit, shard 2/3)',
          'e2e (webkit, shard 3/3)',
          'components',
          'secrets',
          'build (Node 24.3.0)',
          'build (Node 26.13.0)',
          'registry',
          'site',
        ],
      )
      assert.match(summary, /^\| e2e \(webkit, shard 2\/3\) \| 1 \| `beta\.test\.e2e\.ts` \|$/m)
      assert.match(summary, /^\| e2e \(webkit, shard 3\/3\) \| 1 \| `gamma\.test\.e2e\.ts` \|$/m)
      assert.match(
        summary,
        /^\| e2e \(chromium, shard 1\/2\) \| 2 \| `alpha\.test\.e2e\.ts`, `gamma\.test\.e2e\.ts` \|$/m,
      )
    },
  )

  it('plans RemixCN itself completely', { timeout: 60_000 }, (t) => {
    let { status, output, matrix } = plan(t, root)

    assert.equal(status, 0, output)
    assert.equal(matrix?.length, 22)
  })

  it('fails without a matrix when a lane is missing, and names it', { timeout: 60_000 }, (t) => {
    let { status, output, matrix, summary } = plan(t, scratchWorkspace(t, { without: ['lint', 'test:e2e'] }))

    assert.equal(status, 1)
    assert.equal(matrix, undefined)
    assert.match(output, /^The CI plan is incomplete: lane lint is not built yet, no "lint" script yet$/m)
    assert.match(
      output,
      /^::error title=The CI plan is incomplete::lane e2e is not built yet, no "test:e2e" script yet$/m,
    )
    assert.match(summary, /^- lane lint is not built yet, no "lint" script yet$/m)
  })

  it('fails without a matrix when a browser is missing', { timeout: 60_000 }, (t) => {
    let { status, output, matrix } = plan(t, scratchWorkspace(t, { projects: ['chromium', 'firefox'] }))

    assert.equal(status, 1)
    assert.equal(matrix, undefined)
    assert.match(output, /^The CI plan is incomplete: the Playwright config has no webkit project$/m)
  })

  it('fails without a matrix when a shard would have no test files', { timeout: 60_000 }, (t) => {
    let { status, output, matrix } = plan(t, scratchWorkspace(t, { e2e: ['alpha', 'beta'] }))

    assert.equal(status, 1)
    assert.equal(matrix, undefined)
    assert.doesNotMatch(output, /e2e \(chromium, shard \d\/2\) has no test files/)
    assert.match(output, /^The CI plan is incomplete: e2e \(firefox, shard 3\/3\) has no test files$/m)
    assert.match(output, /^The CI plan is incomplete: e2e \(webkit, shard 3\/3\) has no test files$/m)
  })
})
