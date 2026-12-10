import { stripVTControlCharacters } from 'node:util'

import { e2eSeconds } from './e2e-timings.ts'
import { serverSeconds } from './server-timings.ts'

/** The Playwright projects CI runs every browser lane in. */
export const ciProjects = ['chromium', 'firefox', 'webkit']

/** The Node versions CI runs: the `engines` floor on pull requests and main, the newest LTS release in the nightly. */
export const ciNode = { default: '24.3.0', nightly: '26.13.0' }

/**
 * One independently runnable check. A lane is built once its package script
 * exists and, for a test lane, once at least one file matches its tests.
 */
export interface Lane {
  name: string
  script: string
  checks: string
  tests?: { pattern: RegExp; label: string }
  /** Runs once per Playwright project, and CI retries its failed tests once (see `retry.ts`). */
  perProject?: boolean
  /** The ticket that adds the lane's script. */
  addedBy?: string
  /**
   * Splits the lane by whole test file into as many CI jobs as `--shard <i>/<n>`
   * names. `seconds` holds each file's recent CI time by project, which
   * balances the shards and starts each shard's longest files first. A run of
   * the whole lane, as `bun run check e2e` does locally, passes every file in
   * that order and then `glob`, which names every test file of the lane.
   * `together` holds, by project, the files that share one setup in a shard,
   * such as the site build: a pattern's files go to one shard, or a
   * `SharedSetup`'s to as many shards as its `parts`, each with its own run of
   * the setup, and start first there, so they wait for that setup side by side
   * instead of beside other files' load (#366, #496). A lane that runs in no
   * Playwright project, such as the server tests, keeps both under
   * `serverProject` (#1079).
   */
  shards?: {
    glob: string
    seconds: Record<string, Record<string, number>>
    together?: Record<string, (RegExp | SharedSetup)[]>
  }
}

/** Files that share one setup in a shard, such as the run's site build. */
export interface SharedSetup {
  files: RegExp
  /** How many shards may run the setup, each for its own share of the files: one unless given. */
  parts?: number
  /** What each run of the setup costs its shard, in the seconds the files' times count. */
  setupSeconds?: number
}

/** One of a lane's CI jobs: the `index`th of `count`, from 1. */
export interface Shard {
  index: number
  count: number
}

/**
 * The end-to-end files that share the run's static site build through
 * `useSiteBuild()` in `test/site.ts`. In WebKit, one of them built it beside
 * three other files' load and ran past its three-minute setup (#366), so
 * WebKit starts them together, first in their shard.
 */
export const siteBuildFiles = /^test\/site(-[a-z]+)*\.test\.e2e\.ts$/

/**
 * WebKit's site files: in the Playwright image they take about half of
 * WebKit's file seconds, so a shard of them alone would set WebKit's slowest
 * job (#496, #543). They split between four of its five shards, each with a
 * build of its own and other files beside them, and the fifth shard runs
 * files that need no build: packed into fewer shards, they slow each other
 * down (#1072), and four shares keep each near a half of its shard (#1080).
 * Each build counts as the 15.2-second median build the image's WebKit
 * shards report as `[site-setup]` in the runs `e2e-timings.ts` names for
 * WebKit, on each of the runner's four workers, since every worker waits for
 * it. That median also counts the builds an isolated retry of a site file
 * makes for itself (#1077).
 */
export const webkitSiteBuild: SharedSetup = { files: siteBuildFiles, parts: 4, setupSeconds: 61 }

/** Where a lane that runs in no Playwright project keeps its shards' times and shared setups. */
export const serverProject = 'server'

/**
 * The server files that share the run's site build through `siteBuild()` in
 * `test/site-run.ts`: the site build's own tests and the Pages artifact's. They
 * run in one shard, so CI's server shards build the site once, as the whole
 * lane does (#1079).
 */
export const serverSiteBuildFiles = /^(apps\/docs\/build|test\/pages-registry)\.test\.ts$/

export const lanes: Lane[] = [
  { name: 'format', script: 'check:format', checks: 'Prettier formatting' },
  { name: 'lint', script: 'lint', checks: 'oxlint correctness rules' },
  { name: 'typecheck', script: 'typecheck', checks: 'TypeScript over the workspace and the consumer fixture' },
  {
    name: 'test',
    script: 'test',
    checks: 'server tests',
    tests: { pattern: /\.test\.tsx?$/, label: '*.test.{ts,tsx}' },
    shards: {
      glob: '**/*.test.{ts,tsx}',
      seconds: { [serverProject]: serverSeconds },
      together: { [serverProject]: [serverSiteBuildFiles] },
    },
  },
  {
    name: 'browser',
    script: 'test:browser',
    checks: 'browser component tests',
    tests: { pattern: /\.test\.browser\.tsx?$/, label: '*.test.browser.{ts,tsx}' },
    perProject: true,
  },
  {
    name: 'e2e',
    script: 'test:e2e',
    checks: 'end-to-end tests against local servers',
    tests: { pattern: /\.test\.e2e\.tsx?$/, label: '*.test.e2e.{ts,tsx}' },
    perProject: true,
    shards: {
      glob: '**/*.test.e2e.{ts,tsx}',
      seconds: e2eSeconds,
      together: { webkit: [webkitSiteBuild] },
    },
  },
  { name: 'components', script: 'check:components', checks: 'the catalog and browser-reachable imports' },
  { name: 'secrets', script: 'check:secrets', checks: 'no credentials in the repository' },
  { name: 'build', script: 'check:build', checks: 'the remixcn executable and package contracts' },
  { name: 'registry', script: 'build:registry', checks: 'the shadcn-compatible registry build', addedBy: '#4' },
  { name: 'site', script: 'build:site', checks: 'the static site build', addedBy: '#34' },
]

export interface LanePlan {
  lane: Lane
  built: boolean
  reason?: string
}

/** The arguments of `bun` that run a lane's script, in one Playwright project for a browser lane, on the given test files. */
export function laneArgs(lane: Lane, options: { project?: string; files?: string[] } = {}): string[] {
  let project = lane.perProject ? options.project : undefined
  return ['run', lane.script, ...(project ? ['--project', project] : []), ...(options.files ?? [])]
}

/** Reads a shard such as `1/2`: safe whole numbers, with the index from 1 to the count. */
export function parseShard(value: string): Shard | undefined {
  let match = /^([1-9]\d*)\/([1-9]\d*)$/.exec(value)
  if (!match) return undefined
  let [index, count] = [Number(match[1]), Number(match[2])]
  return Number.isSafeInteger(count) && index <= count ? { index, count } : undefined
}

/** The lane's test files among the workspace's files, in name order. */
export function testFiles(lane: Lane, files: string[]): string[] {
  let { tests } = lane
  return tests ? files.filter((file) => tests.pattern.test(file)).sort() : []
}

/** The seconds each file took in the project, or in every project the most any took. */
export function fileSeconds(lane: Lane, project?: string): Record<string, number> {
  let byProject = lane.shards?.seconds ?? {}
  if (project !== undefined) return byProject[project] ?? {}
  let most: Record<string, number> = {}
  for (let times of Object.values(byProject)) {
    for (let [file, seconds] of Object.entries(times)) most[file] = Math.max(most[file] ?? 0, seconds)
  }
  return most
}

function median(values: number[]) {
  if (values.length === 0) return 1
  let sorted = [...values].sort((a, b) => a - b)
  let middle = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 1 ? sorted[middle]! : (sorted[middle - 1]! + sorted[middle]!) / 2
}

/** The time a planned file without a time counts as, and the files it comes from. */
export interface Fallback {
  /** The median of the sample's times, or one second for an empty sample. */
  seconds: number
  /** The planned files with a time, in name order: the sample the median takes. */
  sample: string[]
  /** The planned files without a time, in name order, which each count as `seconds`. */
  unmeasured: string[]
  /** The timed files that aren't planned, in name order, which neither the sample nor a shard counts. */
  unused: string[]
}

/** A planned shard: its files in run order and the seconds they're expected to take. */
export interface ShardLoad {
  files: string[]
  /** The setup runs it starts with, by their `setupSeconds`. */
  setupSeconds: number
  /** Its files' measured times. */
  measuredSeconds: number
  /** Its files without a time, in run order. */
  unmeasured: string[]
  /** The fallback for each of `unmeasured`: a projection, not a measure. */
  estimatedSeconds: number
  /** All three together: the load the planner balances. */
  seconds: number
}

export interface ShardPlan {
  fallback: Fallback
  shards: ShardLoad[]
}

/** The time a file without one counts as: the median of the given files' times. */
export function fallbackSeconds(files: string[], seconds: Record<string, number>): Fallback {
  let unique = [...new Set(files)].sort()
  let sample = unique.filter((file) => file in seconds)
  return {
    seconds: median(sample.map((file) => seconds[file]!)),
    sample,
    unmeasured: unique.filter((file) => !(file in seconds)),
    unused: Object.keys(seconds)
      .filter((file) => !unique.includes(file))
      .sort(),
  }
}

interface Load {
  setupSeconds: number
  measuredSeconds: number
  unmeasured: string[]
  estimatedSeconds: number
  seconds: number
}

const noLoad: Load = { setupSeconds: 0, measuredSeconds: 0, unmeasured: [], estimatedSeconds: 0, seconds: 0 }

function addLoad(a: Load, b: Load): Load {
  return {
    setupSeconds: a.setupSeconds + b.setupSeconds,
    measuredSeconds: a.measuredSeconds + b.measuredSeconds,
    unmeasured: [...a.unmeasured, ...b.unmeasured],
    estimatedSeconds: a.estimatedSeconds + b.estimatedSeconds,
    seconds: a.seconds + b.seconds,
  }
}

/**
 * Plans `count` shards by whole file, the same way for the same files, and
 * gives each its load. The longest file goes first, each to the shard with the
 * least time so far, the first on a tie. The files of each `together` entry, in
 * the first entry that names them, split into its `parts` shares, one unless
 * given and at most `count`, the same way, each share starting at its
 * `setupSeconds`. Each share counts as one file of its total time, goes to a
 * shard that holds no other share of its entry, and starts that shard, longest
 * first. A file without a time counts as the fallback, the median of the files
 * that have one, and comes after them in name order. Each shard lists its other
 * files longest first, then by name, so the runner starts the longest first.
 * A shard's load keeps its setup, measured and estimated seconds apart.
 */
export function planShards(
  files: string[],
  count: number,
  seconds: Record<string, number>,
  together: (RegExp | SharedSetup)[] = [],
): ShardPlan {
  let fallback = fallbackSeconds(files, seconds)
  let weight = (file: string) => seconds[file] ?? fallback.seconds
  let fileLoad = (file: string): Load =>
    file in seconds
      ? { ...noLoad, measuredSeconds: seconds[file]!, seconds: seconds[file]! }
      : { ...noLoad, unmeasured: [file], estimatedSeconds: fallback.seconds, seconds: fallback.seconds }
  let byTime = (a: string, b: string) => weight(b) - weight(a) || (a < b ? -1 : a > b ? 1 : 0)
  let unique = [...new Set(files)].sort()
  let lightest = <T extends { load: Load }>(each: T[]) =>
    each.reduce((best, item) => (item.load.seconds < best.load.seconds ? item : best))

  let grouped = new Set<string>()
  let shares = together.flatMap((entry, setup) => {
    let { files: pattern, parts = 1, setupSeconds = 0 } = entry instanceof RegExp ? { files: entry } : entry
    let group = unique.filter((file) => !grouped.has(file) && pattern.test(file)).sort(byTime)
    let split = Array.from({ length: Math.max(1, Math.min(parts, count)) }, () => ({
      setup,
      files: [] as string[],
      load: { ...noLoad, setupSeconds, seconds: setupSeconds },
    }))
    for (let file of group) {
      grouped.add(file)
      let share = lightest(split)
      share.files.push(file)
      share.load = addLoad(share.load, fileLoad(file))
    }
    return split.filter((share) => share.files.length > 0)
  })
  let alone = unique.filter((file) => !grouped.has(file))
  let unit = (file: string) => ({ setup: undefined, files: [file], load: fileLoad(file) })
  let timed = [...shares, ...alone.filter((file) => file in seconds).map(unit)].sort(
    (a, b) => b.load.seconds - a.load.seconds || byTime(a.files[0]!, b.files[0]!),
  )
  let untimed = alone.filter((file) => !(file in seconds)).map(unit)

  let shards = Array.from({ length: count }, () => ({
    lead: [] as string[],
    files: [] as string[],
    setups: new Set<number>(),
    load: noLoad,
  }))
  for (let { setup, files: placed, load } of [...timed, ...untimed]) {
    let shard = lightest(setup === undefined ? shards : shards.filter((each) => !each.setups.has(setup)))
    if (setup === undefined) shard.files.push(...placed)
    else {
      shard.lead.push(...placed)
      shard.setups.add(setup)
    }
    shard.load = addLoad(shard.load, load)
  }
  return {
    fallback,
    shards: shards.map(({ lead, files: rest, load }) => {
      let ordered = [...lead, ...rest.sort(byTime)]
      return {
        files: ordered,
        setupSeconds: load.setupSeconds,
        measuredSeconds: load.measuredSeconds,
        unmeasured: ordered.filter((file) => load.unmeasured.includes(file)),
        estimatedSeconds: load.estimatedSeconds,
        seconds: load.seconds,
      }
    }),
  }
}

/** The files of each shard `planShards()` plans, in run order. */
export function splitFiles(
  files: string[],
  count: number,
  seconds: Record<string, number>,
  together: (RegExp | SharedSetup)[] = [],
): string[][] {
  return planShards(files, count, seconds, together).shards.map((shard) => shard.files)
}

/** The plan of a sharded lane's test files in `count` shards, by the project's times and shared setups. */
export function laneShardPlan(lane: Lane, files: string[], options: { project?: string; count: number }): ShardPlan {
  let project = lane.perProject ? options.project : serverProject
  let together = project === undefined ? [] : (lane.shards?.together?.[project] ?? [])
  return planShards(testFiles(lane, files), options.count, fileSeconds(lane, project), together)
}

/**
 * The test files a run of the lane passes its script. A shard gets only its own
 * files: its project's files that share a setup first, then longest first. A
 * count above the lane's number of files leaves some shard without one, so
 * every shard of it gets none, before anything plans that many shards. A
 * run of the whole lane gets every file in that order, then the lane's glob, so
 * it runs every test file even where the workspace's list missed one. A lane without shards gets none, so its script finds them.
 */
export function laneFiles(lane: Lane, files: string[], options: { project?: string; shard?: Shard } = {}): string[] {
  if (!lane.shards) return []
  let { project, shard } = options
  if (shard && shard.count > testFiles(lane, files).length) return []
  if (shard) return laneShardPlan(lane, files, { project, count: shard.count }).shards[shard.index - 1]?.files ?? []
  return [...laneShardPlan(lane, files, { project, count: 1 }).shards[0]!.files, lane.shards.glob]
}

/** Decides which lanes are built from the root package scripts and the workspace's files. */
export function planLanes(workspace: { scripts: Record<string, string>; files: string[] }): LanePlan[] {
  return lanes.map((lane) => {
    if (!(lane.script in workspace.scripts)) {
      let addedBy = lane.addedBy ? ` (${lane.addedBy} adds it)` : ''
      return { lane, built: false, reason: `no "${lane.script}" script yet${addedBy}` }
    }

    let { tests } = lane
    if (tests && !workspace.files.some((file) => tests.pattern.test(file))) {
      return { lane, built: false, reason: `no ${tests.label} files yet` }
    }

    return { lane, built: true }
  })
}

/**
 * Adds up the passing tests in `remix test` output, from its spec (`ℹ pass 3`)
 * or TAP (`# pass 3`) summaries. Returns undefined when there is no summary.
 */
export function readPassCount(output: string): number | undefined {
  let counts = [...stripVTControlCharacters(output).matchAll(/^[ℹ#] pass (\d+)$/gm)].map((match) => Number(match[1]))
  return counts.length > 0 ? counts.reduce((sum, count) => sum + count, 0) : undefined
}
