import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { actionsApi, mergeRepository, runScript } from '../test/actions-api.ts'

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

  /** A read that gives each answer in turn, as GitHub would list the runs on each poll, and keeps the last. */
  function answers(...list: (WorkflowRun[] | Error)[]) {
    let reads = 0
    return {
      read: async () => {
        let answer = list[Math.min(reads++, list.length - 1)]!
        if (answer instanceof Error) throw answer
        return answer
      },
      reads: () => reads,
    }
  }
  let queued = run({ status: 'queued', conclusion: null })
  let running = run({ status: 'in_progress', conclusion: null })
  let limits = { sha, repository, discoverSeconds: 600, waitSeconds: 4500 }

  it('looks for a base without a run every 30 seconds, then waits on its running push every minute, and judges it', async () => {
    let { now, sleep, sleeps } = clock()
    let { read } = answers([], [running], [run()])
    let judgment = await awaitBase(read, { ...limits, sleep, now })

    assert.equal(judgment.verdict, 'pass')
    assert.deepEqual(sleeps, [30_000, 60_000])
  })

  it('keeps waiting for a push queued past the old ten-minute deadline, and passes once it succeeds (#1370)', async () => {
    let { now, sleep } = clock()
    let lines: string[] = []
    let list = [
      ...Array.from({ length: 16 }, (): WorkflowRun[] => []),
      ...Array.from({ length: 20 }, () => [queued]),
      ...Array.from({ length: 15 }, () => [running]),
      [run()],
    ]
    let { read, reads } = answers(...list)
    let judgment = await awaitBase(read, { ...limits, sleep, now, log: (line) => lines.push(line) })

    assert.equal(judgment.verdict, 'pass')
    assert.equal(reads(), list.length)
    assert.equal(now(), 16 * 30_000 + 35 * 60_000)
    assert.ok(now() > 10 * 60_000)
    assert.match(lines[0]!, /^No CI run of a push to main for a+ yet\. Checking again in 30 seconds\.$/)
    assert.match(lines.at(-1)!, /still in_progress: .*\/runs\/100\. Checking again in 60 seconds\.$/)
  })

  it('fails a push still queued or running when the wait runs out, with its link', async () => {
    for (let pending of [queued, running]) {
      let { now, sleep, sleeps } = clock()
      let judgment = await awaitBase(async () => [pending], { ...limits, sleep, now })

      assert.equal(judgment.verdict, 'fail')
      assert.equal(judgment.run, pending)
      assert.match(
        judgment.message,
        new RegExp(`still ${pending.status}: .*/runs/100, at the last read of its window of 75 minutes$`),
      )
      assert.deepEqual(sleeps, [...Array.from({ length: 74 }, () => 60_000), 55_000])
      assert.equal(now(), 4_495_000)
    }
  })

  it('fails a base without a run once the discovery window ends, however long a push run may take', async () => {
    let { now, sleep, sleeps } = clock()
    let judgment = await awaitBase(async () => [], { ...limits, sleep, now })

    assert.equal(judgment.verdict, 'fail')
    assert.equal(judgment.run, undefined)
    assert.equal(
      judgment.message,
      `No CI run of a push to main for ${sha} yet, at the last read of its window of 10 minutes`,
    )
    assert.deepEqual(sleeps, [...Array.from({ length: 19 }, () => 30_000), 25_000])
  })

  it('reads again after an unreadable answer, and fails runs that stay unreadable at the deadline that applies', async () => {
    let down = new Error('the Actions API answered 502')

    let early = clock()
    let unseen = await awaitBase(answers(down).read, { ...limits, sleep: early.sleep, now: early.now })
    assert.equal(unseen.verdict, 'fail')
    assert.equal(
      unseen.message,
      `The CI runs of ${sha} can't be read: the Actions API answered 502, at the last read of its window of 10 minutes`,
    )
    assert.equal(early.now(), 595_000)

    let late = clock()
    let seen = await awaitBase(answers([queued], down).read, { ...limits, sleep: late.sleep, now: late.now })
    assert.equal(seen.verdict, 'fail')
    assert.equal(seen.run, queued)
    assert.match(
      seen.message,
      /can't be read: the Actions API answered 502, at the last read of its window of 75 minutes$/,
    )

    let recovered = clock()
    let back = await awaitBase(answers([queued], down, down, [run()]).read, {
      ...limits,
      sleep: recovered.sleep,
      now: recovered.now,
    })
    assert.equal(back.verdict, 'pass')
  })

  /**
   * A clock on which each read takes time, as a call to the Actions API does,
   * and a read that lists what GitHub showed when the read started.
   */
  function slowReads(listAt: (ms: number) => WorkflowRun[], readMs: (ms: number) => number = () => 100) {
    let time = 0
    return {
      now: () => time,
      sleep: async (ms: number) => void (time += ms),
      read: async () => {
        let listed = listAt(time)
        time += readMs(time)
        return listed
      },
    }
  }
  let minutes = (m: number, s = 0) => (m * 60 + s) * 1000

  it('reads once more just before a window ends, so a push listed or finished in its last interval still counts (#1372)', async () => {
    let listedLate = slowReads((ms) => (ms < minutes(9, 50) ? [] : ms < minutes(20) ? [queued] : [run()]))
    let found = await awaitBase(listedLate.read, { ...limits, ...listedLate })
    assert.equal(found.verdict, 'pass')

    let greenLate = slowReads((ms) => (ms < minutes(74, 30) ? [running] : [run()]))
    let green = await awaitBase(greenLate.read, { ...limits, ...greenLate })
    assert.equal(green.verdict, 'pass')
    assert.ok(greenLate.now() <= minutes(75))
  })

  it('never counts an answer that comes after its window, green or not (#1372)', async () => {
    let slow = slowReads(
      (ms) => (ms < minutes(74) ? [running] : [run()]),
      (ms) => (ms >= minutes(74) ? 70_000 : 100),
    )
    let judgment = await awaitBase(slow.read, { ...limits, ...slow })

    assert.ok(slow.now() > minutes(75))
    assert.equal(judgment.verdict, 'fail')
    assert.match(
      judgment.message,
      /its push, succeeded: .*\/runs\/100, an answer that came after its window of 75 minutes ended$/,
    )

    let late = slowReads(
      () => [],
      (ms) => (ms >= minutes(9) ? 120_000 : 100),
    )
    let missing = await awaitBase(late.read, { ...limits, ...late })
    assert.equal(missing.verdict, 'fail')
    assert.match(missing.message, /yet, an answer that came after its window of 10 minutes ended$/)
  })

  it('lets only a queued reply that came within the discovery window start the longer wait (#1372)', async () => {
    let settings = [
      { discoverSeconds: 600, waitSeconds: 4500, cutoff: minutes(10) },
      { discoverSeconds: 60, waitSeconds: 3600, cutoff: minutes(1) },
    ]
    for (let { cutoff, ...windows } of settings) {
      let listAt = (ms: number) => (ms < cutoff - 5_000 ? [] : ms < cutoff + minutes(1) ? [queued] : [run()])

      let late = slowReads(listAt, (ms) => (ms >= cutoff - 5_000 ? 10_000 : 100))
      let refused = await awaitBase(late.read, { sha, repository, ...windows, ...late })
      assert.equal(refused.verdict, 'fail')
      assert.equal(refused.run, queued)
      assert.match(
        refused.message,
        new RegExp(
          `still queued: .*/runs/100, an answer that came after its window of ${cutoff / 60_000} minutes? ended$`,
        ),
      )
      assert.ok(late.now() <= cutoff + 10_000)

      let inTime = slowReads(listAt)
      let waited = await awaitBase(inTime.read, { sha, repository, ...windows, ...inTime })
      assert.equal(waited.verdict, 'pass')
      assert.ok(inTime.now() > cutoff + minutes(1))
    }
  })

  it('waits the longer window only once GitHub lists the push as queued or running, and keeps its link meanwhile (#1372)', async () => {
    let unknown = run({ status: null, conclusion: null })
    let odd = run({ status: 'stale', conclusion: null })

    for (let unreadable of [unknown, odd]) {
      let { now, sleep } = clock()
      let judgment = await awaitBase(async () => [unreadable], { ...limits, sleep, now })
      assert.equal(judgment.verdict, 'fail')
      assert.equal(judgment.run, unreadable)
      assert.equal(now(), 595_000)
      assert.match(
        judgment.message,
        /its push, has a status that says neither queued, running nor completed \(\w+\): .*\/runs\/100, at the last read of its window of 10 minutes$/,
      )
    }

    let { now, sleep } = clock()
    let confirmed = await awaitBase(answers([queued], [unknown]).read, { ...limits, sleep, now })
    assert.equal(confirmed.verdict, 'fail')
    assert.equal(now(), 4_495_000)
    assert.match(confirmed.message, /\(none\): .*\/runs\/100, at the last read of its window of 75 minutes$/)

    let back = clock()
    let passed = await awaitBase(answers([queued], [unknown], [running], [run()]).read, {
      ...limits,
      sleep: back.sleep,
      now: back.now,
    })
    assert.equal(passed.verdict, 'pass')
  })

  it('stops waiting as soon as a queued or running push fails or is canceled, with its link', async () => {
    for (let conclusion of ['failure', 'cancelled', 'timed_out']) {
      let { now, sleep, sleeps } = clock()
      let { read } = answers([queued], [running], [run({ conclusion })])
      let judgment = await awaitBase(read, { ...limits, sleep, now })

      assert.equal(judgment.verdict, 'fail', conclusion)
      assert.match(judgment.message, new RegExp(`ended ${conclusion}: .*/runs/100$`), conclusion)
      assert.deepEqual(sleeps, [60_000, 60_000], conclusion)
    }
  })

  it('fails at once when a newer manual run or a newer red push stands in front of an older green push', async () => {
    let green = run({ id: 100, created_at: '2026-12-09T16:00:00Z' })
    let newer = { id: 101, created_at: '2026-12-09T17:00:00Z' }
    let cases = [
      [
        run({ ...newer, event: 'workflow_dispatch', status: 'queued', conclusion: null }),
        /is a manual run, not its push: .*\/runs\/101$/,
      ],
      [run({ ...newer, event: 'workflow_dispatch' }), /is a manual run, not its push: .*\/runs\/101$/],
      [run({ ...newer, conclusion: 'failure' }), /its push, ended failure: .*\/runs\/101$/],
    ] as const
    for (let [other, message] of cases) {
      let { now, sleep, sleeps } = clock()
      let judgment = await awaitBase(async () => [green, other], { ...limits, sleep, now })

      assert.equal(judgment.verdict, 'fail')
      assert.match(judgment.message, message)
      assert.deepEqual(sleeps, [])
    }
  })

  it('reads the base once, without a wait, when both windows are zero', async () => {
    for (let list of [[], [running]]) {
      let { now, sleep, sleeps } = clock()
      let judgment = await awaitBase(async () => list, {
        sha,
        repository,
        discoverSeconds: 0,
        waitSeconds: 0,
        sleep,
        now,
      })

      assert.equal(judgment.verdict, 'fail')
      assert.doesNotMatch(judgment.message, /window/)
      assert.deepEqual(sleeps, [])
    }
  })
})

/** Runs the CLI as CI's gate does, with GitHub's variables for a pull request into main, unless `env` says otherwise. */
const runCli = (cwd: string, env: Record<string, string>, args: string[] = []) => runScript(cli, cwd, env, args)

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
    assert.ok(
      unavailable.stdout.includes(
        `::error title=Base proof::The base ${base} has no green push run: The CI runs of ${base} can't be read: the Actions API answered 502`,
      ),
    )

    let moved = await runCli(directory, { ...env, HEAD_SHA: 'e'.repeat(40) })
    assert.equal(moved.status, 1)
    assert.ok(moved.stdout.includes(`holds ${head}, not ${'e'.repeat(40)}, the pull request's head`))
  })

  /** The answers of a base whose push GitHub lists late, then queued, then running, then done. */
  function latePush(base: string, last: Partial<WorkflowRun>) {
    let reads = 0
    return () => {
      reads += 1
      let runs =
        reads <= 3
          ? []
          : [
              run({
                head_sha: base,
                ...(reads <= 20
                  ? { status: 'queued', conclusion: null }
                  : reads <= 25
                    ? { status: 'in_progress', conclusion: null }
                    : last),
              }),
            ]
      return { status: 200, body: { total_count: runs.length, workflow_runs: runs } }
    }
  }
  // Windows far above the reads these tests need, so a slow machine can't end them; awaitBase's tests time the windows.
  let fast = [
    '--discover-minutes',
    '0.5',
    '--wait-minutes',
    '1',
    '--poll-seconds',
    '0.05',
    '--pending-poll-seconds',
    '0.05',
  ]

  it('stays pending while GitHub lists the push queued, then running, and passes once it succeeds (#1370)', async (t) => {
    let { directory, base, head, tested } = mergeRepository(t)
    let api = await actionsApi(t, latePush(base, {}))
    let result = await runCli(directory, { GITHUB_API_URL: api.url, GITHUB_SHA: tested, HEAD_SHA: head }, fast)

    assert.equal(result.status, 0, result.stdout)
    assert.equal(api.requests.length, 26)
    assert.ok(result.stdout.includes(`No CI run of a push to main for ${base} yet. Checking again in 0.05 seconds.`))
    assert.ok(result.stdout.includes('its push, is still queued: https://github.com/acme/widgets/actions/runs/100.'))
    assert.ok(
      result.stdout.includes('its push, is still in_progress: https://github.com/acme/widgets/actions/runs/100.'),
    )
    assert.ok(result.stdout.includes('its push, succeeded: https://github.com/acme/widgets/actions/runs/100'))
    assert.ok(result.summary.includes('succeeded: https://github.com/acme/widgets/actions/runs/100'))
  })

  it('fails a queued push that ends canceled, and one still queued at the deadline, with its link', async (t) => {
    let { directory, base, head, tested } = mergeRepository(t)
    let env = { GITHUB_SHA: tested, HEAD_SHA: head }

    let canceled = await actionsApi(t, latePush(base, { conclusion: 'cancelled' }))
    let ended = await runCli(directory, { ...env, GITHUB_API_URL: canceled.url }, fast)
    assert.equal(ended.status, 1)
    assert.ok(
      ended.stdout.includes(
        `::error title=Base proof::The base ${base} has no green push run: The newest CI run on main for ${base}, its push, ended cancelled: https://github.com/acme/widgets/actions/runs/100`,
      ),
    )

    let stuck = await actionsApi(t, () => ({
      status: 200,
      body: { total_count: 1, workflow_runs: [run({ head_sha: base, status: 'queued', conclusion: null })] },
    }))
    let limit = ['--wait-minutes', '0.02', '--pending-poll-seconds', '0.05']
    let late = await runCli(directory, { ...env, GITHUB_API_URL: stuck.url }, limit)
    assert.equal(late.status, 1)
    assert.match(
      late.stdout,
      /its push, is still queued: https:\/\/github\.com\/acme\/widgets\/actions\/runs\/100, at the last read of its window of 1 second$/m,
    )
    assert.ok(late.summary.includes('When main is red'))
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
