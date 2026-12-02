// Runs RemixCN's check lanes, or plans them for CI. Run it from the workspace root.
// Usage: node scripts/check.ts [lane ...] [--project <name>] [--diagnostics <dir>] [--deadline-minutes <n>]
//        node scripts/check.ts --plan
import { spawn } from 'node:child_process'
import type { ChildProcess } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { constants } from 'node:os'
import { join, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'

import { laneArgs, laneMatrix, lanes, planLanes, readPassCount, supportedNode } from './lanes.ts'
import type { Lane, LanePlan } from './lanes.ts'
import { waitForExit } from './processes.ts'
import { listWorkspaceFiles } from './workspace.ts'

const root = process.cwd()
/** What a lane's wait ends with once its deadline passed. */
const overrun = Symbol('overrun')
const marker = 'REMIXCN_CHECK_LANE'
/** How long a lane's output may stay open after the lane exited and its leftovers were stopped. */
const outputGraceMs = 2_000
/** How long a stopped leftover may take to exit. SIGKILL only asks the system to end it. */
const stopGraceMs = 5_000
/** On POSIX systems, each lane runs in a process group of its own, so check can stop all of it without a process list. */
const ownGroup = process.platform !== 'win32'

let { values: options, positionals: requested } = parseArgs({
  allowPositionals: true,
  options: {
    plan: { type: 'boolean' },
    project: { type: 'string' },
    diagnostics: { type: 'string' },
    'deadline-minutes': { type: 'string' },
  },
})

/** The deadline CI gives each lane it runs, from the project's limits in the matrix, which replaces the lane's own. */
let deadlineMinutes = options['deadline-minutes'] === undefined ? undefined : Number(options['deadline-minutes'])

let { scripts = {} } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as {
  scripts?: Record<string, string>
}
let plans = planLanes({ scripts, files: listWorkspaceFiles(root) })

/** The Playwright projects the browser lanes run in, from the workspace's config, or remix test's default. */
async function readProjects(): Promise<string[]> {
  let config = join(root, 'playwright.config.ts')
  let { default: settings } = existsSync(config)
    ? ((await import(pathToFileURL(config).href)) as { default: { projects?: Array<{ name: string }> } })
    : { default: {} }
  let names = settings.projects?.map((project) => project.name) ?? []
  return names.length > 0 ? names : ['chromium']
}

function notBuilt(plan: LanePlan) {
  return `not built yet, ${plan.reason}`
}

async function writePlan() {
  let matrix = laneMatrix(plans, {
    nodes: [supportedNode.oldest, supportedNode.newest],
    projects: await readProjects(),
  })

  for (let plan of plans) {
    process.stdout.write(
      `  ${plan.built ? '●' : '○'} ${plan.lane.name}: ${plan.built ? plan.lane.checks : notBuilt(plan)}\n`,
    )
  }

  if (process.env.GITHUB_ACTIONS === 'true') {
    for (let plan of plans.filter((plan) => !plan.built)) {
      process.stdout.write(`::notice title=Lane ${plan.lane.name} is not built yet::${plan.reason}\n`)
    }
  }

  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `matrix=${JSON.stringify(matrix)}\n`)

  if (process.env.GITHUB_STEP_SUMMARY) {
    let rows = plans.map(
      (plan) => `| ${plan.lane.name} | ${plan.lane.checks} | ${plan.built ? 'runs' : notBuilt(plan)} |`,
    )
    let table = ['## Check lanes', '', '| Lane | Checks | Status |', '| --- | --- | --- |', ...rows, '']
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${table.join('\n')}\n`)
  }
}

/** Lists the processes that inherited a lane's marker, so they outlived it. Linux only. */
function findMarkedProcesses(value: string): Array<{ pid: number; command: string }> {
  if (!existsSync('/proc')) return []

  return readdirSync('/proc')
    .filter((name) => /^\d+$/.test(name))
    .flatMap((pid) => {
      try {
        if (!readFileSync(`/proc/${pid}/environ`, 'utf8').split('\0').includes(`${marker}=${value}`)) return []
        return [
          { pid: Number(pid), command: readFileSync(`/proc/${pid}/cmdline`, 'utf8').replaceAll('\0', ' ').trim() },
        ]
      } catch {
        return []
      }
    })
}

/** Waits briefly for a lane's processes to exit, then stops the rest and describes them. */
async function stopLeftovers(value: string): Promise<string | undefined> {
  let leftovers = findMarkedProcesses(value)
  for (let attempt = 0; leftovers.length > 0 && attempt < 20; attempt++) {
    await delay(100)
    leftovers = findMarkedProcesses(value)
  }
  if (leftovers.length === 0) return undefined
  let { count, list, survivors } = await stopProcesses(leftovers)
  if (survivors.length > 0)
    return `left ${count} running, and ${survivors.join(', ')} still runs after SIGKILL: ${list}`
  return `left ${count} running, now stopped: ${list}`
}

/** Stops the processes with SIGKILL, and lists them and the ones still running once that had time to work. */
async function stopProcesses(leftovers: Array<{ pid: number; command: string }>) {
  for (let { pid } of leftovers) {
    try {
      process.kill(pid, 'SIGKILL')
    } catch {
      // It exited on its own in the meantime.
    }
  }
  // Report a process as stopped only once it has exited.
  let pids = leftovers.map(({ pid }) => pid)
  let survivors = await waitForExit(pids, stopGraceMs)
  let count = leftovers.length === 1 ? '1 process' : `${leftovers.length} processes`
  let list = leftovers.map(({ pid, command }) => `${pid} ${command}`).join('; ')
  return { count, list, survivors }
}

/** Signals the lane's process group, or only its own process where it has no group. */
function signalLane(child: ChildProcess, signal: NodeJS.Signals) {
  if (child.pid === undefined) return
  try {
    if (ownGroup) process.kill(-child.pid, signal)
    else child.kill(signal)
  } catch {
    // Everything in it has exited already.
  }
}

/** Whether a process of the group still runs. A process that exited but waits to be collected still counts. */
function groupRuns(pgid: number) {
  try {
    process.kill(-pgid, 0)
    return true
  } catch (error) {
    return (error as NodeJS.ErrnoException).code === 'EPERM'
  }
}

/** Waits until no process of the group runs, for at most `timeoutMs`. Says whether the group ended. */
async function waitForGroup(pgid: number, timeoutMs: number) {
  let deadline = Date.now() + timeoutMs
  while (groupRuns(pgid) && Date.now() < deadline) await delay(20)
  return !groupRuns(pgid)
}

/** The lane that runs now, which a terminal's Ctrl+C no longer reaches once it has its own group. */
let running: ChildProcess | undefined

/** The lane's deadline in milliseconds, which REMIXCN_LANE_DEADLINE_MS shortens for check's own tests. */
function deadlineOf(lane: Lane): number | undefined {
  let minutes = deadlineMinutes ?? lane.deadlineMinutes
  if (minutes === undefined) return undefined
  let injected = Number(process.env.REMIXCN_LANE_DEADLINE_MS)
  return injected > 0 ? injected : Math.round(minutes * 60_000)
}

function describeDuration(ms: number) {
  return ms % 60_000 === 0 ? `${ms / 60_000} min` : `${ms / 1000} s`
}

async function runLane(lane: Lane): Promise<string | undefined> {
  let project = lane.perProject ? options.project : undefined
  let id = randomUUID()
  let log = options.diagnostics
    ? join(options.diagnostics, `${lane.name}${project ? `-${project}` : ''}.log`)
    : undefined
  if (log) writeFileSync(log, '')

  process.stdout.write(`\n▸ ${lane.name}: ${lane.checks}\n`)

  let env: NodeJS.ProcessEnv = { ...process.env, [marker]: id }
  if (process.stdout.isTTY && !('NO_COLOR' in env)) env.FORCE_COLOR ??= '1'
  // Tests that keep their own records, such as phase logs, write them next to the lane's log.
  if (options.diagnostics) env.REMIXCN_DIAGNOSTICS = resolve(options.diagnostics)

  let args = laneArgs(lane, project)
  // A lane in its own group reads nothing from the terminal, which would stop it there.
  let child = spawn('bun', args, { cwd: root, env, detached: ownGroup, stdio: ['ignore', 'pipe', 'pipe'] })
  running = child
  let chunks: Buffer[] = []
  for (let [stream, target] of [
    [child.stdout, process.stdout],
    [child.stderr, process.stderr],
  ] as const) {
    stream.on('data', (chunk: Buffer) => {
      target.write(chunk)
      chunks.push(chunk)
      if (log) appendFileSync(log, chunk)
    })
  }
  let closed = new Promise<boolean>((resolve) => child.on('close', () => resolve(true)))

  let exited = new Promise<number | null>((resolve, reject) => {
    child.on('error', reject)
    child.on('exit', resolve)
  })

  // Past its deadline, the lane stops with every process it started, and fails.
  let deadline = deadlineOf(lane)
  let timer: ReturnType<typeof setTimeout> | undefined
  let passed =
    deadline === undefined
      ? undefined
      : new Promise<typeof overrun>((resolve) => {
          timer = setTimeout(() => resolve(overrun), deadline)
        })

  async function stopOverrun(ms: number): Promise<string> {
    let late = `ran past its deadline of ${describeDuration(ms)}`
    let note = `\n${lane.name} ${late}, so check stops it.\n`
    process.stderr.write(note)
    if (log) appendFileSync(log, note)

    // Listed first, so it also finds the processes that left the lane's group, where /proc lists them.
    let marked = findMarkedProcesses(id)
    signalLane(child, 'SIGKILL')
    let stopped = marked.length > 0 ? await stopProcesses(marked) : undefined
    let groupEnded = ownGroup && child.pid !== undefined ? await waitForGroup(child.pid, stopGraceMs) : undefined
    let ended = await Promise.race([
      exited.then(
        () => true,
        () => true,
      ),
      delay(stopGraceMs, false, { ref: false }),
    ])
    await Promise.race([closed, delay(outputGraceMs, false, { ref: false })])
    child.stdout.destroy()
    child.stderr.destroy()

    if (!ended) return `${late}, and its process ${child.pid} still runs after SIGKILL`
    if (groupEnded === false) return `${late}, and processes of its group ${child.pid} still run after SIGKILL`
    let group = groupEnded ? `its process group ${child.pid}` : `its process ${child.pid}`
    if (!stopped) {
      return groupEnded
        ? `${late}; check stopped ${group}, but can't list processes that left that group here`
        : `${late}; check stopped ${group}, but can't list the processes it started here, so they may still run`
    }
    let { count, list, survivors } = stopped
    let what = groupEnded ? `its process group and ${count}` : count
    if (survivors.length > 0) return `${late}; check stopped ${what}, but ${survivors.join(', ')} still runs: ${list}`
    return `${late}; check stopped ${what}: ${list}`
  }

  let code = await (passed ? Promise.race([exited, passed]) : exited)
  clearTimeout(timer)
  // Only a lane with a deadline can reach it.
  if (code === overrun) return stopOverrun(deadline ?? 0)

  // A leftover process may hold the lane's output open, so cleanup starts once
  // the lane exits. Stopping it closes the output. If something the cleanup
  // can't see still holds it, such as on a system without /proc, stop waiting.
  let leftovers = await stopLeftovers(id)
  let outputClosed = await Promise.race([closed, delay(outputGraceMs, false, { ref: false })])
  if (!outputClosed) {
    child.stdout.destroy()
    child.stderr.destroy()
  }

  if (leftovers) return leftovers
  if (!outputClosed) return 'exited, but a process it started still holds its output open'
  if (code !== 0) return `exited with code ${code}`
  // Decoded once at the end, so a character split across chunks stays whole.
  if (lane.tests && !readPassCount(Buffer.concat(chunks).toString('utf8'))) {
    return 'ran no passing tests, so it proves nothing'
  }
  return undefined
}

async function runLanes() {
  // Passes a terminal's Ctrl+C, or a stop, on to the running lane's group, as the terminal did when they shared one.
  for (let signal of ['SIGINT', 'SIGTERM', 'SIGHUP'] as const) {
    process.on(signal, () => {
      if (running) signalLane(running, signal)
      process.exit(128 + constants.signals[signal])
    })
  }

  let unknown = requested.filter((name) => !lanes.some((lane) => lane.name === name))
  if (unknown.length > 0) {
    process.stderr.write(`unknown lane "${unknown[0]}"; the lanes are ${lanes.map((lane) => lane.name).join(', ')}\n`)
    process.exitCode = 1
    return
  }

  if (deadlineMinutes !== undefined && !(Number.isFinite(deadlineMinutes) && deadlineMinutes > 0)) {
    process.stderr.write(
      `--deadline-minutes takes a positive number of minutes, not "${options['deadline-minutes']}"\n`,
    )
    process.exitCode = 1
    return
  }

  if (options.diagnostics) mkdirSync(options.diagnostics, { recursive: true })

  let selected = requested.length > 0 ? plans.filter((plan) => requested.includes(plan.lane.name)) : plans
  let results: string[] = []
  let failed = 0

  for (let plan of selected) {
    if (!plan.built) {
      results.push(`  ○ ${plan.lane.name}: ${notBuilt(plan)}`)
      continue
    }
    let problem = await runLane(plan.lane)
    // Its group id may later name another group.
    running = undefined
    if (problem) failed++
    results.push(problem ? `  ✗ ${plan.lane.name}: ${problem}` : `  ✓ ${plan.lane.name}`)
  }

  let unbuilt = selected.filter((plan) => !plan.built).length
  let passed = selected.length - unbuilt - failed
  process.stdout.write(`\n${results.join('\n')}\n\n${passed} passed, ${failed} failed, ${unbuilt} not built yet\n`)
  if (failed > 0) process.exitCode = 1
}

await (options.plan ? writePlan() : runLanes())
