// Builds what the Pages workflow uploads, with its options: the static site,
// with the checked registry the site build writes into its r/ folder (#943). It serves the folder
// at the root, as GitHub Pages serves https://remixcn.com/, checks that pages,
// sitemap, schema, registry and the executable's defaults name that one origin,
// checks the registry against shadcn's schemas and the source manifest,
// registry.json, and installs from it with the packed executable and its MCP
// server, through the registry URL a project names in components.json. It also
// runs the site build on a copy of the registry that passes the core build,
// `remixcn build`, but not shadcn's schema, and checks that it stops there with
// the schema's problem, while the same registry unchanged, the valid control,
// ships what the core build writes (#1122). The site
// is a copy of the run's shared build, which apps/docs/build.test.ts reads too:
// a build of its own beside that one kept this setup past its three minutes on
// CI's four cores (#328), and on a slow runner the shared build alone took
// longer (#214). Whichever file claims that build runs build:site's command
// and checks its report on stdout (test/site-command.ts, #781).
import { createHash } from 'node:crypto'
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import * as http from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

import { Client } from '@modelcontextprotocol/client'
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio'
import * as assert from 'remix/assert'
import { createRequestListener } from 'remix/node-fetch-server'
import { after, before, describe, it } from 'remix/test'
import { registryItemSchema, registrySchema } from 'shadcn/schema'

import { createStaticSite } from '../apps/docs/preview.ts'
import { aiCrawlers } from '../apps/docs/app/catalog.ts'
import { itemUrl, packageImports, registryUrl, rewriteOption, shadcnComponentsJson } from '../apps/docs/app/install.ts'
import { mcpWalkthrough } from '../apps/docs/app/tools.ts'
import { homepage as siteHomepage } from '../apps/docs/app/site.ts'
import { defaultDirectories } from '../packages/cli/src/init.ts'
import { presetAssetFiles } from '../packages/cli/src/preset-asset-files.ts'
import { configSchemaUrl, defaultRegistryUrl } from '../packages/cli/src/project.ts'
import { itemsFolder, readRegistryManifest } from '../scripts/registry-manifest.ts'
import { startMcp } from './mcp-client.ts'
import { createConsumerApp, packCli, runNode as runCli, typecheckApp } from './packed-cli.ts'
import { buildSiteArgs, buildSiteCommand } from './site-command.ts'
import { siteBuild } from './site-run.ts'
import { createStepLog } from './timed-steps.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const homepage = 'https://remixcn.com/'
const shadcn = join(root, 'node_modules/shadcn/dist/index.js')

/** A server render of Dialog from `from`, which a test writes into an app and runs there. */
function dialogRender(from: string) {
  return `import { renderToString } from 'remix/component/server'

import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '${from}'

process.stdout.write(
  await renderToString(
    <Dialog>
      <DialogTrigger>Delete invoice</DialogTrigger>
      <DialogContent>
        <DialogTitle>Delete INV-2026-0001?</DialogTitle>
      </DialogContent>
    </Dialog>,
  ),
)
`
}

interface SourceItem {
  name: string
  type: string
  registryDependencies?: string[]
  files: Array<{ path: string; type: string; target: string }>
}

interface Payload extends SourceItem {
  $schema: string
  meta: Record<string, unknown>
  files: Array<{ path: string; type: string; target: string; content: string }>
}

const source = readRegistryManifest(root).registry as unknown as { homepage: string; items: SourceItem[] }
const remix = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).devDependencies.remix

/**
 * The setup's limit, four minutes. Three kept a build of its own (#328), but
 * main's shared build took up to 167 seconds of them, and 183 on a slow runner
 * (#214); four stay inside the server lane's six-minute deadline in CI with
 * room for the files that read the build after it. The setup stops itself
 * there and releases its fixture, since the runner skips the after hooks of a
 * suite whose setup failed or ran out of time; the hook's own limit leaves it
 * room to.
 * REMIXCN_PAGES_SETUP_MS shortens it, for test/pages-registry-setup.test.ts only.
 */
const setupLimit = Number(process.env.REMIXCN_PAGES_SETUP_MS) || 240_000
const releaseRoom = 10_000

describe('the Pages artifact', () => {
  let scratch = ''
  let site = ''
  let origin = ''
  let server: http.Server | undefined
  let setup = new AbortController()
  let released: Promise<void> | undefined
  let log: ReturnType<typeof createStepLog> | undefined
  let payloads = new Map<string, Payload>()

  /** The local preview's URL for a URL on the public origin. */
  function local(url: string) {
    assert.ok(url.startsWith(homepage), `${url} is not on ${homepage}`)
    return `${origin}${url.slice(homepage.length)}`
  }

  /**
   * Node options that send a child's requests to the public origin to the local preview, as if the artifact were
   * live, since the payloads name each dependency by its public URL.
   */
  function servedLocally() {
    let code = `let send = globalThis.fetch
globalThis.fetch = (input, init) => {
  let url = input instanceof Request ? input.url : String(input)
  if (!url.startsWith(${JSON.stringify(homepage)})) return send(input, init)
  let moved = ${JSON.stringify(origin)} + url.slice(${homepage.length})
  return send(input instanceof Request ? new Request(moved, input) : moved, init)
}`
    return ['--import', `data:text/javascript,${encodeURIComponent(code)}`]
  }

  async function fetchJson(url: string, signal?: AbortSignal) {
    let response = await fetch(url, { signal })
    assert.equal(response.status, 200, url)
    assert.match(response.headers.get('content-type') ?? '', /^application\/json/, url)
    return response.json()
  }

  async function prepare(log: ReturnType<typeof createStepLog>, signal: AbortSignal) {
    await log.step('scratch folder and server', async () => {
      scratch = mkdtempSync(join(tmpdir(), 'remixcn-pages-'))
      site = join(scratch, 'site')
      server = http.createServer(createRequestListener(createStaticSite(site, '/')))
      await new Promise<void>((resolve) => server?.listen(0, '127.0.0.1', resolve))
      origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}/`
    })

    // .github/workflows/pages.yml runs build:site with no other options, and deploys the registry it writes into r/.
    let built = await log.step("the run's site build", () =>
      siteBuild((folder) => buildSiteCommand(folder, signal), signal),
    )
    await log.step('copy of the site', () => {
      signal.throwIfAborted()
      cpSync(built, site, { recursive: true })
    })

    await log.step(`fetch of ${source.items.length} registry items`, async () => {
      for (let { name } of source.items) payloads.set(name, await fetchJson(`${origin}r/${name}.json`, signal))
    })
    log.end()
  }

  /** Stops the setup, closes the server and its connections, and removes the folder. Once. */
  function release() {
    log ??= createStepLog('pages-setup')
    released ??= log.step('release of the fixture', async () => {
      setup.abort(new Error('The Pages fixture was released'))
      if (server?.listening) {
        let closed = new Promise((resolve) => server?.close(resolve))
        server.closeAllConnections()
        await closed
      }
      if (scratch) rmSync(scratch, { recursive: true, force: true })
    })
    return released
  }

  before(
    async () => {
      let steps = (log = createStepLog('pages-setup'))
      let timer: NodeJS.Timeout | undefined
      let expired = new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          let step = steps.running()
          reject(
            new Error(`The Pages setup ran past its limit of ${setupLimit / 1000}s${step ? ` during ${step}` : ''}`),
          )
        }, setupLimit)
      })
      let preparing = prepare(steps, setup.signal)
      preparing.catch(() => {})
      try {
        await Promise.race([preparing, expired])
      } catch (error) {
        await release()
        throw error
      } finally {
        clearTimeout(timer)
      }
    },
    { timeout: setupLimit + releaseRoom },
  )

  after(() => release())

  it("serves the index and one payload per source item, each in shadcn's schema, beside the site", async () => {
    let index = await fetchJson(`${origin}r/registry.json`)
    let result = registrySchema.safeParse(index)
    assert.ok(result.success, result.error?.message)
    assert.equal(index.homepage, homepage)
    assert.equal(source.homepage, homepage)

    let names = source.items.map((item) => item.name).sort()
    assert.deepEqual(
      index.items.map((item: SourceItem) => item.name),
      names,
    )
    assert.deepEqual(
      readdirSync(join(site, 'r')).sort(),
      ['presets', 'registry.json', ...names.map((name) => `${name}.json`)].sort(),
    )
    assert.equal(payloads.size, names.length)

    for (let [name, payload] of payloads) {
      let item = registryItemSchema.safeParse(payload)
      assert.ok(item.success, `${name}: ${item.error?.message}`)
      assert.deepEqual(
        index.items.find((entry: SourceItem) => entry.name === name).files,
        payload.files.map(({ content: _content, ...file }) => file),
        name,
      )
    }

    let home = await fetch(origin)
    assert.equal(home.status, 200)
    assert.match(await home.text(), /<title>RemixCN - shadcn components for Remix V3<\/title>/)
  })

  it('serves every preset font file and its license beside the payloads, as registry/presets holds them', async () => {
    let fonts = Object.keys(presetAssetFiles).filter((path) => path.startsWith('registry/presets/fonts/'))
    let served = readdirSync(join(site, 'r/presets'), { recursive: true, encoding: 'utf8' })
      .map((file) => `registry/presets/${file.replaceAll('\\', '/')}`)
      .filter((path) => path.split('/').length === 5)
    assert.deepEqual(served.sort(), fonts.sort())
    for (let path of fonts) {
      let response = await fetch(`${origin}r/${path.slice('registry/'.length)}`)
      assert.equal(response.status, 200, path)
      assert.deepEqual(
        new Uint8Array(await response.arrayBuffer()),
        new Uint8Array(readFileSync(join(root, path))),
        path,
      )
    }
  })

  it('ships every source file as it is, with the homepage, license and Remix version in its meta', () => {
    for (let item of source.items) {
      let payload = payloads.get(item.name)!
      assert.deepEqual(payload.meta.homepage, homepage, item.name)
      assert.equal(payload.meta.license, 'MIT', item.name)
      assert.equal(payload.meta.remix, remix, item.name)
      assert.equal(payload.type, item.type, item.name)
      assert.deepEqual(
        payload.files.map(({ content: _content, ...file }) => file),
        item.files,
        item.name,
      )
      for (let file of payload.files) {
        let text = readFileSync(join(root, file.path), 'utf8').replace(/^﻿/, '').replace(/\r\n?/g, '\n')
        assert.equal(file.content, text, `${item.name}: ${file.path}`)
      }
    }
  })

  it('names each dependency by the URL of its payload beside it, and every URL serves that item', async () => {
    for (let item of source.items) {
      let expected = [...new Set(item.registryDependencies ?? [])]
        .map((dependency) => dependency.replace(/^@remixcn\//, ''))
        .sort()
        .map((name) => `${homepage}r/${name}.json`)
      assert.deepEqual(payloads.get(item.name)!.registryDependencies ?? [], expected, item.name)
    }

    let urls = new Set([...payloads.values()].flatMap((payload) => payload.registryDependencies ?? []))
    for (let url of urls) {
      let name = /\/r\/([a-z0-9-]+)\.json$/.exec(url)?.[1]
      assert.equal((await fetchJson(local(url))).name, name, url)
    }
  })

  it('installs the license texts with every item that ships source', () => {
    let licenses = payloads.get('licenses')!
    assert.deepEqual(
      licenses.files.map((file) => [file.target, file.content]),
      [
        ['@lib/remixcn/LICENSE', readFileSync(join(root, 'LICENSE'), 'utf8')],
        ['@lib/remixcn/THIRD_PARTY_NOTICES.md', readFileSync(join(root, 'THIRD_PARTY_NOTICES.md'), 'utf8')],
      ],
    )

    let byUrl = new Map([...payloads.values()].map((payload) => [`${homepage}r/${payload.name}.json`, payload]))
    function closure(payload: Payload, seen = new Set<string>()): Set<string> {
      if (seen.has(payload.name)) return seen
      seen.add(payload.name)
      for (let url of payload.registryDependencies ?? []) closure(byUrl.get(url)!, seen)
      return seen
    }
    for (let payload of payloads.values()) {
      if (payload.files.some((file) => file.path.startsWith('registry/'))) {
        assert.ok(closure(payload).has('licenses'), payload.name)
      }
    }
  })

  /**
   * A workspace in the scratch folder whose registry inputs are copies: registry/, with its item files, and
   * the license texts. `edit` may change one item's file. Its other files link to the repository's,
   * apps/docs/build.ts too, so the site build run through that link builds this workspace's registry beside
   * the repository's site.
   */
  function registryWorkspace(name: string, edit?: { item: string; change: (item: Record<string, unknown>) => void }) {
    let workspace = join(scratch, name)
    let copies = new Set(['registry', 'LICENSE', 'THIRD_PARTY_NOTICES.md'])
    mkdirSync(join(workspace, 'apps/docs'), { recursive: true })
    for (let entry of readdirSync(root)) {
      if (['.git', 'dist', 'apps'].includes(entry)) continue
      if (copies.has(entry)) cpSync(join(root, entry), join(workspace, entry), { recursive: true })
      else symlinkSync(join(root, entry), join(workspace, entry))
    }
    for (let entry of readdirSync(join(root, 'apps'))) {
      if (entry !== 'docs') symlinkSync(join(root, 'apps', entry), join(workspace, 'apps', entry))
    }
    for (let entry of readdirSync(join(root, 'apps/docs'))) {
      symlinkSync(join(root, 'apps/docs', entry), join(workspace, 'apps/docs', entry))
    }
    if (edit) {
      let file = join(workspace, itemsFolder, `${edit.item}.json`)
      let item = JSON.parse(readFileSync(file, 'utf8'))
      edit.change(item)
      writeFileSync(file, `${JSON.stringify(item, null, 2)}\n`)
    }
    return workspace
  }

  /**
   * The core registry build, `remixcn build` run from source, without the checks the site build adds. It
   * takes a root registry.json, so it builds a copy of the workspace's registry files beside the manifest
   * their item files assemble, as a registry built with the published executable keeps it.
   */
  function coreBuild(workspace: string, out: string) {
    let core = `${workspace}-core`
    for (let entry of ['registry', 'LICENSE', 'THIRD_PARTY_NOTICES.md'])
      cpSync(join(workspace, entry), join(core, entry), { recursive: true })
    rmSync(join(core, itemsFolder), { recursive: true })
    rmSync(join(core, 'registry/manifest.json'))
    writeFileSync(join(core, 'registry.json'), JSON.stringify(readRegistryManifest(workspace).registry, null, 2))
    return runCli([join(root, 'packages/cli/src/bin.ts'), 'build', join(core, 'registry.json'), '--output', out], root)
  }

  /** Each file's path under `folder` and its SHA-256. */
  function digests(folder: string) {
    return new Map(
      readdirSync(folder, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => join(entry.parentPath, entry.name))
        .map((file) => [relative(folder, file), createHash('sha256').update(readFileSync(file)).digest('hex')] as const)
        .sort(([a], [b]) => a.localeCompare(b)),
    )
  }

  it(
    "ships the payloads the core build writes from the same registry, as the valid control of the site build's checks",
    { timeout: 60_000 },
    async () => {
      // The run's site build, by build:site as the Pages workflow runs it, built these same item files and passed.
      let workspace = registryWorkspace('valid-registry')
      assert.deepEqual(readRegistryManifest(workspace).registry, readRegistryManifest(root).registry)

      let out = join(scratch, 'valid-core')
      let core = await coreBuild(workspace, out)

      assert.equal(core.status, 0, core.stdout + core.stderr)
      assert.match(core.stdout, new RegExp(`^✓ Built ${source.items.length} items: `))
      assert.deepEqual(digests(join(site, 'r')), digests(out))
    },
  )

  it(
    "refuses a registry that passes the core build but not shadcn's schema, and leaves the earlier site as it was",
    { timeout: 120_000 },
    async () => {
      // shadcn's schema takes an item's $schema only as text, which the core build neither checks nor ships.
      let workspace = registryWorkspace('invalid-registry', {
        item: 'accordion',
        change: (item) => {
          item.$schema = 1
        },
      })

      let core = await coreBuild(workspace, join(scratch, 'invalid-core'))
      assert.equal(core.status, 0, core.stdout + core.stderr)
      assert.match(core.stdout, new RegExp(`^✓ Built ${source.items.length} items: `))

      let parent = join(scratch, 'invalid-site')
      let earlier = join(parent, 'site')
      mkdirSync(earlier, { recursive: true })
      writeFileSync(join(earlier, '.nojekyll'), '')
      writeFileSync(join(earlier, 'index.html'), '<h1>Earlier</h1>\n')

      // build:site's own arguments. --preserve-symlinks-main keeps build.ts at the workspace's path,
      // so it builds the workspace's registry.
      let script = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).scripts['build:site']
      let built = await runCli(['--preserve-symlinks-main', ...buildSiteArgs(script), '--out', earlier], workspace)

      assert.equal(built.status, 1, built.stdout + built.stderr)
      assert.deepEqual(
        built.stderr.split('\n').filter((line) => line.startsWith('✗ ')),
        [
          "✗ registry/items/accordion.json: does not match shadcn's registry-item schema at $schema: Invalid input: expected string, received number",
          '✗ 1 problem(s). Nothing was written.',
        ],
      )
      assert.doesNotMatch(built.stdout, /✓ Built/)
      assert.deepEqual(readdirSync(parent), ['site'])
      assert.deepEqual(readdirSync(earlier).sort(), ['.nojekyll', 'index.html'])
      assert.equal(readFileSync(join(earlier, 'index.html'), 'utf8'), '<h1>Earlier</h1>\n')
    },
  )

  it('publishes the registry URL and the shadcn commands in the Installation guide', async () => {
    let response = await fetch(`${origin}docs/installation/`)
    assert.equal(response.status, 200)
    // The text the page shows: a command's colored pieces are spans.
    let html = (await response.text()).replace(/<[^>]*>/g, '')

    for (let text of [registryUrl, itemUrl('button'), 'npx shadcn@latest add @remixcn/button']) {
      assert.ok(html.includes(text), text)
    }
  })

  it('names one public origin and path in the executable, the site, its pages, sitemap, llms.txt and schema', async () => {
    assert.equal(siteHomepage, homepage)
    assert.equal(defaultRegistryUrl, `${homepage}r/{name}.json`)
    assert.equal(configSchemaUrl, `${homepage}schema/components.json`)

    let schema = await fetchJson(`${origin}schema/components.json`)
    assert.equal(schema.$id, configSchemaUrl)

    let sitemap = await (await fetch(`${origin}sitemap.xml`)).text()
    let pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]!)
    assert.ok(pages.includes(homepage) && pages.includes(`${homepage}docs/components/button/`), sitemap)
    for (let page of pages) {
      let response = await fetch(local(page))
      assert.equal(response.status, 200, page)
      let html = await response.text()
      assert.ok(html.includes(`<link rel="canonical" href="${page}"`), `${page}: canonical link`)
      assert.ok(html.includes(`<meta property="og:url" content="${page}"`), `${page}: og:url`)
    }

    let llms = await (await fetch(`${origin}llms.txt`)).text()
    let links = [...llms.matchAll(/https?:\/\/[^\s)>]+/g)].map((match) => match[0])
    let own = links.filter((link) => !/^https:\/\/(github\.com|ui\.shadcn\.com)\//.test(link))
    assert.ok(own.length > 0, llms)
    for (let link of own) assert.ok(link.startsWith(homepage), `llms.txt: ${link}`)
    for (let link of own.filter((link) => !/\{|%7B/i.test(link))) {
      assert.equal((await fetch(local(link))).status, 200, `llms.txt: ${link}`)
    }
  })

  it('serves nested routes and their assets from the root, as GitHub Pages does', async () => {
    for (let page of [
      '',
      'docs/installation/',
      'docs/components/button/',
      'docs/ai-elements/chat/',
      'blocks/sidebar/',
    ]) {
      let response = await fetch(`${origin}${page}`)
      assert.equal(response.status, 200, page)
      let html = await response.text()
      // The site's own files: stylesheets, scripts, modules, icons and the article's Markdown. Examples link
      // routes of their own app, such as /invoices, which the preview's guard keeps on the page.
      let urls = new Set(
        [...html.matchAll(/<link [^>]*href="(\/[^"#]*)"|"(\/assets\/[^"#]+)"/g)].map(
          (match) => (match[1] ?? match[2])!,
        ),
      )
      assert.ok(
        [...urls].some((url) => url.endsWith('.css')),
        `${page}: a stylesheet`,
      )
      assert.ok(
        [...urls].some((url) => url.endsWith('.js')),
        `${page}: a script`,
      )
      for (let url of [...urls].filter((url) => !(url.startsWith('/assets/') && url.endsWith('/')))) {
        assert.ok(!url.startsWith('/remixcn/'), `${page}: ${url} names the old project path`)
        assert.equal((await fetch(new URL(url, origin), { redirect: 'manual' })).status, 200, `${page}: ${url}`)
      }
    }

    let slashless = await fetch(`${origin}docs/components/button`, { redirect: 'manual' })
    assert.equal(slashless.status, 301)
    assert.equal(new URL(slashless.headers.get('location')!, origin).pathname, '/docs/components/button/')
    let missing = await fetch(`${origin}docs/missing/`)
    assert.equal(missing.status, 404)
    assert.match(await missing.text(), /<title>[^<]*RemixCN/)
  })

  it('serves robots.txt, the sitemap, the share images, the icons and the manifest from the root with their types', async () => {
    let robots = await fetch(`${origin}robots.txt`)
    assert.equal(robots.status, 200)
    assert.match(robots.headers.get('content-type') ?? '', /^text\/plain/)
    let text = await robots.text()
    assert.match(text, /^User-agent: \*\nAllow: \/\n/)
    let groups = text
      .split('\n\n')
      .map((group) => group.trim().split('\n'))
      .filter((lines) => lines[0]!.startsWith('User-agent: '))
    for (let agent of ['*', ...aiCrawlers]) {
      let group = groups.filter((lines) => lines[0] === `User-agent: ${agent}`)
      assert.deepEqual(group, [[`User-agent: ${agent}`, 'Allow: /']], agent)
    }
    assert.equal(aiCrawlers.length, 8)
    assert.ok(text.includes(`Sitemap: ${homepage}sitemap.xml\n`), text)
    let llms = /^# .*?(https:\/\/\S+\/llms\.txt)$/m.exec(text)?.[1]
    assert.equal(llms, `${homepage}llms.txt`)
    assert.equal((await fetch(local(llms!))).status, 200)
    let sitemap = await fetch(local(text.match(/^Sitemap: (\S+)$/m)![1]!))
    assert.equal(sitemap.status, 200)
    assert.match(sitemap.headers.get('content-type') ?? '', /^application\/xml/)

    let button = await (await fetch(`${origin}docs/components/button/`)).text()
    let image = /<meta property="og:image" content="([^"]*)"/.exec(button)![1]!
    let types: Array<[string, RegExp]> = [
      [local(image), /^image\/png$/],
      [`${origin}favicon.ico`, /^image\/x-icon$/],
      [`${origin}apple-touch-icon.png`, /^image\/png$/],
      [`${origin}favicon.svg`, /^image\/svg\+xml$/],
      [`${origin}site.webmanifest`, /^application\/manifest\+json$/],
    ]
    for (let [url, type] of types) {
      let response = await fetch(url)
      assert.equal(response.status, 200, url)
      assert.match(response.headers.get('content-type') ?? '', type, url)
    }
  })

  it('serves llms.txt, llms-full.txt and the Markdown twins with their types, and links each twin from its page', async () => {
    let text = async (path: string, type: RegExp) => {
      let response = await fetch(`${origin}${path}`)
      assert.equal(response.status, 200, path)
      assert.match(response.headers.get('content-type') ?? '', type, path)
      return response.text()
    }
    let llms = await text('llms.txt', /^text\/plain/)
    assert.ok(llms.startsWith('# RemixCN\n'))
    assert.ok(llms.includes(`(${homepage}llms-full.txt)`))
    let full = await text('llms-full.txt', /^text\/plain/)
    assert.ok(full.includes(`\nurl: "${homepage}docs/components/dialog/"\n`))

    for (let [page, twin] of [
      ['', 'index.md'],
      ['docs/', 'docs/index.md'],
      ['docs/components/dialog/', 'docs/components/dialog.md'],
      ['docs/ai-elements/chat/', 'docs/ai-elements/chat.md'],
      ['blocks/login/', 'blocks/login.md'],
      ['blocks/view/login-01/', 'blocks/view/login-01.md'],
      ['docs/missing/', '404.md'],
    ]) {
      let html = await (await fetch(`${origin}${page}`)).text()
      assert.ok(html.includes(`<link rel="alternate" type="text/markdown" href="/${twin}"`), `${page} links ${twin}`)
      let markdown = await text(twin, /^text\/markdown/)
      assert.ok(markdown.startsWith('---\ntitle: '), twin)
      assert.ok(llms.includes(`(${homepage}${twin})`) === (twin !== '404.md'), `llms.txt and ${twin}`)
    }
    assert.equal(await text('docs.md', /^text\/markdown/), await text('docs/index.md', /^text\/markdown/))
  })

  it(
    "follows Dialog's Markdown Manual in a clean app: its own files, and each file another item ships from that item's files to copy",
    { timeout: 120_000 },
    async () => {
      /** The files a Markdown file shows to copy, by path: a code span with the path, then a fence titled with it. */
      let filesIn = (markdown: string) =>
        new Map(
          [...markdown.matchAll(/^`([^`\n]+)`\n\n(`{3,})[^\n]* title="\1"\n([\s\S]*?)\n\2$/gm)].map(
            (match) => [match[1]!, `${match[3]!}\n`] as const,
          ),
        )
      let markdown = await (await fetch(`${origin}docs/components/dialog.md`)).text()
      let manual = markdown.slice(
        markdown.indexOf('\n### Manual\n'),
        markdown.indexOf('\n## ', markdown.indexOf('\n### Manual\n')),
      )
      // The Manual gives a direct copy instruction and links the guide that explains shared files and relative imports.
      assert.ok(
        manual.includes(
          `\nCopy each file to the path above it, as [Manual](${homepage}docs/installation/#manual) explains.\n`,
        ),
        manual.slice(0, 400),
      )
      let guide = await (await fetch(`${origin}docs/installation.md`)).text()
      assert.ok(guide.includes('The files import each other by relative paths already.'), 'the guide explains imports')
      let files = filesIn(manual)
      for (let [, path, url] of manual.matchAll(/^`([^`\n]+)`: copy it from \[[^\]]*\]\(([^)\s]+)\)/gm)) {
        let response = await fetch(local(url!))
        assert.equal(response.status, 200, url)
        assert.match(response.headers.get('content-type') ?? '', /^text\/markdown/, url)
        let code = filesIn(await response.text()).get(path!)
        assert.ok(code, `${url} holds ${path}`)
        files.set(path!, code)
      }
      assert.ok(
        files.has('app/ui/public/components/ui/dialog.tsx') && files.has('app/ui/public/components/ui/button.tsx'),
      )
      assert.ok(files.has('app/ui/public/lib/remixcn/LICENSE') && files.has('app/ui/public/lib/theme.css'))

      let app = join(scratch, 'markdown-manual')
      cpSync(join(root, 'test/fixtures/consumer-app'), app, { recursive: true })
      symlinkSync(join(root, 'node_modules'), join(app, 'node_modules'), 'dir')
      for (let [path, code] of files) {
        assert.ok(!code.includes("'#remixcn/"), `${path} imports by relative paths`)
        mkdirSync(dirname(join(app, path)), { recursive: true })
        writeFileSync(join(app, path), code)
      }
      writeFileSync(join(app, 'app/render.tsx'), dialogRender('./ui/public/components/ui/dialog.tsx'))
      let typecheck = typecheckApp(app)
      assert.equal(typecheck.status, 0, typecheck.stdout + typecheck.stderr)
      let rendered = await runCli(['--import', 'remix/node-tsx', 'app/render.tsx'], app)
      assert.equal(rendered.status, 0, rendered.stderr)
      assert.match(rendered.stdout, /<dialog\b[^>]*>[\s\S]*Delete INV-2026-0001\?/)
    },
  )

  it(
    "follows the MCP guide in a clean app: lists, finds and views Dialog with shadcn's server, reads its source with shadcn's CLI, gets its add command and runs it",
    { timeout: 240_000 },
    async () => {
      // shadcn's server and CLI, in an app with the Installation guide's shadcn settings, naming the preview as @remixcn.
      let other = createConsumerApp(join(scratch, 'mcp-shadcn'), `${origin}r/`)
      let { registries: _registries, ...settings } = shadcnComponentsJson
      writeFileSync(
        join(other, 'components.json'),
        JSON.stringify({ ...settings, registries: { '@remixcn': `${origin}r/{name}.json` } }, null, 2),
      )
      let pkg = JSON.parse(readFileSync(join(other, 'package.json'), 'utf8'))
      writeFileSync(join(other, 'package.json'), JSON.stringify({ ...pkg, imports: packageImports }, null, 2))
      let tsconfig = JSON.parse(readFileSync(join(other, 'tsconfig.json'), 'utf8'))
      delete tsconfig.compilerOptions[rewriteOption]
      writeFileSync(join(other, 'tsconfig.json'), JSON.stringify(tsconfig, null, 2))
      assert.equal(shadcnComponentsJson.registries['@remixcn'], `${homepage}r/{name}.json`)

      let mcp = startMcp(shadcn, other)
      let shadcnCommand = ''
      try {
        await mcp.initialize()
        assert.match(await mcp.callTool(mcpWalkthrough.list.name, mcpWalkthrough.list.arguments), /@remixcn\//)
        assert.match(await mcp.callTool(mcpWalkthrough.search.name, mcpWalkthrough.search.arguments), /dialog/)
        let view = await mcp.callTool(mcpWalkthrough.view.name, mcpWalkthrough.view.arguments)
        assert.match(view, /## dialog\n/)
        assert.match(view, /\*\*Type:\*\* registry:ui\n\*\*Files:\*\* 1 file/)
        assert.doesNotMatch(
          view,
          /export function Dialog\(/,
          'the guide says the view tool returns details, not source',
        )
        shadcnCommand = await mcp.callTool(mcpWalkthrough.add.name, mcpWalkthrough.add.arguments)
      } finally {
        mcp.close()
      }
      assert.ok(shadcnCommand.includes(mcpWalkthrough.command), shadcnCommand)
      let source = await runCli(
        [...servedLocally(), shadcn, ...mcpWalkthrough.source.replace(/^npx shadcn@latest /, '').split(' ')],
        other,
      )
      assert.equal(source.status, 0, source.stdout + source.stderr)
      assert.match(source.stdout, /export function Dialog\(/)
      assert.equal(existsSync(join(other, defaultDirectories.ui)), false, 'reading the source installed files')
      let args = mcpWalkthrough.command.replace(/^npx shadcn@latest /, '').split(' ')
      let installed = await runCli([...servedLocally(), shadcn, ...args, '--yes'], other)
      assert.equal(installed.status, 0, installed.stdout + installed.stderr)
      writeFileSync(join(other, 'app/render.tsx'), dialogRender('#remixcn/ui/dialog.tsx'))
      let checked = typecheckApp(other)
      assert.equal(checked.status, 0, checked.stdout + checked.stderr)
      let shown = await runCli(['--import', 'remix/node-tsx', 'app/render.tsx'], other)
      assert.equal(shown.status, 0, shown.stderr)
      assert.match(shown.stdout, /<dialog\b[^>]*>[\s\S]*Delete INV-2026-0001\?/)
    },
  )

  it(
    'installs from the local preview with the packed executable and lists it over MCP, through the registry URL components.json names',
    { timeout: 180_000 },
    async () => {
      let packing = join(scratch, 'cli')
      mkdirSync(packing)
      let { bin } = packCli(packing)
      let app = createConsumerApp(join(scratch, 'app'), `${origin}r/`)
      for (let args of [['init'], ['add', 'button', 'dialog']]) {
        let result = await runCli([bin, ...args, '--cwd', app], app)
        assert.equal(result.status, 0, `remixcn ${args.join(' ')}\n${result.stdout}${result.stderr}`)
      }

      let config = JSON.parse(readFileSync(join(app, 'components.json'), 'utf8'))
      assert.equal(config.$schema, configSchemaUrl)
      assert.deepEqual(config.registries, { '@remixcn': `${origin}r/{name}.json` })
      let button = readFileSync(join(app, defaultDirectories.ui, 'button.tsx'), 'utf8')
      assert.ok(button.startsWith(`// RemixCN Button: ${homepage}\n`), button.slice(0, 200))
      for (let file of [
        join(defaultDirectories.ui, 'dialog.tsx'),
        join(defaultDirectories.lib, 'theme.css'),
        join(defaultDirectories.lib, 'remixcn/LICENSE'),
      ]) {
        assert.ok(readFileSync(join(app, file), 'utf8').length > 0, file)
      }
      let typecheck = typecheckApp(app)
      assert.equal(typecheck.status, 0, typecheck.stdout + typecheck.stderr)

      let client = new Client(
        { name: 'remixcn-release-test', version: '1.0.0' },
        { versionNegotiation: { mode: 'auto' } },
      )
      await client.connect(
        new StdioClientTransport({ command: process.execPath, args: [bin, 'mcp'], cwd: app, stderr: 'pipe' }),
      )
      try {
        let call = async (name: string, args: Record<string, unknown>) => {
          let result = await client.callTool({ name, arguments: args })
          assert.equal(result.isError, false, JSON.stringify(result))
          return (result.content as Array<{ text: string }>)[0]!.text
        }
        assert.match(await call('get_project_registries', {}), /- @remixcn\n/)
        let list = await call('list_items_in_registries', { limit: 0 })
        for (let item of source.items) assert.ok(list.includes(`- ${item.name} (${item.type})`), item.name)
        assert.match(await call('view_items_in_registries', { items: ['dialog'] }), /export function Dialog\(/)
        assert.equal(await call('get_add_command_for_items', { items: ['@remixcn/button'] }), 'npx remixcn add button')
      } finally {
        await client.close()
      }
    },
  )
})
