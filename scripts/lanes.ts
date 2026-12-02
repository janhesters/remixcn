import { stripVTControlCharacters } from 'node:util'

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
   * Test files that start before the others, so the longest file doesn't start
   * last and hold the lane past its deadline. `glob` then names every test file
   * of the lane, so the others still run, each once.
   */
  startFirst?: { files: string[]; glob: string }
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
    // The slowest passing lane steps in five main runs (#196).
    projectLimits: { chromium: measuredLimits(514), firefox: measuredLimits(836), webkit: measuredLimits(664) },
    deadlineMinutes: 15,
    // The site's two files are the longest, up to 214 and 160 s in Firefox on main, and in
    // name order they start last, so the lane waits on them at its end (#198). The AI
    // Elements file loads 22 pages and runs its demos, about 70 s in Chromium.
    startFirst: {
      files: [
        'test/site.test.e2e.ts',
        'test/site-content.test.e2e.ts',
        'test/site-pages.test.e2e.ts',
        'test/site-ai-elements.test.e2e.ts',
      ],
      glob: '**/*.test.e2e.{ts,tsx}',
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

/** The arguments of `bun` that run a lane's script, in one Playwright project for a browser lane. */
export function laneArgs(lane: Lane, project?: string): string[] {
  let first = lane.startFirst ? [...lane.startFirst.files, lane.startFirst.glob] : []
  return ['run', lane.script, ...(lane.perProject && project ? ['--project', project] : []), ...first]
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
        return options.projects.map((project) => ({
          lane: lane.name,
          name: `${lane.name} (${project})`,
          node: oldest,
          project,
          ...minutes(lane.projectLimits?.[project] ?? defaultLimits),
        }))
      }
      if (lane.perNode) {
        return options.nodes.map((node) => ({
          lane: lane.name,
          name: `${lane.name} (Node ${node})`,
          node,
          ...minutes(defaultLimits),
        }))
      }
      return [{ lane: lane.name, name: lane.name, node: oldest, ...minutes(defaultLimits) }]
    })
}
