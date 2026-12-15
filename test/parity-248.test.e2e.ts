import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'
import type { BrowserContext } from 'playwright'

import { createDocsSite } from '../apps/docs/app/router.tsx'
import { href } from '../apps/docs/app/site.ts'
import { createDisclosureExamples } from './fixtures/disclosure/server.tsx'

// Batch #248's own checks of the Collapsible and Pagination examples it
// ported, on the disclosure fixture, and of the Tabs links it kept, on the
// site the docs router renders on demand. It leaves the shared static build to
// the site files, so it runs in any shard.

async function serve(t: TestContext) {
  let examples = await createDisclosureExamples()
  t.after(() => void examples.close())
  return createTestServer(examples.fetch)
}

async function open(t: TestContext) {
  let server = await serve(t)
  let page = await t.serve(server)
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  return { page, server }
}

describe('Batch #248 examples', () => {
  it("switch File tree's sidebar to Outline and back, with file links in the tree", async (t) => {
    let { page } = await open(t)
    let tree = page.locator('[data-example="File tree"]').first()
    let explorer = tree.getByRole('tabpanel', { name: 'Explorer' })
    let components = tree.getByRole('button', { name: 'components' })

    await components.click()
    await tree.getByRole('button', { name: 'ui' }).click()
    assert.equal(await tree.getByRole('link', { name: 'dialog.tsx' }).getAttribute('href'), '#dialog.tsx')

    await tree.getByRole('tab', { name: 'Outline' }).click()
    await tree.getByRole('tabpanel', { name: 'Outline' }).getByText('Open a file to see its outline.').waitFor()
    await explorer.waitFor({ state: 'hidden' })
    assert.equal(await components.isVisible(), false, 'the tree hides with its panel')

    // The hidden panel stays in the document, so the tree comes back with the folders it had open.
    await tree.getByRole('tab', { name: 'Explorer' }).click()
    await explorer.waitFor()
    await tree.getByRole('link', { name: 'dialog.tsx' }).waitFor()
    assert.equal(await components.getAttribute('aria-expanded'), 'true')
    assert.equal(await tree.getByRole('tabpanel').count(), 1)
  })

  it('move the right-to-left pagination to the page the server picked, without JavaScript', async (t) => {
    let server = await serve(t)
    let contexts: BrowserContext[] = []
    t.after(() => Promise.all(contexts.map((context) => context.close())))
    let page = await t.serve(server)
    let context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    contexts.push(context)
    let staticPage = await context.newPage()
    await staticPage.goto('/?page=2')

    let rtl = () => staticPage.getByRole('navigation', { name: 'الصفحات' })
    assert.equal(await rtl().getByRole('link', { name: '٢' }).getAttribute('aria-current'), 'page')

    await rtl().getByRole('link', { name: 'التالي' }).click()
    await staticPage.waitForURL((url) => url.search === '?page=3')
    assert.equal(await rtl().locator('[aria-current="page"]').textContent(), '٣')
    assert.equal(await rtl().getByRole('link', { name: 'التالي' }).getAttribute('href'), '?page=4')
    assert.equal(await rtl().getByRole('link', { name: 'السابق' }).getAttribute('href'), '?page=2')

    await staticPage.goto('/?page=10')
    let next = rtl().locator('[data-slot="pagination-link"]').last()
    assert.equal(await next.getAttribute('aria-disabled'), 'true', 'Next turns off on the last page')
    assert.equal(await next.getAttribute('href'), null)
    assert.equal(await rtl().locator('[aria-current="page"]').textContent(), '١٠')
  })
})

describe("Tabs' earlier example links", () => {
  it('land each removed example on the closest example left, also without JavaScript', async (t) => {
    let tabs = href('docs/components/tabs/')
    let site = await createDocsSite()
    let server = await createTestServer(site.fetch)
    let contexts: BrowserContext[] = []
    t.after(() => Promise.all(contexts.map((context) => context.close())))
    let scripted = await t.serve(server)
    let context = await scripted.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    contexts.push(context)
    let unscripted = await context.newPage()
    for (let [page, javaScript] of [
      [scripted, true],
      [unscripted, false],
    ] as const) {
      await page.setViewportSize({ width: 1280, height: 800 })
      await page.goto(tabs)
      if (javaScript) await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
      for (let [hash, name] of [
        ['#example-basic', 'TabsDemo'],
        ['#example-multiple', 'TabsDemo'],
        ['#example-with-content', 'TabsDemo'],
        ['#example-with-input-and-button', 'TabsDemo'],
        ['#example-variants-alignment', 'TabsLine'],
        ['#example-line-with-content', 'TabsLine'],
      ] as const) {
        await page.goto(`${tabs}${hash}`)
        let target = page.locator(':target')
        let landed = await target.evaluate((node) =>
          node.closest('[data-docs-example]')?.getAttribute('data-docs-example'),
        )
        assert.equal(landed, name, `${hash} (${javaScript})`)
        let preview = await page.locator(`[data-docs-example="${name}"] [data-docs-preview]`).boundingBox()
        assert.ok(preview && preview.y >= 0 && preview.y < 800, `${hash} scrolls its example into view (${javaScript})`)
      }
    }
  })
})
