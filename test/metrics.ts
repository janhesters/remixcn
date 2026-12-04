// Reports a measurement a test makes without asserting it, such as a time that
// depends on the runner's speed (#543). Under `bun run check`, it goes to the
// file check names in REMIXCN_METRICS, and check lists it in its output and the
// CI job's summary beside its budget. Run alone, the test prints it.
import { appendFileSync } from 'node:fs'

export interface Metric {
  /** What was measured, in a few words. */
  name: string
  /** What the measurement should stay within, for a reader to compare. */
  budgetMs: number
  observedMs: number
  /** The engine it was measured in. */
  project?: string
}

export function reportMetric(metric: Metric, file = process.env.REMIXCN_METRICS) {
  if (file) appendFileSync(file, `${JSON.stringify(metric)}\n`)
  else
    process.stdout.write(
      `${metric.name}${metric.project ? ` (${metric.project})` : ''}: ${Math.round(metric.observedMs)} ms, budget ${metric.budgetMs} ms\n`,
    )
}
