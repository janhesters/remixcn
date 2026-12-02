import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { buildRegistryFolder } from '../../../packages/cli/src/build.ts'
import { CliError, exitCodes } from '../../../packages/cli/src/errors.ts'
import { supportedRemix } from '../../../packages/cli/src/project.ts'
import { text } from '../../../test/html.ts'
import { buildMistakes, builtFiles, cliSetup, serveScript, servedUrl, sourceFiles } from './registry-example.ts'
import { createDocsSite } from './router.tsx'
import { href } from './site.ts'

/** Writes the example's files, changed by `edit`, into a new folder, and builds it as `remixcn build` does. */
function build(t: { after: (cleanup: () => void) => void }, edit = (_files: Map<string, string>) => {}, url?: string) {
  let root = mkdtempSync(join(tmpdir(), 'remixcn-registry-example-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  let files = new Map(sourceFiles.map((file) => [file.path, file.content]))
  edit(files)
  for (let [path, content] of files) {
    mkdirSync(dirname(join(root, path)), { recursive: true })
    writeFileSync(join(root, path), content)
  }
  let out = join(root, 'dist/r')
  return { out, run: () => buildRegistryFolder({ root, out, remix: supportedRemix, url: url ?? servedUrl() }) }
}

describe('the registry example', () => {
  it('builds the items and the payloads the walkthrough shows, byte for byte', (t) => {
    let { out, run } = build(t)
    assert.deepEqual(run(), ['button', 'cx', 'licenses', 'theme'])
    let expected = builtFiles()
    assert.deepEqual(readdirSync(out).sort(), [...expected.keys()].sort())
    for (let [name, text] of expected) assert.equal(readFileSync(join(out, name), 'utf8'), text, name)
  })

  it('shows every file a reader writes, so the walkthrough needs nothing else', async () => {
    let site = await createDocsSite()
    try {
      let response = await site.fetch(new Request(new URL(href('docs/registry/examples/'), 'http://localhost')))
      assert.equal(response.status, 200)
      let page = text(await response.text())
      for (let { path, content } of [...sourceFiles, { path: 'serve.mjs', content: serveScript }]) {
        assert.ok(page.includes(content.trimEnd()), path)
      }
      assert.ok(page.includes(cliSetup), 'the remixcn setup')
    } finally {
      await site.close()
    }
  })

  it('replaces the whole output folder, so a JSON file it never wrote goes, as the FAQ says', (t) => {
    let { out, run } = build(t)
    mkdirSync(out, { recursive: true })
    writeFileSync(join(out, 'local-settings.json'), '{}')
    run()
    assert.deepEqual(readdirSync(out).sort(), [...builtFiles().keys()].sort())
  })

  it('refuses an output folder that holds anything but JSON files, and leaves it as it was', (t) => {
    let { out, run } = build(t)
    mkdirSync(out, { recursive: true })
    writeFileSync(join(out, 'index.html'), '<p>Home</p>')
    let error: unknown
    try {
      run()
    } catch (thrown) {
      error = thrown
    }
    assert.ok(error instanceof CliError, String(error))
    assert.equal(error.exitCode, exitCodes.CONFLICT)
    assert.deepEqual(readdirSync(out), ['index.html'])
    assert.equal(readFileSync(join(out, 'index.html'), 'utf8'), '<p>Home</p>')
  })

  for (let mistake of buildMistakes) {
    it(`refuses "${mistake.mistake}" with the words the FAQ quotes`, (t) => {
      let { out, run } = build(t, mistake.edit, mistake.url)
      let error: unknown
      try {
        run()
      } catch (thrown) {
        error = thrown
      }
      assert.ok(error instanceof CliError, String(error))
      assert.equal(error.exitCode, exitCodes.REGISTRY)
      assert.ok(error.details.includes(mistake.says), `${mistake.says}\n\n${error.details.join('\n')}`)
      assert.match(error.message, /Nothing was written\./)
      assert.equal(existsSync(out), false)
    })
  }
})
