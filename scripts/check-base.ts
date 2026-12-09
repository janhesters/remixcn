// Proves the base of a pull request into main: the main commit its tested merge sits on has a green CI run of its own push (#1039).
// Usage: node scripts/check-base.ts [--wait-minutes <n>] [--poll-seconds <n>]
//   It reads GitHub's own variables, GITHUB_TOKEN with `actions: read` and HEAD_SHA, the pull request's head,
//   and the tested commit's parents with git in the working directory. Any other run needs no proof and passes.
import { execFileSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'
import { parseArgs } from 'node:util'

import { awaitBase, bindBase, type Judgment, readRuns, withRetries, workflowFile } from './base-proof.ts'

let { values } = parseArgs({
  options: { 'wait-minutes': { type: 'string', default: '0' }, 'poll-seconds': { type: 'string', default: '30' } },
})
let waitSeconds = Number(values['wait-minutes']) * 60
let pollSeconds = Number(values['poll-seconds'])
if (!(waitSeconds >= 0) || !(pollSeconds > 0))
  fail('--wait-minutes takes minutes from 0, --poll-seconds seconds above 0')

let env = process.env
let event = env.GITHUB_EVENT_NAME ?? 'unknown'

if (event !== 'pull_request') {
  record(
    `A ${event} run needs no base proof: it checks ${env.GITHUB_REF ?? 'its ref'} itself, and a push run on main becomes the proof for the pull requests on its commit.`,
  )
  process.exit(0)
}
if (env.GITHUB_BASE_REF !== 'main') {
  record(
    `This pull request targets ${env.GITHUB_BASE_REF || 'another branch'}, not main, so it needs no base proof yet. Strict branch protection has it brought up to date with main before it merges there, and that run proves its base.`,
  )
  process.exit(0)
}

let repository = required('GITHUB_REPOSITORY')
let tested = required('GITHUB_SHA')
let head = required('HEAD_SHA')
let token = required('GITHUB_TOKEN')
let workflow = workflowFile(required('GITHUB_WORKFLOW_REF'), repository)
if (!workflow) fail(`GITHUB_WORKFLOW_REF names no workflow file of ${repository}`)

let binding = bindBase({
  tested,
  checkout: git('rev-parse', 'HEAD'),
  parents: git('rev-list', '--parents', '-n', '1', 'HEAD').split(' ').slice(1),
  head,
})
if ('problem' in binding) fail(binding.problem)
let { base } = binding
console.log(`Tested commit: ${tested}, the merge of the pull request's head ${head} into main at ${base}.`)

let judgment: Judgment
try {
  judgment = await awaitBase(
    () =>
      withRetries(
        () => readRuns({ api: env.GITHUB_API_URL ?? 'https://api.github.com', token, repository, workflow, sha: base }),
        { sleep: (ms) => sleep(ms) },
      ),
    { sha: base, repository, waitSeconds, pollSeconds, sleep: (ms) => sleep(ms), log: (line) => console.log(line) },
  )
} catch (error) {
  fail(`The base ${base} has no proof: ${reason(error)}, so its CI run on main can't be read.`)
}

let summary = [
  '### Base proof',
  '',
  `- Tested commit: \`${tested}\`, the pull request's head \`${head}\` merged into main at \`${base}\``,
  `- Base: ${judgment.message}`,
]
if (judgment.verdict !== 'pass') {
  summary.push(
    '- A pull request into main passes CI only once the newest CI run of its base commit is a push to main that succeeded. See "When main is red" in AGENTS.md.',
  )
}
appendSummary(summary.join('\n'))
if (judgment.verdict !== 'pass') fail(`The base ${base} has no green push run: ${judgment.message}`)
console.log(`Base proof: ${judgment.message}`)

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

function record(line: string) {
  console.log(line)
  appendSummary(`### Base proof\n\n${line}`)
}

function appendSummary(text: string) {
  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, `${text}\n`)
}

function fail(message: string): never {
  console.log(
    `::error title=Base proof::${message.replaceAll('%', '%25').replaceAll('\r', '%0D').replaceAll('\n', '%0A')}`,
  )
  process.exit(1)
}
