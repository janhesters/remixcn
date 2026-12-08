// The fixture's global setup: the workspace's own, test/setup.ts, which names
// and removes the run's folder, with a record of what the run's folder held
// and whether the build's process had exited when teardown came.
import { existsSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { globalSetup as setUpRun, globalTeardown as tearDownRun } from '../../setup.ts'
import { siteRunVariable } from '../../site-run.ts'

const records = process.env.REMIXCN_DOCS_SETUP_RECORDS!

export function globalSetup() {
  setUpRun()
}

export function globalTeardown() {
  let run = process.env[siteRunVariable]!
  let teardown = {
    run,
    started: existsSync(join(records, 'started')),
    exited: existsSync(join(records, 'exited')),
    claimed: existsSync(join(run, 'site-building')),
    failed: existsSync(join(run, 'site-failed')),
  }
  writeFileSync(join(records, 'teardown.json'), JSON.stringify(teardown))
  tearDownRun()
}
