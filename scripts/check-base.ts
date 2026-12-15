// Proves the base of a pull request into main: the main commit its tested merge sits on has a green CI run of its own push (#1039).
// Usage: node scripts/check-base.ts [--discover-minutes <n>] [--wait-minutes <n>] [--poll-seconds <n>] [--pending-poll-seconds <n>]
//   It waits up to --discover-minutes for a base without a run on main yet, or whose runs can't be read, and up to
//   --wait-minutes, counted from its start too, once the base's push run shows as queued or running (#1370).
//   It reads GitHub's own variables, GITHUB_TOKEN with `actions: read` and HEAD_SHA, the pull request's head,
//   and the tested commit's parents with git in the working directory. Any other run needs no proof and passes.
import { execFileSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'
import { setTimeout as sleep } from 'node:timers/promises'
import { parseArgs } from 'node:util'

import { awaitBase, bindBase, errorReason, type Judgment, readRuns, withRetries, workflowFile } from './base-proof.ts'

let { values } = parseArgs({
  options: {
    'discover-minutes': { type: 'string', default: '0' },
    'wait-minutes': { type: 'string', default: '0' },
    'poll-seconds': { type: 'string', default: '30' },
    'pending-poll-seconds': { type: 'string', default: '60' },
  },
})
let discoverSeconds = Number(values['discover-minutes']) * 60
let waitSeconds = Number(values['wait-minutes']) * 60
let pollSeconds = Number(values['poll-seconds'])
let pendingPollSeconds = Number(values['pending-poll-seconds'])
if (!(discoverSeconds >= 0) || !(waitSeconds >= 0) || !(pollSeconds > 0) || !(pendingPollSeconds > 0))
  fail(
    '--discover-minutes and --wait-minutes take minutes from 0, --poll-seconds and --pending-poll-seconds seconds above 0',
  )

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
    {
      sha: base,
      repository,
      discoverSeconds,
      waitSeconds,
      pollSeconds,
      pendingPollSeconds,
      sleep: (ms) => sleep(ms),
      log: (line) => console.log(line),
    },
  )
} catch (error) {
  fail(`The base ${base} has no proof: ${errorReason(error)}, so its CI run on main can't be read.`)
}

let summary = [
  '### Base proof',
  '',
  `- Tested commit: \`${tested}\`, the pull request's head \`${head}\` merged into main at \`${base}\``,
  `- Base: ${judgment.message}`,
]
let link = judgment.run && !judgment.message.includes(judgment.run.html_url) ? judgment.run.html_url : undefined
if (link) summary.push(`- Run: ${link}`)
if (judgment.verdict !== 'pass') {
  summary.push(
    '- A pull request into main passes CI only once the newest CI run of its base commit is a push to main that succeeded. See "When main is red" in AGENTS.md.',
  )
}
appendSummary(summary.join('\n'))
if (judgment.verdict !== 'pass')
  fail(`The base ${base} has no green push run: ${judgment.message}${link ? ` (${link})` : ''}`)
console.log(`Base proof: ${judgment.message}`)

function required(name: string): string {
  let value = env[name]
  if (!value) fail(`${name} is missing`)
  return value
}

function git(...args: string[]): string {
  return execFileSync('git', args, { encoding: 'utf8' }).trim()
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
