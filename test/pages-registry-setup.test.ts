// Runs the Pages artifact's suite through the installed `remix test` runner
// with a run folder whose shared site build failed or never finishes, and
// checks that its setup releases what it made. The runner skips a suite's
// after hooks once its setup fails or times out, so the setup must do it
// itself (#328).
import { spawn } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { stripVTControlCharacters } from 'node:util'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

const root = fileURLToPath(new URL('..', import.meta.url))
const remix = fileURLToPath(new URL('../node_modules/remix/dist/cli-entry.js', import.meta.url))
/** How long one run of the suite may take before it's stopped, under each test's own limit. */
const runLimit = 60_000

/** Runs test/pages-registry.test.ts in a scratch run folder that `seed` prepares, with its own temporary and diagnostics folders. */
async function runPagesSuite(t: TestContext, seed: (run: string) => void, env: Record<string, string> = {}) {
  let scratch = mkdtempSync(join(tmpdir(), 'remixcn-pages-setup-'))
  t.after(() => rmSync(scratch, { recursive: true, force: true }))
  let [run, temporary, diagnostics] = ['run', 'tmp', 'diagnostics'].map((name) => join(scratch, name))
  for (let folder of [run, temporary, diagnostics]) mkdirSync(folder)
  seed(run)

  // In its own process group, so stopping it stops its worker too.
  let child = spawn(process.execPath, [remix, 'test', '--type', 'server', 'test/pages-registry.test.ts'], {
    cwd: root,
    detached: true,
    env: { ...process.env, REMIXCN_TEST_RUN: run, REMIXCN_DIAGNOSTICS: diagnostics, TMPDIR: temporary, ...env },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let stop = () => {
    if (child.exitCode === null && child.signalCode === null) process.kill(-child.pid!, 'SIGKILL')
  }
  t.after(stop)
  let deadline = setTimeout(stop, runLimit)

  let output = ''
  child.stdout.setEncoding('utf8').on('data', (chunk: string) => (output += chunk))
  child.stderr.setEncoding('utf8').on('data', (chunk: string) => (output += chunk))
  let status = await new Promise<number | null>((resolve) => child.on('close', resolve))
  clearTimeout(deadline)

  return {
    status,
    output: stripVTControlCharacters(output),
    log: readFileSync(join(diagnostics, 'pages-setup.log'), 'utf8'),
    left: readdirSync(temporary).filter((name) => name.startsWith('remixcn-pages-')),
  }
}

describe("the Pages artifact's setup", () => {
  it('releases its folder and server when the shared site build failed', { timeout: 90_000 }, async (t) => {
    let result = await runPagesSuite(t, (run) => {
      mkdirSync(join(run, 'site-building'))
      writeFileSync(join(run, 'site-failed'), 'Error: a page named a module that is missing')
    })

    assert.equal(result.status, 1, result.output)
    assert.match(
      result.log,
      /failed the run's site build after [\d.]+s: The run's site build failed in another test file/,
    )
    assert.match(result.log, /done release of the fixture/)
    assert.deepEqual(result.left, [])
  })

  it(
    'stops at its limit, names the step it was in, and releases its folder and server',
    { timeout: 90_000 },
    async (t) => {
      let result = await runPagesSuite(t, (run) => mkdirSync(join(run, 'site-building')), {
        REMIXCN_PAGES_SETUP_MS: '1500',
      })

      assert.equal(result.status, 1, result.output)
      assert.match(result.output, /The Pages setup ran past its limit of 1\.5s during the run's site build/)
      assert.match(result.log, /done release of the fixture/)
      assert.deepEqual(result.left, [])
    },
  )
})
