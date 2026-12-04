import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { readCiChecks } from './contracts.ts'
import {
  laneArgs,
  laneFiles,
  lanes,
  parseShard,
  planLanes,
  readPassCount,
  siteBuildFiles,
  splitFiles,
  testFiles,
  webkitSiteBuild,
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
  let { tests } = readCiChecks(readFileSync(join(root, '.github/workflows/ci.yml'), 'utf8'))
  /** The shard counts CI runs in each project, on pull requests or main, from its `--shard` arguments. */
  let counts = (project: string) => [
    ...new Set(
      [...tests.pullRequest, ...tests.main]
        .filter((check) => check.includes(`--project ${project} `) && check.includes('--shard '))
        .map((check) => parseShard(/--shard (\S+)/.exec(check)![1]!)!.count),
    ),
  ]
  let shardsOf = (files: string[], project: string, count = counts(project)[0]!) =>
    Array.from({ length: count }, (_, i) => laneFiles(e2e, files, { project, shard: { index: i + 1, count } }))
  let longest = (project: string, count: number) =>
    Object.entries(e2e.shards!.seconds[project]!)
      .sort(([a, x], [b, y]) => y - x || (a < b ? -1 : 1))
      .slice(0, count)
      .map(([file]) => file)

  it('runs three shards in Chromium on pull requests, and two in each engine on main', () => {
    assert.deepEqual(projects.map(counts), [[3, 2], [2], [2]])
  })

  it("cover the workspace's end-to-end files once in each project, without fixtures, and no shard is empty", () => {
    assert.ok(suite.length > 2)
    assert.ok(suite.every((file) => !file.startsWith('test/fixtures/')))
    for (let project of projects) {
      for (let count of counts(project)) {
        let shards = shardsOf(workspace, project, count)
        for (let shard of shards) assert.ok(shard.length > 0, `${project} ${count}`)
        assert.deepEqual(shards.flat().sort(), suite, `${project} ${count}`)
      }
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
      for (let count of counts(project)) {
        let firsts = shardsOf(workspace, project, count).map((shard) => shard[0])
        assert.deepEqual(firsts.sort(), longest(project, count).sort(), project)
      }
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
