import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { actionsApi, mergeRepository, repository, runScript } from '../test/actions-api.ts'
import {
  awaitFullRun,
  expectedJobs,
  identityName,
  judgeFullRun,
  judgeJobs,
  newestFullRun,
  type PullRequestRun,
  readIdentity,
  readJobs,
  type RunIdentity,
  type RunJob,
} from './full-run.ts'

const cli = fileURLToPath(new URL('check-full-run.ts', import.meta.url))
const workflow = readFileSync(fileURLToPath(new URL('../.github/workflows/ci.yml', import.meta.url)), 'utf8')
const expected = expectedJobs(workflow)
const workflowPath = '.github/workflows/ci.yml'
const head = 'c'.repeat(40)
const merge = 'e'.repeat(40)
const identity: RunIdentity = { kind: 'full', pullRequest: 7, head, baseRef: 'main', merge }

/** A full CI run of pull request #7, as the Actions API lists it, with the fields a case changes. */
function run(fields: Partial<PullRequestRun> = {}, named: Partial<RunIdentity> = {}): PullRequestRun {
  let id = fields.id ?? 200
  return {
    id,
    html_url: `https://github.com/${repository}/actions/runs/${id}`,
    event: 'pull_request',
    status: 'completed',
    conclusion: 'success',
    head_sha: head,
    head_branch: 'feature',
    head_repository: { full_name: repository },
    repository: { full_name: repository },
    path: workflowPath,
    run_attempt: 1,
    display_title: identityName({ ...identity, ...named }),
    created_at: '2026-12-10T16:00:00Z',
    ...fields,
  }
}

/** Every job a full run reports, each a success of attempt 1 unless `fields` says otherwise. */
function jobs(fields: Record<string, Partial<RunJob>> = {}, attempt = 1): RunJob[] {
  return expected.map((name, index) => ({
    id: 1000 + index,
    name,
    status: 'completed',
    conclusion: 'success',
    run_attempt: attempt,
    ...fields[name],
  }))
}

const pick = (runs: PullRequestRun[], wanted: RunIdentity = identity) =>
  newestFullRun(runs, { repository, workflowPath, identity: wanted })

describe('the run identity', () => {
  it("reads back the name it gives a run, and nothing from a pull request's own title", () => {
    let edit: RunIdentity = { ...identity, kind: 'edit', baseRef: 'release/2026,12' }

    assert.deepEqual(readIdentity(identityName(identity)), identity)
    assert.deepEqual(readIdentity(identityName(edit)), edit)
    for (let title of [
      'Add a calendar',
      `${identityName(identity)} `,
      identityName(identity).replace('#7', '#07'),
      null,
    ]) {
      assert.equal(readIdentity(title), undefined, String(title))
    }
  })

  it('lists the jobs every full run reports, from the workflow: the static checks, each test job, and CI last', () => {
    assert.equal(expected.length, 16)
    assert.equal(expected[0], 'Static checks')
    assert.equal(expected.at(-1), 'CI')
    assert.ok(expected.includes('e2e --project webkit --shard 5/5'))
    assert.ok(expected.includes('format test --shard 2/2'), "the server tests' second shard (#1079)")
  })
})

describe('newestFullRun', () => {
  it('picks the newest full run of the same pull request, head, base branch and tested merge', () => {
    let older = run({ id: 200, created_at: '2026-12-10T16:00:00Z' })
    let newer = run({ id: 201, created_at: '2026-12-10T17:00:00Z', conclusion: 'failure' })

    assert.equal(pick([older, newer])?.id, 201)
    assert.equal(pick([newer, older])?.id, 201)
  })

  it("never takes an edit's run, another pull request's, head's, base's, merge's, workflow's or repository's", () => {
    let others = [
      run({}, { kind: 'edit' }),
      run({}, { pullRequest: 8 }),
      run({}, { head: 'd'.repeat(40) }),
      run({ head_sha: 'd'.repeat(40) }),
      run({}, { baseRef: '1072-stacked-base' }),
      run({}, { merge: 'f'.repeat(40) }),
      run({ path: '.github/workflows/nightly.yml' }),
      run({ path: undefined }),
      run({ repository: { full_name: 'someone/widgets' } }),
      run({ repository: null }),
      run({ event: 'push' }),
      run({ display_title: 'Add a calendar' }),
    ]
    for (let other of others) assert.equal(pick([other]), undefined, JSON.stringify(other))
    assert.equal(pick([...others, run({ id: 1, created_at: '2026-12-01T00:00:00Z' })])?.id, 1)
  })

  it("counts a fork's run by its name, though the API lists no pull request or branch of the repository for it", () => {
    let fork = run({ head_repository: { full_name: 'someone/widgets' }, head_branch: 'main' })

    assert.equal(pick([fork])?.id, 200)
  })

  it('takes a workflow path the API writes with its ref', () => {
    assert.equal(pick([run({ path: `${workflowPath}@refs/pull/7/merge` })])?.id, 200)
  })
})

describe('judgeFullRun and judgeJobs', () => {
  it('passes a successful full run with every expected job, and names its attempt', () => {
    let full = run({ run_attempt: 2 })
    let judgment = judgeFullRun(full, identity)

    assert.equal(judgment.verdict, 'pass')
    assert.match(
      judgment.message,
      /attempt 2, succeeded: https:\/\/github\.com\/acme\/widgets\/actions\/runs\/200\/attempts\/2$/,
    )
    let jobsJudgment = judgeJobs(jobs({}, 2), { run: full, attempt: 2, expected })
    assert.equal(jobsJudgment.verdict, 'pass')
    assert.match(jobsJudgment.message, /runs\/200\/attempts\/2 passed all 16 jobs, CI included\.$/)
  })

  it('fails a missing run, and one that failed, was canceled or skipped, with the way to fresh full CI', () => {
    let missing = judgeFullRun(undefined, identity)
    assert.equal(missing.verdict, 'fail')
    assert.match(
      missing.message,
      /^No full CI run of pull request #7 at head c+ into main, tested as e+\. Push a commit, or close and reopen/,
    )

    for (let conclusion of ['failure', 'cancelled', 'skipped', 'timed_out', 'startup_failure', null]) {
      let judgment = judgeFullRun(run({ conclusion, run_attempt: 3 }), identity)
      assert.equal(judgment.verdict, 'fail', String(conclusion))
      assert.match(judgment.message, /\/runs\/200\/attempts\/3\. Push a commit/, String(conclusion))
    }
  })

  it('fails a failed rerun, though an earlier attempt succeeded, since the run lists its latest attempt', () => {
    let judgment = judgeFullRun(run({ run_attempt: 2, conclusion: 'failure' }), identity)

    assert.equal(judgment.verdict, 'fail')
    assert.match(judgment.message, /attempt 2, ended failure:/)
  })

  it('waits on a full run still queued, waiting or running', () => {
    for (let status of ['queued', 'pending', 'waiting', 'in_progress']) {
      let judgment = judgeFullRun(run({ status, conclusion: null }), identity)
      assert.equal(judgment.verdict, 'wait', status)
      assert.match(judgment.message, new RegExp(`is still ${status}: .*/runs/200/attempts/1$`), status)
    }
  })

  it('fails a run whose attempt the API leaves out', () => {
    for (let run_attempt of [undefined, 0, 1.5]) {
      assert.equal(judgeFullRun(run({ run_attempt }), identity).verdict, 'fail', String(run_attempt))
    }
  })

  it('fails without positive evidence of every job: missing, skipped, failed, unfinished, twice, unexpected or stale', () => {
    let full = run({ run_attempt: 2 })
    let judge = (list: RunJob[]) => judgeJobs(list, { run: full, attempt: 2, expected })
    let shard = 'e2e --project firefox --shard 2/4'
    let cases: Array<[RunJob[], RegExp]> = [
      [jobs({}, 2).filter((job) => job.name !== shard), /"e2e --project firefox --shard 2\/4" is missing/],
      [jobs({ [shard]: { conclusion: 'skipped' } }, 2), /shard 2\/4" is skipped/],
      [jobs({ 'Static checks': { conclusion: 'failure' } }, 2), /"Static checks" is failure/],
      [jobs({ CI: { status: 'in_progress', conclusion: null } }, 2), /"CI" is in_progress/],
      [[...jobs({}, 2), { ...jobs({}, 2)[3]!, id: 99 }], /is listed 2 times/],
      [
        [...jobs({}, 2), { id: 98, name: 'Deploy', status: 'completed', conclusion: 'success', run_attempt: 2 }],
        /"Deploy" isn't a job CI names/,
      ],
      [jobs({ CI: { run_attempt: 1 } }, 2), /"CI" reports attempt 1, not the run's latest, 2/],
      [[], /"Static checks" is missing; .*"CI" is missing/],
    ]
    for (let [list, problem] of cases) {
      let judgment = judge(list)
      assert.equal(judgment.verdict, 'fail', String(problem))
      assert.match(judgment.message, problem)
      assert.match(
        judgment.message,
        /^The full CI run https:\/\/github\.com\/acme\/widgets\/actions\/runs\/200\/attempts\/2 has no proof of every job: /,
      )
    }
    assert.equal(judge(jobs({ [shard]: { run_attempt: 1 } }, 2)).verdict, 'pass', 'a job the rerun kept')
  })
})

describe('awaitFullRun', () => {
  /** A clock that moves only when the lookup sleeps. */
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
  let options = (at: ReturnType<typeof clock>, waitSeconds = 600) => ({
    repository,
    workflowPath,
    identity,
    expected,
    waitSeconds,
    sleep: at.sleep,
    now: at.now,
  })

  it('waits for a queued full run to finish during the lookup, then reads its jobs', async () => {
    let answers = [
      [run({ status: 'queued', conclusion: null })],
      [run({ status: 'in_progress', conclusion: null })],
      [run()],
    ]
    let read: number[] = []
    let at = clock()
    let judgment = await awaitFullRun(
      { runs: async () => answers.shift()!, jobs: async (id) => (read.push(id), jobs()) },
      options(at),
    )

    assert.equal(judgment.verdict, 'pass')
    assert.deepEqual(at.sleeps, [30_000, 30_000])
    assert.deepEqual(read, [200])
  })

  it('fails a full run still pending when the wait runs out, reads no jobs, and names the way to fresh CI', async () => {
    let at = clock()
    let judgment = await awaitFullRun(
      {
        runs: async () => [run({ status: 'in_progress', conclusion: null })],
        jobs: async () => assert.fail('reads no jobs'),
      },
      options(at, 120),
    )

    assert.equal(judgment.verdict, 'fail')
    assert.match(
      judgment.message,
      /still in_progress: .*\/attempts\/1, after waiting 2 minutes\. It can still finish green, but GitHub keeps this failed CI check on the pull request\. Push a commit, or close and reopen the pull request,/,
    )
  })

  it('passes a full run that ends after ten minutes, within the twelve the workflow waits (#1109)', async () => {
    let at = clock()
    let pending = Array.from({ length: 21 }, () => [run({ status: 'in_progress', conclusion: null })])
    let judgment = await awaitFullRun(
      { runs: async () => pending.shift() ?? [run()], jobs: async () => jobs() },
      options(at, 720),
    )

    assert.equal(judgment.verdict, 'pass')
    assert.equal(at.now(), 630_000)
  })

  it('fails a full run still pending after the twelve minutes the workflow waits', async () => {
    let at = clock()
    let judgment = await awaitFullRun(
      {
        runs: async () => [run({ status: 'in_progress', conclusion: null })],
        jobs: async () => assert.fail('reads no jobs'),
      },
      options(at, 720),
    )

    assert.equal(judgment.verdict, 'fail')
    assert.equal(at.now(), 720_000)
    assert.match(judgment.message, /after waiting 12 minutes\./)
  })

  it('judges only the newest full run, so an older green one never stands in for a newer failed or pending one', async () => {
    let older = run({ id: 200, created_at: '2026-12-10T16:00:00Z' })
    let failed = run({ id: 201, created_at: '2026-12-10T17:00:00Z', conclusion: 'failure' })
    let pending = run({ id: 202, created_at: '2026-12-10T17:00:00Z', status: 'queued', conclusion: null })

    let red = await awaitFullRun({ runs: async () => [older, failed], jobs: async () => jobs() }, options(clock()))
    assert.equal(red.verdict, 'fail')
    assert.equal(red.run?.id, 201)

    let waiting = await awaitFullRun(
      { runs: async () => [older, pending], jobs: async () => jobs() },
      options(clock(), 0),
    )
    assert.equal(waiting.verdict, 'fail')
    assert.equal(waiting.run?.id, 202)
  })

  it("keeps the run and attempt it chose when that run's jobs can't be read", async () => {
    let judgment = await awaitFullRun(
      {
        runs: async () => [run({ run_attempt: 2 })],
        jobs: async () => {
          throw new Error('the Actions API answered 404')
        },
      },
      options(clock()),
    )

    assert.equal(judgment.verdict, 'fail')
    assert.equal(judgment.run?.id, 200)
    assert.equal('attempt' in judgment && judgment.attempt, 2)
    assert.match(
      judgment.message,
      /^The jobs of the full CI run https:\/\/github\.com\/acme\/widgets\/actions\/runs\/200\/attempts\/2 can't be read: the Actions API answered 404\./,
    )
  })

  it('fails at once without a full run of this tuple, such as after a new head or base, and waits for none', async () => {
    let at = clock()
    let judgment = await awaitFullRun(
      { runs: async () => [run({}, { merge: 'f'.repeat(40) })], jobs: async () => jobs() },
      options(at),
    )

    assert.equal(judgment.verdict, 'fail')
    assert.match(judgment.message, /^No full CI run of pull request #7/)
    assert.deepEqual(at.sleeps, [])
  })
})

describe('readJobs', () => {
  it("asks for each job's latest attempt in the run, page by page, and refuses an answer without jobs", async () => {
    let urls: string[] = []
    let pages = [
      { total_count: 101, jobs: Array.from({ length: 100 }, (_, i) => ({ id: i })) },
      { total_count: 101, jobs: [{ id: 100 }] },
    ]
    let list = await readJobs({
      api: 'https://api.example.com',
      token: 't',
      repository,
      run: 200,
      fetch: async (url) => {
        urls.push(String(url))
        return new Response(JSON.stringify(pages[urls.length - 1]))
      },
    })

    assert.equal(list.length, 101)
    assert.equal(
      urls[0],
      'https://api.example.com/repos/acme/widgets/actions/runs/200/jobs?filter=latest&per_page=100&page=1',
    )
    await assert.rejects(
      readJobs({
        api: 'https://api.example.com',
        token: 't',
        repository,
        run: 200,
        fetch: async () => new Response('{"message":"x"}'),
      }),
      /the Actions API answered without a list of jobs$/,
    )
  })
})

describe('check-full-run', () => {
  /** A merge repository with CI's workflow, and an Actions API that lists `runs` and answers each run's `jobs`. */
  async function setup(
    t: { after: (fn: () => void) => void },
    answer: { runs: (merge: string) => unknown[] | number; jobs?: () => unknown[] | number },
  ) {
    let checkout = mergeRepository(t, { files: { [workflowPath]: workflow } })
    let api = await actionsApi(t, (url) => {
      let list = url.pathname.endsWith('/jobs') ? (answer.jobs ?? (() => jobs()))() : answer.runs(checkout.tested)
      if (typeof list === 'number') return { status: list, body: {} }
      let key = url.pathname.endsWith('/jobs') ? 'jobs' : 'workflow_runs'
      return { status: 200, body: { total_count: list.length, [key]: list } }
    })
    let env = {
      GITHUB_API_URL: api.url,
      GITHUB_SHA: checkout.tested,
      HEAD_SHA: checkout.head,
      PR_NUMBER: '7',
    }
    let full = (fields: Partial<PullRequestRun> = {}, named: Partial<RunIdentity> = {}) =>
      run({ head_sha: checkout.head, ...fields }, { head: checkout.head, merge: checkout.tested, ...named })
    return { ...checkout, api, env, full }
  }

  it('passes an edit after the full run of its tuple succeeded, and logs the run and attempt it reports', async (t) => {
    let runs: (merge: string) => unknown[] = () => []
    let s = await setup(t, { runs: (tested) => runs(tested), jobs: () => jobs({}, 2) })
    runs = () => [
      s.full({ run_attempt: 2 }, {}),
      s.full({ id: 300, created_at: '2026-12-10T18:00:00Z' }, { kind: 'edit' }),
    ]
    let result = await runScript(cli, s.directory, s.env, ['--poll-seconds', '1'])

    assert.equal(result.status, 0, result.stdout)
    let [runsRequest, jobsRequest] = s.api.requests
    assert.equal(runsRequest!.url.pathname, '/repos/acme/widgets/actions/workflows/ci.yml/runs')
    assert.equal(runsRequest!.url.searchParams.get('head_sha'), s.head)
    assert.equal(runsRequest!.url.searchParams.get('event'), 'pull_request')
    assert.equal(runsRequest!.authorization, 'Bearer token-1')
    assert.equal(jobsRequest!.url.pathname, '/repos/acme/widgets/actions/runs/200/jobs')
    assert.ok(result.stdout.includes(`tested as the merge ${s.tested} on ${s.base}.`))
    assert.ok(
      result.stdout.includes(
        'Full run: The full CI run https://github.com/acme/widgets/actions/runs/200/attempts/2 passed all 16 jobs',
      ),
    )
    assert.ok(result.summary.includes('- Source run: https://github.com/acme/widgets/actions/runs/200/attempts/2'))
  })

  it('fails when the latest full run failed or is missing, the API is unavailable, or the checkout holds another head', async (t) => {
    let current: unknown[] | number = []
    let s = await setup(t, { runs: () => current })

    current = [s.full({ id: 200 }), s.full({ id: 201, created_at: '2026-12-10T17:00:00Z', conclusion: 'failure' })]
    let red = await runScript(cli, s.directory, s.env)
    assert.equal(red.status, 1)
    assert.match(
      red.stdout,
      /::error title=Full run::The newest full CI run of pull request #7 .*attempt 1, ended failure: https:\/\/github\.com\/acme\/widgets\/actions\/runs\/201\/attempts\/1\. Push a commit/,
    )

    current = [s.full({}, { merge: 'f'.repeat(40) })]
    let missing = await runScript(cli, s.directory, s.env)
    assert.equal(missing.status, 1)
    assert.match(missing.stdout, /::error title=Full run::No full CI run of pull request #7/)
    assert.ok(missing.summary.includes('- Source run: none'))

    current = 502
    let unavailable = await runScript(cli, s.directory, s.env)
    assert.equal(unavailable.status, 1)
    assert.match(
      unavailable.stdout,
      /::error title=Full run::The full CI runs of head \w+ into main can't be read: the Actions API answered 502/,
    )
    assert.ok(unavailable.summary.includes('- Source run: none'))
    assert.match(unavailable.summary, /^- Result: The full CI runs of head \w+ into main can't be read/m)

    current = [s.full()]
    let moved = await runScript(cli, s.directory, { ...s.env, HEAD_SHA: 'd'.repeat(40) })
    assert.equal(moved.status, 1)
    assert.ok(moved.stdout.includes(`holds ${s.head}, not ${'d'.repeat(40)}, the pull request's head`))
  })

  it("fails a successful full run whose jobs the API can't show every one of", async (t) => {
    let list: unknown[] | number = []
    let s = await setup(t, { runs: () => [s.full()], jobs: () => list })

    list = jobs().filter((job) => job.name !== 'Static checks')
    let partial = await runScript(cli, s.directory, s.env)
    assert.equal(partial.status, 1)
    assert.match(partial.stdout, /has no proof of every job: "Static checks" is missing/)

    list = 404
    let unreadable = await runScript(cli, s.directory, s.env)
    assert.equal(unreadable.status, 1)
    assert.match(
      unreadable.stdout,
      /::error title=Full run::The jobs of the full CI run https:\/\/github\.com\/acme\/widgets\/actions\/runs\/200\/attempts\/1 can't be read: the Actions API answered 404\. Run this job again/,
    )
    assert.ok(unreadable.summary.includes('- Source run: https://github.com/acme/widgets/actions/runs/200/attempts/1'))
    assert.match(
      unreadable.summary,
      /^- Result: The jobs of the full CI run .* can't be read: the Actions API answered 404\./m,
    )
  })

  it('refuses a run of another event and a pull request number it can’t read', async (t) => {
    let s = await setup(t, { runs: () => [] })

    let push = await runScript(cli, s.directory, { ...s.env, GITHUB_EVENT_NAME: 'push' })
    assert.equal(push.status, 1)
    assert.match(push.stdout, /Only an edit of a pull request reuses a full run, not a push run/)
    let number = await runScript(cli, s.directory, { ...s.env, PR_NUMBER: 'x' })
    assert.equal(number.status, 1)
    assert.match(number.stdout, /PR_NUMBER names no pull request/)
    assert.equal(s.api.requests.length, 0)
  })
})
