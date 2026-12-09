// Timed records of a long test setup, so a hook that runs out of time names
// the step it was in (#328). Each step's start is written before its work
// begins and its elapsed time once it ends, synchronously, to stderr, which the
// runner's workers share with the lane's log, and, when check runs the lane
// with --diagnostics, to <name>.log in that folder, which CI uploads after a
// failed lane.
import { appendFileSync, mkdirSync, writeSync } from 'node:fs'
import { join } from 'node:path'

export interface StepLogOptions {
  /** Writes one finished line. Defaults to stderr and the diagnostics log. */
  write?: (line: string) => void
  /** Milliseconds from any fixed point. Defaults to `performance.now()`. */
  now?: () => number
  /** Names the test file whose setup this is on every line, since the files of a run share one log. */
  file?: string
}

function seconds(ms: number) {
  return `${(ms / 1000).toFixed(1)}s`
}

function firstLine(error: unknown) {
  return (error instanceof Error ? error.message : String(error)).split('\n')[0]
}

/** Writes a line to stderr and, under check's --diagnostics, appends it to `<name>.log` there. */
export function diagnosticsWriter(name: string, stderr: (line: string) => void = (line) => writeSync(2, line)) {
  return (line: string) => {
    stderr(line)
    let folder = process.env.REMIXCN_DIAGNOSTICS
    if (!folder) return
    mkdirSync(folder, { recursive: true })
    appendFileSync(join(folder, `${name}.log`), line)
  }
}

/**
 * Records the steps of the setup `name`. `step()` runs one step and records
 * its start and its end or failure, with the time since the setup began,
 * `running()` names the step in progress, and `end()` records the setup's total.
 */
export function createStepLog(
  name: string,
  { write = diagnosticsWriter(name), now = () => performance.now(), file }: StepLogOptions = {},
) {
  let began = now()
  let current: string | undefined
  let prefix = file ? `[${name}] ${file}: ` : `[${name}] `
  let record = (text: string) => write(`${prefix}${text}\n`)
  record(`began on Node ${process.version} at ${new Date().toISOString()}`)

  return {
    async step<T>(label: string, work: () => T | Promise<T>): Promise<T> {
      let start = now()
      current = label
      record(`start ${label} at +${seconds(start - began)}`)
      try {
        let result = await work()
        record(`done ${label} in ${seconds(now() - start)}`)
        return result
      } catch (error) {
        record(`failed ${label} after ${seconds(now() - start)}: ${firstLine(error)}`)
        throw error
      } finally {
        if (current === label) current = undefined
      }
    },
    /** The step that started and hasn't ended yet, if any. */
    running() {
      return current
    },
    end() {
      record(`setup done in ${seconds(now() - began)}`)
    },
  }
}
