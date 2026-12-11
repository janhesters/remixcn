// Builds the static site with the command `bun run build:site --out <folder>`
// runs, in a process of its own, and checks what it reports on stdout against
// the files it wrote: the server lane's site build tests and the Pages
// artifact's share this build through site-run.ts, so whichever file claims
// the build checks the command's report (#781).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'

import { catalogFiles, llmsFullLimit } from '../apps/docs/app/catalog.ts'
import { llmsFullLine } from '../apps/docs/build.ts'
import { runNode } from './run-node.ts'

const root = fileURLToPath(new URL('..', import.meta.url))

/** The Node arguments of the workspace's `build:site` script, which must run `node`. */
export function buildSiteArgs(script: string): string[] {
  let [command, ...args] = script.trim().split(/\s+/)
  assert.equal(command, 'node', `build:site runs ${command}, not node`)
  return args
}

/**
 * Checks the build's stdout: exactly one line names llms-full.txt, and it
 * reports the size of the file on disk, the configured limit and the bytes
 * left under it.
 */
function checkBuildReport(stdout: string, folder: string) {
  let lines = stdout.split('\n').filter((line) => line.includes(catalogFiles.llmsFull))
  assert.equal(lines.length, 1, `the build reported ${lines.length} ${catalogFiles.llmsFull} lines:\n${stdout}`)
  let bytes = readFileSync(join(folder, catalogFiles.llmsFull)).byteLength
  assert.equal(lines[0]!.trim(), llmsFullLine({ bytes, limit: llmsFullLimit, remaining: llmsFullLimit - bytes }))
}

/** Runs `build:site --out <folder>` from the workspace root, fails unless it exits with 0, and checks its report. */
export async function buildSiteCommand(folder: string, signal?: AbortSignal) {
  let workspace = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  let { stdout } = await runNode([...buildSiteArgs(workspace.scripts['build:site']), '--out', folder], {
    cwd: root,
    signal,
  })
  checkBuildReport(stdout, folder)
}
