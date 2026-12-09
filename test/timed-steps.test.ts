import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { createStepLog, diagnosticsWriter } from './timed-steps.ts'

function clock() {
  let time = 0
  return { now: () => time, advance: (ms: number) => (time += ms) }
}

describe('a timed setup log', () => {
  it("records a step's start before its work runs, then its elapsed time and the setup's total", async () => {
    let lines: string[] = []
    let { now, advance } = clock()
    let log = createStepLog('setup', { write: (line) => lines.push(line), now })

    advance(1_500)
    let value = await log.step('site build', () => {
      assert.match(lines.at(-1)!, /^\[setup\] start site build at \+1\.5s\n$/)
      advance(92_340)
      return 'built'
    })
    log.end()

    assert.equal(value, 'built')
    assert.match(lines[0], /^\[setup\] began on Node v\d+/)
    assert.deepEqual(lines.slice(1), [
      '[setup] start site build at +1.5s\n',
      '[setup] done site build in 92.3s\n',
      '[setup] setup done in 93.8s\n',
    ])
  })

  it('names the step still running, and none between steps', async () => {
    let log = createStepLog('setup', { write: () => {}, now: clock().now })
    let release = () => {}
    let step = log.step('site build', () => new Promise<void>((resolve) => (release = resolve)))

    assert.equal(log.running(), 'site build')
    release()
    await step
    assert.equal(log.running(), undefined)
  })

  it('names the step that failed and passes its error on', async () => {
    let lines: string[] = []
    let { now, advance } = clock()
    let log = createStepLog('setup', { write: (line) => lines.push(line), now })
    let failure = new Error('registry build exited with 1\nstack')

    await assert.rejects(
      log.step('registry build', async () => {
        advance(2_000)
        throw failure
      }),
      (error: unknown) => error === failure,
    )

    assert.equal(lines.at(-1), '[setup] failed registry build after 2.0s: registry build exited with 1\n')
  })

  it('names the test file on every line, so the files that share one log stay apart', async () => {
    let lines: string[] = []
    let { now, advance } = clock()
    let log = createStepLog('site-setup', { write: (line) => lines.push(line), now, file: 'test/site.test.e2e.ts' })

    await log.step("wait for another file's site build", () => void advance(4_200))

    assert.match(lines[0], /^\[site-setup\] test\/site\.test\.e2e\.ts: began on Node v\d+/)
    assert.deepEqual(lines.slice(1), [
      "[site-setup] test/site.test.e2e.ts: start wait for another file's site build at +0.0s\n",
      "[site-setup] test/site.test.e2e.ts: done wait for another file's site build in 4.2s\n",
    ])
  })

  it("writes each line to stderr and appends it to <name>.log in check's diagnostics folder", () => {
    let folder = mkdtempSync(join(tmpdir(), 'remixcn-steps-'))
    let previous = process.env.REMIXCN_DIAGNOSTICS
    try {
      process.env.REMIXCN_DIAGNOSTICS = join(folder, 'diagnostics')
      let stderr: string[] = []
      let write = diagnosticsWriter('pages-setup', (line) => stderr.push(line))
      write('[pages-setup] start one\n')
      write('[pages-setup] done one in 0.1s\n')

      assert.deepEqual(stderr, ['[pages-setup] start one\n', '[pages-setup] done one in 0.1s\n'])
      assert.equal(
        readFileSync(join(folder, 'diagnostics', 'pages-setup.log'), 'utf8'),
        '[pages-setup] start one\n[pages-setup] done one in 0.1s\n',
      )
    } finally {
      if (previous === undefined) delete process.env.REMIXCN_DIAGNOSTICS
      else process.env.REMIXCN_DIAGNOSTICS = previous
      rmSync(folder, { recursive: true, force: true })
    }
  })
})
