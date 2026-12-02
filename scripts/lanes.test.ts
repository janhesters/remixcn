import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import {
  defaultLimits,
  laneArgs,
  laneFiles,
  laneMatrix,
  lanes,
  parseShard,
  planLanes,
  readPassCount,
  splitFiles,
  supportedNode,
  testFiles,
} from './lanes.ts'
import { listWorkspaceFiles } from './workspace.ts'

const root = fileURLToPath(new URL('..', import.meta.url))

const allScripts = Object.fromEntries(lanes.map((lane) => [lane.script, 'true']))

function plan(scripts: Record<string, string>, files: string[] = []) {
  return Object.fromEntries(
    planLanes({ scripts, files }).map(({ lane, built, reason }) => [lane.name, reason ?? built]),
  )
}

describe('planLanes', () => {
  it('builds a lane once its script exists and, for a test lane, once it has a test file', () => {
    let files = ['scripts/contracts.test.ts', 'registry/lib/layer.test.browser.tsx', 'test/site.test.e2e.ts']

    assert.deepEqual(plan(allScripts, files), Object.fromEntries(lanes.map((lane) => [lane.name, true])))
  })

  it('names the missing script of an unbuilt lane and the ticket that adds it', () => {
    let { 'build:site': _site, 'build:registry': _registry, ...scripts } = allScripts

    let lanesByName = plan(scripts, ['scripts/contracts.test.ts'])

    assert.equal(lanesByName.site, 'no "build:site" script yet (#34 adds it)')
    assert.equal(lanesByName.registry, 'no "build:registry" script yet (#4 adds it)')
    assert.equal(lanesByName.typecheck, true)
  })

  it('leaves a test lane unbuilt while it has no test files', () => {
    let lanesByName = plan(allScripts, ['scripts/contracts.test.ts', 'registry/ui/button.tsx'])

    assert.equal(lanesByName.test, true)
    assert.equal(lanesByName.browser, 'no *.test.browser.{ts,tsx} files yet')
    assert.equal(lanesByName.e2e, 'no *.test.e2e.{ts,tsx} files yet')
  })

  it("doesn't count browser or end-to-end tests as server tests", () => {
    let lanesByName = plan(allScripts, ['registry/lib/layer.test.browser.tsx', 'test/site.test.e2e.ts'])

    assert.equal(lanesByName.test, 'no *.test.{ts,tsx} files yet')
  })
})

describe('readPassCount', () => {
  it("reads the passing tests from remix test's spec and TAP summaries", () => {
    assert.equal(readPassCount('ℹ tests 3\nℹ pass 2\nℹ fail 1\n'), 2)
    assert.equal(readPassCount('# tests 2\n# pass 0\n# skipped 2\n'), 0)
  })

  it('adds up the summaries of several projects and ignores color codes', () => {
    assert.equal(readPassCount('\u001b[34mℹ pass 4\u001b[39m\nℹ pass 4\nℹ pass 3\n'), 11)
  })

  it('reads nothing from output without a summary', () => {
    assert.equal(readPassCount('No test files remain after filtering for type browser\n'), undefined)
  })
})

describe('laneMatrix', () => {
  let nodes = [supportedNode.oldest, supportedNode.newest]
  let projects = ['chromium', 'firefox', 'webkit']

  it('runs each built lane once on the oldest supported Node', () => {
    let plans = planLanes({ scripts: { lint: 'oxlint' }, files: [] })

    assert.deepEqual(laneMatrix(plans, { nodes, projects }), [
      {
        lane: 'lint',
        name: 'lint',
        node: '24.3.0',
        artifact: 'lint-24.3.0',
        jobMinutes: 20,
        installMinutes: 20,
        testMinutes: 20,
      },
    ])
  })

  it('runs the runtime lanes on every supported Node and the browser lanes in every project', () => {
    let plans = planLanes({ scripts: allScripts, files: ['a.test.ts', 'b.test.e2e.ts'] })
    let entries = laneMatrix(plans, { nodes, projects })
      .filter((entry) => ['test', 'e2e'].includes(entry.lane))
      .map(({ name, node, project, shard }) => [name, node, project, shard])

    assert.deepEqual(entries, [
      ['test (Node 24.3.0)', '24.3.0', undefined, undefined],
      ['test (Node 26.13.0)', '26.13.0', undefined, undefined],
      ['e2e (chromium, shard 1/2)', '24.3.0', 'chromium', '1/2'],
      ['e2e (chromium, shard 2/2)', '24.3.0', 'chromium', '2/2'],
      ['e2e (firefox, shard 1/2)', '24.3.0', 'firefox', '1/2'],
      ['e2e (firefox, shard 2/2)', '24.3.0', 'firefox', '2/2'],
      ['e2e (webkit, shard 1/2)', '24.3.0', 'webkit', '1/2'],
      ['e2e (webkit, shard 2/2)', '24.3.0', 'webkit', '2/2'],
    ])
  })

  it('gives each job its own diagnostics name, with the shard of a split lane', () => {
    let plans = planLanes({ scripts: allScripts, files: ['a.test.ts', 'b.test.browser.tsx', 'c.test.e2e.ts'] })
    let artifacts = laneMatrix(plans, { nodes, projects }).map((entry) => entry.artifact)

    assert.equal(new Set(artifacts).size, artifacts.length)
    for (let artifact of artifacts) assert.match(artifact, /^[\w.-]+$/, 'no character an artifact name refuses')
    assert.ok(artifacts.includes('e2e-chromium-shard-1-of-2'))
    assert.ok(artifacts.includes('e2e-chromium-shard-2-of-2'))
    assert.ok(artifacts.includes('browser-chromium'))
    assert.ok(artifacts.includes('test-26.13.0'))
  })

  it('lists every e2e shard in the one lane matrix, beside the other jobs', () => {
    let plans = planLanes({ scripts: allScripts, files: ['a.test.ts', 'b.test.browser.tsx', 'c.test.e2e.ts'] })
    let names = laneMatrix(plans, { nodes, projects }).map((entry) => entry.name)

    assert.equal(names.length, 20)
    assert.ok(!names.some((name) => /^e2e \(\w+\)$/.test(name)), 'no unsharded e2e job')
    assert.equal(names.filter((name) => name.startsWith('e2e (')).length, 6)
    assert.ok(names.includes('browser (webkit)'))
  })

  describe('browser jobs', () => {
    let plans = planLanes({ scripts: allScripts, files: ['a.test.ts', 'b.test.browser.tsx', 'c.test.e2e.ts'] })
    let entries = laneMatrix(plans, { nodes, projects })
    let limits = Object.fromEntries(
      entries.map((entry) => [
        entry.name,
        {
          job: entry.jobMinutes,
          install: entry.installMinutes,
          test: entry.testMinutes,
          deadline: entry.deadlineMinutes,
        },
      ]),
    )
    // The slowest passing lane steps in seconds: for the browser lanes on main (runs 46808138399,
    // 46805675018, 46770549502, 46663362655 and 46652230798) and on the pull requests that add site
    // tests, #171 and #168. The e2e shards have no main run yet, so their main column holds the
    // estimates the limits use, and their pull request column the shard steps that passed in
    // run 46890427428 of #220, or the estimate where the shard stalled (#219).
    let slowest: Record<string, { main: number; pullRequests: number }> = {
      'browser (chromium)': { main: 128, pullRequests: 131 },
      'browser (firefox)': { main: 144, pullRequests: 145 },
      'browser (webkit)': { main: 145, pullRequests: 141 },
      'e2e (chromium, shard 1/2)': { main: 300, pullRequests: 300 },
      'e2e (chromium, shard 2/2)': { main: 300, pullRequests: 246 },
      'e2e (firefox, shard 1/2)': { main: 400, pullRequests: 341 },
      'e2e (firefox, shard 2/2)': { main: 400, pullRequests: 375 },
      'e2e (webkit, shard 1/2)': { main: 420, pullRequests: 315 },
      'e2e (webkit, shard 2/2)': { main: 420, pullRequests: 420 },
    }

    it('gives each browser job limits from its slowest passing lane on main, and every other job 20 minutes', () => {
      assert.deepEqual(Object.fromEntries(Object.keys(slowest).map((name) => [name, limits[name]])), {
        'browser (chromium)': { job: 29, install: 20, test: 4, deadline: 3 },
        'browser (firefox)': { job: 29, install: 20, test: 4, deadline: 3 },
        'browser (webkit)': { job: 30, install: 20, test: 5, deadline: 4 },
        'e2e (chromium, shard 1/2)': { job: 33, install: 20, test: 8, deadline: 7 },
        'e2e (chromium, shard 2/2)': { job: 33, install: 20, test: 8, deadline: 7 },
        'e2e (firefox, shard 1/2)': { job: 35, install: 20, test: 10, deadline: 9 },
        'e2e (firefox, shard 2/2)': { job: 35, install: 20, test: 10, deadline: 9 },
        'e2e (webkit, shard 1/2)': { job: 35, install: 20, test: 10, deadline: 9 },
        'e2e (webkit, shard 2/2)': { job: 35, install: 20, test: 10, deadline: 9 },
      })
      let others = Object.entries(limits).filter(([name]) => !(name in slowest))
      assert.ok(others.length > 0)
      for (let [name, other] of others) assert.deepEqual(other, { ...defaultLimits, deadline: undefined }, name)
    })

    it('lets the slowest passing lanes seen finish, with a quarter more than on main', () => {
      for (let [name, seconds] of Object.entries(slowest)) {
        let deadline = (limits[name].deadline ?? 0) * 60

        assert.ok(deadline >= 1.25 * seconds.main, name)
        assert.ok(deadline > seconds.pullRequests, name)
      }
    })

    it("ends an overdue lane with check's deadline first, then the step's limit, then the job's", () => {
      let slowestInstall = 16 + 27 / 60

      for (let name of Object.keys(slowest)) {
        let { job, install, test, deadline = Infinity } = limits[name]

        // check waits 12 seconds at most to stop and report an overdue lane.
        assert.ok(test - deadline >= 1, name)
        assert.ok(slowestInstall < install, name)
        // Checkout, tools and packages took under a minute, so the rest is left for the diagnostics.
        assert.ok(job - install - test >= 5, name)
      }
    })
  })

  it('leaves unbuilt lanes out', () => {
    let plans = planLanes({ scripts: allScripts, files: ['a.test.ts'] })
    let names = laneMatrix(plans, { nodes, projects }).map((entry) => entry.lane)

    assert.ok(!names.includes('browser'))
    assert.ok(!names.includes('e2e'))
  })
})

describe('laneArgs', () => {
  let lane = (name: string) => lanes.find((lane) => lane.name === name)!

  it("runs a lane's script in its project on the files it's given", () => {
    assert.deepEqual(laneArgs(lane('e2e'), { project: 'firefox', files: ['test/a.test.e2e.ts'] }), [
      'run',
      'test:e2e',
      '--project',
      'firefox',
      'test/a.test.e2e.ts',
    ])
    assert.deepEqual(laneArgs(lane('browser'), { project: 'webkit' }), ['run', 'test:browser', '--project', 'webkit'])
    assert.deepEqual(laneArgs(lane('lint'), { project: 'webkit' }), ['run', 'lint'])
  })
})

describe('parseShard', () => {
  it('reads a shard and a count of whole numbers, with the shard from 1 to the count', () => {
    assert.deepEqual(parseShard('1/2'), { index: 1, count: 2 })
    assert.deepEqual(parseShard('2/2'), { index: 2, count: 2 })
    for (let value of ['0/2', '3/2', '1/0', '1', '1/2/3', 'a/2', '1.5/2', ' 1/2', '-1/2', '']) {
      assert.equal(parseShard(value), undefined, value)
    }
  })
})

describe('splitFiles', () => {
  let seconds = { 'a.ts': 100, 'b.ts': 60, 'c.ts': 50, 'd.ts': 10 }

  it('balances the shards by time, and starts each shard with its longest file', () => {
    assert.deepEqual(splitFiles(['d.ts', 'c.ts', 'b.ts', 'a.ts'], 2, seconds), [
      ['a.ts', 'd.ts'],
      ['b.ts', 'c.ts'],
    ])
  })

  it('splits the same files the same way, whatever their order', () => {
    let files = Object.keys(seconds)
    assert.deepEqual(splitFiles(files, 2, seconds), splitFiles([...files].reverse(), 2, seconds))
  })

  it('places a file without a time as the median, after the timed files', () => {
    assert.deepEqual(splitFiles(['a.ts', 'b.ts', 'c.ts', 'd.ts', 'new.ts'], 2, seconds), [
      ['a.ts', 'new.ts', 'd.ts'],
      ['b.ts', 'c.ts'],
    ])
  })

  it('leaves a shard empty when there are fewer files than shards', () => {
    assert.deepEqual(splitFiles(['a.ts'], 2, seconds), [['a.ts'], []])
  })
})

describe('the end-to-end shards', () => {
  let e2e = lanes.find((lane) => lane.name === 'e2e')!
  let projects = ['chromium', 'firefox', 'webkit']
  let workspace = listWorkspaceFiles(root)
  let suite = testFiles(e2e, workspace)
  let shardsOf = (files: string[], project: string) =>
    [1, 2].map((index) => laneFiles(e2e, files, { project, shard: { index, count: 2 } }))
  let longest = (project: string, count: number) =>
    Object.entries(e2e.shards!.seconds[project]!)
      .sort(([a, x], [b, y]) => y - x || (a < b ? -1 : 1))
      .slice(0, count)
      .map(([file]) => file)

  it('runs two shards per project', () => {
    assert.equal(e2e.shards?.count, 2)
  })

  it("cover the workspace's end-to-end files once in each project, without fixtures, and no shard is empty", () => {
    assert.ok(suite.length > 2)
    assert.ok(suite.every((file) => !file.startsWith('test/fixtures/')))
    for (let project of projects) {
      let shards = shardsOf(workspace, project)
      for (let shard of shards) assert.ok(shard.length > 0, project)
      assert.deepEqual(shards.flat().sort(), suite, project)
    }
  })

  it('take a new end-to-end file into a shard of every project', () => {
    let added = 'test/zz-new.test.e2e.ts'
    for (let project of projects) {
      let shards = shardsOf([...workspace, added], project)
      assert.equal(shards.flat().filter((file) => file === added).length, 1, project)
      assert.deepEqual(shards.flat().sort(), [...suite, added].sort(), project)
    }
  })

  it("start each project's two longest files first, one in each shard", () => {
    for (let project of projects) {
      let firsts = shardsOf(workspace, project).map((shard) => shard[0])
      assert.deepEqual(firsts.sort(), longest(project, 2).sort(), project)
    }
  })

  it('run every file, longest first, and then the glob in a run of the whole lane', () => {
    let files = laneFiles(e2e, workspace, { project: 'firefox' })

    assert.equal(files.at(-1), '**/*.test.e2e.{ts,tsx}')
    assert.deepEqual(files.slice(0, -1).sort(), suite)
    assert.equal(files[0], longest('firefox', 1)[0])
    assert.deepEqual(laneFiles(e2e, workspace), laneFiles(e2e, workspace, { project: undefined }))
  })

  it('time only files that exist, in every project the lanes run', () => {
    assert.deepEqual(Object.keys(e2e.shards!.seconds), projects)
    for (let project of projects) {
      for (let file of Object.keys(e2e.shards!.seconds[project]!))
        assert.ok(suite.includes(file), `${project}: ${file}`)
    }
  })

  it('give a lane without shards no files, so its script finds them', () => {
    let browser = lanes.find((lane) => lane.name === 'browser')!
    assert.deepEqual(laneFiles(browser, workspace, { project: 'webkit' }), [])
  })
})
