// Runs the docs setup of apps/docs/build.test.ts through the installed
// `remix test` runner, with a short limit and a controlled build process,
// test/fixtures/docs-setup/build.ts, and checks what the runner's global
// teardown finds: the build it started stopped and exited, or another file's
// build left as it was (#817). The runner waits up to ten seconds for a file's
// process to exit, and a running build keeps it alive, so the last test also
// calls the setup itself, to check it returns only once its build has exited.
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { stripVTControlCharacters } from 'node:util'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { docsSiteBuild } from './docs-setup.ts'
import { runNode } from './run-node.ts'
import { siteRunVariable } from './site-run.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const remix = fileURLToPath(new URL('../node_modules/remix/dist/cli-entry.js', import.meta.url))
const fixtures = 'test/fixtures/docs-setup'
const build = fileURLToPath(new URL('fixtures/docs-setup/build.ts', import.meta.url))
/** How long one run of the fixture may take before it's stopped, under each test's own limit. */
const runLimit = 60_000

interface Teardown {
  run: string
  started: boolean
  exited: boolean
  claimed: boolean
  failed: boolean
}

/** Runs the fixture's docs setup with a 1.5-second limit, with the environment `env` adds for its scratch folder. */
async function runDocsSetup(t: TestContext, env: (scratch: string) => Record<string, string> = () => ({})) {
  let scratch = mkdtempSync(join(tmpdir(), 'remixcn-docs-setup-'))
  t.after(() => rmSync(scratch, { recursive: true, force: true }))
  let [records, temporary] = ['records', 'tmp'].map((name) => join(scratch, name))
  for (let folder of [records, temporary]) mkdirSync(folder)

  let { REMIXCN_TEST_RUN: _outer, ...outside } = process.env
  // In its own process group, so stopping it stops its worker and build too.
  let child = spawn(
    process.execPath,
    [remix, '--config', `${fixtures}/remix.json`, 'test', `${fixtures}/docs.test.ts`],
    {
      cwd: root,
      detached: true,
      env: {
        ...outside,
        REMIXCN_DOCS_SETUP_MS: '1500',
        REMIXCN_DOCS_SETUP_RECORDS: records,
        TMPDIR: temporary,
        ...env(scratch),
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  )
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

  output = stripVTControlCharacters(output)
  let teardownFile = join(records, 'teardown.json')
  assert.ok(existsSync(teardownFile), `the runner's teardown left no record:\n${output}`)
  return {
    status,
    output,
    teardown: JSON.parse(readFileSync(teardownFile, 'utf8')) as Teardown,
    stopped: existsSync(join(records, 'exited')) ? readFileSync(join(records, 'exited'), 'utf8') : undefined,
    left: readdirSync(temporary),
  }
}

describe('the docs setup', () => {
  it(
    'stops the build it started at its limit and waits for it to exit before teardown',
    { timeout: 90_000 },
    async (t) => {
      let result = await runDocsSetup(t)

      assert.ok(result.teardown.started, result.output)
      assert.ok(result.teardown.exited, `teardown came before the build exited:\n${result.output}`)
      assert.equal(result.status, 1, result.output)
      assert.match(result.output, /The docs setup ran past its limit of 1\.5s/)
      assert.ok(result.teardown.failed, "the run's shared build wasn't recorded as failed")
      assert.equal(result.stopped, 'SIGTERM')
      assert.deepEqual(result.left, [], "the run's folder is still there")
    },
  )

  it(
    "stops only its own wait at its limit while another file builds, and leaves that file's claim",
    { timeout: 90_000 },
    async (t) => {
      let result = await runDocsSetup(t, (scratch) => {
        let run = join(scratch, 'run')
        mkdirSync(join(run, 'site-building'), { recursive: true })
        return { REMIXCN_TEST_RUN: run }
      })

      assert.equal(result.status, 1, result.output)
      assert.match(result.output, /The docs setup ran past its limit of 1\.5s/)
      assert.ok(!result.teardown.started, "the setup built a site while another file's build ran")
      assert.ok(result.teardown.claimed)
      assert.ok(!result.teardown.failed, "the setup marked another file's build as failed")
    },
  )

  it('returns from its limit only once the build it started has exited', { timeout: 30_000 }, async (t) => {
    let scratch = mkdtempSync(join(tmpdir(), 'remixcn-docs-setup-'))
    t.after(() => rmSync(scratch, { recursive: true, force: true }))
    let [run, records] = ['run', 'records'].map((name) => join(scratch, name))
    for (let folder of [run, records]) mkdirSync(folder)
    let outer = process.env[siteRunVariable]
    t.after(() => {
      if (outer === undefined) delete process.env[siteRunVariable]
      else process.env[siteRunVariable] = outer
    })
    process.env[siteRunVariable] = run

    await assert.rejects(
      docsSiteBuild((folder, signal) => runNode([build, folder, records], { cwd: scratch, signal }), 1500),
      /The docs setup ran past its limit of 1\.5s/,
    )

    assert.ok(existsSync(join(records, 'started')))
    assert.ok(existsSync(join(records, 'exited')), 'the setup returned before its build exited')
    assert.equal(readFileSync(join(records, 'exited'), 'utf8'), 'SIGTERM')
    assert.ok(existsSync(join(run, 'site-failed')), "the run's shared build wasn't recorded as failed")
  })
})
