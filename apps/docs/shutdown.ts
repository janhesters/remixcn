// Idempotent graceful shutdown for long-running local docs servers (server.ts
// and preview.ts). Stops accepting connections via server.stop(), allows
// in-flight requests up to 30 seconds to drain before escalating to
// server.stop(true), then releases server resources once and surfaces errors.
import type { FetchServer } from 'remix/node-fetch-server'

export interface SignalTarget {
  on(event: 'SIGINT' | 'SIGTERM', listener: () => void): unknown
  off(event: 'SIGINT' | 'SIGTERM', listener: () => void): unknown
}

export const defaultShutdownGraceMs = 30_000

export function readShutdownGraceMs(env: NodeJS.ProcessEnv = process.env): number {
  let raw = env.REMIXCN_SHUTDOWN_TIMEOUT_MS
  if (!raw) return defaultShutdownGraceMs
  let parsed = Number(raw)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : defaultShutdownGraceMs
}

export interface GracefulShutdownOptions {
  /** Runs once after the HTTP server has drained or escalated. */
  onAfterStop?: () => void | Promise<void>
  /** Drain window before calling server.stop(true). Defaults to 30 seconds. */
  graceMs?: number
  /** Stream for shutdown warnings and errors. Defaults to process.stderr. */
  stderr?: Pick<NodeJS.WriteStream, 'write'>
  /** Signal target. Defaults to process. */
  signals?: SignalTarget
  /** Called with 1 when shutdown fails. Defaults to setting process.exitCode = 1. */
  onFailure?: (code: number) => void
}

/**
 * Registers SIGINT and SIGTERM handlers that drain `server` once, escalate via
 * `server.stop(true)` if draining exceeds `graceMs`, and then run `onAfterStop`
 * exactly once. Returns `shutdown()` and `detach()` controls.
 */
export function attachGracefulShutdown(server: Pick<FetchServer, 'stop'>, options: GracefulShutdownOptions = {}) {
  let {
    onAfterStop,
    graceMs = readShutdownGraceMs(),
    stderr = process.stderr,
    signals = process,
    onFailure = (code) => {
      process.exitCode = code
    },
  } = options

  let shutdownPromise: Promise<void> | undefined

  function shutdown(): Promise<void> {
    if (shutdownPromise) return shutdownPromise

    shutdownPromise = (async () => {
      let failed = false
      let timer = setTimeout(() => {
        stderr.write(`Closing remaining server connections after ${graceMs}ms\n`)
        void Promise.resolve(server.stop(true)).catch((error) => {
          failed = true
          stderr.write(`Failed to force-close server: ${formatError(error)}\n`)
        })
      }, graceMs)
      timer.unref?.()

      try {
        await server.stop()
      } catch (error) {
        failed = true
        stderr.write(`Failed to stop server: ${formatError(error)}\n`)
      } finally {
        clearTimeout(timer)
      }

      if (onAfterStop) {
        try {
          await onAfterStop()
        } catch (error) {
          failed = true
          stderr.write(`Failed to close server resources: ${formatError(error)}\n`)
        }
      }

      detach()
      if (failed) onFailure(1)
    })()

    return shutdownPromise
  }

  let onSignal = () => {
    void shutdown()
  }

  function detach() {
    signals.off('SIGINT', onSignal)
    signals.off('SIGTERM', onSignal)
  }

  signals.on('SIGINT', onSignal)
  signals.on('SIGTERM', onSignal)

  return { shutdown, detach }
}

function formatError(error: unknown): string {
  return error instanceof Error ? (error.stack ?? error.message) : String(error)
}
