import { stripVTControlCharacters } from 'node:util'

import { e2eSeconds } from './e2e-timings.ts'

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
  /** Time limits that differ from `defaultLimits`, by Playwright project. */
  projectLimits?: Record<string, TimeLimits>
  /**
   * How long the lane may run locally before check stops it and fails it, so a
   * test that never settles fails the lane. CI passes each project's own
   * `deadline` from `projectLimits` instead.
   */
  deadlineMinutes?: number
  /**
   * Splits the lane by whole test file into `count` CI jobs per Playwright
   * project. `seconds` holds each file's recent CI time by project, which
   * balances the shards and starts each shard's longest files first, so the
   * longest file doesn't start last and hold the lane past its deadline. A run
   * of the whole lane, as `bun run check e2e` does locally, passes every file
   * in that order and then `glob`, which names every test file of the lane.
   */
  shards?: { count: number; glob: string; seconds: Record<string, Record<string, number>> }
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

/** The limits of every CI job without its own. The steps get the job's limit, so the job's limit decides. */
export const defaultLimits: TimeLimits = { job: 20, install: 20, test: 20 }

/** A slow Ubuntu mirror once took 16 min 27 s to install WebKit's system libraries (#92). */
const browserInstallMinutes = 20
/** The share a slower runner may add to the slowest passing lane on main. */
const headroom = 1.25
/** Time for check to stop an overdue lane and report it before the step's limit: it waits 12 s at most. */
const cleanupMinutes = 1
/** Time for checkout, Node, Bun, the packages and the browser cache, and for checking and uploading the diagnostics. */
const setupMinutes = 5

/**
 * A browser lane's limits from its slowest passing lane step in seconds: check's
 * deadline first, with a quarter more and rounded up to whole minutes, then the
 * step's limit, which leaves check time to stop and report the lane, then the
 * job's, which leaves time for the install, the setup and the diagnostics.
 */
export function measuredLimits(slowestSeconds: number): TimeLimits {
  let deadline = Math.ceil((slowestSeconds * headroom) / 60)
  let test = deadline + cleanupMinutes
  return { job: setupMinutes + browserInstallMinutes + test, install: browserInstallMinutes, test, deadline }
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
    // The slowest passing lane steps in five main runs (#196).
    projectLimits: { chromium: measuredLimits(128), firefox: measuredLimits(144), webkit: measuredLimits(145) },
  },
  {
    name: 'e2e',
    script: 'test:e2e',
    checks: 'end-to-end tests against local servers',
    tests: { pattern: /\.test\.e2e\.tsx?$/, label: '*.test.e2e.{ts,tsx}' },
    perProject: true,
    // Estimates of the slowest shard steps, above those that passed on the pull request that splits
    // the lane, until passing runs measure them (#219).
    projectLimits: { chromium: measuredLimits(300), firefox: measuredLimits(400), webkit: measuredLimits(420) },
    deadlineMinutes: 15,
    shards: { count: 2, glob: '**/*.test.e2e.{ts,tsx}', seconds: e2eSeconds },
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
 * far, the first on a tie. A file without a time counts as the median of the
 * files that have one, and comes after them in name order. Each shard lists its
 * files longest first, then by name, so the runner starts the longest first.
 */
export function splitFiles(files: string[], count: number, seconds: Record<string, number>): string[][] {
  let typical = median(files.flatMap((file) => (file in seconds ? [seconds[file]!] : [])))
  let weight = (file: string) => seconds[file] ?? typical
  let byTime = (a: string, b: string) => weight(b) - weight(a) || (a < b ? -1 : a > b ? 1 : 0)
  let unique = [...new Set(files)].sort()
  let timed = unique.filter((file) => file in seconds).sort(byTime)
  let untimed = unique.filter((file) => !(file in seconds))

  let shards = Array.from({ length: count }, () => ({ files: [] as string[], seconds: 0 }))
  for (let file of [...timed, ...untimed]) {
    let lightest = shards.reduce((best, shard) => (shard.seconds < best.seconds ? shard : best))
    lightest.files.push(file)
    lightest.seconds += weight(file)
  }
  return shards.map((shard) => shard.files.sort(byTime))
}

/**
 * The test files a run of the lane passes its script. A shard gets only its own
 * files, longest first. A run of the whole lane gets every file longest first,
 * then the lane's glob, so it runs every test file even where the workspace's
 * list missed one. A lane without shards gets none, so its script finds them.
 */
export function laneFiles(lane: Lane, files: string[], options: { project?: string; shard?: Shard } = {}): string[] {
  if (!lane.shards) return []
  let seconds = fileSeconds(lane, lane.perProject ? options.project : undefined)
  let tests = testFiles(lane, files)
  if (options.shard) return splitFiles(tests, options.shard.count, seconds)[options.shard.index - 1] ?? []
  return [...splitFiles(tests, 1, seconds)[0]!, lane.shards.glob]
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

/** Lists the CI jobs for the built lanes. `nodes[0]` is the Node version a lane runs on by default. */
export function laneMatrix(plans: LanePlan[], options: { nodes: string[]; projects: string[] }): MatrixEntry[] {
  let [oldest] = options.nodes

  return plans
    .filter((plan) => plan.built)
    .flatMap(({ lane }): MatrixEntry[] => {
      if (lane.perProject) {
        return options.projects.flatMap((project) => {
          let job = {
            lane: lane.name,
            node: oldest,
            project,
            ...minutes(lane.projectLimits?.[project] ?? defaultLimits),
          }
          if (!lane.shards) return [{ ...job, name: `${lane.name} (${project})`, artifact: `${lane.name}-${project}` }]
          let { count } = lane.shards
          return Array.from({ length: count }, (_, i) => ({
            ...job,
            name: `${lane.name} (${project}, shard ${i + 1}/${count})`,
            shard: `${i + 1}/${count}`,
            artifact: `${lane.name}-${project}-shard-${i + 1}-of-${count}`,
          }))
        })
      }
      if (lane.perNode) {
        return options.nodes.map((node) => ({
          lane: lane.name,
          name: `${lane.name} (Node ${node})`,
          node,
          artifact: `${lane.name}-${node}`,
          ...minutes(defaultLimits),
        }))
      }
      return [
        {
          lane: lane.name,
          name: lane.name,
          node: oldest,
          artifact: `${lane.name}-${oldest}`,
          ...minutes(defaultLimits),
        },
      ]
    })
}
