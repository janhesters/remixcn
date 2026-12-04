import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { laneSteps } from './lane-timings.ts'
import {
  defaultLimits,
  fullSample,
  headroomPercent,
  jobLimits,
  laneArgs,
  laneFiles,
  laneMatrix,
  lanes,
  measuredLimits,
  measureSteps,
  nearestRankP95,
  parseShard,
  planLanes,
  readPassCount,
  shardCount,
  siteBuildFiles,
  splitFiles,
  supportedNode,
  testFiles,
  webkitSiteBuild,
} from './lanes.ts'
import type { LanePlan } from './lanes.ts'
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
  let measuredShards = (plans: LanePlan[]) =>
    plans.map((plan) =>
      plan.lane.shards
        ? { ...plan, lane: { ...plan.lane, shards: { ...plan.lane.shards, ciDeadlineMinutes: undefined } } }
        : plan,
    )

  it('runs each built lane once on the oldest supported Node, with default limits until its steps are measured', () => {
    let plans = planLanes({ scripts: { lint: 'oxlint' }, files: [] })

    assert.deepEqual(laneMatrix(plans, { nodes, projects, steps: {} }), [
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
      ['e2e (firefox, shard 1/3)', '24.3.0', 'firefox', '1/3'],
      ['e2e (firefox, shard 2/3)', '24.3.0', 'firefox', '2/3'],
      ['e2e (firefox, shard 3/3)', '24.3.0', 'firefox', '3/3'],
      ['e2e (webkit, shard 1/3)', '24.3.0', 'webkit', '1/3'],
      ['e2e (webkit, shard 2/3)', '24.3.0', 'webkit', '2/3'],
      ['e2e (webkit, shard 3/3)', '24.3.0', 'webkit', '3/3'],
    ])
  })

  it('gives each job its own diagnostics name, with the shard of a split lane', () => {
    let plans = planLanes({ scripts: allScripts, files: ['a.test.ts', 'b.test.browser.tsx', 'c.test.e2e.ts'] })
    let artifacts = laneMatrix(plans, { nodes, projects }).map((entry) => entry.artifact)

    assert.equal(new Set(artifacts).size, artifacts.length)
    for (let artifact of artifacts) assert.match(artifact, /^[\w.-]+$/, 'no character an artifact name refuses')
    assert.ok(artifacts.includes('e2e-chromium-shard-1-of-2'))
    assert.ok(artifacts.includes('e2e-chromium-shard-2-of-2'))
    assert.ok(artifacts.includes('e2e-webkit-shard-3-of-3'))
    assert.ok(artifacts.includes('browser-chromium'))
    assert.ok(artifacts.includes('test-26.13.0'))
  })

  it('lists every e2e shard in the one lane matrix, beside the other jobs', () => {
    let plans = planLanes({ scripts: allScripts, files: ['a.test.ts', 'b.test.browser.tsx', 'c.test.e2e.ts'] })
    let names = laneMatrix(plans, { nodes, projects }).map((entry) => entry.name)

    assert.equal(names.length, 22)
    assert.ok(!names.some((name) => /^e2e \(\w+\)$/.test(name)), 'no unsharded e2e job')
    assert.equal(names.filter((name) => name.startsWith('e2e (')).length, 8)
    assert.ok(names.includes('browser (webkit)'))
  })

  it('gives every e2e shard a 14-minute deadline and a 15-minute step in CI, whatever its steps (#553)', () => {
    let plans = planLanes({ scripts: allScripts, files: ['c.test.e2e.ts'] })
    let shards = laneMatrix(plans, {
      nodes,
      projects,
      steps: { 'e2e (chromium, shard 2/2)': { seconds: [100] } },
    }).filter((entry) => entry.lane === 'e2e')

    assert.equal(shards.length, 8)
    for (let entry of shards) {
      assert.deepEqual(
        [entry.deadlineMinutes, entry.testMinutes, entry.installMinutes, entry.jobMinutes],
        [14, 15, 20, 40],
        entry.name,
      )
    }
  })

  it("gives each shard its own limits from its own steps, apart from the other shards', without a fixed CI deadline", () => {
    let plans = measuredShards(planLanes({ scripts: allScripts, files: ['c.test.e2e.ts'] }))
    let steps = {
      'e2e (chromium, shard 1/2)': { seconds: [100] },
      'e2e (webkit, shard 1/3)': { seconds: [100] },
      'e2e (webkit, shard 2/3)': { seconds: [400] },
    }
    let limits = Object.fromEntries(
      laneMatrix(plans, { nodes, projects, steps }).map((entry) => [entry.name, entry.deadlineMinutes]),
    )

    assert.equal(limits['e2e (chromium, shard 1/2)'], 3, '1.4 times 100 seconds')
    assert.equal(limits['e2e (webkit, shard 1/3)'], 3, '1.5 times 100 seconds')
    assert.equal(limits['e2e (webkit, shard 2/3)'], 10, '1.5 times 400 seconds')
    assert.equal(limits['e2e (webkit, shard 3/3)'], undefined, 'a job without steps keeps the default')
    assert.equal(limits['e2e (chromium, shard 2/2)'], undefined, 'a job without steps keeps the default')
  })

  it('gives Firefox and WebKit shards 50% headroom below 20 steps, and 40% from 20 on and for every other job', () => {
    let plans = measuredShards(
      planLanes({ scripts: allScripts, files: ['a.test.ts', 'b.test.browser.tsx', 'c.test.e2e.ts'] }),
    )
    let steps = (count: number) =>
      Object.fromEntries(
        laneMatrix(plans, { nodes, projects, steps: {} }).map((entry) => [
          entry.name,
          { seconds: Array.from({ length: count }, () => 600) },
        ]),
      )
    let deadlines = (count: number) =>
      Object.fromEntries(
        laneMatrix(plans, { nodes, projects, steps: steps(count) }).map((entry) => [entry.name, entry.deadlineMinutes]),
      )
    let few = deadlines(fullSample - 1)
    let enough = deadlines(fullSample)

    for (let name of ['e2e (firefox, shard 1/3)', 'e2e (firefox, shard 3/3)', 'e2e (webkit, shard 2/3)']) {
      assert.equal(few[name], 15, `${name}: 1.5 times 10 minutes`)
      assert.equal(enough[name], 14, `${name}: 1.4 times 10 minutes`)
    }
    for (let name of ['e2e (chromium, shard 1/2)', 'browser (firefox)', 'browser (webkit)', 'test (Node 24.3.0)']) {
      assert.equal(few[name], 14, `${name}: 1.4 times 10 minutes`)
      assert.equal(enough[name], 14, `${name}: 1.4 times 10 minutes`)
    }
  })

  describe('limits from the measured steps', () => {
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

    it('measure every job of the matrix, and no job that is gone', () => {
      assert.deepEqual(Object.keys(laneSteps).sort(), Object.keys(limits).sort())
    })

    it('give each job the deadline, step, install and job minutes of its own 95th percentile', () => {
      let p95 = Object.fromEntries(
        Object.entries(laneSteps).map(([name, samples]) => [name, measureSteps(samples).p95]),
      )

      assert.deepEqual(p95, {
        format: 20,
        lint: 1,
        typecheck: 4,
        'test (Node 24.3.0)': 263,
        'test (Node 26.13.0)': 240,
        'browser (chromium)': 135,
        'browser (firefox)': 148,
        'browser (webkit)': 150,
        components: 2,
        secrets: 1,
        'build (Node 24.3.0)': 1,
        'build (Node 26.13.0)': 1,
        registry: 2,
        site: 77,
        'e2e (chromium, shard 1/2)': 345,
        'e2e (chromium, shard 2/2)': 309,
        'e2e (firefox, shard 1/3)': 396,
        'e2e (firefox, shard 2/3)': 533,
        'e2e (firefox, shard 3/3)': 313,
        'e2e (webkit, shard 1/3)': 330,
        'e2e (webkit, shard 2/3)': 295,
        'e2e (webkit, shard 3/3)': 289,
      })
      let small = { job: 7, install: 20, test: 2, deadline: 1 }
      let e2e = { job: 40, install: 20, test: 15, deadline: 14 }
      assert.deepEqual(limits, {
        format: small,
        lint: small,
        typecheck: small,
        'test (Node 24.3.0)': { job: 13, install: 20, test: 8, deadline: 7 },
        'test (Node 26.13.0)': { job: 12, install: 20, test: 7, deadline: 6 },
        'browser (chromium)': { job: 30, install: 20, test: 5, deadline: 4 },
        'browser (firefox)': { job: 30, install: 20, test: 5, deadline: 4 },
        'browser (webkit)': { job: 30, install: 20, test: 5, deadline: 4 },
        components: small,
        secrets: small,
        'build (Node 24.3.0)': small,
        'build (Node 26.13.0)': small,
        registry: small,
        site: { job: 8, install: 20, test: 3, deadline: 2 },
        'e2e (chromium, shard 1/2)': e2e,
        'e2e (chromium, shard 2/2)': e2e,
        'e2e (firefox, shard 1/3)': e2e,
        'e2e (firefox, shard 2/3)': e2e,
        'e2e (firefox, shard 3/3)': e2e,
        'e2e (webkit, shard 1/3)': e2e,
        'e2e (webkit, shard 2/3)': e2e,
        'e2e (webkit, shard 3/3)': e2e,
      })
    })

    it('let each lane but the e2e shards run 40% past its 95th percentile, or 50% for a Firefox or WebKit shard of few steps, and stop it within the next minute', () => {
      for (let [name, samples] of Object.entries(laneSteps)) {
        if (name.startsWith('e2e (')) continue
        let { p95, samples: count } = measureSteps(samples)
        let deadline = limits[name]!.deadline! * 60
        let estimated = /^e2e \((firefox|webkit),/.test(name) && count < fullSample
        let headroom = estimated ? 1.5 : 1 + headroomPercent / 100

        assert.ok(deadline >= headroom * p95, name)
        assert.ok(deadline < headroom * p95 + 60, name)
      }
    })

    it("end an overdue lane with check's deadline first, then the step's limit, then the job's", () => {
      let slowestInstall = 16 + 27 / 60

      for (let { name, project, lane } of entries) {
        let { job, install, test, deadline } = limits[name]!
        let checkDeadline = deadline ?? lanes.find((each) => each.name === lane)!.deadlineMinutes

        // check takes 7 seconds at most to stop and report an overdue lane, and the step gives it a minute.
        if (checkDeadline !== undefined) assert.ok(test - checkDeadline >= 1, name)
        if (project) assert.ok(slowestInstall < install, name)
        // A job without measured steps runs within the default job limit, which bounds its steps too.
        if (deadline === undefined) {
          assert.deepEqual({ job, install, test }, defaultLimits, name)
          continue
        }
        // Checkout, tools and packages took about a minute, so the rest is left for the diagnostics.
        let browserInstall = project ? install : 0
        assert.ok(job - browserInstall - test >= 5, name)
      }
    })

    it('call each p95 from fewer than 20 steps an estimate', () => {
      for (let [name, samples] of Object.entries(laneSteps)) {
        let { estimate, samples: count } = measureSteps(samples)

        assert.equal(estimate !== undefined, count < fullSample, name)
      }
      assert.match(measureSteps({ seconds: [60, 70] }).estimate!, /2 steps/)
      assert.match(
        measureSteps(laneSteps['e2e (firefox, shard 1/3)']!).estimate!,
        /the passing runs of the 2\/3\/3 split/,
      )
      assert.match(measureSteps(laneSteps['e2e (webkit, shard 2/3)']!).estimate!, /#496's WebKit assignment/)
      assert.equal(measureSteps({ seconds: Array.from({ length: fullSample }, () => 60) }).estimate, undefined)
    })
  })

  it('leaves unbuilt lanes out', () => {
    let plans = planLanes({ scripts: allScripts, files: ['a.test.ts'] })
    let names = laneMatrix(plans, { nodes, projects }).map((entry) => entry.lane)

    assert.ok(!names.includes('browser'))
    assert.ok(!names.includes('e2e'))
  })
})

describe('nearestRankP95', () => {
  it('takes the smallest step that at least 95% of the steps reach, whatever their order', () => {
    let twenty = Array.from({ length: 20 }, (_, i) => 20 - i)

    assert.equal(nearestRankP95(twenty), 19)
    assert.equal(nearestRankP95([...twenty, 21]), 20)
    assert.equal(nearestRankP95([30, 10, 20]), 30)
    assert.equal(nearestRankP95([7]), 7)
    assert.throws(() => nearestRankP95([]))
  })
})

describe('measuredLimits', () => {
  it('rounds 1.4 times the 95th percentile up to whole minutes, without a rounding error at a whole minute', () => {
    assert.equal(measuredLimits(300).deadline, 7)
    assert.equal(measuredLimits(301).deadline, 8)
    assert.equal(measuredLimits(1).deadline, 1)
  })

  it("adds the browser's install only to a browser job", () => {
    assert.deepEqual(measuredLimits(300), { job: 13, install: 20, test: 8, deadline: 7 })
    assert.deepEqual(measuredLimits(300, { browser: true }), { job: 33, install: 20, test: 8, deadline: 7 })
  })

  it('gives a job without steps the default limits', () => {
    assert.deepEqual(jobLimits('new', { steps: {} }), defaultLimits)
    assert.deepEqual(jobLimits('new', { steps: {}, estimateHeadroom: 50 }), defaultLimits)
  })

  it('takes 1.5 times the 95th percentile from a small sample of a job with estimate headroom, and 1.4 from 20 steps', () => {
    let steps = (count: number) => ({ job: { seconds: Array.from({ length: count }, () => 500) } })

    assert.equal(jobLimits('job', { steps: steps(19), estimateHeadroom: 50 }).deadline, 13)
    assert.equal(jobLimits('job', { steps: steps(20), estimateHeadroom: 50 }).deadline, 12)
    assert.equal(jobLimits('job', { steps: steps(19) }).deadline, 12)
    assert.equal(measuredLimits(400, { headroom: 50 }).deadline, 10)
    assert.equal(measuredLimits(401, { headroom: 50 }).deadline, 11)
    assert.equal(measuredLimits(401).deadline, 10)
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

  it("keeps a pattern's files in one shard by their total time, first there and longest first", () => {
    assert.deepEqual(splitFiles(['a.ts', 'b.ts', 'c.ts', 'd.ts'], 2, seconds, [/^[cd]/]), [
      ['a.ts'],
      ['c.ts', 'd.ts', 'b.ts'],
    ])
    assert.deepEqual(splitFiles(['a.ts', 'b.ts', 'c.ts', 'd.ts'], 2, seconds, [/^[bcd]/]), [
      ['b.ts', 'c.ts', 'd.ts'],
      ['a.ts'],
    ])
  })

  it('splits files that share a setup the same way, whatever their order', () => {
    let files = [...Object.keys(seconds), 'new.ts']
    let together = [/^[cn]/]
    assert.deepEqual(splitFiles(files, 2, seconds, together), splitFiles([...files].reverse(), 2, seconds, together))
  })

  it("splits a setup's files into its parts by time, each part in a shard of its own with the setup's time, first there", () => {
    let more = { ...seconds, 'e.ts': 40, 'f.ts': 30 }
    let shared = { files: /^[a-d]/, parts: 2, setupSeconds: 20 }
    assert.deepEqual(splitFiles(Object.keys(more), 3, more, [shared]), [
      ['a.ts', 'd.ts'],
      ['b.ts', 'c.ts'],
      ['e.ts', 'f.ts'],
    ])
    assert.deepEqual(splitFiles(Object.keys(seconds), 2, seconds, [{ files: /^a/, setupSeconds: 50 }]), [
      ['a.ts'],
      ['b.ts', 'c.ts', 'd.ts'],
    ])
  })

  it('never puts two parts of a setup in one shard, and runs it in no more shards than there are', () => {
    let shared = { files: /^[a-d]/, parts: 3, setupSeconds: 0 }
    assert.deepEqual(splitFiles(Object.keys(seconds), 2, seconds, [shared]), [
      ['a.ts', 'd.ts'],
      ['b.ts', 'c.ts'],
    ])
    assert.deepEqual(splitFiles(['a.ts', 'd.ts'], 3, seconds, [shared]), [['a.ts'], ['d.ts'], []])
  })

  it('splits the parts of a setup the same way, whatever the order of the files', () => {
    let files = [...Object.keys(seconds), 'new.ts', 'other.ts']
    let together = [{ files: /^[a-cn]/, parts: 2, setupSeconds: 15 }]
    assert.deepEqual(splitFiles(files, 3, seconds, together), splitFiles([...files].reverse(), 3, seconds, together))
  })

  it('gives a file two patterns name to the first', () => {
    assert.deepEqual(splitFiles(['a.ts', 'b.ts', 'c.ts', 'd.ts'], 3, seconds, [/^[bc]/, /^[cd]/]), [
      ['b.ts', 'c.ts'],
      ['a.ts'],
      ['d.ts'],
    ])
  })
})

describe('the end-to-end shards', () => {
  let e2e = lanes.find((lane) => lane.name === 'e2e')!
  let projects = ['chromium', 'firefox', 'webkit']
  let workspace = listWorkspaceFiles(root)
  let suite = testFiles(e2e, workspace)
  let shardsOf = (files: string[], project: string) => {
    let count = shardCount(e2e, project)
    return Array.from({ length: count }, (_, i) => laneFiles(e2e, files, { project, shard: { index: i + 1, count } }))
  }
  let longest = (project: string, count: number) =>
    Object.entries(e2e.shards!.seconds[project]!)
      .sort(([a, x], [b, y]) => y - x || (a < b ? -1 : 1))
      .slice(0, count)
      .map(([file]) => file)

  it('runs two shards in Chromium and three each in Firefox and WebKit', () => {
    assert.deepEqual(
      projects.map((project) => shardCount(e2e, project)),
      [2, 3, 3],
    )
    for (let project of projects) assert.equal(shardsOf(workspace, project).length, shardCount(e2e, project))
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

  it("start each shard with its files that share a setup, then its longest files, by its project's times", () => {
    for (let project of projects) {
      let seconds = e2e.shards!.seconds[project]!
      let timed = suite.flatMap((file) => (file in seconds ? [seconds[file]!] : [])).sort((a, b) => a - b)
      let middle = Math.floor(timed.length / 2)
      let typical = timed.length % 2 === 1 ? timed[middle]! : (timed[middle - 1]! + timed[middle]!) / 2
      let weight = (file: string) => seconds[file] ?? typical
      let together = e2e.shards!.together?.[project] ?? []
      let shares = (file: string) =>
        together.some((entry) => (entry instanceof RegExp ? entry : entry.files).test(file))
      let byTime = (a: string, b: string) => weight(b) - weight(a) || (a < b ? -1 : 1)
      for (let shard of shardsOf(workspace, project)) {
        let lead = shard.filter(shares)
        let rest = shard.filter((file) => !shares(file))
        assert.deepEqual(shard, [...[...lead].sort(byTime), ...[...rest].sort(byTime)], project)
      }
    }
    for (let project of ['chromium', 'firefox']) {
      let firsts = shardsOf(workspace, project).map((shard) => shard[0])
      assert.deepEqual(firsts.sort(), longest(project, shardCount(e2e, project)).sort(), project)
    }
  })

  it('name exactly the end-to-end files that share the site build', () => {
    let users = suite.filter((file) => /\buseSiteBuild\(\)/.test(readFileSync(join(root, file), 'utf8')))
    assert.ok(users.length > 2)
    assert.deepEqual(
      suite.filter((file) => siteBuildFiles.test(file)),
      users,
    )
  })

  it("run WebKit's site files in two shards with a build each, each shard's first, longest first, and the third without one", () => {
    let shards = shardsOf(workspace, 'webkit')
    let site = suite.filter((file) => siteBuildFiles.test(file))
    let seconds = e2e.shards!.seconds.webkit!
    let holding = shards.filter((shard) => shard.some((file) => siteBuildFiles.test(file)))

    assert.deepEqual(e2e.shards!.together, { webkit: [webkitSiteBuild] })
    assert.deepEqual(webkitSiteBuild, { files: siteBuildFiles, parts: 2, setupSeconds: 76 })
    assert.equal(holding.length, 2)
    assert.deepEqual(holding.flatMap((shard) => shard.filter((file) => siteBuildFiles.test(file))).sort(), site)
    for (let shard of holding) {
      let own = shard.filter((file) => siteBuildFiles.test(file))
      assert.ok(own.length >= 4, 'enough site files to fill the four workers while the build runs')
      assert.deepEqual(shard.slice(0, own.length), own)
    }
    assert.deepEqual(
      holding.map((shard) => shard[0]),
      ['test/site-pages.test.e2e.ts', 'test/site-content.test.e2e.ts'],
    )
    let load = shards.map((shard) =>
      shard.reduce(
        (sum, file) => sum + (seconds[file] ?? 0),
        holding.includes(shard) ? webkitSiteBuild.setupSeconds! : 0,
      ),
    )
    assert.ok(Math.max(...load) - Math.min(...load) <= 120, `WebKit's shards carry ${load.join(', ')} seconds`)
  })

  it("split each project's files the same way, whatever the workspace's order", () => {
    for (let project of projects) {
      assert.deepEqual(shardsOf([...workspace].reverse(), project), shardsOf(workspace, project), project)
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
