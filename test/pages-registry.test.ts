// Builds what the Pages workflow uploads, in its order and with its options:
// the static site, then the registry into its r/ folder. It serves the folder
// at the root, as GitHub Pages serves https://remixcn.com/, checks that pages,
// sitemap, schema, registry and the executable's defaults name that one origin,
// checks the registry against shadcn's schemas and the source manifest,
// registry.json, and installs from it with the packed executable and its MCP
// server, through the registry URL a project names in components.json. The site
// is a copy of the run's shared build, which apps/docs/build.test.ts reads too:
// a build of its own beside that one kept this setup past its three minutes on
// CI's four cores (#328), and on a slow runner the shared build alone took
// longer (#214). The site lane runs build:site's command itself.
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import * as http from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { Client } from '@modelcontextprotocol/client'
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio'
import * as assert from 'remix/assert'
import { createRequestListener } from 'remix/node-fetch-server'
import { after, before, describe, it } from 'remix/test'
import { registryItemSchema, registrySchema } from 'shadcn/schema'

import { buildSite } from '../apps/docs/build.ts'
import { createStaticSite } from '../apps/docs/preview.ts'
import { itemUrl, registryUrl } from '../apps/docs/app/install.ts'
import { homepage as siteHomepage } from '../apps/docs/app/site.ts'
import { defaultDirectories } from '../packages/cli/src/init.ts'
import { configSchemaUrl, defaultRegistryUrl } from '../packages/cli/src/project.ts'
import { createConsumerApp, packCli, runNode as runCli, typecheckApp } from './packed-cli.ts'
import { runNode } from './run-node.ts'
import { siteBuild } from './site-run.ts'
import { createStepLog } from './timed-steps.ts'

const root = fileURLToPath(new URL('..', import.meta.url))
const homepage = 'https://remixcn.com/'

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

const source: { homepage: string; items: SourceItem[] } = JSON.parse(readFileSync(join(root, 'registry.json'), 'utf8'))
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
  let registryBuild: Promise<void> | undefined
  let released: Promise<void> | undefined
  let log: ReturnType<typeof createStepLog> | undefined
  let payloads = new Map<string, Payload>()

  /** The local preview's URL for a URL on the public origin. */
  function local(url: string) {
    assert.ok(url.startsWith(homepage), `${url} is not on ${homepage}`)
    return `${origin}${url.slice(homepage.length)}`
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

    // .github/workflows/pages.yml runs build:site, then build:registry into its r/ folder, with no other options.
    let built = await log.step("the run's site build", () => siteBuild(buildSite, signal))
    await log.step('copy of the site', () => {
      signal.throwIfAborted()
      cpSync(built, site, { recursive: true })
    })
    await log.step('registry build', () => {
      signal.throwIfAborted()
      registryBuild = runNode(['scripts/build-registry.ts', '--out', join(site, 'r')], {
        cwd: root,
        signal,
      })
      return registryBuild
    })

    await log.step(`fetch of ${source.items.length} registry items`, async () => {
      for (let { name } of source.items) payloads.set(name, await fetchJson(`${origin}r/${name}.json`, signal))
    })
    log.end()
  }

  /** Stops the registry build and waits for its process to exit, closes the server and its connections, and removes the folder. Once. */
  function release() {
    log ??= createStepLog('pages-setup')
    released ??= log.step('release of the fixture', async () => {
      setup.abort(new Error('The Pages fixture was released'))
      await registryBuild?.catch(() => {})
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
      ['registry.json', ...names.map((name) => `${name}.json`)].sort(),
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
    assert.ok(text.includes(`Sitemap: ${homepage}sitemap.xml\n`), text)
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
