import { mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { sharedBuild } from './site-run.ts'

function runFolder(t: { after(cleanup: () => void): void }) {
  let run = mkdtempSync(join(tmpdir(), 'remixcn-run-test-'))
  t.after(() => rmSync(run, { recursive: true, force: true }))
  return run
}

describe('the shared site build', () => {
  it('builds once for every file that asks at the same time, and gives each the same folder', async (t) => {
    let run = runFolder(t)
    let builds = 0
    let build = async (folder: string) => {
      builds++
      await new Promise((resolve) => setTimeout(resolve, 300))
      writeFileSync(join(folder, 'index.html'), '<h1>Docs</h1>')
    }

    let folders = await Promise.all([sharedBuild(run, build), sharedBuild(run, build), sharedBuild(run, build)])

    assert.equal(builds, 1)
    assert.deepEqual(new Set(folders), new Set([join(run, 'site')]))
    assert.deepEqual(readdirSync(folders[0]!), ['index.html'])
  })

  it('fails every waiting file with the error of the build that failed', async (t) => {
    let run = runFolder(t)
    let build = async () => {
      await new Promise((resolve) => setTimeout(resolve, 300))
      throw new Error('a page named a module that is missing')
    }

    let results = await Promise.allSettled([sharedBuild(run, build), sharedBuild(run, build)])

    assert.deepEqual(
      results.map((result) => result.status),
      ['rejected', 'rejected'],
    )
    let [own, waited] = results.map((result) => String((result as PromiseRejectedResult).reason))
    assert.match(own!, /a page named a module that is missing/)
    assert.match(waited!, /failed in another test file:[\s\S]*a page named a module that is missing/)
  })
})
