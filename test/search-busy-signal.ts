// Diagnostic for #616: shares one clock between the search fallback test and
// the phase records' busy fixture, and with `alignBusyFixture` lines the
// fixture's busy page up with the search shortcut.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

export const alignBusyFixture = false

const signalDir = process.env.REMIXCN_616_SIGNALS ?? join(tmpdir(), `remixcn-616-${process.ppid}`)
process.env.REMIXCN_616_SIGNALS = signalDir

type Signal = { at: number; [key: string]: number | string }

export function signal(name: string, value: Record<string, number | string> = {}) {
  mkdirSync(signalDir, { recursive: true })
  writeFileSync(join(signalDir, `${name}.json`), JSON.stringify({ at: Date.now(), ...value }))
}

export function readSignal(name: string): Signal | undefined {
  let file = join(signalDir, `${name}.json`)
  return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : undefined
}

export async function waitForSignal(name: string, ms: number) {
  let end = Date.now() + ms
  while (Date.now() < end) {
    let value = readSignal(name)
    if (value) return value
    await delay(25)
  }
  return undefined
}

export function trace(line: string) {
  process.stderr.write(`[search-fallback-trace] ${line}\n`)
}
