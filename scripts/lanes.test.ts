import { existsSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { defaultLimits, laneArgs, laneMatrix, lanes, planLanes, readPassCount, supportedNode } from './lanes.ts'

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
      { lane: 'lint', name: 'lint', node: '24.3.0', jobMinutes: 20, installMinutes: 20, testMinutes: 20 },
    ])
  })

  it('runs the runtime lanes on every supported Node and the browser lanes in every project', () => {
    let plans = planLanes({ scripts: allScripts, files: ['a.test.ts', 'b.test.e2e.ts'] })
    let entries = laneMatrix(plans, { nodes, projects })
      .filter((entry) => ['test', 'e2e'].includes(entry.lane))
      .map(({ lane, name, node, project }) => ({ lane, name, node, project }))

    assert.deepEqual(entries, [
      { lane: 'test', name: 'test (Node 24.3.0)', node: '24.3.0', project: undefined },
      { lane: 'test', name: 'test (Node 26.13.0)', node: '26.13.0', project: undefined },
      { lane: 'e2e', name: 'e2e (chromium)', node: '24.3.0', project: 'chromium' },
      { lane: 'e2e', name: 'e2e (firefox)', node: '24.3.0', project: 'firefox' },
      { lane: 'e2e', name: 'e2e (webkit)', node: '24.3.0', project: 'webkit' },
    ])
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
    // The slowest passing lane steps in seconds: on main (runs 46808138399, 46805675018, 46770549502,
    // 46663362655 and 46652230798), and on the pull requests that add site tests, #171 and #168.
    let slowest: Record<string, { main: number; pullRequests: number }> = {
      'browser (chromium)': { main: 128, pullRequests: 131 },
      'browser (firefox)': { main: 144, pullRequests: 145 },
      'browser (webkit)': { main: 145, pullRequests: 141 },
      'e2e (chromium)': { main: 514, pullRequests: 466 },
      'e2e (firefox)': { main: 836, pullRequests: 640 },
      'e2e (webkit)': { main: 664, pullRequests: 778 },
    }

    it('gives each browser job limits from its slowest passing lane on main, and every other job 20 minutes', () => {
      assert.deepEqual(Object.fromEntries(Object.keys(slowest).map((name) => [name, limits[name]])), {
        'browser (chromium)': { job: 29, install: 20, test: 4, deadline: 3 },
        'browser (firefox)': { job: 29, install: 20, test: 4, deadline: 3 },
        'browser (webkit)': { job: 30, install: 20, test: 5, deadline: 4 },
        'e2e (chromium)': { job: 37, install: 20, test: 12, deadline: 11 },
        'e2e (firefox)': { job: 44, install: 20, test: 19, deadline: 18 },
        'e2e (webkit)': { job: 40, install: 20, test: 15, deadline: 14 },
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

  it('runs the site tests first in each end-to-end project, then every end-to-end file', () => {
    assert.deepEqual(laneArgs(lane('e2e'), 'firefox'), [
      'run',
      'test:e2e',
      '--project',
      'firefox',
      'test/site.test.e2e.ts',
      'test/site-content.test.e2e.ts',
      'test/site-pages.test.e2e.ts',
      'test/site-ai-elements.test.e2e.ts',
      '**/*.test.e2e.{ts,tsx}',
    ])
    assert.deepEqual(laneArgs(lane('browser'), 'webkit'), ['run', 'test:browser', '--project', 'webkit'])
    assert.deepEqual(laneArgs(lane('lint'), 'webkit'), ['run', 'lint'])
  })

  it('starts only test files that exist and belong to their lane', () => {
    for (let { name, startFirst, tests } of lanes) {
      for (let file of startFirst?.files ?? []) {
        assert.ok(existsSync(new URL(`../${file}`, import.meta.url)), `${name}: ${file}`)
        assert.ok(tests?.pattern.test(file), `${name}: ${file}`)
      }
    }
  })
})
