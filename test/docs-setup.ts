// The setup of the site build's own tests, apps/docs/build.test.ts, which
// reads the run's shared site build (#328). The runner's hook timeout only
// ends its wait for the hook: a build child the hook started would go on
// writing while the runner's global teardown removes the run's folder. So the
// setup keeps a deadline of its own, stops its build or its wait there, and
// returns only once the build's process has exited (#817).
import { beforeAll } from 'remix/test'

import { siteBuild } from './site-run.ts'

/**
 * A site build gets four minutes: the server lane runs its files side by side
 * on CI's four cores, and there a build took over a minute (#219, PR #202),
 * up to 167 seconds on main and 183 on a slow runner (#214). It stays under
 * the five minutes of test/site.ts, since the server lane's deadline in CI is
 * six.
 */
export const docsSetupLimit = 240_000

/** The hook's room past the setup's own limit, for the build's process to exit. */
export const docsSetupRoom = 10_000

/**
 * Returns the run's shared site build, built with `build` when this file
 * claims it. At `limit` it stops the build it started, or only its own wait
 * for another file's build, and fails once the build has settled, with the
 * build's error as the cause.
 */
export async function docsSiteBuild(
  build: (folder: string, signal: AbortSignal) => Promise<unknown>,
  limit = docsSetupLimit,
) {
  let deadline = new AbortController()
  let timer = setTimeout(() => deadline.abort(), limit)
  try {
    return await siteBuild((folder) => build(folder, deadline.signal), deadline.signal)
  } catch (error) {
    if (!deadline.signal.aborted) throw error
    throw new Error(`The docs setup ran past its limit of ${limit / 1000}s`, { cause: error })
  } finally {
    clearTimeout(timer)
  }
}

/** Registers the setup hook that hands the finished build's folder to `ready`. */
export function beforeDocsSiteBuild(
  build: (folder: string, signal: AbortSignal) => Promise<unknown>,
  ready: (site: string) => void,
  limit = docsSetupLimit,
) {
  beforeAll(async () => ready(await docsSiteBuild(build, limit)), { timeout: limit + docsSetupRoom })
}
