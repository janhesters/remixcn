// Reports the full CI run's result on an edit of a pull request's title or text, which runs no job of its own (#1078).
// Usage: node scripts/check-full-run.ts [--wait-minutes <n>] [--poll-seconds <n>]
//   It reads GitHub's own variables, GITHUB_TOKEN with `actions: read`, and PR_NUMBER and HEAD_SHA from the event,
//   checks that the working directory is the tested merge of that head, and reads the jobs CI names from its workflow.
import { execFileSync } from 'node:child_process'
import { appendFileSync, readFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'
import { parseArgs } from 'node:util'

import { bindBase, readRuns, withRetries, workflowFile } from './base-proof.ts'
import {
  attemptUrl,
  awaitFullRun,
  expectedJobs,
  type PullRequestRun,
  readJobs,
  type Reuse,
  type RunIdentity,
} from './full-run.ts'

let { values } = parseArgs({
  options: { 'wait-minutes': { type: 'string', default: '0' }, 'poll-seconds': { type: 'string', default: '30' } },
})
let waitSeconds = Number(values['wait-minutes']) * 60
let pollSeconds = Number(values['poll-seconds'])
if (!(waitSeconds >= 0) || !(pollSeconds > 0))
  fail('--wait-minutes takes minutes from 0, --poll-seconds seconds above 0')

let env = process.env
if (env.GITHUB_EVENT_NAME !== 'pull_request')
  fail(`Only an edit of a pull request reuses a full run, not a ${env.GITHUB_EVENT_NAME ?? 'unknown'} run`)

let repository = required('GITHUB_REPOSITORY')
let tested = required('GITHUB_SHA')
let head = required('HEAD_SHA')
let baseRef = required('GITHUB_BASE_REF')
let token = required('GITHUB_TOKEN')
let pullRequest = Number(required('PR_NUMBER'))
if (!Number.isSafeInteger(pullRequest) || pullRequest < 1) fail('PR_NUMBER names no pull request')
let workflow = workflowFile(required('GITHUB_WORKFLOW_REF'), repository)
if (!workflow) fail(`GITHUB_WORKFLOW_REF names no workflow file of ${repository}`)
let workflowPath = `.github/workflows/${workflow}`

let binding = bindBase({
  tested,
  checkout: git('rev-parse', 'HEAD'),
  parents: git('rev-list', '--parents', '-n', '1', 'HEAD').split(' ').slice(1),
  head,
})
if ('problem' in binding) fail(binding.problem)
let { base } = binding

let expected: string[]
try {
  expected = expectedJobs(readFileSync(workflowPath, 'utf8'))
} catch (error) {
  fail(`The jobs CI names can't be read from ${workflowPath}: ${reason(error)}`)
}

let identity: RunIdentity = { kind: 'full', pullRequest, head, baseRef, merge: tested }
console.log(
  `Edit of pull request #${pullRequest}: it reports the newest full CI run of head ${head} into ${baseRef}, tested as the merge ${tested} on ${base}.`,
)
console.log(`Expected jobs: ${expected.join(', ')}.`)

let api = env.GITHUB_API_URL ?? 'https://api.github.com'
let retried = <T>(read: () => Promise<T>) => withRetries(read, { sleep: (ms) => sleep(ms) })
let reuse: Reuse
try {
  reuse = await awaitFullRun(
    {
      runs: () =>
        retried(() => readRuns({ api, token, repository, workflow, sha: head, event: 'pull_request' })) as Promise<
          PullRequestRun[]
        >,
      jobs: (run) => retried(() => readJobs({ api, token, repository, run })),
    },
    {
      repository,
      workflowPath,
      identity,
      expected,
      waitSeconds,
      pollSeconds,
      sleep: (ms) => sleep(ms),
      log: (line) => console.log(line),
    },
  )
} catch (error) {
  fail(
    `The full CI run of head ${head} into ${baseRef} can't be read: ${reason(error)}. Run this job again, or push a commit or close and reopen the pull request to run full CI.`,
  )
}

let summary = [
  '### Full run reused',
  '',
  `- An edit of the title or text runs no job of its own, so CI reports the newest full run of pull request #${pullRequest}.`,
  `- Tested commit: \`${tested}\`, the head \`${head}\` merged into ${baseRef} at \`${base}\``,
  reuse.run
    ? `- Source run: ${attemptUrl(reuse.run, 'attempt' in reuse ? reuse.attempt : reuse.run.run_attempt)}`
    : '- Source run: none',
  `- Result: ${reuse.message}`,
]
appendSummary(summary.join('\n'))
if (reuse.verdict !== 'pass') fail(reuse.message)
console.log(`Full run: ${reuse.message}`)

function required(name: string): string {
  let value = env[name]
  if (!value) fail(`${name} is missing`)
  return value
}

function git(...args: string[]): string {
  return execFileSync('git', args, { encoding: 'utf8' }).trim()
}

/** An error's own short code or message, never an answer's body. */
function reason(error: unknown): string {
  let cause = (error as { cause?: { code?: unknown } })?.cause?.code
  if (typeof cause === 'string') return cause
  return error instanceof Error ? error.message : 'an unknown error'
}

function appendSummary(text: string) {
  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, `${text}\n`)
}

function fail(message: string): never {
  console.log(
    `::error title=Full run::${message.replaceAll('%', '%25').replaceAll('\r', '%0D').replaceAll('\n', '%0A')}`,
  )
  process.exit(1)
}
