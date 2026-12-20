// Packs packages/cli as npm would ship it and runs the packed executable, for
// the tests that install into clean Remix apps: test/cli.test.ts and the
// catalog conformance tests.
import { spawn, spawnSync } from 'node:child_process'
import { copyFileSync, cpSync, mkdirSync, symlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'

import { tsc } from '../scripts/typescript.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const cli = join(root, 'packages/cli')

export interface NodeResult {
  status: number | null
  stdout: string
  stderr: string
}

/** Runs a Node script without blocking this process, which serves the registry it fetches. */
export function runNode(args: string[], cwd: string): Promise<NodeResult> {
  return new Promise((resolve) => {
    let child = spawn(process.execPath, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] })
    let stdout = ''
    let stderr = ''
    child.stdout.setEncoding('utf8').on('data', (chunk: string) => (stdout += chunk))
    child.stderr.setEncoding('utf8').on('data', (chunk: string) => (stderr += chunk))
    child.on('close', (status) => resolve({ status, stdout, stderr }))
  })
}

/**
 * Builds the workspace's registry, which registry/manifest.json and
 * registry/items/ assemble, into `out` as `bun run build:registry` does, for
 * the packed executable to install from. `url` names where the folder is
 * served, so its dependency URLs point there, as shadcn's CLI follows them.
 */
export function buildWorkspaceRegistry(out: string, cwd: string, url?: string): Promise<NodeResult> {
  return runNode([join(root, 'scripts/build-registry.ts'), root, '--out', out, ...(url ? ['--url', url] : [])], cwd)
}

export interface PackedCli {
  /** The packed executable, `dist/bin.js` of the unpacked tarball. */
  bin: string
  /** What `npm pack` reported: the tarball's name and the files it holds. */
  packed: { filename: string; files: Array<{ path: string }> }
}

/**
 * Builds packages/cli into a copy inside `scratch`, so it never races the
 * build of packages/cli/dist, packs it with npm and unpacks the tarball.
 */
export function packCli(scratch: string): PackedCli {
  let pkg = join(scratch, 'package-source')
  mkdirSync(pkg)
  for (let file of ['package.json', 'LICENSE', 'README.md', 'components.schema.json', 'THIRD_PARTY_NOTICES.md'])
    copyFileSync(join(cli, file), join(pkg, file))
  let build = spawnSync(
    process.execPath,
    [tsc, '-p', join(cli, 'tsconfig.build.json'), '--outDir', join(pkg, 'dist')],
    { encoding: 'utf8' },
  )
  assert.equal(build.status, 0, build.stdout + build.stderr)

  let pack = spawnSync('npm', ['pack', '--json', '--ignore-scripts', '--pack-destination', scratch], {
    cwd: pkg,
    encoding: 'utf8',
  })
  assert.equal(pack.status, 0, pack.stderr)
  // npm 10 and 11 print a list of packages, npm 12 an object keyed by name.
  let report = JSON.parse(pack.stdout)
  let packed: PackedCli['packed'] = Array.isArray(report) ? report[0] : Object.values<PackedCli['packed']>(report)[0]
  let unpacked = join(scratch, 'unpacked')
  mkdirSync(unpacked)
  let extract = spawnSync('tar', ['-xzf', join(scratch, packed.filename), '-C', unpacked], { encoding: 'utf8' })
  assert.equal(extract.status, 0, extract.stderr)
  return { bin: join(unpacked, 'package/dist/bin.js'), packed }
}

/**
 * Copies the Remix 3.5.0 consumer fixture to `app`, next to the workspace's
 * installed packages, with a components.json that names `registryUrl` and `config`.
 */
export function createConsumerApp(app: string, registryUrl: string, config: Record<string, unknown> = {}) {
  cpSync(join(root, 'test/fixtures/consumer-app'), app, { recursive: true })
  symlinkSync(join(root, 'node_modules'), join(app, 'node_modules'), 'dir')
  writeFileSync(
    join(app, 'components.json'),
    JSON.stringify({ registries: { '@remixcn': `${registryUrl}{name}.json` }, ...config }),
  )
  return app
}

/**
 * Copies the consumer fixture to `app`, then installs `items` into it with the
 * packed executable `bin`: `remixcn init`, which installs the theme, then
 * `remixcn add`.
 */
export async function installInto(bin: string, app: string, registryUrl: string, items: string[]): Promise<string> {
  createConsumerApp(app, registryUrl)
  for (let args of [['init'], ['add', ...items]]) {
    let result = await runNode([bin, ...args, '--cwd', app], app)
    assert.equal(result.status, 0, `remixcn ${args.join(' ')}\n${result.stdout}${result.stderr}`)
  }
  return app
}

/** Runs `task` on each value, at most `limit` at a time, and returns the results in the values' order. */
export async function inPool<T, R>(values: T[], limit: number, task: (value: T) => Promise<R>): Promise<R[]> {
  let results: R[] = []
  let next = 0
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (next < values.length) {
        let index = next++
        results[index] = await task(values[index]!)
      }
    }),
  )
  return results
}

/** Type-checks `app` with its own tsconfig.json, the consumer fixture's settings. */
export function typecheckApp(app: string) {
  return spawnSync(process.execPath, [tsc, '--noEmit', '--pretty', 'false', '-p', app], { encoding: 'utf8' })
}
