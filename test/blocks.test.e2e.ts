// Drives the Sidebar blocks on the fixture's pages, as an app would serve
// them: every block on wide and narrow windows in both themes, the narrow
// sheet and the focus it gives back, and collapsing with the trigger and the
// keyboard shortcut. Each block's own interactions, such as nested menus and
// dropdown menus from the keyboard and the server's HTML without JavaScript,
// are the cases of its module in test/blocks/, which test/block-tests.ts loads.
import type { BrowserContext } from 'playwright'
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { afterAll, describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { loadBlockTests, registerBlockCases } from './block-tests.ts'
import type { SidebarBlockTests, SidebarKit } from './block-tests.ts'
import { blocks as catalogBlocks } from './fixtures/blocks/page.tsx'
import { createBlockExamples } from './fixtures/blocks/server.tsx'

interface OpenOptions {
  javaScript?: boolean
  width?: number
}

/**
 * The file's one fixture server, made on its first use. Its asset server
 * compiles each block's modules once, so the file's tests don't each compile
 * all 16 blocks again, which cost about a quarter of the file's time.
 */
let shared: ReturnType<typeof createBlockExamples> | undefined

/**
 * Opens the fixture at a block and waits until it hydrated. The navigation
 * waits for the document only, and hydration gets its own limit, as in
 * test/sidebar.test.e2e.ts.
 */
async function open(t: TestContext, path: string, { javaScript = true, width = 1280 }: OpenOptions = {}) {
  let examples = await (shared ??= createBlockExamples())

  let server = await createTestServer(examples.fetch)
  // Cleanups run in the order they're registered, and the server's close waits for every request a context still
  // holds, so close the context first. In CI, a test without JavaScript stalled in that close (#93, #198).
  let context: BrowserContext | undefined
  t.after(() => context?.close())
  let page = await t.serve(server)
  if (!javaScript) {
    context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    page = await context.newPage()
  }
  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.setViewportSize({ width, height: 720 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await visit(page, path, javaScript)
  t.after(() => assert.deepEqual(errors, []))
  return page
}

type Page = Awaited<ReturnType<typeof open>>

async function visit(page: Page, path: string, javaScript = true) {
  await page.goto(path, { waitUntil: 'domcontentloaded' })
  if (javaScript) await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
}

const sidebar = '[data-slot="sidebar"]'

/** The trigger the page shows, in its header or its inset. */
function trigger(page: Page) {
  return page.locator('[data-slot="sidebar-trigger"]:visible').first()
}

/** The collapsible sidebar's state: the first sidebar that has one. */
function state(page: Page) {
  return page.locator(`${sidebar}[data-state]`).first().getAttribute('data-state')
}

async function isFocused(locator: ReturnType<Page['locator']>) {
  return locator.evaluate((element) => element === document.activeElement)
}

async function waitForFocus(locator: ReturnType<Page['locator']>) {
  await locator.evaluate(
    (element) =>
      new Promise<void>((resolve, reject) => {
        let started = performance.now()
        let check = () => {
          if (element === document.activeElement) resolve()
          else if (performance.now() - started > 5_000) reject(new Error('It never took focus'))
          else requestAnimationFrame(check)
        }
        check()
      }),
  )
}

const blocks = catalogBlocks.filter((block) => block.category === 'sidebar')
const modules = await loadBlockTests<SidebarBlockTests>(blocks.map((block) => block.name))
const triggered = blocks.filter((_, index) => modules[index]!.tests.params.trigger)
const kit: SidebarKit = { open, visit, sidebar, trigger, isFocused, waitForFocus }

describe('the Sidebar blocks', () => {
  afterAll(async () => {
    await (await shared)?.close()
  })

  // One test per block, so each stays well within the runner's 60-second limit on a slow machine. The theme
  // is only data-theme on <html>, as the fixture's ?theme= sets it, so each width loads once and flips it.
  for (let block of blocks) {
    it(`renders ${block.title} at 1280px and 390px in both themes, without an error or an accessibility violation`, async (t) => {
      let page = await open(t, `/${block.name}`)
      let found: string[] = []
      for (let width of [1280, 390]) {
        if (width !== 1280) {
          await page.setViewportSize({ width, height: 720 })
          await visit(page, `/${block.name}`)
        }
        // Sidebar 10's page actions are a sidebar in a popover, open from the start, not the page's sidebar.
        let shown = await page.locator(`${sidebar}:not([data-slot="popover-content"] *):visible`).count()
        // Narrow, every sidebar waits behind its trigger, apart from Sidebar 13's, which its dialog hides.
        if (width === 1280) assert.ok(shown > 0, `${block.name} shows a sidebar at ${width}px`)
        else assert.equal(shown, 0, `${block.name} hides its sidebar at ${width}px`)
        for (let theme of ['light', 'dark']) {
          await page.evaluate((value) => document.documentElement.setAttribute('data-theme', value), theme)
          for (let violation of await findAccessibilityViolations(page)) found.push(`${width}px ${theme}: ${violation}`)
        }
      }
      assert.deepEqual(found, [])
    })
  }

  it('opens every sidebar as a sheet on a narrow window, and gives focus back to its trigger when Escape closes it', async (t) => {
    let page = await open(t, `/${triggered[0]!.name}`, { width: 390 })
    for (let block of triggered) {
      await visit(page, `/${block.name}`)
      let button = trigger(page)
      await button.click()
      let sheet = page.getByRole('dialog')
      await sheet.waitFor()
      assert.equal(await sheet.getAttribute('data-slot'), 'sidebar', `${block.name} shows its sidebar in the sheet`)
      await page.keyboard.press('Escape')
      await sheet.waitFor({ state: 'hidden' })
      await waitForFocus(button)
    }
  })

  it('collapses and expands every sidebar with its trigger and Ctrl+B on a wide window', async (t) => {
    let page = await open(t, `/${triggered[0]!.name}`)
    for (let block of triggered) {
      await visit(page, `/${block.name}`)
      assert.equal(await state(page), 'expanded', block.name)
      await trigger(page).focus()
      await page.keyboard.press('Enter')
      await page.locator(`${sidebar}[data-state="collapsed"]`).first().waitFor({ state: 'attached' })
      await page.keyboard.press('ControlOrMeta+b')
      await page.locator(`${sidebar}[data-state="expanded"]`).first().waitFor({ state: 'attached' })
    }
  })

  registerBlockCases(modules, kit)
})
