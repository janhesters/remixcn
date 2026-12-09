// The test runner's global setup, which remix.json names. It runs once before
// and after each run, in the runner's own process, whose environment every
// test file's process inherits.
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { siteRunVariable } from './site-run.ts'

let created: string | undefined

/**
 * Names a folder for this run, where the files that read the site share one
 * static build: the site's end-to-end files and, in the server lane, the site
 * build's own tests and the Pages artifact's (#328, #338). The first file that
 * needs it builds it, the others wait. A build per file cost each e2e shard
 * minutes on CI's four cores (#219). A run inside a run keeps the outer run's
 * folder.
 */
export function globalSetup() {
  if (process.env[siteRunVariable]) return
  created = mkdtempSync(join(tmpdir(), 'remixcn-run-'))
  process.env[siteRunVariable] = created
}

export function globalTeardown() {
  if (!created) return
  rmSync(created, { recursive: true, force: true })
  delete process.env[siteRunVariable]
  created = undefined
}
