import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { runNode } from './run-node.ts'

function scratch(t: TestContext) {
  let folder = mkdtempSync(join(tmpdir(), 'remixcn-run-node-'))
  t.after(() => rmSync(folder, { recursive: true, force: true }))
  return folder
}

async function until(check: () => boolean, ms = 10_000) {
  let end = Date.now() + ms
  while (!check()) {
    if (Date.now() > end) throw new Error('timed out waiting')
    await delay(20)
  }
}

describe('runNode', () => {
  it('passes when the script exits with 0, and fails with its output otherwise', async (t) => {
    let folder = scratch(t)
    let script = join(folder, 'script.mjs')
    writeFileSync(script, "console.log('fine'); process.exitCode = Number(process.argv[2])\n")

    await runNode([script, '0'], { cwd: folder })
    await assert.rejects(runNode([script, '3'], { cwd: folder }), /fine/)
  })

  it('resolves with what the script wrote to stdout, without its stderr', async (t) => {
    let folder = scratch(t)
    let script = join(folder, 'streams.mjs')
    writeFileSync(script, "process.stdout.write('out\\n'); process.stderr.write('err\\n')\n")

    assert.deepEqual(await runNode([script], { cwd: folder }), { stdout: 'out\n' })
  })

  it('settles only once a stopped child has exited, however long it takes to shut down', async (t) => {
    let folder = scratch(t)
    let script = join(folder, 'slow-exit.mjs')
    let [ready, exited] = [join(folder, 'ready'), join(folder, 'exited')]
    writeFileSync(
      script,
      `import { writeFileSync } from 'node:fs'
process.on('SIGTERM', () => setTimeout(() => {
  writeFileSync(${JSON.stringify(exited)}, '')
  process.exit(0)
}, 500))
writeFileSync(${JSON.stringify(ready)}, '')
setInterval(() => {}, 1000)
`,
    )
    let stop = new AbortController()

    let running = runNode([script], { cwd: folder, signal: stop.signal })
    await until(() => existsSync(ready))
    stop.abort()

    await assert.rejects(running)
    assert.ok(existsSync(exited), 'the child was still shutting down when runNode settled')
  })
})
