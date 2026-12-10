/**
 * The result an edit of a pull request's title or text reports (#1078). Such
 * an edit runs no job of its own: CI reports the newest full run of the same
 * pull request, head, base and tested merge, and passes only when that run's
 * latest attempt succeeded with every job the workflow names.
 */

import { readCiChecks } from './contracts.ts'
import { readPages, type WorkflowRun } from './base-proof.ts'

/** A pull request's CI run, as the Actions API lists it, with the fields the reuse reads. */
export interface PullRequestRun extends WorkflowRun {
  display_title?: string
  run_attempt?: number
  path?: string
  repository?: { full_name: string } | null
}

/** A job of a run, as the Actions API lists it with `filter=latest`: each job's latest attempt. */
export interface RunJob {
  id: number
  name: string
  status: string | null
  conclusion: string | null
  run_attempt: number
  html_url?: string
}

/**
 * What a pull request's run records about itself in its name, which the
 * workflow's `run-name` sets from the event and the commit it checks out, so
 * the Actions API tells a full run from an edit's, also while it's pending.
 */
export interface RunIdentity {
  kind: 'full' | 'edit'
  pullRequest: number
  head: string
  baseRef: string
  merge: string
}

/** The name `run-name` gives a pull request's run, such as `CI full of #7: head <sha>, base main, merge <sha>`. */
const runName = /^CI (full|edit) of #([1-9]\d*): head ([0-9a-f]{40}), base (\S+), merge ([0-9a-f]{40})$/

/** Reads a run's identity from its name, or nothing when the name isn't one `run-name` gives. */
export function readIdentity(title: unknown): RunIdentity | undefined {
  if (typeof title !== 'string') return undefined
  let match = runName.exec(title)
  if (!match) return undefined
  let [, kind, pullRequest, head, baseRef, merge] = match
  return {
    kind: kind as RunIdentity['kind'],
    pullRequest: Number(pullRequest),
    head: head!,
    baseRef: baseRef!,
    merge: merge!,
  }
}

/** The name `run-name` gives a run of this identity: the inverse of `readIdentity`. */
export function identityName({ kind, pullRequest, head, baseRef, merge }: RunIdentity): string {
  return `CI ${kind} of #${pullRequest}: head ${head}, base ${baseRef}, merge ${merge}`
}

/** The jobs every full run reports, by name: the static checks, each test job of the matrix, and CI itself. */
export function expectedJobs(workflow: string): string[] {
  let { tests } = readCiChecks(workflow)
  let named = (key: string) => {
    let name = new RegExp(`^ {2}${key}:\\n {4}name: (.+)$`, 'm').exec(workflow)?.[1]
    if (!name) throw new Error(`CI's ${key} job no longer has a plain name`)
    return name
  }
  return [named('static'), ...tests, named('ci')]
}

/** What the reuse found: a full run to report, one that may still pass, or none that can. */
export type Reuse =
  | { verdict: 'pass'; run: PullRequestRun; attempt: number; message: string }
  | { verdict: 'wait'; run?: PullRequestRun; message: string }
  | { verdict: 'fail'; run?: PullRequestRun; attempt?: number; message: string }

/** A run's link at an attempt, so the log names exactly the attempt it read. */
export function attemptUrl(run: PullRequestRun, attempt: number | undefined): string {
  return attempt ? `${run.html_url}/attempts/${attempt}` : run.html_url
}

/**
 * Picks the newest full run of exactly this pull request, head, base branch
 * and tested merge, from the repository's own workflow: never an edit's run,
 * another pull request's, another workflow's or one without an identity.
 * A fork's run counts, by its name, since the API leaves its pull requests out.
 */
export function newestFullRun(
  runs: readonly PullRequestRun[],
  { repository, workflowPath, identity }: { repository: string; workflowPath: string; identity: RunIdentity },
): PullRequestRun | undefined {
  return runs
    .filter((run) => {
      let named = readIdentity(run.display_title)
      return (
        run.event === 'pull_request' &&
        run.repository?.full_name === repository &&
        (run.path === workflowPath || run.path?.startsWith(`${workflowPath}@`)) &&
        run.head_sha === identity.head &&
        named?.kind === 'full' &&
        named.pullRequest === identity.pullRequest &&
        named.head === identity.head &&
        named.baseRef === identity.baseRef &&
        named.merge === identity.merge
      )
    })
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at) || b.id - a.id)[0]
}

const fresh =
  'Push a commit, or close and reopen the pull request, to run full CI for its current head and base; a full run of this same head and base that failed can also be re-run from its page.'

/**
 * Judges the newest full run before its jobs: one still queued or running may
 * still pass, and one that ended in any way but success, or whose attempt
 * can't be read, can't.
 */
export function judgeFullRun(run: PullRequestRun | undefined, identity: RunIdentity): Reuse {
  let tuple = `pull request #${identity.pullRequest} at head ${identity.head} into ${identity.baseRef}, tested as ${identity.merge}`
  if (!run) return { verdict: 'fail', message: `No full CI run of ${tuple}. ${fresh}` }
  let attempt = run.run_attempt
  if (attempt === undefined || !Number.isSafeInteger(attempt) || attempt < 1) {
    return { verdict: 'fail', run, message: `The newest full CI run of ${tuple} names no attempt: ${run.html_url}` }
  }
  let link = attemptUrl(run, attempt)
  let newest = `The newest full CI run of ${tuple}, attempt ${attempt}`
  if (run.status !== 'completed') {
    return { verdict: 'wait', run, message: `${newest}, is still ${run.status ?? 'unknown'}: ${link}` }
  }
  if (run.conclusion !== 'success') {
    let ended = run.conclusion ? `ended ${run.conclusion}` : 'ended without a conclusion'
    return { verdict: 'fail', run, attempt, message: `${newest}, ${ended}: ${link}. ${fresh}` }
  }
  return { verdict: 'pass', run, attempt, message: `${newest}, succeeded: ${link}` }
}

/**
 * Requires positive evidence of every expected job in a run that succeeded:
 * exactly one job of each name, completed with success, none the workflow
 * doesn't name, and CI's own job from the run's latest attempt, so a verdict
 * of an earlier attempt never stands in for a rerun's.
 */
export function judgeJobs(
  jobs: readonly RunJob[],
  { run, attempt, expected }: { run: PullRequestRun; attempt: number; expected: readonly string[] },
): Reuse {
  let link = attemptUrl(run, attempt)
  let problems: string[] = []
  for (let name of expected) {
    let named = jobs.filter((job) => job.name === name)
    if (named.length === 0) problems.push(`"${name}" is missing`)
    else if (named.length > 1) problems.push(`"${name}" is listed ${named.length} times`)
    else if (named[0]!.status !== 'completed' || named[0]!.conclusion !== 'success') {
      problems.push(
        `"${name}" is ${named[0]!.status === 'completed' ? (named[0]!.conclusion ?? 'unconcluded') : (named[0]!.status ?? 'unknown')}`,
      )
    }
  }
  for (let job of jobs.filter((job) => !expected.includes(job.name)))
    problems.push(`"${job.name}" isn't a job CI names`)
  let gate = jobs.find((job) => job.name === expected.at(-1))
  if (gate && gate.run_attempt !== attempt) {
    problems.push(`"${gate.name}" reports attempt ${gate.run_attempt}, not the run's latest, ${attempt}`)
  }
  if (problems.length > 0) {
    return {
      verdict: 'fail',
      run,
      attempt,
      message: `The full CI run ${link} has no proof of every job: ${problems.join('; ')}. ${fresh}`,
    }
  }
  return {
    verdict: 'pass',
    run,
    attempt,
    message: `The full CI run ${link} passed all ${expected.length} jobs, CI included.`,
  }
}

/** An error's own short code or message, never an answer's body. */
export function errorReason(error: unknown): string {
  let cause = (error as { cause?: { code?: unknown } })?.cause?.code
  if (typeof cause === 'string') return cause
  return error instanceof Error ? error.message : 'an unknown error'
}

/** Reads each job's latest attempt in a run from the Actions API. */
export async function readJobs({
  api,
  token,
  repository,
  run,
  fetch = globalThis.fetch,
}: {
  api: string
  token: string
  repository: string
  run: number
  fetch?: typeof globalThis.fetch
}): Promise<RunJob[]> {
  return (await readPages({
    url: (page) => `${api}/repos/${repository}/actions/runs/${run}/jobs?filter=latest&per_page=100&page=${page}`,
    list: 'jobs',
    what: 'jobs',
    of: `run ${run}`,
    token,
    fetch,
  })) as RunJob[]
}

/**
 * Finds the newest full run of this identity and judges it, reading again
 * every `pollSeconds` while it's still queued or running, until it passes,
 * fails, or `waitSeconds` run out. A run still pending then fails.
 */
export async function awaitFullRun(
  read: { runs: () => Promise<readonly PullRequestRun[]>; jobs: (run: number) => Promise<readonly RunJob[]> },
  {
    repository,
    workflowPath,
    identity,
    expected,
    waitSeconds,
    pollSeconds = 30,
    sleep,
    now = Date.now,
    log = () => {},
  }: {
    repository: string
    workflowPath: string
    identity: RunIdentity
    expected: readonly string[]
    waitSeconds: number
    pollSeconds?: number
    sleep: (ms: number) => Promise<void>
    now?: () => number
    log?: (line: string) => void
  },
): Promise<Reuse> {
  let deadline = now() + waitSeconds * 1000
  for (;;) {
    let run = newestFullRun(await read.runs(), { repository, workflowPath, identity })
    let judgment = judgeFullRun(run, identity)
    if (judgment.verdict === 'pass') {
      let { run: source, attempt } = judgment
      let jobs: readonly RunJob[]
      try {
        jobs = await read.jobs(source.id)
      } catch (error) {
        return {
          verdict: 'fail',
          run: source,
          attempt,
          message: `The jobs of the full CI run ${attemptUrl(source, attempt)} can't be read: ${errorReason(error)}. Run this job again once the Actions API answers. ${fresh}`,
        }
      }
      return judgeJobs(jobs, { run: source, attempt, expected })
    }
    if (judgment.verdict === 'fail') return judgment
    if (now() + pollSeconds * 1000 > deadline) {
      let waited = waitSeconds > 0 ? `, after waiting ${Math.round(waitSeconds / 60)} minutes` : ''
      return {
        verdict: 'fail',
        run: judgment.run,
        message: `${judgment.message}${waited}. It can still finish green, but GitHub keeps this failed CI check on the pull request. ${fresh}`,
      }
    }
    log(`${judgment.message}. Checking again in ${pollSeconds} seconds.`)
    await sleep(pollSeconds * 1000)
  }
}
