import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { llmsFullLimit, llmsFullMargin } from '../apps/docs/app/catalog.ts'
import {
  checkNightlyWorkflow,
  checkPagesWorkflow,
  checkWorkflow,
  gateMinutes,
  readCheckouts,
  readCiChecks,
} from '../scripts/contracts.ts'
import { ciNode, ciProjects, laneFiles, lanes, parseShard, testFiles } from '../scripts/lanes.ts'
import { listWorkspaceFiles } from '../scripts/workspace.ts'
import { expectedJobs, identityName, readIdentity } from '../scripts/full-run.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const workflowFiles = readdirSync(`${root}/.github/workflows`)
  .sort()
  .map((file) => `.github/workflows/${file}`)

function read(file: string) {
  return readFileSync(`${root}/${file}`, 'utf8')
}

const ci = read('.github/workflows/ci.yml')

/** What makes a run an edit of a pull request's title or text: an edited event that changes no base (#1078). */
const textEdit = "github.event_name == 'pull_request' && github.event.action == 'edited' && !github.event.changes.base"

/** The Playwright version bun.lock holds, which the CI image must carry. */
function lockedPlaywright() {
  let version = /^ {4}"playwright": \["playwright@([\d.]+)"/m.exec(read('bun.lock'))?.[1]
  assert.ok(version, 'bun.lock locks playwright')
  return version
}

/** One job of the CI workflow, from its key to the next job. */
function job(key: string) {
  let start = ci.indexOf(`\n  ${key}:\n`)
  assert.ok(start >= 0, `job ${key}`)
  let rest = ci.slice(start + 1)
  let end = rest.slice(1).search(/^ {2}\S/m)
  return end === -1 ? rest : rest.slice(0, end + 1)
}

/** A step's `run: |` script, as GitHub runs it in bash. */
function script(step: string) {
  return /^ {8}run: \|\n((?: {10}.*\n)+)/m
    .exec(step)![1]!
    .split('\n')
    .map((line) => line.slice(10))
    .join('\n')
}

/** Runs the CI job's script with the results GitHub's expressions give it: each job's, empty when it has none, and all of them. */
function gate(
  needs: Record<string, string | undefined>,
  { event = 'pull_request', ref = 'refs/pull/1/merge', textEdit = 'false' } = {},
) {
  let results = Object.values(needs).filter((result) => result !== undefined)
  return spawnSync('bash', ['-e', '-c', script(job('ci'))], {
    env: {
      ...process.env,
      STATIC: needs.static ?? '',
      TESTS: needs.tests ?? '',
      RESULTS: results.join(' '),
      EVENT: event,
      REF: ref,
      TEXT_EDIT: textEdit,
    },
    encoding: 'utf8',
  })
}

type Outcome = 'success' | 'failure' | 'cancelled' | 'skipped'

/**
 * Runs a checkout's two steps as GitHub's runner orders them, with the result
 * each try would have: a step's `if` gets `success()` in front unless it reads
 * the job's status itself, a step that times out counts as failed, one with
 * `continue-on-error` keeps its failed outcome without failing the job, and a
 * cancellation counts as neither.
 */
function runCheckout({ first, retry }: ReturnType<typeof readCheckouts>[number], tries: Outcome[], job: Outcome) {
  let steps: Record<string, { outcome: Outcome }> = {}
  let outcomes = [first, retry!].map((step, index) => {
    let field = (key: string) => step.fields.find((line) => line.startsWith(`${key}: `))?.slice(key.length + 2)
    let condition = field('if')?.replace(/^\$\{\{ (.+) \}\}$/, '$1') ?? 'success()'
    if (!/\b(?:success|failure|cancelled|always)\(\)/.test(condition)) condition = `success() && (${condition})`
    let runs = new Function('steps', 'success', 'cancelled', `return ${condition}`)(
      steps,
      () => job === 'success',
      () => job === 'cancelled',
    )
    let outcome = runs ? tries[index]! : 'skipped'
    steps[field('id')!] = { outcome }
    if (outcome === 'cancelled') job = 'cancelled'
    if (outcome === 'failure' && field('continue-on-error') !== 'true') job = 'failure'
    return outcome
  })
  return { outcomes, job }
}

/** What one `bun run check` of a CI job runs: its lanes, projects and shard. */
function readCheck(args: string) {
  let { values, positionals } = parseArgs({
    args: args.split(' '),
    allowPositionals: true,
    options: { project: { type: 'string', multiple: true }, shard: { type: 'string' } },
  })
  return { lanes: positionals, projects: values.project ?? [], shard: values.shard }
}

/**
 * Lists what an event's CI jobs run: every lane without a project once, apart
 * from the server shards, and the files of each shard of the server lane and
 * of a browser lane in each project, each file once for every shard that names
 * it, so a file left out or run twice shows.
 */
function coverage(checks: { static: string; tests: string[] }) {
  let workspace = listWorkspaceFiles(root)
  let runs = [readCheck(checks.static), ...checks.tests.map(readCheck)]
  let plain: string[] = []
  let server: Record<string, string[]> = {}
  let browser: Record<string, string[]> = {}
  for (let run of runs) {
    for (let name of run.lanes) {
      let lane = lanes.find((candidate) => candidate.name === name)!
      let shard = run.shard && lane.shards ? parseShard(run.shard) : undefined
      if (!lane.perProject) {
        if (!shard) plain.push(name)
        else {
          let files = laneFiles(lane, workspace, { shard })
          assert.ok(files.length > 0, `${run.lanes.join(' ')} ${run.shard} has files`)
          ;(server[name] ??= []).push(...files)
        }
        continue
      }
      for (let project of run.projects) {
        let files = shard ? laneFiles(lane, workspace, { project, shard }) : testFiles(lane, workspace)
        assert.ok(files.length > 0, `${run.lanes.join(' ')} ${project} ${run.shard} has files`)
        ;(browser[`${name} ${project}`] ??= []).push(...files)
      }
    }
  }
  return { plain: plain.sort(), server, browser }
}

describe('CI', () => {
  it('keeps CI, the nightly and the Pages deployment within their contracts (R-1202, #543)', () => {
    assert.deepEqual(workflowFiles, [
      '.github/workflows/ci.yml',
      '.github/workflows/nightly.yml',
      '.github/workflows/pages.yml',
    ])
    assert.deepEqual(checkWorkflow(ci, { image: `mcr.microsoft.com/playwright:v${lockedPlaywright()}-noble` }), [])
    assert.deepEqual(checkNightlyWorkflow(read('.github/workflows/nightly.yml'), { node: ciNode.nightly }), [])
    assert.deepEqual(checkPagesWorkflow(read('.github/workflows/pages.yml')), [])
  })

  it('checks out what each job needs, the same on both tries (#1652)', () => {
    let inputs = [ci, read('.github/workflows/pages.yml')].map((workflow) =>
      readCheckouts(workflow).map(({ first, retry }) => {
        assert.deepEqual(retry?.inputs, first.inputs)
        return first.inputs
      }),
    )

    assert.deepEqual(inputs, [
      [
        ['persist-credentials: false'],
        ['persist-credentials: false'],
        ['persist-credentials: false', 'fetch-depth: 2'],
      ],
      [
        ['ref: ${{ inputs.commit }}', 'fetch-depth: 0', 'persist-credentials: false'],
        [
          'ref: ${{ github.sha }}',
          'path: .pages-workflow',
          'sparse-checkout: .github/actions/pages-artifact-wait',
          'persist-credentials: false',
        ],
      ],
    ])
  })

  it('retries a checkout once, only after a first try that failed or timed out (#1652)', () => {
    let sites = [ci, read('.github/workflows/pages.yml')].flatMap(readCheckouts)

    assert.equal(sites.length, 5)
    for (let site of sites) {
      let run = (...tries: Outcome[]) => runCheckout(site, tries, 'success')
      assert.deepEqual(run('success', 'success'), { outcomes: ['success', 'skipped'], job: 'success' })
      assert.deepEqual(run('failure', 'success'), { outcomes: ['failure', 'success'], job: 'success' })
      assert.deepEqual(run('failure', 'failure'), { outcomes: ['failure', 'failure'], job: 'failure' })
      assert.deepEqual(run('cancelled', 'success'), { outcomes: ['cancelled', 'skipped'], job: 'cancelled' })
      assert.deepEqual(run('failure', 'cancelled'), { outcomes: ['failure', 'cancelled'], job: 'cancelled' })
    }
  })

  it('checks out and retries in the CI job after a failed lane too, which still fails it (#1652)', () => {
    let site = readCheckouts(job('ci'))[0]!

    assert.deepEqual(runCheckout(site, ['success', 'success'], 'failure'), {
      outcomes: ['success', 'skipped'],
      job: 'failure',
    })
    assert.deepEqual(runCheckout(site, ['failure', 'success'], 'failure'), {
      outcomes: ['failure', 'success'],
      job: 'failure',
    })
    assert.deepEqual(runCheckout(site, ['success', 'success'], 'cancelled').outcomes, ['skipped', 'skipped'])
  })

  it('runs every job in the Playwright image of the locked version', () => {
    let { devDependencies } = JSON.parse(read('package.json'))

    assert.equal(devDependencies.playwright, lockedPlaywright())
    for (let key of ['static', 'tests']) {
      assert.match(
        job(key),
        /^ {4}container:\n {6}image: mcr\.microsoft\.com\/playwright:v[\d.]+-noble\n {6}options: --user 1001 --ipc=host$/m,
      )
    }
  })

  it('runs Node 24 on pull requests and main, and only the nightly on Node 26', () => {
    let { engines } = JSON.parse(read('package.json'))

    assert.equal(engines.node, `>=${ciNode.default}`)
    assert.deepEqual(
      [...ci.matchAll(/^\s*node-version:\s*(.+)$/gm)].map(([, version]) => version),
      Array.from({ length: 3 }, () => `\${{ inputs.node || '${ciNode.default}' }}`),
    )
    assert.match(
      read('.github/workflows/nightly.yml'),
      new RegExp(`^ {6}node: ${ciNode.nightly.replaceAll('.', '\\.')}$`, 'm'),
    )
  })

  it('installs the Bun mise pins from the frozen lockfile', () => {
    let { packageManager } = JSON.parse(read('package.json'))
    let mise = /^\[tools\]\nbun = "(\d+\.\d+\.\d+)"$/m.exec(read('mise.toml'))?.[1]
    let lines = (text: string, pattern: RegExp) => [...text.matchAll(pattern)].map((match) => match[1])

    assert.ok(mise, 'mise.toml pins an exact Bun')
    assert.equal(packageManager, `bun@${mise}`)
    for (let key of ['static', 'tests']) {
      assert.match(
        job(key),
        /- name: Install Bun\n {8}uses: jdx\/mise-action@138657d3802327733c2c415677eb495ff96a46ca # v5\.6\.0\n {8}with:\n {10}version: 2026\.12\.3\n {10}cache: false\n {6}- run: bun install --frozen-lockfile\n/,
      )
      assert.deepEqual(lines(job(key), /^\s*(?:- )?run: (bun install.*)$/gm), ['bun install --frozen-lockfile'])
    }
    assert.doesNotMatch(ci, /npm install --global|setup-bun/)
  })

  it('runs the static job, the test matrix and the CI job, and nothing else', () => {
    assert.deepEqual(
      [...ci.slice(ci.indexOf('\njobs:\n')).matchAll(/^ {2}([\w-]+):$/gm)].map(([, key]) => key),
      ['static', 'tests', 'ci'],
    )
    assert.match(job('tests'), /^ {6}fail-fast: false$/m)
    assert.match(job('tests'), /^ {4}name: \$\{\{ matrix\.check \}\}$/m)
    assert.match(
      job('tests'),
      /- name: Run the checks\n {8}timeout-minutes: 12\n {8}run: bun run check \$CHECK --diagnostics \.diagnostics$/m,
    )
    assert.match(
      job('static'),
      /- name: Run the checks\n {8}timeout-minutes: 12\n {8}run: bun run check \$CHECK --diagnostics \.diagnostics$/m,
    )
  })

  it('runs the same sixteen jobs for every event, CI included, so a pull request runs what main runs (#1039, #1072, #1079, #1080)', () => {
    let { tests } = readCiChecks(ci)

    assert.equal(1 + tests.length + 1, 16)
    for (let key of ['static', 'tests']) {
      assert.equal(job(key).match(/github\.event_name/g)?.length, 1, `${key} reads the event only to skip a text edit`)
    }
    assert.ok(tests.includes('e2e --project firefox --shard 4/4'))
    assert.deepEqual(expectedJobs(ci), ['Static checks', ...tests, 'CI'])
  })

  it('runs the browser tests of every engine in one job of their own', () => {
    let { tests } = readCiChecks(ci)
    let browser = tests.map(readCheck).filter((check) => check.lanes.includes('browser'))

    assert.deepEqual(browser, [{ lanes: ['browser'], projects: [...ciProjects], shard: undefined }])
  })

  it('runs every lane, the server tests in their shards, and the browser and end-to-end tests in every engine, each file once', () => {
    let { plain, server, browser } = coverage(readCiChecks(ci))
    let workspace = listWorkspaceFiles(root)
    let lane = (name: string) => lanes.find((candidate) => candidate.name === name)!

    assert.deepEqual(
      [...plain, ...Object.keys(server)].sort(),
      lanes
        .filter((candidate) => !candidate.perProject)
        .map((candidate) => candidate.name)
        .sort(),
    )
    assert.deepEqual(Object.keys(server), ['test'])
    assert.deepEqual(server.test!.sort(), testFiles(lane('test'), workspace))
    for (let project of ciProjects) {
      assert.deepEqual(browser[`browser ${project}`], testFiles(lane('browser'), workspace), project)
      assert.deepEqual(browser[`e2e ${project}`]!.sort(), testFiles(lane('e2e'), workspace), project)
    }
    assert.equal(Object.keys(browser).length, 2 * ciProjects.length)
  })

  it('splits each engine into every shard of its count, as `--shard <i>/<n>` names them', () => {
    let { tests } = readCiChecks(ci)
    let shards: Record<string, string[]> = {}
    for (let { projects, shard } of tests.map(readCheck)) {
      if (shard) for (let project of projects) (shards[project] ??= []).push(shard)
    }
    assert.deepEqual(Object.keys(shards).sort(), [...ciProjects].sort())
    for (let [project, list] of Object.entries(shards)) {
      let count = parseShard(list[0]!)!.count
      assert.deepEqual(
        list.sort(),
        Array.from({ length: count }, (_, i) => `${i + 1}/${count}`),
        project,
      )
    }
  })

  it('splits the server tests in two, one shard in the static job with the site build and one beside the formatting check (#1079)', () => {
    let { static: staticCheck, tests } = readCiChecks(ci)
    let server = [staticCheck, ...tests].map(readCheck).filter((check) => check.lanes.includes('test'))

    assert.deepEqual(server, [
      {
        lanes: ['lint', 'typecheck', 'components', 'secrets', 'build', 'registry', 'site', 'test'],
        projects: [],
        shard: '1/2',
      },
      { lanes: ['format', 'test'], projects: [], shard: '2/2' },
    ])
  })

  it('reads the static lanes and the test matrix only as plain values, never picked per event', () => {
    let perEvent = ci.replace(
      /^ {6}CHECK: (.+)$/m,
      "      CHECK: ${{ github.event_name == 'pull_request' && 'format' || '$1' }}",
    )
    assert.throws(() => readCiChecks(perEvent), /no longer plain lists/)
  })

  it('passes CI only when every job it needs succeeded', () => {
    assert.equal(gate({ static: 'success', tests: 'success' }).status, 0)
    assert.notEqual(gate({ static: 'skipped', tests: 'skipped' }).status, 0, 'skipped jobs of a full run')
    let cases: Array<[Record<string, string | undefined>, string]> = [
      [{ static: 'failure', tests: 'success' }, 'a failed static job'],
      [{ static: 'success', tests: 'failure' }, 'a failed test job, such as one shard'],
      [{ static: 'success', tests: 'cancelled' }, 'a canceled test job'],
      [{ static: 'skipped', tests: 'success' }, 'a skipped job'],
      [{ static: 'success', tests: undefined }, 'a missing result'],
      [{ static: 'success', tests: 'success', other: 'failure' }, 'a failed job it needs besides them'],
    ]
    for (let [needs, what] of cases) {
      let { status, stdout } = gate(needs)
      assert.notEqual(status, 0, what)
      assert.match(stdout, /^static: \w+$/m, what)
    }
    assert.match(gate({ static: 'success', tests: undefined }).stdout, /^tests: missing$/m)
  })

  it("keeps 64 KiB free in llms-full.txt, checked on the static job's own site build once every lane passed (#1071)", () => {
    assert.ok(readCiChecks(ci).static.split(' ').includes('site'), 'the static job runs the site lane')
    let steps = job('static').split(/^ {6}- /m)
    let lanesStep = steps.findIndex((step) => step.startsWith('name: Run the checks\n'))
    let room = steps.findIndex((step) => step.startsWith('name: Keep room in llms-full.txt\n'))
    assert.equal(room, lanesStep + 1)
    assert.doesNotMatch(steps[room]!, /^ {8}(?:if|continue-on-error):/m)
    let command = /^ {8}run: (.+)$/m.exec(steps[room]!)![1]!
    assert.equal(command, 'node scripts/check-llms-full.ts dist/site')

    let allowed = llmsFullLimit - llmsFullMargin
    assert.equal(allowed, 4_128_768)
    // A folder where the step's command finds the workspace's scripts and a site of its own, as the job's checkout does.
    let site = (content?: string | Uint8Array) => {
      let folder = mkdtempSync(join(tmpdir(), 'remixcn-room-'))
      symlinkSync(join(root, 'scripts'), join(folder, 'scripts'))
      mkdirSync(join(folder, 'dist/site'), { recursive: true })
      if (content !== undefined) writeFileSync(join(folder, 'dist/site/llms-full.txt'), content)
      return folder
    }
    let step = (content?: string | Uint8Array) => {
      let folder = site(content)
      try {
        let env = { ...process.env, GITHUB_ACTIONS: 'true', GITHUB_STEP_SUMMARY: '' }
        return spawnSync('bash', ['-e', '-c', command], { cwd: folder, env, encoding: 'utf8' })
      } finally {
        rmSync(folder, { recursive: true, force: true })
      }
    }
    // Three-byte check marks, so the file holds fewer characters than bytes.
    let text = (bytes: number) => '✓'.repeat(1_000_000) + 'a'.repeat(bytes - 3_000_000)

    let atMargin = step(text(allowed))
    assert.equal(atMargin.status, 0, atMargin.stderr)
    assert.match(atMargin.stdout, /llms-full\.txt is 4128768 bytes, 65536 bytes left under its limit of 4194304 bytes/)

    let oneOver = step(text(allowed + 1))
    assert.equal(oneOver.status, 1)
    assert.match(oneOver.stderr, /llms-full\.txt is 4128769 bytes, 65535 bytes left under its limit of 4194304 bytes/)
    assert.match(oneOver.stderr, /may hold at most 4128768 bytes: free 1 byte,/)
    assert.match(oneOver.stdout, /^::error title=llms-full\.txt room::llms-full\.txt is 4128769 bytes/m)

    let characters = step('✓'.repeat(1_376_257))
    assert.equal(characters.status, 1, 'counts bytes, not its 1376257 characters')
    assert.match(characters.stderr, /is 4128771 bytes, .*: free 3 bytes,/)

    let overLimit = step(text(llmsFullLimit + 1))
    assert.equal(overLimit.status, 1)
    assert.match(overLimit.stderr, /is 4194305 bytes, 1 byte over its limit of 4194304 bytes\. .*: free 65537 bytes,/)

    let missing = step()
    assert.equal(missing.status, 1, 'a site build that wrote no llms-full.txt fails')
    assert.match(missing.stderr, /dist\/site\/llms-full\.txt can't be read \(ENOENT\)/)

    let invalid = step(new Uint8Array([0x61, 0xff, 0x62]))
    assert.equal(invalid.status, 1)
    assert.match(invalid.stderr, /isn't valid UTF-8/)
  })

  it('checks main by hand, and nothing else', () => {
    let passed = { static: 'success', tests: 'success' }

    assert.equal(gate(passed, { event: 'workflow_dispatch', ref: 'refs/heads/main' }).status, 0)
    let other = gate(passed, { event: 'workflow_dispatch', ref: 'refs/heads/feature' })
    assert.notEqual(other.status, 0)
    assert.match(other.stdout, /^A manual run checks main, not refs\/heads\/feature\.$/m)
    assert.equal(gate(passed, { event: 'push', ref: 'refs/heads/main' }).status, 0)
  })

  it("cancels a pull request's full run for an older head or base, an edit's for a newer edit, and never one of main's (#1078)", () => {
    let concurrency = /^concurrency:\n {2}group: (.+)\n {2}cancel-in-progress: (.+)\n/m.exec(ci)

    assert.equal(
      concurrency?.[1],
      "${{ github.event_name == 'pull_request' && format('ci-pr-{0}-{1}', github.event.pull_request.number, (github.event.action == 'edited' && !github.event.changes.base) && 'edit' || 'full') || format('ci-{0}-{1}', github.event_name, github.run_id) }}",
    )
    assert.equal(concurrency?.[2], "${{ github.event_name == 'pull_request' }}")
  })

  it('runs every job again when a pull request moves to another base, such as a stacked one moved to main (#1039)', () => {
    let pullRequest = ci.match(/^ {2}pull_request:\n((?: {4}.+\n)*)/m)

    assert.equal(pullRequest?.[1], '    types: [opened, synchronize, reopened, edited]\n')
    assert.ok(textEdit.includes('!github.event.changes.base'), 'an edit that changes the base runs in full')
  })

  it("skips the static and test jobs only on an edit of a pull request's title or text, never CI (#1078)", () => {
    for (let key of ['static', 'tests']) {
      assert.equal(/^ {4}if: (.+)$/m.exec(job(key))?.[1], `\${{ !(${textEdit}) }}`, key)
    }
    assert.equal(/^ {4}if: (.+)$/m.exec(job('ci'))?.[1], '${{ always() }}')
    let edits = [...ci.matchAll(/github\.event\.action == 'edited'[^}]*/g)].map(([found]) => found)
    assert.equal(edits.length, 8)
    for (let found of edits)
      assert.ok(found.startsWith("github.event.action == 'edited' && !github.event.changes.base"), found)
  })

  it("names each pull request's run by what it tests, so an edit finds its full run in the API (#1078)", () => {
    let runName =
      /^run-name: "\$\{\{ github\.event_name == 'pull_request' && format\('(.+?)', \(github\.event\.action == 'edited' && !github\.event\.changes\.base\) && 'edit' \|\| 'full', github\.event\.pull_request\.number, github\.event\.pull_request\.head\.sha, github\.event\.pull_request\.base\.ref, github\.sha\) \|\| ' ' \}\}"$/m.exec(
        ci,
      )

    assert.ok(
      runName,
      'run-name formats the kind, number, head, base branch and tested merge, and leaves other runs to GitHub',
    )
    let identity = {
      kind: 'full',
      pullRequest: 1078,
      head: 'a'.repeat(40),
      baseRef: 'main',
      merge: 'b'.repeat(40),
    } as const
    let formatted = runName[1]!.replace(/\{(\d)\}/g, (_, index) =>
      String([identity.kind, identity.pullRequest, identity.head, identity.baseRef, identity.merge][Number(index)]),
    )
    assert.equal(formatted, identityName(identity))
    assert.deepEqual(readIdentity(formatted), identity)
  })

  it('quotes every workflow value whose expression holds " #", which YAML would otherwise read as a comment', () => {
    for (let file of workflowFiles) {
      for (let line of read(file).split('\n')) {
        let value = /^\s*(?:- )?[\w-]+: (\$\{\{.*)$/.exec(line)?.[1]
        assert.ok(!value?.includes(' #'), `${file}: ${line.trim()}`)
      }
    }
  })

  it("passes the first step of an edit's CI, whose skipped jobs the full run's result stands for", () => {
    let edit = gate({ static: 'skipped', tests: 'skipped' }, { textEdit: 'true' })

    assert.equal(edit.status, 0)
    assert.match(edit.stdout, /^An edit of the title or text runs no job: static: skipped, tests: skipped\.$/m)
  })

  it('reports one check named CI that waits for every job, whatever they end with', () => {
    let gateJob = job('ci')

    assert.match(gateJob, /^ {4}name: CI$/m)
    assert.match(gateJob, /^ {4}needs: \[static, tests\]$/m)
    assert.match(gateJob, /^ {4}if: \$\{\{ always\(\) \}\}$/m)
    assert.ok(gateJob.includes('STATIC: ${{ needs.static.result }}\n'))
    assert.ok(gateJob.includes('TESTS: ${{ needs.tests.result }}\n'))
    assert.ok(gateJob.includes("RESULTS: ${{ join(needs.*.result, ' ') }}\n"))
  })

  it("proves the base in the CI job with a read-only token, after the jobs' results, whatever they were (#1039)", () => {
    let gateJob = job('ci')
    let steps = gateJob.split(/^ {6}- /m).slice(1)
    let index = (pattern: RegExp) => steps.findIndex((step) => pattern.test(step))
    let lanesStep = index(/^name: Require every job to pass\n/)
    let checkout = index(/^name: Check out the tested commit\n/)
    let retry = index(/^name: Check out the tested commit again\n/)
    let node = index(/uses: actions\/setup-node@/)
    let reuse = index(/^name: Reuse the full run\n/)
    let proof = index(/^name: Prove the base\n/)

    assert.match(gateJob, /^ {4}permissions:\n {6}actions: read\n {6}contents: read\n {4}steps:$/m)
    assert.deepEqual([lanesStep, checkout, retry, node, reuse, proof], [0, 1, 2, 3, 4, 5])
    for (let step of steps.slice(1)) assert.match(step, /^(?: {8})?if: \$\{\{ !cancelled\(\)(?: && .+)? \}\}$/m)
    for (let step of [steps[checkout]!, steps[retry]!]) {
      assert.match(step, /^ {10}persist-credentials: false$/m)
      assert.match(step, /^ {10}fetch-depth: 2$/m)
    }
    assert.match(steps[proof]!, /^ {8}timeout-minutes: 80$/m)
    assert.match(steps[proof]!, /^ {10}GITHUB_TOKEN: \$\{\{ github\.token \}\}$/m)
    assert.match(steps[proof]!, /^ {10}HEAD_SHA: \$\{\{ github\.event\.pull_request\.head\.sha \}\}$/m)
    assert.equal(
      /^ {10}DISCOVER_MINUTES: (.+)$/m.exec(steps[proof]!)?.[1],
      `\${{ job.status == 'success' && ((${textEdit}) && '1' || '10') || '0' }}`,
    )
    assert.equal(
      /^ {10}WAIT_MINUTES: (.+)$/m.exec(steps[proof]!)?.[1],
      `\${{ job.status == 'success' && ((${textEdit}) && '60' || '75') || '0' }}`,
    )
    assert.match(
      steps[proof]!,
      /^ {8}run: node scripts\/check-base\.ts --discover-minutes "\$DISCOVER_MINUTES" --wait-minutes "\$WAIT_MINUTES"$/m,
    )
  })

  it("fits each wait of the CI job in its step's limit and both paths in the job's, with time to record the verdict (#1370)", () => {
    let gateJob = job('ci')
    let steps = gateJob.split(/^ {6}- /m)
    let step = (name: string) => steps.find((found) => found.startsWith(`name: ${name}\n`))!
    let limit = (text: string, indent: number) =>
      Number(new RegExp(`^ {${indent}}timeout-minutes: (\\d+)$`, 'm').exec(text)?.[1])
    let minutes = (key: string) =>
      /&& '(\d+)' \|\| '(\d+)'\) \|\| '0' \}\}$/m
        .exec(new RegExp(`^ {10}${key}: (.+)$`, 'm').exec(step('Prove the base'))![1]!)!
        .slice(1)
        .map(Number)
    let [editDiscover, fullDiscover] = minutes('DISCOVER_MINUTES')
    let [editWait, fullWait] = minutes('WAIT_MINUTES')
    let reuseWait = Number(/--wait-minutes (\d+)$/m.exec(step('Reuse the full run'))?.[1])
    let jobLimit = limit(gateJob, 4)
    let proofLimit = limit(step('Prove the base'), 8)
    let reuseLimit = limit(step('Reuse the full run'), 8)
    let reserve = 5
    let setup = 5

    assert.equal(jobLimit, gateMinutes)
    assert.ok(jobLimit < 360, "within GitHub's six hours for a job on a hosted runner")
    assert.deepEqual([fullDiscover, editDiscover], [10, 1])
    assert.ok(
      fullWait! > fullDiscover! && editWait! > editDiscover!,
      'a queued or running push gets longer than discovery',
    )
    assert.ok(fullWait! + reserve <= proofLimit && editWait! + reserve <= proofLimit)
    assert.ok(setup + proofLimit <= jobLimit, 'a full run')
    assert.ok(reuseWait < reuseLimit && setup + reuseLimit + editWait! + reserve <= jobLimit, 'an edit')
  })

  it('reports the newest full run on an edit, with a read-only token, before it proves the base again (#1078)', () => {
    let reuse = job('ci')
      .split(/^ {6}- /m)
      .find((step) => step.startsWith('name: Reuse the full run\n'))!

    assert.match(reuse, /^ {8}if: (.+)$/m)
    assert.equal(/^ {8}if: (.+)$/m.exec(reuse)?.[1], `\${{ !cancelled() && ${textEdit} }}`)
    assert.match(reuse, /^ {8}timeout-minutes: 13$/m)
    assert.match(reuse, /^ {10}GITHUB_TOKEN: \$\{\{ github\.token \}\}$/m)
    assert.match(reuse, /^ {10}HEAD_SHA: \$\{\{ github\.event\.pull_request\.head\.sha \}\}$/m)
    assert.match(reuse, /^ {10}PR_NUMBER: \$\{\{ github\.event\.pull_request\.number \}\}$/m)
    assert.match(reuse, /^ {8}run: node scripts\/check-full-run\.ts --wait-minutes 12$/m)
  })

  it('grants the nightly the Actions read access the CI job asks for, since a called workflow gets no more than its caller', () => {
    assert.match(read('.github/workflows/nightly.yml'), /^permissions:\n {2}actions: read\n {2}contents: read\n(?! )/m)
  })

  it('uploads only the diagnostics the credential check staged, from the folder whose name starts with a dot', () => {
    for (let key of ['static', 'tests']) {
      let steps = job(key).split(/^ {6}- /m)
      let scan = steps.findIndex((step) => step.startsWith('name: Check the diagnostics for credentials'))
      let upload = steps.findIndex((step) => step.startsWith('name: Upload the diagnostics'))

      assert.ok(scan > 0 && upload > scan, key)
      assert.match(steps[scan]!, /^ {8}if: failure\(\) && hashFiles\('\.diagnostics\/\*\*'\) != ''$/m)
      assert.match(steps[scan]!, /run: node scripts\/check-secrets\.ts --stage \.diagnostics-upload \.diagnostics$/m)
      assert.match(steps[upload]!, /^ {8}if: failure\(\) && steps\.scan\.outcome == 'success'$/m)
      assert.match(steps[upload]!, /^ {10}path: \.diagnostics-upload$/m)
      assert.match(steps[upload]!, /^ {10}include-hidden-files: true$/m)
    }
  })

  it("records when each job starts, so check reports the setup's time", () => {
    for (let key of ['static', 'tests']) {
      let first = job(key).split(/^ {6}- /m)[1]!
      assert.match(first, /^name: Record when the job starts\n/, key)
      assert.match(first, /echo "REMIXCN_JOB_STARTED=\$\(date \+%s\)" >> "\$GITHUB_ENV"/, key)
    }
  })

  it("restores no cache, since a cache the hosted runners saved holds paths the container can't write", () => {
    assert.doesNotMatch(ci, /actions\/cache@/)
  })
})
