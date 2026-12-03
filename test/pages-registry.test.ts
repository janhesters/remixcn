// Builds what the Pages workflow uploads, in its order: the static site, then
// the registry into its r/ folder. It serves the folder at the root, as
// GitHub Pages serves https://remixcn.com/, and checks the registry against
// shadcn's schemas and the source manifest, registry.json. The site is a copy
// of the run's shared build, which apps/docs/build.test.ts reads too: a build
// of its own beside that one kept this setup past its three minutes on CI's
// four cores (#328). The site lane runs build:site's command itself.
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import * as http from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import * as assert from 'remix/assert'
import { createRequestListener } from 'remix/node-fetch-server'
import { after, before, describe, it } from 'remix/test'
import { registryItemSchema, registrySchema } from 'shadcn/schema'

import { buildSite } from '../apps/docs/build.ts'
import { createStaticSite } from '../apps/docs/preview.ts'
import { itemUrl, registryUrl } from '../apps/docs/app/install.ts'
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
 * The setup's limit, three minutes (#328). The setup stops itself there and
 * releases its fixture, since the runner skips the after hooks of a suite whose
 * setup failed or ran out of time; the hook's own limit leaves it room to.
 * REMIXCN_PAGES_SETUP_MS shortens it, for test/pages-registry-setup.test.ts only.
 */
const setupLimit = Number(process.env.REMIXCN_PAGES_SETUP_MS) || 180_000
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

    // .github/workflows/pages.yml runs build:site, then build:registry into its r/ folder.
    let built = await log.step("the run's site build", () => siteBuild(buildSite, signal))
    await log.step('copy of the site', () => {
      signal.throwIfAborted()
      cpSync(built, site, { recursive: true })
    })
    await log.step('registry build', () => {
      signal.throwIfAborted()
      registryBuild = runNode(['scripts/build-registry.ts', '--out', join(site, 'r'), '--url', `${origin}r/`], {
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
        .map((name) => `${origin}r/${name}.json`)
      assert.deepEqual(payloads.get(item.name)!.registryDependencies ?? [], expected, item.name)
    }

    let urls = new Set([...payloads.values()].flatMap((payload) => payload.registryDependencies ?? []))
    for (let url of urls) {
      let name = /\/r\/([a-z0-9-]+)\.json$/.exec(url)?.[1]
      assert.equal((await fetchJson(url)).name, name, url)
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

    let byUrl = new Map([...payloads.values()].map((payload) => [`${origin}r/${payload.name}.json`, payload]))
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
})
