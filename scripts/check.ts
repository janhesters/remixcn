// Runs RemixCN's check lanes. Run it from the workspace root.
// Usage: node scripts/check.ts [lane ...] [--project <name> ...] [--shard <i>/<n>] [--diagnostics <dir>]
import { spawn } from 'node:child_process'
import type { ChildProcess } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { constants, tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'

import { laneArgs, laneFiles, lanes, parseShard, planLanes, readPassCount, testFiles } from './lanes.ts'
import type { Lane, LanePlan, Shard } from './lanes.ts'
import { waitForExit } from './processes.ts'
import { judgeFileRetry, judgeRetry, onlyPattern, planRetry, readFilesReport } from './retry.ts'
import type { FailedTest } from './retry.ts'
import { listWorkspaceFiles } from './workspace.ts'

const root = process.cwd()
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
    project: { type: 'string', multiple: true },
    shard: { type: 'string' },
    diagnostics: { type: 'string' },
  },
})

let { scripts = {} } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as {
  scripts?: Record<string, string>
}
let workspaceFiles = listWorkspaceFiles(root)
let plans = planLanes({ scripts, files: workspaceFiles })

/** Whether check runs in CI, where Playwright Test retries and every lane a job names must run. */
let inCi = Boolean(process.env.CI)

/** The shard CI runs, which only a lane with shards takes. */
let shard: Shard | undefined = options.shard === undefined ? undefined : parseShard(options.shard)

/**
 * How often a failed browser test runs again, from the Playwright config's
 * `retries`, as Playwright Test reads it: once in CI, never locally.
 */
async function readRetries(): Promise<number> {
  let config = join(root, 'playwright.config.ts')
  if (!existsSync(config)) return 0
  let { default: settings } = (await import(pathToFileURL(config).href)) as { default: { retries?: number } }
  return settings.retries ?? 0
}

function notBuilt(plan: LanePlan) {
  return `not built yet, ${plan.reason}`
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

  for (let { pid } of leftovers) {
    try {
      process.kill(pid, 'SIGKILL')
    } catch {
      // It exited on its own in the meantime.
    }
  }
  // Report a process as stopped only once it has exited.
  let survivors = await waitForExit(
    leftovers.map(({ pid }) => pid),
    stopGraceMs,
  )
  let count = leftovers.length === 1 ? '1 process' : `${leftovers.length} processes`
  let list = leftovers.map(({ pid, command }) => `${pid} ${command}`).join('; ')
  if (survivors.length > 0)
    return `left ${count} running, and ${survivors.join(', ')} still runs after SIGKILL: ${list}`
  return `left ${count} running, now stopped: ${list}`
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

/** The lanes that run now, which a terminal's Ctrl+C no longer reaches once each has its own group. */
let running = new Set<ChildProcess>()

/** Writes a run's output as it comes, each line after `prefix` when several runs share the terminal. */
function writer(target: NodeJS.WriteStream, prefix: string) {
  let pending = ''
  return {
    write(chunk: Buffer) {
      if (prefix === '') return void target.write(chunk)
      let lines = (pending + chunk.toString('utf8')).split('\n')
      pending = lines.pop()!
      for (let line of lines) target.write(`${prefix}${line}\n`)
    },
    end() {
      if (pending !== '') target.write(`${prefix}${pending}\n`)
      pending = ''
    },
  }
}

interface ScriptRun {
  code: number | null
  output: string
  /** What makes the run fail whatever its tests say: a process it left running, or its output held open. */
  problem?: string
}

/** Runs `bun` with the arguments in a process group of its own, with the lane's marker, and stops what it leaves running. */
async function runScript(
  args: string[],
  { log, prefix, env }: { log?: string; prefix: string; env: NodeJS.ProcessEnv },
) {
  let id = randomUUID()
  // A lane in its own group reads nothing from the terminal, which would stop it there.
  let child = spawn('bun', args, {
    cwd: root,
    env: { ...env, [marker]: id },
    detached: ownGroup,
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  running.add(child)
  let chunks: Buffer[] = []
  let writers = [writer(process.stdout, prefix), writer(process.stderr, prefix)] as const
  for (let [stream, out] of [
    [child.stdout, writers[0]],
    [child.stderr, writers[1]],
  ] as const) {
    stream.on('data', (chunk: Buffer) => {
      out.write(chunk)
      chunks.push(chunk)
      if (log) appendFileSync(log, chunk)
    })
  }
  let closed = new Promise<boolean>((resolve) => child.on('close', () => resolve(true)))
  let code = await new Promise<number | null>((resolve, reject) => {
    child.on('error', reject)
    child.on('exit', resolve)
  }).finally(() => running.delete(child))

  // A leftover process may hold the lane's output open, so cleanup starts once
  // the lane exits. Stopping it closes the output. If something the cleanup
  // can't see still holds it, such as on a system without /proc, stop waiting.
  let leftovers = await stopLeftovers(id)
  let outputClosed = await Promise.race([closed, delay(outputGraceMs, false, { ref: false })])
  if (!outputClosed) {
    child.stdout.destroy()
    child.stderr.destroy()
  }
  for (let out of writers) out.end()
  // Decoded once at the end, so a character split across chunks stays whole.
  let run: ScriptRun = { code, output: Buffer.concat(chunks).toString('utf8') }
  if (leftovers) return { ...run, problem: leftovers }
  if (!outputClosed) return { ...run, problem: 'exited, but a process it started still holds its output open' }
  return run
}

/** A test that failed once and passed on its retry, which the summary reports as flaky. */
interface Flaky extends FailedTest {
  project: string
  /** How many tests passed on the retry of a file that had failed as a whole. */
  fileTests?: number
}

/** A measurement a test reports with `reportMetric()` from `test/metrics.ts`, without asserting it. */
interface Metric {
  name: string
  budgetMs: number
  observedMs: number
  project?: string
}

interface LaneResult {
  label: string
  problem?: string
  seconds: number
  files?: number
  flaky: Flaky[]
  failed: Array<FailedTest & { project: string }>
  metrics: Metric[]
}

function readMetrics(file: string): Metric[] {
  if (!existsSync(file)) return []
  let metrics = readFileSync(file, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line) as Metric)
  rmSync(file, { force: true })
  return metrics
}

/**
 * Runs a lane once, in one Playwright project for a browser lane. In CI a
 * failed browser lane gets one retry of each failed test, alone in its file
 * and project, and one of each whole file that failed without a test, such as
 * one that didn't load; the lane passes when every one passes on its retry,
 * and the summary names them as flaky. A failure the runner names as neither,
 * a file without a result, a test that fails again or a retry that doesn't
 * match fails the lane.
 */
async function runLane(lane: Lane, project: string | undefined, prefix: string, retries: number): Promise<LaneResult> {
  let part = shard && lane.shards ? `-shard-${shard.index}-of-${shard.count}` : ''
  let place = [project, part ? `shard ${shard!.index}/${shard!.count}` : undefined].filter(Boolean)
  let name = place.length > 0 ? `${lane.name} (${place.join(', ')})` : lane.name
  let log = options.diagnostics
    ? join(options.diagnostics, `${lane.name}${project ? `-${project}` : ''}${part}.log`)
    : undefined
  if (log) writeFileSync(log, '')
  let result: LaneResult = { label: name, seconds: 0, flaky: [], failed: [], metrics: [] }

  let files = laneFiles(lane, workspaceFiles, { project, shard: lane.shards ? shard : undefined })
  process.stdout.write(`\n▸ ${name}: ${lane.checks}\n`)
  // A shard without files would run the whole lane, or nothing, so it fails instead.
  if (shard && lane.shards && files.length === 0) {
    let total = testFiles(lane, workspaceFiles).length
    let problem =
      shard.count > total
        ? `${shard.count} shards split only ${total} test ${total === 1 ? 'file' : 'files'}, so some shard has none and proves nothing`
        : `shard ${shard.index}/${shard.count} has no test files, so it proves nothing`
    return { ...result, problem }
  }
  if (shard && lane.shards) result.files = files.length

  let metrics = join(tmpdir(), `remixcn-metrics-${randomUUID()}.jsonl`)
  let env: NodeJS.ProcessEnv = { ...process.env, REMIXCN_METRICS: metrics }
  if (process.stdout.isTTY && !('NO_COLOR' in env)) env.FORCE_COLOR ??= '1'
  // Tests that keep their own records, such as phase logs, write them next to the lane's log.
  if (options.diagnostics) env.REMIXCN_DIAGNOSTICS = resolve(options.diagnostics)

  let retried = lane.perProject && retries > 0
  let started = performance.now()
  // The retry reads the files reporter, which names each failed test under its file.
  let args = [...laneArgs(lane, { project, files }), ...(retried ? ['--reporter', 'files'] : [])]
  let first = await runScript(args, { log, prefix, env })
  let finish = (problem?: string): LaneResult => ({
    ...result,
    problem,
    seconds: (performance.now() - started) / 1000,
    metrics: readMetrics(metrics),
  })
  if (first.problem) return finish(first.problem)
  if (first.code === 0) {
    if (lane.tests && !readPassCount(first.output)) return finish('ran no passing tests, so it proves nothing')
    return finish()
  }
  if (!retried) return finish(`exited with code ${first.code}`)

  let report = readFilesReport(first.output)
  let plan = planRetry(report, { exitCode: first.code, expectedFiles: shard && lane.shards ? files : undefined })
  if (typeof plan === 'string') return finish(`exited with code ${first.code}, and isn't retried: ${plan}`)

  let errors = new Map(report.failures.map((failure) => [`${failure.file}\0${failure.name}`, failure]))
  let problems: string[] = []
  for (let entry of plan) {
    let { file, names, fileFailure } = entry
    let wholeFile = fileFailure !== undefined
    let what = wholeFile
      ? `the whole file ${file}`
      : `${names.length === 1 ? '1 failed test' : `${names.length} failed tests`} of ${file}`
    let failures = [...(wholeFile ? [fileFailure] : []), ...names]
    let note = `\nRetrying ${what} once, alone in ${project}:\n${failures.map((name) => `  ↻ ${name}`).join('\n')}\n`
    process.stdout.write(note)
    if (log) appendFileSync(log, note)
    // A whole file runs without a filter, and shows its skipped tests, so they can't pass for tests that ran.
    let select = wholeFile ? [] : ['--quiet', ...names.flatMap((name) => ['--only', onlyPattern(name)])]
    let retry = await runScript([...laneArgs(lane, { project, files: [file] }), '--reporter', 'tap', ...select], {
      log,
      prefix,
      env,
    })
    let verdict = wholeFile
      ? judgeFileRetry(entry, retry.output, retry.code)
      : judgeRetry(names, retry.output, retry.code)
    let failure = (testName: string) => ({ ...errors.get(`${file}\0${testName}`)!, project: project! })
    result.flaky.push(
      ...verdict.recovered.map((testName) => ({
        ...failure(testName),
        ...(testName === fileFailure ? { fileTests: verdict.tests } : {}),
      })),
    )
    result.failed.push(...verdict.failed.map(failure))
    if (retry.problem) problems.push(`the retry of ${file} ${retry.problem}`)
    if (verdict.problem) problems.push(`the retry of ${file} doesn't count: ${verdict.problem}`)
  }
  if (result.failed.length > 0) {
    problems.unshift(`${result.failed.map((test) => `"${test.name}"`).join(', ')} failed again on its retry`)
  }
  let recovered = result.flaky.length > 0 ? `; ${result.flaky.length} flaky, passed on its retry` : ''
  return finish(problems.length > 0 ? `${problems.join('; ')}${recovered}` : undefined)
}

/** What the summary calls a test, or a whole file that failed without one. */
function testLabel({ name, fileTests }: Flaky) {
  return fileTests === undefined ? name : `The whole file, ${fileTests} ${fileTests === 1 ? 'test' : 'tests'}`
}

function table(header: string[], rows: string[][]) {
  return [
    `| ${header.join(' | ')} |`,
    `| ${header.map(() => '---').join(' | ')} |`,
    ...rows.map((row) => `| ${row.join(' | ')} |`),
  ]
}

function cell(text: string) {
  return text.replaceAll('|', '\\|').replaceAll('\n', ' ')
}

/** Writes the lanes' times, flaky and failed tests and the tests' metrics to the job's summary in GitHub Actions. */
function writeSummary(results: LaneResult[], setupSeconds: number | undefined) {
  let flaky = results.flatMap((result) => result.flaky)
  let failed = results.flatMap((result) => result.failed)
  let metrics = results.flatMap((result) => result.metrics)

  for (let test of flaky) {
    if (process.env.GITHUB_ACTIONS !== 'true') {
      process.stdout.write(
        `Flaky: ${testLabel(test)} (${test.project}, ${test.file}) failed, then passed on its retry: ${test.error}\n`,
      )
      continue
    }
    process.stdout.write(
      `::warning title=Flaky test::${testLabel(test)} (${test.project}, ${test.file}) failed, then passed on its retry: ${test.error}\n`,
    )
  }
  for (let metric of metrics) {
    process.stdout.write(
      `${metric.name}${metric.project ? ` (${metric.project})` : ''}: ${Math.round(metric.observedMs)} ms, budget ${metric.budgetMs} ms\n`,
    )
  }

  let summary = process.env.GITHUB_STEP_SUMMARY
  if (!summary) return
  let lines = [`## ${results.map((result) => result.label).join(', ')}`, '']
  if (setupSeconds !== undefined)
    lines.push(`Setup took ${Math.round(setupSeconds)} s, from the job's first step to the first lane.`, '')
  lines.push(
    ...table(
      ['Lane', 'Result', 'Files', 'Seconds'],
      results.map((result) => [
        result.label,
        result.problem
          ? `✗ ${cell(result.problem)}`
          : result.flaky.length > 0
            ? `✓ with ${result.flaky.length} flaky`
            : '✓',
        result.files === undefined ? '' : String(result.files),
        String(Math.round(result.seconds)),
      ]),
    ),
    '',
  )
  let tests = (title: string, list: Flaky[]) =>
    list.length === 0
      ? []
      : [
          `### ${title}`,
          '',
          ...table(
            ['Test', 'Project', 'File', 'First error'],
            list.map((test) => [cell(testLabel(test)), test.project, `\`${test.file}\``, cell(test.error)]),
          ),
          '',
        ]
  lines.push(...tests('Flaky: failed, then passed on the retry', flaky), ...tests('Failed again on the retry', failed))
  if (metrics.length > 0) {
    lines.push(
      '### Metrics',
      '',
      ...table(
        ['Metric', 'Project', 'Observed', 'Budget'],
        metrics.map((metric) => [
          cell(metric.name),
          metric.project ?? '',
          `${Math.round(metric.observedMs)} ms`,
          `${metric.budgetMs} ms`,
        ]),
      ),
      '',
    )
  }
  appendFileSync(summary, `${lines.join('\n')}\n`)
}

async function runLanes() {
  // Passes a terminal's Ctrl+C, or a stop, on to the running lanes' groups, as the terminal did when they shared one.
  for (let signal of ['SIGINT', 'SIGTERM', 'SIGHUP'] as const) {
    process.on(signal, () => {
      for (let child of running) signalLane(child, signal)
      process.exit(128 + constants.signals[signal])
    })
  }

  let unknown = requested.filter((name) => !lanes.some((lane) => lane.name === name))
  if (unknown.length > 0) {
    process.stderr.write(`unknown lane "${unknown[0]}"; the lanes are ${lanes.map((lane) => lane.name).join(', ')}\n`)
    process.exitCode = 1
    return
  }

  let selected = requested.length > 0 ? plans.filter((plan) => requested.includes(plan.lane.name)) : plans

  if (options.shard !== undefined) {
    let problem = !shard
      ? `--shard takes a shard and a count of whole numbers, such as 1/2, not "${options.shard}"`
      : !selected.some((plan) => plan.lane.shards)
        ? `--shard runs one shard of a split lane, and ${selected.map((plan) => plan.lane.name).join(', ')} has no shards; name the lane, such as e2e`
        : undefined
    if (problem) {
      process.stderr.write(`${problem}\n`)
      process.exitCode = 1
      return
    }
  }

  if (options.diagnostics) mkdirSync(options.diagnostics, { recursive: true })

  let retries = await readRetries()
  if (retries > 1) {
    process.stderr.write(
      `check retries a failed browser test once at most, so retries must be 0 or 1, not ${retries}\n`,
    )
    process.exitCode = 1
    return
  }
  let jobStarted = Number(process.env.REMIXCN_JOB_STARTED)
  let setupSeconds = jobStarted > 0 ? Date.now() / 1000 - jobStarted : undefined

  let lines: string[] = []
  let results: LaneResult[] = []
  let failed = 0

  // A lane that can't run proves nothing, so it fails, instead of passing as not built, when it is a requested
  // shard, or when CI names it: a job that runs without its lane's result would pass the required gate (#543).
  let mustRun = (plan: LanePlan) =>
    !plan.built &&
    ((shard !== undefined && plan.lane.shards !== undefined) || (inCi && requested.includes(plan.lane.name)))

  for (let plan of selected) {
    if (!plan.built) {
      if (!mustRun(plan)) {
        lines.push(`  ○ ${plan.lane.name}: ${notBuilt(plan)}`)
        continue
      }
      failed++
      lines.push(
        shard && plan.lane.shards
          ? `  ✗ ${plan.lane.name}: ${notBuilt(plan)}, so shard ${shard.index}/${shard.count} has no test files`
          : `  ✗ ${plan.lane.name}: ${notBuilt(plan)}, and CI needs its result`,
      )
      continue
    }
    // A browser lane runs in each named project at once, each line of its output after the project's name.
    let projects = plan.lane.perProject && options.project ? options.project : [undefined]
    let runs = await Promise.all(
      projects.map((project) => runLane(plan.lane, project, projects.length > 1 ? `[${project}] ` : '', retries)),
    )
    for (let result of runs) {
      results.push(result)
      if (result.problem) failed++
      lines.push(result.problem ? `  ✗ ${result.label}: ${result.problem}` : `  ✓ ${result.label}`)
    }
  }

  writeSummary(results, setupSeconds)
  let unbuilt = selected.filter((plan) => !plan.built && !mustRun(plan)).length
  let passed = lines.length - unbuilt - failed
  process.stdout.write(`\n${lines.join('\n')}\n\n${passed} passed, ${failed} failed, ${unbuilt} not built yet\n`)
  if (failed > 0) process.exitCode = 1
}

await runLanes()
