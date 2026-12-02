// One static site build that the end-to-end files of a test run share. The
// runner's global setup, test/setup.ts, names the run's folder in the
// environment. The first file to need the build claims it with an atomic
// mkdir and builds it; the others wait until it says it's done or failed.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'

export const siteRunVariable = 'REMIXCN_TEST_RUN'

/**
 * Returns the folder of the run's site build, once it's there. Builds it with
 * `build` when this file is the first to ask, and fails as the build failed.
 */
export async function sharedBuild(run: string, build: (folder: string) => Promise<unknown>) {
  let site = join(run, 'site')
  let done = join(run, 'site-built')
  let failed = join(run, 'site-failed')

  if (claim(join(run, 'site-building'))) {
    try {
      mkdirSync(site)
      await build(site)
      writeFileSync(done, '')
    } catch (error) {
      writeFileSync(failed, error instanceof Error ? (error.stack ?? error.message) : String(error))
      throw error
    }
    return site
  }

  while (!existsSync(done)) {
    if (existsSync(failed))
      throw new Error(`The run's site build failed in another test file:\n${readFileSync(failed, 'utf8')}`)
    await sleep(200)
  }
  return site
}

function claim(folder: string) {
  try {
    mkdirSync(folder)
    return true
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'EEXIST') return false
    throw error
  }
}
