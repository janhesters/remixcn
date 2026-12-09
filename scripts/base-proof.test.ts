import { execFile, execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { awaitBase, bindBase, judgeBase, readRuns, withRetries, type WorkflowRun, workflowFile } from './base-proof.ts'

const repository = 'acme/widgets'
const sha = 'a'.repeat(40)
const cli = fileURLToPath(new URL('check-base.ts', import.meta.url))

/** A run of CI on main for `sha`, as the Actions API lists it, with the fields a case changes. */
function run(fields: Partial<WorkflowRun> = {}): WorkflowRun {
  let id = fields.id ?? 100
  return {
    id,
    html_url: `https://github.com/${repository}/actions/runs/${id}`,
    event: 'push',
    status: 'completed',
    conclusion: 'success',
    head_sha: sha,
    head_branch: 'main',
    head_repository: { full_name: repository },
    created_at: '2026-12-09T16:00:00Z',
    ...fields,
  }
}

const judge = (runs: WorkflowRun[]) => judgeBase(runs, { sha, repository })

describe('judgeBase', () => {
  it('passes a base whose newest run on main is its push, completed with success, and names the run', () => {
    let judgment = judge([run()])

    assert.equal(judgment.verdict, 'pass')
    assert.match(judgment.message, /succeeded: https:\/\/github\.com\/acme\/widgets\/actions\/runs\/100$/)
  })

  it('fails a failed, canceled or unconcluded push run, with its link', () => {
    for (let conclusion of ['failure', 'cancelled', 'timed_out', 'startup_failure', null]) {
      let judgment = judge([run({ conclusion })])
      assert.equal(judgment.verdict, 'fail', String(conclusion))
      assert.match(judgment.message, /actions\/runs\/100$/, String(conclusion))
    }
    assert.match(judge([run({ conclusion: 'cancelled' })]).message, /ended cancelled:/)
  })

  it('waits on a push run still queued or running, and on a base without any run on main yet', () => {
    for (let status of ['queued', 'in_progress', 'waiting', 'pending']) {
      let judgment = judge([run({ status, conclusion: null })])
      assert.equal(judgment.verdict, 'wait', status)
      assert.match(judgment.message, new RegExp(`still ${status}: .*/runs/100$`), status)
    }
    let missing = judge([])
    assert.equal(missing.verdict, 'wait')
    assert.equal(missing.message, `No CI run of a push to main for ${sha} yet`)
  })

  it('judges only the newest run on main, so an older green run never stands in for a newer red one', () => {
    let older = run({ id: 100, created_at: '2026-12-09T16:00:00Z' })
    let newer = run({ id: 101, created_at: '2026-12-09T17:00:00Z', conclusion: 'failure' })

    assert.equal(judge([older, newer]).verdict, 'fail')
    assert.equal(judge([newer, older]).verdict, 'fail')
    assert.equal(judge([run({ id: 100, conclusion: 'failure' }), run({ id: 101 })]).verdict, 'pass')
  })

  it('fails a base whose newest run on main is a manual run, green or not, since only its push proves it', () => {
    let manual = run({ id: 101, event: 'workflow_dispatch', created_at: '2026-12-09T17:00:00Z' })
    let judgment = judge([run(), manual])

    assert.equal(judgment.verdict, 'fail')
    assert.match(judgment.message, /is a manual run, not its push: .*\/runs\/101$/)
  })

  it('never counts a pull request run, a run of another commit, branch or fork, or one without a repository', () => {
    let others = [
      run({ event: 'pull_request', head_branch: 'feature' }),
      run({ event: 'pull_request' }),
      run({ head_sha: 'b'.repeat(40) }),
      run({ head_branch: 'release' }),
      run({ head_repository: { full_name: 'someone/widgets' } }),
      run({ head_repository: null }),
    ]
    for (let other of others) assert.equal(judge([other]).verdict, 'wait', JSON.stringify(other))
    assert.equal(judge([...others, run({ id: 1, created_at: '2026-12-01T00:00:00Z' })]).verdict, 'pass')
  })
})

describe('bindBase', () => {
  let head = 'c'.repeat(40)
  let base = 'd'.repeat(40)

  it("takes the merge's first parent as the base, when the checkout is the tested merge of the pull request's head", () => {
    assert.deepEqual(bindBase({ tested: sha, checkout: sha, parents: [base, head], head }), { base })
  })

  it("refuses another checkout, a commit that isn't a merge, and a merge of another head", () => {
    assert.match(
      (bindBase({ tested: sha, checkout: base, parents: [base, head], head }) as { problem: string }).problem,
      /^The checkout is d+, not a+, the commit this run tests$/,
    )
    assert.match(
      (bindBase({ tested: sha, checkout: sha, parents: [base], head }) as { problem: string }).problem,
      /has 1 parent, so it isn't the merge/,
    )
    assert.match(
      (bindBase({ tested: sha, checkout: sha, parents: [head, base], head }) as { problem: string }).problem,
      /holds d+, not c+, the pull request's head$/,
    )
  })
})

describe('workflowFile', () => {
  it("reads the workflow's file from its ref, only in the repository", () => {
    assert.equal(workflowFile(`${repository}/.github/workflows/ci.yml@refs/pull/7/merge`, repository), 'ci.yml')
    assert.equal(workflowFile(`someone/widgets/.github/workflows/ci.yml@refs/heads/main`, repository), undefined)
    assert.equal(workflowFile(`${repository}/.github/workflows/../x@refs/heads/main`, repository), undefined)
  })
})

describe('readRuns and withRetries', () => {
  let answer = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status })

  it("asks for the commit's runs of the workflow with the token, and reads every page", async () => {
    let urls: string[] = []
    let headers: Headers[] = []
    let pages = [
      { total_count: 101, workflow_runs: Array.from({ length: 100 }, (_, i) => run({ id: i })) },
      { total_count: 101, workflow_runs: [run({ id: 100 })] },
    ]
    let runs = await readRuns({
      api: 'https://api.example.com',
      token: 'token-1',
      repository,
      workflow: 'ci.yml',
      sha,
      fetch: async (url, init) => {
        urls.push(String(url))
        headers.push(new Headers(init?.headers))
        return answer(pages[urls.length - 1])
      },
    })

    assert.equal(runs.length, 101)
    assert.deepEqual(urls, [
      `https://api.example.com/repos/acme/widgets/actions/workflows/ci.yml/runs?head_sha=${sha}&per_page=100&page=1`,
      `https://api.example.com/repos/acme/widgets/actions/workflows/ci.yml/runs?head_sha=${sha}&per_page=100&page=2`,
    ])
    assert.equal(headers[0]!.get('authorization'), 'Bearer token-1')
  })

  it("throws on an error status or an answer that isn't a list of runs, without quoting it", async () => {
    let read = (response: Response) =>
      readRuns({
        api: 'https://api.example.com',
        token: 't',
        repository,
        workflow: 'ci.yml',
        sha,
        fetch: async () => response,
      })

    await assert.rejects(read(answer({ message: 'secret detail' }, 503)), /the Actions API answered 503$/)
    await assert.rejects(read(answer({ message: 'secret detail' })), /the Actions API answered without a list of runs$/)
    await assert.rejects(read(new Response('not json')), /without a list of runs/)
  })

  it('tries again after an error, and throws the last one when every attempt fails', async () => {
    let calls = 0
    let waits: number[] = []
    let sleep = async (ms: number) => void waits.push(ms)
    let flaky = () => (++calls < 3 ? Promise.reject(new Error(`attempt ${calls}`)) : Promise.resolve('runs'))

    assert.equal(await withRetries(flaky, { sleep }), 'runs')
    assert.deepEqual(waits, [5000, 5000])
    calls = -10
    await assert.rejects(withRetries(flaky, { sleep }), /attempt -7/)
  })
})

describe('awaitBase', () => {
  /** A clock that moves only when the proof sleeps. */
  function clock() {
    let time = 0
    let sleeps: number[] = []
    return {
      now: () => time,
      sleep: async (ms: number) => {
        sleeps.push(ms)
        time += ms
      },
      sleeps,
    }
  }

  it('waits for a running base to finish, then judges it', async () => {
    let answers = [[], [run({ status: 'in_progress', conclusion: null })], [run()]]
    let { now, sleep, sleeps } = clock()
    let judgment = await awaitBase(async () => answers.shift()!, { sha, repository, waitSeconds: 600, sleep, now })

    assert.equal(judgment.verdict, 'pass')
    assert.deepEqual(sleeps, [30_000, 30_000])
  })

  it('fails a base still running when the wait runs out, and one without a wait at once', async () => {
    let { now, sleep, sleeps } = clock()
    let pending = async () => [run({ status: 'in_progress', conclusion: null })]
    let judgment = await awaitBase(pending, { sha, repository, waitSeconds: 120, sleep, now })

    assert.equal(judgment.verdict, 'fail')
    assert.match(judgment.message, /still in_progress: .*\/runs\/100, after waiting 2 minutes$/)
    assert.deepEqual(sleeps, [30_000, 30_000, 30_000, 30_000])

    let at = clock()
    let missing = await awaitBase(async () => [], { sha, repository, waitSeconds: 0, sleep: at.sleep, now: at.now })
    assert.equal(missing.verdict, 'fail')
    assert.equal(missing.message, `No CI run of a push to main for ${sha} yet`)
    assert.deepEqual(at.sleeps, [])
  })

  it('stops waiting as soon as the base fails', async () => {
    let { now, sleep, sleeps } = clock()
    let judgment = await awaitBase(async () => [run({ conclusion: 'failure' })], {
      sha,
      repository,
      waitSeconds: 600,
      sleep,
      now,
    })

    assert.equal(judgment.verdict, 'fail')
    assert.deepEqual(sleeps, [])
  })
})

/** A git repository whose HEAD merges a pull request's head into main, as GitHub's test merge does: main first. */
function mergeRepository(t: { after: (fn: () => void) => void }) {
  let directory = mkdtempSync(join(tmpdir(), 'remixcn-base-'))
  t.after(() => rmSync(directory, { recursive: true, force: true }))
  let env = {
    ...process.env,
    GIT_AUTHOR_NAME: 'Ada Example',
    GIT_AUTHOR_EMAIL: 'ada@example.com',
    GIT_COMMITTER_NAME: 'Ada Example',
    GIT_COMMITTER_EMAIL: 'ada@example.com',
    GIT_CONFIG_GLOBAL: '/dev/null',
    GIT_CONFIG_NOSYSTEM: '1',
  }
  let git = (...args: string[]) => execFileSync('git', args, { cwd: directory, env, encoding: 'utf8' }).trim()
  git('init', '--quiet', '--initial-branch', 'main')
  writeFileSync(join(directory, 'a.txt'), 'main\n')
  git('add', '.')
  git('commit', '--quiet', '-m', 'Main')
  let base = git('rev-parse', 'HEAD')
  git('checkout', '--quiet', '-b', 'feature')
  writeFileSync(join(directory, 'b.txt'), 'feature\n')
  git('add', '.')
  git('commit', '--quiet', '-m', 'Feature')
  let head = git('rev-parse', 'HEAD')
  git('checkout', '--quiet', 'main')
  git('merge', '--quiet', '--no-ff', '-m', 'Merge', 'feature')
  return { directory, base, head, tested: git('rev-parse', 'HEAD') }
}

/** Serves the runs `answer` gives for each request, as the Actions API would, and records the requests. */
async function actionsApi(
  t: { after: (fn: () => void) => void },
  answer: (url: URL) => { status: number; body: unknown },
) {
  let requests: { url: URL; authorization?: string }[] = []
  let server = createServer((request, response) => {
    let url = new URL(request.url!, 'http://localhost')
    requests.push({ url, authorization: request.headers.authorization })
    let { status, body } = answer(url)
    response.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body))
  })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  return { url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, requests }
}

/** Runs the CLI as CI's gate does, with GitHub's variables for a pull request into main, unless `env` says otherwise. */
function runCli(cwd: string, env: Record<string, string>, args: string[] = []) {
  return new Promise<{ status: number | null; stdout: string; summary: string }>((resolve) => {
    let summaryFile = join(cwd, '.summary.md')
    writeFileSync(summaryFile, '')
    execFile(
      process.execPath,
      [cli, ...args],
      {
        cwd,
        timeout: 60_000,
        env: {
          PATH: process.env.PATH,
          GITHUB_EVENT_NAME: 'pull_request',
          GITHUB_BASE_REF: 'main',
          GITHUB_REPOSITORY: repository,
          GITHUB_WORKFLOW_REF: `${repository}/.github/workflows/ci.yml@refs/pull/7/merge`,
          GITHUB_TOKEN: 'token-1',
          GITHUB_STEP_SUMMARY: summaryFile,
          ...env,
        },
      },
      (error, stdout) =>
        resolve({
          status: error ? ((error as { code?: number }).code ?? null) : 0,
          stdout,
          summary: readFileSync(summaryFile, 'utf8'),
        }),
    )
  })
}

describe('check-base', () => {
  it("passes a pull request whose tested merge sits on main's green push run, and records the base and the run", async (t) => {
    let { directory, base, head, tested } = mergeRepository(t)
    let api = await actionsApi(t, () => ({
      status: 200,
      body: { total_count: 1, workflow_runs: [run({ head_sha: base })] },
    }))
    let result = await runCli(directory, { GITHUB_API_URL: api.url, GITHUB_SHA: tested, HEAD_SHA: head })

    assert.equal(result.status, 0, result.stdout)
    assert.equal(api.requests.length, 1)
    assert.equal(api.requests[0]!.url.pathname, '/repos/acme/widgets/actions/workflows/ci.yml/runs')
    assert.equal(api.requests[0]!.url.searchParams.get('head_sha'), base)
    assert.equal(api.requests[0]!.authorization, 'Bearer token-1')
    assert.ok(
      result.stdout.includes(
        `Tested commit: ${tested}, the merge of the pull request's head ${head} into main at ${base}.`,
      ),
    )
    assert.ok(
      result.stdout.includes(
        `Base proof: The newest CI run on main for ${base}, its push, succeeded: https://github.com/acme/widgets/actions/runs/100`,
      ),
    )
    assert.ok(result.summary.includes(`merged into main at \`${base}\``))
    assert.ok(result.summary.includes('succeeded: https://github.com/acme/widgets/actions/runs/100'))
  })

  it('fails a red, missing or unreadable base, and a checkout of another head, with an error that says why', async (t) => {
    let { directory, base, head, tested } = mergeRepository(t)
    let answers: Record<string, { status: number; body: unknown }> = {
      red: { status: 200, body: { total_count: 1, workflow_runs: [run({ head_sha: base, conclusion: 'failure' })] } },
      missing: { status: 200, body: { total_count: 0, workflow_runs: [] } },
      unavailable: { status: 502, body: {} },
    }
    let current = 'red'
    let api = await actionsApi(t, () => answers[current]!)
    let env = { GITHUB_API_URL: api.url, GITHUB_SHA: tested, HEAD_SHA: head }

    let red = await runCli(directory, env)
    assert.equal(red.status, 1)
    assert.ok(
      red.stdout.includes(
        `::error title=Base proof::The base ${base} has no green push run: The newest CI run on main for ${base}, its push, ended failure: https://github.com/acme/widgets/actions/runs/100`,
      ),
    )
    assert.ok(red.summary.includes('When main is red'))

    current = 'missing'
    let missing = await runCli(directory, env)
    assert.equal(missing.status, 1)
    assert.ok(missing.stdout.includes(`No CI run of a push to main for ${base} yet`))

    current = 'unavailable'
    let unavailable = await runCli(directory, env)
    assert.equal(unavailable.status, 1)
    assert.match(
      unavailable.stdout,
      /::error title=Base proof::The base \w+ has no proof: the Actions API answered 502/,
    )

    let moved = await runCli(directory, { ...env, HEAD_SHA: 'e'.repeat(40) })
    assert.equal(moved.status, 1)
    assert.ok(moved.stdout.includes(`holds ${head}, not ${'e'.repeat(40)}, the pull request's head`))
  })

  it('proves nothing and reads no run for a push, the nightly, or a pull request into another branch', async (t) => {
    let { directory } = mergeRepository(t)
    let api = await actionsApi(t, () => ({ status: 500, body: {} }))

    let events: Record<string, string>[] = [
      { GITHUB_EVENT_NAME: 'push', GITHUB_REF: 'refs/heads/main' },
      { GITHUB_EVENT_NAME: 'schedule', GITHUB_REF: 'refs/heads/main' },
      { GITHUB_EVENT_NAME: 'workflow_dispatch', GITHUB_REF: 'refs/heads/main' },
      { GITHUB_BASE_REF: 'feature' },
    ]
    for (let env of events) {
      let result = await runCli(directory, { GITHUB_API_URL: api.url, ...env })
      assert.equal(result.status, 0, JSON.stringify(env))
      assert.match(result.stdout, /needs no base proof/, JSON.stringify(env))
    }
    assert.equal(api.requests.length, 0)
  })
})
