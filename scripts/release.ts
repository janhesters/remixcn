// Builds and checks the release artifacts of one commit (#39): the npm tarball
// of remixcn, as Jan publishes it, and the GitHub Pages site with its registry,
// as the Pages workflow builds it. It records their checksums, the source
// commit, the catalog's coverage and the notices in manifest.json, and proves
// that the packed executable starts, installs source from the site and serves
// MCP from a folder outside the repository with nothing but the tarball
// installed. It publishes and deploys nothing. docs/release.md holds Jan's steps.
// Usage: bun run release [--out dist/release] [--allow-dirty]
import { spawn, spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import * as http from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { basename, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { createRequestListener } from 'remix/node-fetch-server'

import { createStaticSite } from '../apps/docs/preview.ts'
import { homepage } from '../packages/cli/src/homepage.ts'
import { configSchemaUrl, defaultRegistryUrl } from '../packages/cli/src/project.ts'
import { generateReport, narrativePath, reportFile } from './conformance.ts'
import {
  checkPackageCredentials,
  checkPackedFiles,
  checkReleaseUrls,
  checkReleaseVersion,
  checkSiteFiles,
  countByType,
  readCanonicalUrl,
  readSitemapUrls,
  releasePackageJson,
} from './release-artifacts.ts'
import type { PackageManifest } from './release-artifacts.ts'
import { readRegistryItems } from './registry-manifest.ts'
import { checksumList, listFiles, sha256 } from './site-checksums.ts'
import { tsc } from './typescript.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const repository = 'https://github.com/janhesters/remixcn'
const cli = join(root, 'packages/cli')
/** Marks a release build, so the next build replaces it and never another folder. */
const marker = '.remixcn-release'
const minute = 60_000

interface RunResult {
  status: number | null
  stdout: string
  stderr: string
}

class ReleaseError extends Error {}

function fail(...problems: string[]): never {
  throw new ReleaseError(problems.join('\n'))
}

function readJson<T = any>(file: string): T {
  return JSON.parse(readFileSync(file, 'utf8'))
}

function step(message: string) {
  process.stdout.write(`✓ ${message}\n`)
}

/**
 * Runs a command without blocking this process, which serves the site the
 * executable installs from. It stops the command at `limit`, and reports that
 * as a failure.
 */
function run(
  command: string,
  args: string[],
  options: { cwd: string; limit: number; env?: NodeJS.ProcessEnv },
): Promise<RunResult> {
  return new Promise((done) => {
    let child = spawn(command, args, { cwd: options.cwd, env: options.env, stdio: ['pipe', 'pipe', 'pipe'] })
    let stdout = ''
    let stderr = ''
    let timer = setTimeout(() => {
      stderr += `\nStopped after ${options.limit / 1000}s`
      child.kill('SIGKILL')
    }, options.limit)
    child.stdout.setEncoding('utf8').on('data', (chunk: string) => (stdout += chunk))
    child.stderr.setEncoding('utf8').on('data', (chunk: string) => (stderr += chunk))
    child.on('error', (error) => (stderr += `\n${error.message}`))
    child.on('close', (status) => {
      clearTimeout(timer)
      done({ status, stdout, stderr })
    })
    child.stdin.end()
  })
}

function expectSuccess(name: string, result: RunResult) {
  if (result.status !== 0) fail(`${name} exited with ${result.status}:\n${result.stdout}${result.stderr}`)
  return result
}

function git(...args: string[]) {
  let result = spawnSync('git', args, { cwd: root, encoding: 'utf8' })
  if (result.status !== 0) fail(`git ${args.join(' ')} failed:\n${result.stderr}`)
  return result.stdout.trim()
}

/** An environment for the smoke tests without this workspace's Node settings, so nothing resolves from it. */
function cleanEnvironment(): NodeJS.ProcessEnv {
  let { NODE_OPTIONS: _options, NODE_PATH: _path, ...env } = process.env
  return { ...env, npm_config_update_notifier: 'false', npm_config_fund: 'false', npm_config_audit: 'false' }
}

/** Prepares the output folder. It replaces only an earlier release build, never a folder with other files. */
function prepareOut(out: string) {
  if (existsSync(out) && readdirSync(out).length > 0 && !existsSync(join(out, marker))) {
    fail(`${out} holds files that aren't a release build, so the release won't replace it`)
  }
  rmSync(out, { recursive: true, force: true })
  mkdirSync(out, { recursive: true })
  writeFileSync(join(out, marker), '')
}

function sourceModules() {
  return readdirSync(join(cli, 'src'), { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.ts') && !file.includes('.test.'))
    .map((file) => file.replaceAll('\\', '/'))
    .sort()
}

/** Stages packages/cli with its release package.json, builds it, packs it with npm, and checks the tarball's files and their contents. */
async function packCli(out: string, pkg: PackageManifest) {
  let staging = join(out, '.package')
  mkdirSync(staging)
  try {
    for (let file of ['LICENSE', 'README.md', 'THIRD_PARTY_NOTICES.md', 'components.schema.json']) {
      cpSync(join(cli, file), join(staging, file))
    }
    writeFileSync(join(staging, 'package.json'), `${JSON.stringify(releasePackageJson(pkg), null, 2)}\n`)
    expectSuccess(
      'tsc -p packages/cli/tsconfig.build.json',
      await run(process.execPath, [tsc, '-p', join(cli, 'tsconfig.build.json'), '--outDir', join(staging, 'dist')], {
        cwd: root,
        limit: 5 * minute,
      }),
    )
    let pack = expectSuccess(
      'npm pack',
      await run('npm', ['pack', '--json', '--ignore-scripts', '--pack-destination', out], {
        cwd: staging,
        limit: 2 * minute,
        env: cleanEnvironment(),
      }),
    )
    // npm 10 and 11 print a list of packages, npm 12 an object keyed by name.
    let report = JSON.parse(pack.stdout)
    let packed: {
      filename: string
      integrity: string
      shasum: string
      size: number
      unpackedSize: number
      files: Array<{ path: string; size: number }>
    } = Array.isArray(report) ? report[0] : Object.values<any>(report)[0]
    let files = packed.files.map((file) => file.path).sort()
    let problems = [...checkPackedFiles(files, sourceModules()), ...checkPackageCredentials(staging)]
    if (problems.length > 0) fail(...problems)
    return { ...packed, filename: basename(packed.filename), files }
  } finally {
    rmSync(staging, { recursive: true, force: true })
  }
}

/** Builds the site as the Pages workflow does: build:site, which writes the checked registry into its r/ folder (#943). */
async function buildSite(site: string) {
  expectSuccess(
    'build:site',
    await run(process.execPath, ['--import', 'remix/node-tsx', 'apps/docs/build.ts', '--out', site], {
      cwd: root,
      limit: 10 * minute,
    }),
  )
}

/** Checks the site's files, its addresses, and that every registry dependency loads from the homepage's r/ folder. */
function checkSite(site: string) {
  let files = listFiles(site)
  let problems = checkSiteFiles(files)
  if (problems.length > 0) fail(...problems)

  let pages = files.filter((file) => file.endsWith('index.html'))
  let canonicalUrls = pages.flatMap((file) => readCanonicalUrl(readFileSync(join(site, file), 'utf8')) ?? [])
  problems.push(
    ...checkReleaseUrls({
      homepage,
      packageHomepage: readJson(join(cli, 'package.json')).homepage,
      registryHomepage: readJson(join(site, 'r/registry.json')).homepage,
      catalogHomepage: readJson(join(root, 'registry/catalog.json')).homepage,
      defaultRegistryUrl,
      schemaUrl: configSchemaUrl,
      schemaId: readJson(join(site, 'schema/components.json')).$id,
      sitemapUrls: readSitemapUrls(readFileSync(join(site, 'sitemap.xml'), 'utf8')),
      canonicalUrls,
    }),
  )

  let items = files.filter((file) => /^r\/[^/]+\.json$/.test(file) && file !== 'r/registry.json')
  for (let file of items) {
    for (let dependency of readJson(join(site, file)).registryDependencies ?? []) {
      if (!dependency.startsWith(`${homepage}r/`))
        problems.push(`${file} depends on ${dependency}, outside ${homepage}r/`)
    }
  }
  if (problems.length > 0) fail(...problems)
  return { files: files.length, pages: pages.length, canonicalUrls: canonicalUrls.length, items: items.length }
}

/**
 * Sends MCP requests to `remixcn mcp` on stdin, one per line, and reads its
 * responses by id. It closes stdin only once every request has its response,
 * since the end of input cancels the calls still running.
 */
function askMcp(bin: string, cwd: string): Promise<{ protocolVersion: string; tools: string[] }> {
  let requests = [
    {
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'release-smoke', version: '1' } },
    },
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    { jsonrpc: '2.0', id: 2, method: 'tools/list' },
    {
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/call',
      params: { name: 'search_items_in_registries', arguments: { registries: ['@remixcn'], query: 'button' } },
    },
  ]
  let expected = requests.filter((request) => 'id' in request).length

  return new Promise((done, reject) => {
    let child = spawn(bin, ['mcp'], { cwd, env: cleanEnvironment(), stdio: ['pipe', 'pipe', 'pipe'] })
    let responses = new Map<number, any>()
    let buffered = ''
    let stderr = ''
    let timer = setTimeout(() => {
      stderr += `\nStopped after ${minute / 1000}s`
      child.kill('SIGKILL')
    }, minute)
    child.stderr.setEncoding('utf8').on('data', (chunk: string) => (stderr += chunk))
    child.stdout.setEncoding('utf8').on('data', (chunk: string) => {
      buffered += chunk
      let lines = buffered.split('\n')
      buffered = lines.pop()!
      for (let line of lines.filter(Boolean)) {
        let message = JSON.parse(line)
        responses.set(message.id, message)
      }
      if (responses.size === expected) child.stdin.end()
    })
    child.on('error', reject)
    child.on('close', (status) => {
      clearTimeout(timer)
      try {
        if (status !== 0) fail(`remixcn mcp exited with ${status}:\n${stderr}`)
        let initialized = responses.get(1)?.result
        let tools: string[] = responses.get(2)?.result?.tools?.map((tool: { name: string }) => tool.name) ?? []
        let search = responses.get(3)?.result
        let text: string = search?.content?.map((part: { text?: string }) => part.text ?? '').join('') ?? ''
        if (initialized?.serverInfo?.name !== 'remixcn') fail(`remixcn mcp didn't initialize:\n${stderr}`)
        if (tools.length !== 7) fail(`remixcn mcp listed ${tools.length} tools, not 7: ${tools.join(', ')}`)
        if (search?.isError || !text.includes('npx remixcn add button`')) {
          fail(`remixcn mcp didn't find Button in the site's registry:\n${text}${stderr}`)
        }
        done({ protocolVersion: initialized.protocolVersion, tools })
      } catch (error) {
        reject(error)
      }
    })
    child.stdin.write(requests.map((request) => JSON.stringify(request)).join('\n') + '\n')
  })
}

/**
 * Installs the tarball alone into a fresh folder outside the repository, then
 * runs the installed executable: --version, init and add into a copy of the
 * consumer fixture from the site served locally, and its MCP server.
 */
export async function smokeTest(tarball: string, site: string, version: string) {
  let scratch = mkdtempSync(join(tmpdir(), 'remixcn-release-smoke-'))
  if (!relative(root, scratch).startsWith('..')) fail(`${scratch} is inside the repository`)
  let server = http.createServer(createRequestListener(createStaticSite(site, '/')))
  try {
    await new Promise<void>((ready) => server.listen(0, '127.0.0.1', ready))
    let origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}/`

    let project = join(scratch, 'project')
    mkdirSync(project)
    writeFileSync(join(project, 'package.json'), '{ "name": "release-smoke", "private": true }\n')
    expectSuccess(
      'npm install of the tarball',
      await run(
        'npm',
        ['install', '--offline', '--ignore-scripts', '--no-package-lock', '--no-audit', '--no-fund', tarball],
        { cwd: project, limit: 2 * minute, env: cleanEnvironment() },
      ),
    )
    let installed = readdirSync(join(project, 'node_modules')).filter(
      (name) => name !== '.bin' && name !== '.package-lock.json',
    )
    if (installed.join(',') !== 'remixcn')
      fail(`installing the tarball added ${installed.join(', ')}, not remixcn alone`)
    let bin = join(project, 'node_modules/.bin/remixcn')

    let printed = expectSuccess(
      'remixcn --version',
      await run(bin, ['--version'], { cwd: scratch, limit: minute, env: cleanEnvironment() }),
    )
    if (printed.stdout !== `${version}\n`) fail(`remixcn --version printed ${JSON.stringify(printed.stdout)}`)

    let app = join(scratch, 'app')
    cpSync(join(root, 'test/fixtures/consumer-app'), app, {
      recursive: true,
      filter: (source) => !source.split(/[\\/]/).includes('node_modules'),
    })
    writeFileSync(
      join(app, 'components.json'),
      JSON.stringify({ registries: { '@remixcn': `${origin}r/{name}.json` } }),
    )
    for (let args of [['init'], ['add', 'button', 'dialog']]) {
      expectSuccess(
        `remixcn ${args.join(' ')}`,
        await run(bin, [...args, '--cwd', app], { cwd: scratch, limit: 2 * minute, env: cleanEnvironment() }),
      )
    }
    let ui = join(app, 'app/ui/public')
    let sources = readdirSync(ui, { recursive: true, encoding: 'utf8' }).filter((file) => /\.tsx?$/.test(file))
    for (let file of ['components/ui/button.tsx', 'components/ui/dialog.tsx']) {
      if (!sources.includes(file)) fail(`remixcn add installed no ${file}: ${sources.join(', ')}`)
    }
    if (!readFileSync(join(ui, 'components/ui/button.tsx'), 'utf8').startsWith(`// RemixCN Button: ${homepage}\n`)) {
      fail(`the installed Button's header doesn't name ${homepage}`)
    }
    let aliased = sources.filter((file) => readFileSync(join(ui, file), 'utf8').includes("from '#remixcn/"))
    if (aliased.length > 0) fail(`remixcn add left #remixcn/ imports in ${aliased.join(', ')}`)
    for (let notice of ['LICENSE', 'THIRD_PARTY_NOTICES.md']) {
      if (readFileSync(join(ui, 'lib/remixcn', notice), 'utf8') !== readFileSync(join(root, notice), 'utf8')) {
        fail(`the installed ${notice} differs from the repository's`)
      }
    }

    let mcp = await askMcp(bin, app)
    return { installedPackages: installed, installedFiles: sources.length, mcp }
  } finally {
    server.closeAllConnections()
    await new Promise((closed) => server.close(closed))
    rmSync(scratch, { recursive: true, force: true })
  }
}

async function release(out: string, allowDirty: boolean) {
  let commit = git('rev-parse', 'HEAD')
  let dirty = git('status', '--porcelain') !== ''
  if (dirty && !allowDirty) {
    fail('The working tree has changes. Build a release from a clean checkout of the reviewed commit.')
  }
  let pkg = readJson<PackageManifest>(join(cli, 'package.json'))
  let versionProblems = checkReleaseVersion(pkg.version)
  if (versionProblems.length > 0) fail(...versionProblems)
  step(`Source: ${commit}${dirty ? ', with uncommitted changes' : ''}`)

  let conformance = generateReport(`${repository}/blob/${commit}/docs`)
  if (conformance.text === undefined) fail(...conformance.problems.map((problem) => `conformance: ${problem}`))
  let report = conformance.text
  step(`The catalog conformance gate passes for all ${conformance.rows.length} entries`)

  prepareOut(out)
  writeFileSync(join(out, reportFile), report)
  step(`Wrote the conformance report to ${reportFile}`)

  let packed = await packCli(out, pkg)
  let tarball = join(out, packed.filename)
  step(`Packed ${packed.filename}: ${packed.files.length} files, ${packed.size} bytes`)

  let site = join(out, 'site')
  await buildSite(site)
  let siteFacts = checkSite(site)
  step(
    `Built the site: ${siteFacts.files} files, ${siteFacts.pages} pages, ${siteFacts.items} registry items, all on ${homepage}`,
  )

  let secrets = spawnSync(process.execPath, ['scripts/check-secrets.ts', out], { cwd: root, encoding: 'utf8' })
  if (secrets.status !== 0) fail(`check:secrets found problems in ${out}:\n${secrets.stderr}`)
  step("No credentials in the package's files or the site")

  let smoke = await smokeTest(tarball, site, pkg.version)
  step(
    `Outside the repository, the tarball installed alone, and its remixcn installed ${smoke.installedFiles} files and served ${smoke.mcp.tools.length} MCP tools`,
  )

  let siteSums = checksumList(site)
  writeFileSync(join(out, 'site.SHA256SUMS'), siteSums)
  let tarballSha256 = sha256(readFileSync(tarball))
  let reportSha256 = sha256(report)
  writeFileSync(
    join(out, 'SHA256SUMS'),
    `${tarballSha256}  ${packed.filename}\n${sha256(siteSums)}  site.SHA256SUMS\n${reportSha256}  ${reportFile}\n`,
  )

  let catalog = readJson(join(root, 'registry/catalog.json'))
  let registry = { items: readRegistryItems(root) }
  let shipped = new Set(registry.items.map((item) => item.name))
  let workspace = readJson(join(root, 'package.json'))
  let npmVersion = spawnSync('npm', ['--version'], { encoding: 'utf8' }).stdout.trim()
  let manifest = {
    name: 'remixcn',
    version: pkg.version,
    homepage,
    source: {
      repository,
      commit,
      tree: git('rev-parse', 'HEAD^{tree}'),
      dirty,
    },
    built: { node: process.versions.node, npm: npmVersion, packageManager: workspace.packageManager },
    npm: {
      file: packed.filename,
      sha256: tarballSha256,
      integrity: packed.integrity,
      shasum: packed.shasum,
      size: packed.size,
      unpackedSize: packed.unpackedSize,
      files: packed.files,
      engines: pkg.engines,
      dependencies: {},
    },
    site: {
      folder: 'site',
      files: siteFacts.files,
      pages: siteFacts.pages,
      registryItems: siteFacts.items,
      checksums: { file: 'site.SHA256SUMS', sha256: sha256(siteSums) },
      urls: {
        site: homepage,
        registry: `${homepage}r/registry.json`,
        items: defaultRegistryUrl,
        schema: configSchemaUrl,
        sitemap: `${homepage}sitemap.xml`,
        llms: `${homepage}llms.txt`,
      },
    },
    coverage: {
      remix: workspace.devDependencies.remix,
      upstream: catalog.upstream,
      catalog: {
        entries: catalog.entries.length,
        helpers: catalog.helpers.length,
        patterns: catalog.patterns.length,
        blocks: catalog.blocks.items.length,
      },
      registry: { items: registry.items.length, byType: countByType(registry.items) },
      unshipped: [...catalog.entries, ...catalog.helpers, ...catalog.patterns]
        .map((entry: { name: string }) => entry.name)
        .filter((name: string) => !shipped.has(name)),
      conformance: {
        report: reportFile,
        sha256: reportSha256,
        narrative: narrativePath,
        entries: conformance.rows.length,
        problems: 0,
      },
    },
    notices: {
      license: { file: 'LICENSE', license: 'MIT', sha256: sha256(readFileSync(join(root, 'LICENSE'))) },
      thirdParty: {
        file: 'THIRD_PARTY_NOTICES.md',
        sha256: sha256(readFileSync(join(root, 'THIRD_PARTY_NOTICES.md'))),
      },
      shippedIn: ['the npm tarball', 'r/licenses.json, which every registry item depends on'],
    },
    smoke,
  }
  writeFileSync(join(out, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
  step(
    `Wrote manifest.json, SHA256SUMS and site.SHA256SUMS beside the report into ${relative(process.cwd(), out) || out}`,
  )
  process.stdout.write(`\n  ${tarballSha256}  ${packed.filename}\n  ${sha256(siteSums)}  site.SHA256SUMS\n`)
}

if (import.meta.main) {
  let { values } = parseArgs({ options: { out: { type: 'string' }, 'allow-dirty': { type: 'boolean' } } })
  let out = resolve(values.out ?? join(root, 'dist/release'))
  try {
    await release(out, values['allow-dirty'] ?? false)
  } catch (error) {
    let message = error instanceof Error ? (error instanceof ReleaseError ? error.message : error.stack) : String(error)
    for (let line of String(message).split('\n')) process.stderr.write(`✗ ${line}\n`)
    process.exitCode = 1
  }
}
