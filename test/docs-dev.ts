// What the tests of `bun run docs:dev` share.
import { spawn } from 'node:child_process'
import type { SpawnOptions } from 'node:child_process'
import { createServer } from 'node:net'

/** A port that was free on the host a moment ago. */
export async function freePort(host: string): Promise<number> {
  let probe = createServer()
  await new Promise<void>((resolve, reject) => {
    probe.once('error', reject)
    probe.listen(0, host, () => resolve())
  })
  let { port } = probe.address() as { port: number }
  await new Promise<void>((resolve) => probe.close(() => resolve()))
  return port
}

export interface Exit {
  code: number | null
  signal: NodeJS.Signals | null
}

/**
 * Starts a command in a process group of its own and collects its output.
 * `stop()` kills the whole group, the command's children too, such as the Bun
 * server the HMR runner starts, and waits for the command to exit, also when
 * the test failed before it could stop it any other way.
 */
export function spawnGroup(command: string, args: string[], options: SpawnOptions) {
  let child = spawn(command, args, { ...options, detached: true, stdio: ['ignore', 'pipe', 'pipe'] })
  let stdout: string[] = []
  let stderr: string[] = []
  child.stdout?.on('data', (chunk) => stdout.push(String(chunk)))
  child.stderr?.on('data', (chunk) => stderr.push(String(chunk)))
  let exited = new Promise<Exit>((resolve) => {
    child.once('exit', (code, signal) => resolve({ code, signal }))
  })
  return {
    child,
    stdout,
    stderr,
    exited,
    output: () => `stdout:\n${stdout.join('')}\nstderr:\n${stderr.join('')}`,
    async stop(): Promise<void> {
      if (child.pid === undefined) return
      try {
        process.kill(-child.pid, 'SIGKILL')
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ESRCH') throw error
      }
      let timer: ReturnType<typeof setTimeout> | undefined
      await Promise.race([exited, new Promise((resolve) => (timer = setTimeout(resolve, 10_000)))])
      clearTimeout(timer)
    },
  }
}

/** An error with the network cause Node's fetch keeps under `cause`, such as `ECONNREFUSED 127.0.0.1:4440`. */
export function describeError(error: unknown): string {
  let cause = (error as { cause?: unknown } | undefined)?.cause
  if (!cause) return String(error)
  let errors = (cause as { errors?: unknown[] }).errors
  let detail = Array.isArray(errors) ? errors.map((each) => String(each)).join('; ') : String(cause)
  return `${String(error)} (${detail})`
}
