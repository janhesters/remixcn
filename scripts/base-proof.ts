/**
 * The base proof of a pull request into main (#1039): CI passes a pull request
 * only when the main commit its tested merge sits on has a green CI run of its
 * own, from its push to main. So a red main stops ordinary merges, and a
 * result can't stand on a base nobody checked.
 */

/** The fields of a workflow run, as the Actions API lists them, that the proof reads. */
export interface WorkflowRun {
  id: number
  html_url: string
  event: string
  status: string | null
  conclusion: string | null
  head_sha: string
  head_branch: string | null
  head_repository: { full_name: string } | null
  created_at: string
}

/** What the newest run on main says about a commit: it passed, it may still pass, or it can't. */
export type Judgment =
  | { verdict: 'pass'; run: WorkflowRun; message: string }
  | { verdict: 'wait'; run?: WorkflowRun; message: string }
  | { verdict: 'fail'; run?: WorkflowRun; message: string }

/** The runs that ran CI on the commit as main: its pushes and manual runs, never a pull request's, which anyone may open. */
const mainEvents = new Set(['push', 'workflow_dispatch'])

/**
 * Judges a main commit by the newest CI run that ran on it as main, from the
 * repository's own main branch. Only a completed, successful push run passes.
 * A newer manual run, failed or not, stands in front of an older green push,
 * and runs for other commits or of pull requests never count. No run yet, or
 * one still running, is a wait.
 */
export function judgeBase(
  runs: readonly WorkflowRun[],
  { sha, repository, branch = 'main' }: { sha: string; repository: string; branch?: string },
): Judgment {
  let onMain = runs
    .filter(
      (run) =>
        run.head_sha === sha &&
        mainEvents.has(run.event) &&
        run.head_branch === branch &&
        run.head_repository?.full_name === repository,
    )
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at) || b.id - a.id)
  let run = onMain[0]
  if (!run) return { verdict: 'wait', message: `No CI run of a push to ${branch} for ${sha} yet` }

  let newest = `The newest CI run on ${branch} for ${sha}`
  if (run.event !== 'push') {
    return { verdict: 'fail', run, message: `${newest} is a manual run, not its push: ${run.html_url}` }
  }
  if (run.status !== 'completed') {
    return {
      verdict: 'wait',
      run,
      message: `${newest}, its push, is still ${run.status ?? 'unknown'}: ${run.html_url}`,
    }
  }
  if (run.conclusion !== 'success') {
    let ended = run.conclusion ? `ended ${run.conclusion}` : 'ended without a conclusion'
    return { verdict: 'fail', run, message: `${newest}, its push, ${ended}: ${run.html_url}` }
  }
  return { verdict: 'pass', run, message: `${newest}, its push, succeeded: ${run.html_url}` }
}

/**
 * Finds the main commit a pull request's run tests: the first parent of the
 * merge GitHub made of its head into main, which every job checks out. The
 * checkout must be that merge, and its second parent the pull request's head.
 */
export function bindBase({
  tested,
  checkout,
  parents,
  head,
}: {
  tested: string
  checkout: string
  parents: readonly string[]
  head: string
}): { base: string } | { problem: string } {
  if (checkout !== tested) return { problem: `The checkout is ${checkout}, not ${tested}, the commit this run tests` }
  if (parents.length !== 2) {
    return {
      problem: `The tested commit ${tested} has ${parents.length} parent${parents.length === 1 ? '' : 's'}, so it isn't the merge of the pull request into main`,
    }
  }
  if (parents[1] !== head) {
    return { problem: `The tested merge ${tested} holds ${parents[1]}, not ${head}, the pull request's head` }
  }
  return { base: parents[0]! }
}

/** The workflow file a run's `GITHUB_WORKFLOW_REF` names, such as `ci.yml`, when it belongs to the repository. */
export function workflowFile(ref: string, repository: string): string | undefined {
  let prefix = `${repository}/.github/workflows/`
  if (!ref.startsWith(prefix)) return undefined
  let file = ref.slice(prefix.length).split('@')[0]!
  return /^[\w.-]+\.ya?ml$/.test(file) ? file : undefined
}

/** How many runs the proof reads at most: ten pages, far more than one commit gets. */
const pageSize = 100
const maxPages = 10

/**
 * Reads every run of a workflow for one commit from the repository's Actions
 * API, page by page, with a read-only token. Any answer but a list of runs is
 * an error, and the error never quotes the answer or the token.
 */
export async function readRuns({
  api,
  token,
  repository,
  workflow,
  sha,
  event,
  fetch = globalThis.fetch,
}: {
  api: string
  token: string
  repository: string
  workflow: string
  sha: string
  event?: string
  fetch?: typeof globalThis.fetch
}): Promise<WorkflowRun[]> {
  let filter = event ? `&event=${encodeURIComponent(event)}` : ''
  return readPages({
    url: (page) =>
      `${api}/repos/${repository}/actions/workflows/${encodeURIComponent(workflow)}/runs?head_sha=${sha}${filter}&per_page=${pageSize}&page=${page}`,
    list: 'workflow_runs',
    what: 'runs',
    of: sha,
    token,
    fetch,
  }) as Promise<WorkflowRun[]>
}

/**
 * Reads every page of a list the Actions API answers with, such as a
 * workflow's runs or a run's jobs. Any answer but that list is an error, and
 * the error never quotes the answer or the token.
 */
export async function readPages({
  url,
  list,
  what,
  of,
  token,
  fetch,
}: {
  url: (page: number) => string
  list: string
  what: string
  of: string
  token: string
  fetch: typeof globalThis.fetch
}): Promise<unknown[]> {
  let items: unknown[] = []
  for (let page = 1; page <= maxPages; page += 1) {
    let response = await fetch(url(page), {
      headers: {
        accept: 'application/vnd.github+json',
        authorization: `Bearer ${token}`,
        'x-github-api-version': '2022-11-28',
      },
      signal: AbortSignal.timeout(30_000),
    })
    if (!response.ok) throw new Error(`the Actions API answered ${response.status}`)
    let body = (await response.json().catch(() => undefined)) as Record<string, unknown> | undefined
    let found = body?.[list]
    if (!Array.isArray(found) || typeof body?.total_count !== 'number') {
      throw new Error(`the Actions API answered without a list of ${what}`)
    }
    items.push(...found)
    if (found.length < pageSize || items.length >= body.total_count) return items
  }
  throw new Error(`the Actions API lists more than ${pageSize * maxPages} ${what} for ${of}`)
}

/** Calls `read` up to `attempts` times, waiting between them, and throws the last error. */
export async function withRetries<T>(
  read: () => Promise<T>,
  { attempts = 3, waitMs = 5_000, sleep }: { attempts?: number; waitMs?: number; sleep: (ms: number) => Promise<void> },
): Promise<T> {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await read()
    } catch (error) {
      if (attempt >= attempts) throw error
      await sleep(waitMs)
    }
  }
}

/**
 * Judges the base again while it waits, every `pollSeconds`, until it passes,
 * fails, or `waitSeconds` run out. A base still waiting then fails, with what
 * it waited for.
 */
export async function awaitBase(
  read: () => Promise<readonly WorkflowRun[]>,
  {
    sha,
    repository,
    waitSeconds,
    pollSeconds = 30,
    sleep,
    now = Date.now,
    log = () => {},
  }: {
    sha: string
    repository: string
    waitSeconds: number
    pollSeconds?: number
    sleep: (ms: number) => Promise<void>
    now?: () => number
    log?: (line: string) => void
  },
): Promise<Judgment> {
  let deadline = now() + waitSeconds * 1000
  for (;;) {
    let judgment = judgeBase(await read(), { sha, repository })
    if (judgment.verdict !== 'wait') return judgment
    if (now() + pollSeconds * 1000 > deadline) {
      let waited = waitSeconds > 0 ? `, after waiting ${Math.round(waitSeconds / 60)} minutes` : ''
      return { verdict: 'fail', run: judgment.run, message: `${judgment.message}${waited}` }
    }
    log(`${judgment.message}. Checking again in ${pollSeconds} seconds.`)
    await sleep(pollSeconds * 1000)
  }
}
