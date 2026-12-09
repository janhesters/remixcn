// Runs a workspace script in a child Node process for a test fixture, and
// settles only once that process has exited and closed its output, also when
// its signal stops it. Node reports an abort before the child exits, so a
// fixture that waited for that report removed files the child still used
// (#328). A stop also reaches the processes the child started: the registry
// build waits on the TypeScript compiler with spawnSync, and a compiler whose
// parent stopped ran on, left to init (#338).
import { spawn } from 'node:child_process'

import { alive, exited, processTree, signalAll } from './process-tree.ts'

/**
 * Stops `pid` and the processes under it, read before any of them stops, and
 * returns every process it stopped, so the caller can wait for them all.
 * Without a process list, as on Windows, it stops `pid` alone.
 */
function stopTree(pid: number) {
  let pids = [pid]
  try {
    if (process.platform !== 'win32') pids = processTree(pid).pids
  } catch {}
  signalAll(pids, 'SIGTERM')
  return pids
}

/** Waits for `pids` to exit, and stops any left after five seconds. */
async function settle(pids: number[]) {
  if (await exited(pids, 5_000)) return
  signalAll(pids.filter(alive), 'SIGKILL')
  if (!(await exited(pids, 2_000))) throw new Error(`Processes ${pids.filter(alive).join(', ')} outlived SIGKILL`)
}

/**
 * Runs `node <args>` in `cwd` and resolves with what the child wrote to stdout.
 * It fails with the child's output, and `signal` stops the child and every
 * process it started, settling once they all exited.
 */
export function runNode(args: string[], { cwd, signal }: { cwd: string; signal?: AbortSignal }) {
  return new Promise<{ stdout: string }>((resolve, reject) => {
    let child = spawn(process.execPath, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] })
    let output = ''
    let stdout = ''
    let failure: Error | undefined
    let stopped: number[] | undefined
    let stop = () => {
      failure ??= new Error('The operation was aborted')
      if (child.pid !== undefined && child.exitCode === null && child.signalCode === null) {
        stopped ??= stopTree(child.pid)
      }
    }
    if (signal?.aborted) stop()
    else signal?.addEventListener('abort', stop, { once: true })
    child.stdout.setEncoding('utf8').on('data', (chunk: string) => {
      output += chunk
      stdout += chunk
    })
    child.stderr.setEncoding('utf8').on('data', (chunk: string) => (output += chunk))
    child.on('error', (error) => {
      failure ??= error
      if (child.pid === undefined) reject(new Error(`node ${args.join(' ')} didn't start: ${error.message}`))
    })
    child.on('close', async (code, killedBy) => {
      signal?.removeEventListener('abort', stop)
      let left: unknown
      if (stopped) await settle(stopped).catch((error: unknown) => (left = error))
      if (code === 0 && !failure && !left) return resolve({ stdout })
      let reason = failure ? failure.message : `exited with ${code ?? killedBy}`
      if (left instanceof Error) reason += `; ${left.message}`
      reject(new Error(`node ${args.join(' ')} failed: ${reason}\n${output}`))
    })
  })
}
