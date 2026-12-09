// Installs the whole workspace registry with the packed remixcn executable
// into clean Remix 3.4.0 consumer apps: each item alone, with only its
// dependency closure, and every item together in one app, where icons.tsx is
// RemixCN's own and each icon library's item installs only alone, since it
// replaces that file. Each app must
// type-check with the consumer fixture's settings, import every installed
// module on the server, and compile it through Remix's asset server (#38).
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { createAssetServer } from 'remix/assets'
import { after, before, describe, it } from 'remix/test'

import { installedFiles } from '../apps/docs/app/reference.ts'
import { isIconVariant } from '../packages/cli/src/registry.ts'
import { allowsJsx, findScriptImports } from '../packages/cli/src/source.ts'
import { tsc } from '../scripts/typescript.ts'
import { inPool, installInto, packCli, runNode } from './packed-cli.ts'
import { serveRegistry } from './static-server.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const installed = 'app/ui/public'
const fixture = JSON.parse(readFileSync(join(root, 'test/fixtures/consumer-app/package.json'), 'utf8'))
const names: string[] = JSON.parse(readFileSync(join(root, 'registry.json'), 'utf8')).items.map(
  (item: { name: string }) => item.name,
)
/** The items one app takes together: every item but the icon libraries', which each replace icons.tsx. */
const together = names.filter((name) => !isIconVariant(name))

/** Imports each file given and prints the names of its runtime exports, as JSON keyed by the file. */
const listExports = `let exports = {}
for (let file of process.argv.slice(2)) exports[file] = Object.keys(await import(file)).sort()
process.stdout.write(JSON.stringify(exports))
`

function listInstalled(app: string): string[] {
  return readdirSync(join(app, installed), { recursive: true, encoding: 'utf8' })
    .map((file) => `${installed}/${file.replaceAll('\\', '/')}`)
    .filter((file) => statSync(join(app, file)).isFile())
    .sort()
}

/** The installed path of each registry file, such as `app/ui/public/lib/theme.css` for `registry/lib/theme.css`. */
const installPaths = new Map(installedFiles(together).map((file) => [file.installsTo, file]))

/**
 * Type-checks `app` with its own tsconfig.json, the consumer fixture's
 * settings, and returns nothing when tsc exits with status 0, or else its exit
 * status and output, so a crash or a silent failure still fails.
 */
async function typeErrors(app: string): Promise<string> {
  let result = await runNode([tsc, '--noEmit', '--pretty', 'false', '-p', app], app)
  if (result.status === 0) return ''
  let exit = result.status === null ? 'tsc exited without a status' : `tsc exited with status ${result.status}`
  return `${exit}\n${result.stdout}${result.stderr}`
}

describe('the full catalog in clean consumer apps', () => {
  let scratch = ''
  let bin = ''
  let registry: Awaited<ReturnType<typeof serveRegistry>>
  let combined = ''
  let alone = new Map<string, string>()

  before(
    async () => {
      scratch = mkdtempSync(join(tmpdir(), 'remixcn-catalog-'))
      bin = packCli(scratch).bin

      let out = join(scratch, 'site/r')
      let build = await runNode([bin, 'build', join(root, 'registry.json'), '--output', out], scratch)
      assert.equal(build.status, 0, build.stdout + build.stderr)
      registry = await serveRegistry(out, '/remixcn/r/')

      let apps = await inPool(names, 8, (name) =>
        installInto(bin, join(scratch, `alone-${name}`), registry.url, [name]),
      )
      alone = new Map(names.map((name, index) => [name, apps[index]!]))
      combined = await installInto(bin, join(scratch, 'combined'), registry.url, together)
      writeFileSync(join(scratch, 'list-exports.mjs'), listExports)
    },
    { timeout: 240_000 },
  )

  after(async () => {
    await registry?.close()
    if (scratch) rmSync(scratch, { recursive: true, force: true })
  })

  it('installs each item alone with exactly its dependency closure, and adds no package', () => {
    assert.equal(alone.size, names.length)
    for (let [name, app] of alone) {
      // init installs the theme, then add installs the item.
      let expected = [...new Set(installedFiles(['theme', name]).map((file) => file.installsTo))].sort()
      assert.deepEqual(listInstalled(app), expected, name)

      let manifest = JSON.parse(readFileSync(join(app, 'package.json'), 'utf8'))
      assert.deepEqual(manifest.dependencies, fixture.dependencies, name)
      assert.deepEqual(manifest.devDependencies, fixture.devDependencies, name)
    }
  })

  it('installs the whole catalog together, each file as each item alone installs it', () => {
    let files = listInstalled(combined)
    assert.deepEqual(files, [...installPaths.keys()].sort())

    for (let [name, app] of alone) {
      for (let file of listInstalled(app)) {
        // An icon library's item draws icons.tsx its own way, beside its license texts.
        if (isIconVariant(name) && (file === `${installed}/lib/icons.tsx` || !installPaths.has(file))) continue
        assert.equal(
          readFileSync(join(app, file), 'utf8'),
          readFileSync(join(combined, file), 'utf8'),
          `${name}: ${file}`,
        )
      }
    }
  })

  it('imports only remix/component and other installed files from installed source, statically, alone or dynamically', () => {
    for (let file of listInstalled(combined).filter((path) => /\.tsx?$/.test(path))) {
      let source = readFileSync(join(combined, file), 'utf8')
      for (let specifier of findScriptImports(source, { jsx: allowsJsx(file) })) {
        if (specifier.startsWith('.')) {
          let target = relative(combined, join(combined, file, '..', specifier)).replaceAll('\\', '/')
          assert.ok(installPaths.has(target), `${file} imports ${specifier}, which nothing installs`)
        } else {
          assert.equal(specifier, 'remix/component', `${file} imports ${specifier}`)
        }
      }
    }
  })

  it(
    "type-checks each item alone and the whole catalog with the consumer fixture's settings",
    { timeout: 180_000 },
    async () => {
      let errors = await inPool([...alone.values(), combined], 8, typeErrors)
      let failing = errors.flatMap((output, index) =>
        output ? [`${[...alone.keys(), 'the whole catalog'][index]}:\n${output}`] : [],
      )

      assert.deepEqual(failing, [])
    },
  )

  it(
    'imports every installed module on the server, alone and together, with the exports of its source',
    { timeout: 180_000 },
    async () => {
      let script = join(scratch, 'list-exports.mjs')
      async function exportsOf(cwd: string, files: string[]): Promise<Record<string, string[]>> {
        let result = await runNode(['--import', 'remix/node-tsx', script, ...files.map((file) => join(cwd, file))], cwd)
        assert.equal(result.status, 0, `${cwd}\n${result.stderr}`)
        return JSON.parse(result.stdout)
      }
      let modules = (app: string) => listInstalled(app).filter((file) => /\.tsx?$/.test(file))

      let together = await exportsOf(combined, modules(combined))
      let sources = await exportsOf(
        root,
        Object.keys(together).map((file) => installPaths.get(relative(combined, file).replaceAll('\\', '/'))!.path),
      )
      for (let [file, names] of Object.entries(together)) {
        let source = installPaths.get(relative(combined, file).replaceAll('\\', '/'))!.path
        assert.deepEqual(names, sources[join(root, source)], file)
        assert.ok(names.length > 0, `${file} exports nothing`)
      }

      await inPool([...alone], 8, async ([name, app]) => {
        let files = modules(app)
        if (files.length > 0) assert.equal(Object.keys(await exportsOf(app, files)).length, files.length, name)
      })
    },
  )

  it('compiles every installed file through the asset server of each app', { timeout: 180_000 }, async () => {
    for (let app of [...alone.values(), combined]) {
      let assets = createAssetServer({
        basePath: '/assets',
        rootDir: app,
        allowFiles: ['app/**/public/**'],
        allowPackages: ['remix'],
        watch: false,
      })
      try {
        for (let file of listInstalled(app).filter((path) => /\.(tsx?|css)$/.test(path))) {
          let response = await assets.fetch(new Request(`http://localhost/assets/${file}`))
          assert.equal(response?.status, 200, `${relative(scratch, app)}: ${file}`)
          await response?.arrayBuffer()
        }
      } finally {
        await assets.close()
      }
    }
  })
})
