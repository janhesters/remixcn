import { stripVTControlCharacters } from 'node:util'

import { e2eSeconds } from './e2e-timings.ts'
import { laneSteps } from './lane-timings.ts'
import type { StepSamples } from './lane-timings.ts'

/** The Playwright projects CI runs every browser lane in. A plan without one of them fails. */
export const ciProjects = ['chromium', 'firefox', 'webkit']

/** The Node versions CI runs: the `engines` floor and the newest LTS release. */
export const supportedNode = { oldest: '24.3.0', newest: '26.13.0' }

/**
 * One independently runnable check. A lane is built once its package script
 * exists and, for a test lane, once at least one file matches its tests.
 */
export interface Lane {
  name: string
  script: string
  checks: string
  tests?: { pattern: RegExp; label: string }
  /** Runs once per Playwright project. */
  perProject?: boolean
  /** Runs on every supported Node version, because it runs the code under test. */
  perNode?: boolean
  /** The ticket that adds the lane's script. */
  addedBy?: string
  /**
   * How long the lane may run locally before check stops it and fails it, so a
   * test that never settles fails the lane. CI passes each job's own deadline
   * from its measured steps instead (see `jobLimits`).
   */
  deadlineMinutes?: number
  /**
   * Splits the lane by whole test file into CI jobs: `counts` holds how many in
   * each Playwright project, and `estimateHeadroom` the headroom percent a
   * project's shard jobs get while fewer than `fullSample` passing steps measure
   * them, instead of the usual 40. `seconds` holds each file's recent CI time by project, which
   * balances the shards and starts each shard's longest files first, so the
   * longest file doesn't start last and hold the lane past its deadline. A run
   * of the whole lane, as `bun run check e2e` does locally, passes every file
   * in that order and then `glob`, which names every test file of the lane.
   * `together` holds, by project, the files that share one setup in a shard,
   * such as the site build: a pattern's files go to one shard, or a
   * `SharedSetup`'s to as many shards as its `parts`, each with its own run of
   * the setup, and start first there, so they wait for that setup side by side
   * instead of beside other files' load (#366, #496). `ciDeadlineMinutes`, where
   * given, replaces every shard job's measured deadline in CI.
   */
  shards?: {
    counts: Record<string, number>
    ciDeadlineMinutes?: number
    estimateHeadroom?: Record<string, number>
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
 * A CI job's limits in minutes: the whole job, the browser install step, the
 * lane's own step, and, for a browser lane, check's deadline for the lane.
 */
export interface TimeLimits {
  job: number
  install: number
  test: number
  deadline?: number
}

/** The limits of a CI job without measured steps, such as a new lane's. The steps get the job's limit, so the job's limit decides. */
export const defaultLimits: TimeLimits = { job: 20, install: 20, test: 20 }

/** A slow Ubuntu mirror once took 16 min 27 s to install WebKit's system libraries (#92). */
const browserInstallMinutes = 20
/** A lane may take 40% longer than its measured 95th percentile before check stops it (#259). */
export const headroomPercent = 40
/** Time for check to stop an overdue lane and report it before the step's limit: it waits 7 s at most. */
const cleanupMinutes = 1
/** Time for checkout, Node, Bun, the packages and the browser cache, and for checking and uploading the diagnostics. */
const setupMinutes = 5
/** Below this many steps, the nearest-rank 95th percentile is the slowest step, so it only estimates the lane. */
export const fullSample = 20

/** The nearest-rank 95th percentile of whole seconds: the smallest of them that at least 95% of them don't pass. */
export function nearestRankP95(seconds: number[]): number {
  if (seconds.length === 0) throw new Error('The 95th percentile needs at least one step')
  let sorted = [...seconds].sort((a, b) => a - b)
  return sorted[Math.ceil((sorted.length * 95) / 100) - 1]!
}

/**
 * A CI job's limits from the 95th percentile of its passing lane steps in whole
 * seconds: check's deadline first, with `headroom` percent more, 40 unless the
 * job's lane gives it more while its sample is small, rounded up to the whole minutes
 * `--deadline-minutes` and Actions take, then the step's limit a minute later,
 * so check can stop and report the lane first, then the job's, which adds the
 * setup and the diagnostics, and for a browser job the browser's install.
 */
export function measuredLimits(p95Seconds: number, { browser = false, headroom = headroomPercent } = {}): TimeLimits {
  return deadlineLimits(Math.ceil((p95Seconds * (100 + headroom)) / (100 * 60)), { browser })
}

/** A CI job's limits from check's deadline in whole minutes: the step's a minute later, then the job's, as `measuredLimits` gives them. */
export function deadlineLimits(deadline: number, { browser = false } = {}): TimeLimits {
  let test = deadline + cleanupMinutes
  let install = browser ? browserInstallMinutes : 0
  return { job: setupMinutes + install + test, install: browserInstallMinutes, test, deadline }
}

/** What a CI job's limits come from: the number of passing steps, their 95th percentile in seconds, and why it's only an estimate, if it is. */
export interface StepMeasure {
  samples: number
  p95: number
  estimate?: string
}

/** Measures a job's passing steps. A sample under `fullSample` steps, or one its samples call an estimate, gives an estimate. */
export function measureSteps({ seconds, estimate }: StepSamples): StepMeasure {
  let small = seconds.length < fullSample ? `${seconds.length} steps, so the 95th percentile is the slowest` : undefined
  let reasons = [estimate, small].filter((reason) => reason !== undefined)
  let measure = { samples: seconds.length, p95: nearestRankP95(seconds) }
  return reasons.length > 0 ? { ...measure, estimate: reasons.join('; ') } : measure
}

/**
 * A CI job's limits, by its name in the matrix, from its own measured steps, or
 * `defaultLimits` without them. A job with fewer than `fullSample` steps gets
 * `estimateHeadroom` percent, where given, and every other job 40.
 */
export function jobLimits(
  name: string,
  {
    browser = false,
    steps = laneSteps,
    estimateHeadroom,
  }: { browser?: boolean; steps?: Record<string, StepSamples>; estimateHeadroom?: number } = {},
): TimeLimits {
  let samples = steps[name]
  if (!samples) return defaultLimits
  let small = samples.seconds.length < fullSample
  let headroom = small && estimateHeadroom !== undefined ? estimateHeadroom : headroomPercent
  return measuredLimits(measureSteps(samples).p95, { browser, headroom })
}

/**
 * The end-to-end files that share the run's static site build through
 * `useSiteBuild()` in `test/site.ts`. In WebKit, one of them built it beside
 * three other files' load and ran past its three-minute setup (#366), so
 * WebKit starts them together, first in their shard.
 */
export const siteBuildFiles = /^test\/site(-[a-z]+)*\.test\.e2e\.ts$/

/**
 * WebKit's site files: together they took 1209 of WebKit's 3207 file
 * seconds, more than a third, so their one shard set WebKit's slowest job
 * (#496). They run in two shards, each with a build of its own: the median
 * build of 18.9 seconds, as `[site-setup]` reports it, on each of the runner's
 * four workers, since every worker waits for it.
 */
export const webkitSiteBuild: SharedSetup = { files: siteBuildFiles, parts: 2, setupSeconds: 76 }

/** How many CI jobs a lane with shards runs in the project: its count there, or one. */
export function shardCount(lane: Lane, project: string): number {
  return lane.shards?.counts[project] ?? 1
}

export const lanes: Lane[] = [
  { name: 'format', script: 'check:format', checks: 'Prettier formatting' },
  { name: 'lint', script: 'lint', checks: 'oxlint correctness rules' },
  { name: 'typecheck', script: 'typecheck', checks: 'TypeScript over the workspace and the consumer fixture' },
  {
    name: 'test',
    script: 'test',
    checks: 'server tests',
    tests: { pattern: /\.test\.tsx?$/, label: '*.test.{ts,tsx}' },
    perNode: true,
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
    deadlineMinutes: 15,
    shards: {
      counts: { chromium: 2, firefox: 3, webkit: 3 },
      // Until #545 replaces the workflow: Chromium 2/2 stopped at its 8-minute deadline on main, Firefox 2/3 at 9 on #519 (#553).
      ciDeadlineMinutes: 14,
      estimateHeadroom: { firefox: 50, webkit: 50 },
      glob: '**/*.test.e2e.{ts,tsx}',
      seconds: e2eSeconds,
      together: { webkit: [webkitSiteBuild] },
    },
  },
  { name: 'components', script: 'check:components', checks: 'the catalog and browser-reachable imports' },
  { name: 'secrets', script: 'check:secrets', checks: 'no credentials in the repository' },
  { name: 'build', script: 'check:build', checks: 'the remixcn executable and package contracts', perNode: true },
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

/** Reads a shard such as `1/2`: whole numbers, with the index from 1 to the count. */
export function parseShard(value: string): Shard | undefined {
  let match = /^([1-9]\d*)\/([1-9]\d*)$/.exec(value)
  if (!match) return undefined
  let [index, count] = [Number(match[1]), Number(match[2])]
  return index <= count ? { index, count } : undefined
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

/**
 * Splits files into `count` shards by whole file, the same way for the same
 * files. The longest file goes first, each to the shard with the least time so
 * far, the first on a tie. The files of each `together` entry, in the first
 * entry that names them, split into its `parts` shares, one unless given and
 * at most `count`, the same way, each share starting at its `setupSeconds`.
 * Each share counts as one file of its total time, goes to a shard that holds
 * no other share of its entry, and starts that shard, longest first. A file
 * without a time counts as the median of the files that have one, and comes
 * after them in name order. Each shard lists its other files longest first,
 * then by name, so the runner starts the longest first.
 */
export function splitFiles(
  files: string[],
  count: number,
  seconds: Record<string, number>,
  together: (RegExp | SharedSetup)[] = [],
): string[][] {
  let typical = median(files.flatMap((file) => (file in seconds ? [seconds[file]!] : [])))
  let weight = (file: string) => seconds[file] ?? typical
  let byTime = (a: string, b: string) => weight(b) - weight(a) || (a < b ? -1 : a > b ? 1 : 0)
  let unique = [...new Set(files)].sort()
  let lightest = <T extends { seconds: number }>(each: T[]) =>
    each.reduce((best, item) => (item.seconds < best.seconds ? item : best))

  let grouped = new Set<string>()
  let shares = together.flatMap((entry, setup) => {
    let { files: pattern, parts = 1, setupSeconds = 0 } = entry instanceof RegExp ? { files: entry } : entry
    let group = unique.filter((file) => !grouped.has(file) && pattern.test(file)).sort(byTime)
    let split = Array.from({ length: Math.max(1, Math.min(parts, count)) }, () => ({
      setup,
      files: [] as string[],
      seconds: setupSeconds,
    }))
    for (let file of group) {
      grouped.add(file)
      let share = lightest(split)
      share.files.push(file)
      share.seconds += weight(file)
    }
    return split.filter((share) => share.files.length > 0)
  })
  let alone = unique.filter((file) => !grouped.has(file))
  let unit = (file: string) => ({ setup: undefined, files: [file], seconds: weight(file) })
  let timed = [...shares, ...alone.filter((file) => file in seconds).map(unit)].sort(
    (a, b) => b.seconds - a.seconds || byTime(a.files[0]!, b.files[0]!),
  )
  let untimed = alone.filter((file) => !(file in seconds)).map(unit)

  let shards = Array.from({ length: count }, () => ({
    lead: [] as string[],
    files: [] as string[],
    setups: new Set<number>(),
    seconds: 0,
  }))
  for (let { setup, files: placed, seconds: time } of [...timed, ...untimed]) {
    let shard = lightest(setup === undefined ? shards : shards.filter((each) => !each.setups.has(setup)))
    if (setup === undefined) shard.files.push(...placed)
    else {
      shard.lead.push(...placed)
      shard.setups.add(setup)
    }
    shard.seconds += time
  }
  return shards.map((shard) => [...shard.lead, ...shard.files.sort(byTime)])
}

/**
 * The test files a run of the lane passes its script. A shard gets only its own
 * files: its project's files that share a setup first, then longest first. A
 * run of the whole lane gets every file in that order, then the lane's glob, so
 * it runs every test file even where the workspace's list missed one. A lane without shards gets none, so its script finds them.
 */
export function laneFiles(lane: Lane, files: string[], options: { project?: string; shard?: Shard } = {}): string[] {
  if (!lane.shards) return []
  let project = lane.perProject ? options.project : undefined
  let seconds = fileSeconds(lane, project)
  let together = project === undefined ? [] : (lane.shards.together?.[project] ?? [])
  let tests = testFiles(lane, files)
  if (options.shard) return splitFiles(tests, options.shard.count, seconds, together)[options.shard.index - 1] ?? []
  return [...splitFiles(tests, 1, seconds, together)[0]!, lane.shards.glob]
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

export interface MatrixEntry {
  lane: string
  name: string
  node: string
  project?: string
  /** The shard of a split lane, such as `1/2`, which check takes as `--shard`. */
  shard?: string
  /** What names the job's diagnostics, unique among the jobs. */
  artifact: string
  jobMinutes: number
  installMinutes: number
  testMinutes: number
  deadlineMinutes?: number
}

function minutes({ job, install, test, deadline }: TimeLimits) {
  let limits = { jobMinutes: job, installMinutes: install, testMinutes: test }
  return deadline === undefined ? limits : { ...limits, deadlineMinutes: deadline }
}

/** Lists the CI jobs for the built lanes, each with limits from its own steps in `steps`. `nodes[0]` is the Node version a lane runs on by default. */
export function laneMatrix(
  plans: LanePlan[],
  options: { nodes: string[]; projects: string[]; steps?: Record<string, StepSamples> },
): MatrixEntry[] {
  let [oldest] = options.nodes
  let limits = (name: string, browser = false, estimateHeadroom?: number) =>
    minutes(jobLimits(name, { browser, steps: options.steps, estimateHeadroom }))

  return plans
    .filter((plan) => plan.built)
    .flatMap(({ lane }): MatrixEntry[] => {
      if (lane.perProject) {
        return options.projects.flatMap((project) => {
          let job = { lane: lane.name, node: oldest, project }
          if (!lane.shards) {
            let name = `${lane.name} (${project})`
            return [{ ...job, name, artifact: `${lane.name}-${project}`, ...limits(name, true) }]
          }
          let count = shardCount(lane, project)
          let estimateHeadroom = lane.shards.estimateHeadroom?.[project]
          let fixed = lane.shards.ciDeadlineMinutes
          return Array.from({ length: count }, (_, i) => {
            let name = `${lane.name} (${project}, shard ${i + 1}/${count})`
            return {
              ...job,
              name,
              shard: `${i + 1}/${count}`,
              artifact: `${lane.name}-${project}-shard-${i + 1}-of-${count}`,
              ...(fixed === undefined
                ? limits(name, true, estimateHeadroom)
                : minutes(deadlineLimits(fixed, { browser: true }))),
            }
          })
        })
      }
      if (lane.perNode) {
        return options.nodes.map((node) => {
          let name = `${lane.name} (Node ${node})`
          return { lane: lane.name, name, node, artifact: `${lane.name}-${node}`, ...limits(name) }
        })
      }
      return [
        { lane: lane.name, name: lane.name, node: oldest, artifact: `${lane.name}-${oldest}`, ...limits(lane.name) },
      ]
    })
}
