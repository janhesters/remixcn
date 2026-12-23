import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { stripVTControlCharacters } from 'node:util'

import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'

import { readTapResults } from '../scripts/retry.ts'

const check = fileURLToPath(new URL('../scripts/check.ts', import.meta.url))
const fixture = fileURLToPath(new URL('fixtures/lanes/file-load/', import.meta.url))
const file = 'registry/ui/pagination.test.browser.tsx'

// Regression: the retry of a file that didn't load ran none of its tests; https://github.com/janhesters/remixcn/actions/runs/51314190676/job/158521181431
describe("check's retry of a browser test file that didn't load", () => {
  it(
    'runs all six Pagination tests in the same engine and reports the first failure',
    { timeout: 90_000 },
    async (t) => {
      let page = await t.serve(await createTestServer(() => new Response()))
      let engine = page.context().browser()!.browserType().name()
      let state = mkdtempSync(join(tmpdir(), 'remixcn-file-load-'))
      t.after(() => rmSync(state, { recursive: true, force: true }))
      let summaryFile = join(state, 'summary.md')
      writeFileSync(summaryFile, '')

      let run = spawnSync(process.execPath, [check, 'browser', '--project', engine], {
        cwd: fixture,
        encoding: 'utf8',
        env: { ...process.env, CI: 'true', GITHUB_ACTIONS: '', GITHUB_STEP_SUMMARY: summaryFile, RETRY_STATE: state },
        timeout: 80_000,
      })
      let output = stripVTControlCharacters(run.stdout + run.stderr)
      let summary = readFileSync(summaryFile, 'utf8')
      // The job's log keeps both runs, marked so check doesn't read their results as this lane's.
      process.stdout.write(`${output}\n${summary}`.replace(/^/gm, '[file-load] ') + '\n')

      let error =
        engine === 'webkit' ? /Failed to load script: \S+\/pagination\.test\.browser\.tsx/ : /the first load fails/
      let stdout = stripVTControlCharacters(run.stdout)
      let [firstRun = '', retry = ''] = stdout.split(`Retrying the whole file ${file} once, alone in ${engine}:`)
      assert.equal(run.status, 0, output)
      assert.ok(firstRun.includes(`  ✗ /scripts/${file}\n`), output)
      assert.match(firstRun, error)
      assert.doesNotMatch(output, /--only/)
      let results = readTapResults(retry)
      assert.equal(results.length, 6, output)
      assert.ok(
        results.every((result) => result.passed && result.name.startsWith('pagination() on plain elements > ')),
        output,
      )
      assert.doesNotMatch(retry, / # (?:SKIP|TODO)/)
      let row = summary.split('\n').find((line) => line.startsWith(`| The whole file, 6 tests | ${engine} |`))
      assert.match(row ?? '', error, summary)
    },
  )
})
