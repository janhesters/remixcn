// Runs a workspace script in a child Node process for a test fixture, and
// settles only once that process has exited and closed its output, also when
// its signal stops it. Node reports an abort before the child exits, so a
// fixture that waited for that report removed files the child still used
// (#328).
import { spawn } from 'node:child_process'

/**
 * Runs `node <args>` in `cwd` and resolves with what the child wrote to stdout.
 * It fails with the child's output, and `signal` stops the child.
 */
export function runNode(args: string[], { cwd, signal }: { cwd: string; signal?: AbortSignal }) {
  return new Promise<{ stdout: string }>((resolve, reject) => {
    let child = spawn(process.execPath, args, { cwd, signal, stdio: ['ignore', 'pipe', 'pipe'] })
    let output = ''
    let stdout = ''
    let failure: Error | undefined
    child.stdout.setEncoding('utf8').on('data', (chunk: string) => {
      output += chunk
      stdout += chunk
    })
    child.stderr.setEncoding('utf8').on('data', (chunk: string) => (output += chunk))
    child.on('error', (error) => {
      failure ??= error
      if (child.pid === undefined) reject(new Error(`node ${args.join(' ')} didn't start: ${error.message}`))
    })
    child.on('close', (code, killedBy) => {
      if (code === 0 && !failure) return resolve({ stdout })
      let reason = failure ? failure.message : `exited with ${code ?? killedBy}`
      reject(new Error(`node ${args.join(' ')} failed: ${reason}\n${output}`))
    })
  })
}
