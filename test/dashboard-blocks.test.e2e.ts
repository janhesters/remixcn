// Drives the Dashboard block on the fixture's page, as an app would serve it:
// wide and narrow windows in both themes with axe-core, 320px with text at
// 200%, the sidebar's trigger, sheet and Ctrl+B, the chart's time ranges with
// buttons and a select, and the table's selection, pages, rows per page,
// columns, a row's drawer and its inline edits, rows reordered with the
// keyboard and the pointer, and the server's HTML without JavaScript. The
// family's checks run here, and the block's own cases in its module in
// test/blocks/, which test/block-tests.ts loads.
import type { BrowserContext } from 'playwright'
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { afterAll, describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { loadBlockTests, registerBlockCases } from './block-tests.ts'
import type { DashboardBlockTests, DashboardKit, DashboardParams } from './block-tests.ts'
import { blocks as catalogBlocks } from './fixtures/blocks/page.tsx'
import { createBlockExamples } from './fixtures/blocks/server.tsx'

interface OpenOptions {
  javaScript?: boolean
  width?: number
}

/** The file's one fixture server, made on its first use, so the block's modules compile once. */
let shared: ReturnType<typeof createBlockExamples> | undefined

/** Opens the fixture at a path and waits until it hydrated, and records every request but a GET. */
async function open(t: TestContext, path: string, { javaScript = true, width = 1280 }: OpenOptions = {}) {
  let examples = await (shared ??= createBlockExamples())

  let server = await createTestServer(examples.fetch)
  // Cleanups run in the order they're registered, and the server's close waits for every request a context still
  // holds, so close the context first (#93, #198).
  let context: BrowserContext | undefined
  t.after(() => context?.close())
  let page = await t.serve(server)
  if (!javaScript) {
    context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    page = await context.newPage()
  }
  let errors: string[] = []
  let sent: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('request', (request) => {
    if (request.method() !== 'GET') sent.push(`${request.method()} ${request.url()}`)
  })
  await page.setViewportSize({ width, height: 720 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await visit(page, path, javaScript)
  t.after(() => assert.deepEqual(errors, []))
  return { page, sent }
}

type Page = Awaited<ReturnType<typeof open>>['page']
type Locator = ReturnType<Page['locator']>

async function visit(page: Page, path: string, javaScript = true) {
  await page.goto(path, { waitUntil: javaScript ? 'domcontentloaded' : 'load' })
  if (javaScript) await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
}

async function waitForFocus(locator: Locator) {
  await locator.page().waitForFunction((element) => element === document.activeElement, await locator.elementHandle(), {
    timeout: 5_000,
  })
}

const blocks = catalogBlocks.filter((block) => block.category === 'dashboard')
const modules = await loadBlockTests<DashboardBlockTests>(blocks.map((block) => block.name))
const params = new Map<string, DashboardParams>(modules.map(({ name, tests }) => [name, tests.params]))
/** The parameters of a block, from its module. */
const of = (name: string) => params.get(name)!
const kit: DashboardKit = { open, visit, waitForFocus }

describe('the Dashboard block', () => {
  afterAll(async () => {
    await (await shared)?.close()
  })

  it('is the one block of its category', () => {
    assert.deepEqual(
      blocks.map((block) => block.name),
      ['dashboard-01'],
    )
  })

  for (let { name, title } of blocks) {
    it(`renders ${title} at 1280px and 390px in both themes, without an error or an accessibility violation`, async (t) => {
      let { page } = await open(t, `/${name}`)
      let found: string[] = []
      for (let width of [1280, 390]) {
        if (width !== 1280) {
          await page.setViewportSize({ width, height: 720 })
          await visit(page, `/${name}`)
        }
        await of(name).rendered?.(page, width)
        for (let theme of ['light', 'dark']) {
          await page.evaluate((value) => document.documentElement.setAttribute('data-theme', value), theme)
          for (let violation of await findAccessibilityViolations(page)) found.push(`${width}px ${theme}: ${violation}`)
        }
      }
      assert.deepEqual(found, [])
    })
  }

  registerBlockCases(modules, kit)
})
