// One static site build that the files of a test run share: the end-to-end
// files, and in the server lane the site build's own tests and the Pages
// artifact's (#328). The runner's global setup, test/setup.ts, names the run's
// folder in the environment. The first file to need the build claims it with
// an atomic mkdir and builds it; the others wait until it says it's done or
// failed.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'

export const siteRunVariable = 'REMIXCN_TEST_RUN'

/** Records a step of a file's setup, as `createStepLog()` in timed-steps.ts does. */
export interface SetupSteps {
  step<T>(label: string, work: () => T | Promise<T>): Promise<T>
}

const unrecorded: SetupSteps = { step: async (_label, work) => work() }

/**
 * Returns the folder of the run's site build, once it's there. Builds it with
 * `build` when this file is the first to ask, and fails as the build failed.
 * `signal` stops a file's wait for another file's build, and `steps` records
 * the build or the wait, so a log tells the build's time from the tests' (#366).
 */
export async function sharedBuild(
  run: string,
  build: (folder: string) => Promise<unknown>,
  signal?: AbortSignal,
  steps = unrecorded,
) {
  let site = join(run, 'site')
  let done = join(run, 'site-built')
  let failed = join(run, 'site-failed')

  if (claim(join(run, 'site-building'))) {
    try {
      mkdirSync(site)
      await steps.step("build of the run's site", () => build(site))
      writeFileSync(done, '')
    } catch (error) {
      writeFileSync(failed, error instanceof Error ? (error.stack ?? error.message) : String(error))
      throw error
    }
    return site
  }

  await steps.step("wait for another file's site build", async () => {
    while (!existsSync(done)) {
      signal?.throwIfAborted()
      if (existsSync(failed))
        throw new Error(`The run's site build failed in another test file:\n${readFileSync(failed, 'utf8')}`)
      await sleep(200, undefined, { signal }).catch(() => signal?.throwIfAborted())
    }
  })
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

/**
 * Returns a finished site build for this file to read and never change: the
 * run's shared one, or, in a file run without the run's folder, one of its own
 * that's removed when its process exits. `signal` stops a wait for another
 * file's build, and `steps` records the build or the wait.
 */
export async function siteBuild(build: (folder: string) => Promise<unknown>, signal?: AbortSignal, steps = unrecorded) {
  let run = process.env[siteRunVariable]
  if (run) return sharedBuild(run, build, signal, steps)

  let site = mkdtempSync(join(tmpdir(), 'remixcn-site-'))
  process.once('exit', () => rmSync(site, { recursive: true, force: true }))
  await steps.step("build of the file's own site", () => build(site))
  return site
}
