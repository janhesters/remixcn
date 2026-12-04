// Sidebar 16's parameters and own cases, which test/blocks.test.e2e.ts runs.
import type { Locator } from 'playwright'
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title: 'keeps the sidebar of Sidebar 16 below its header, which stays at the top while the page scrolls',
      async run(t, { open, sidebar }) {
        let page = await open(t, '/sidebar-16')
        let header = await page.locator('header').first().boundingBox()
        let column = await page.locator(`${sidebar} [data-slot="sidebar-container"]`).boundingBox()
        assert.ok(header && column)
        assert.ok(
          column.y >= header.y + header.height - 1,
          `the sidebar starts at ${column.y}px, under ${header.height}px`,
        )

        // Narrow, the sidebar moves into its sheet, which can reset the scroll, so the page scrolls once it settled.
        await page.setViewportSize({ width: 390, height: 720 })
        await page.locator(`${sidebar}[data-mobile="true"]`).waitFor({ state: 'attached' })
        await page.locator(`${sidebar} [data-slot="sidebar-container"]`).waitFor({ state: 'detached' })
        await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))
        await page.evaluate(() => window.scrollTo(0, 400))
        await page.waitForFunction(() => window.scrollY >= 400)
        assert.equal((await page.locator('header').first().boundingBox())?.y, 0)
      },
    },
    {
      title: "keeps Sidebar 16's header controls, two-line rows and account menu as shadcn's block has them",
      async run(t, { open, visit, trigger }) {
        let page = await open(t, '/sidebar-16')
        let box = async (locator: Locator) => {
          let found = await locator.boundingBox()
          assert.ok(found, `${locator} has a box`)
          return found
        }
        let header = page.locator('header').first()
        let headerTrigger = header.getByRole('button', { name: 'Toggle Sidebar' })
        let toggle = await box(headerTrigger)
        assert.deepEqual([toggle.width, toggle.height], [32, 32], "the header's trigger is Base's 32px icon button")
        assert.deepEqual(
          await headerTrigger.locator('svg > *').evaluateAll((nodes) => nodes.map((node) => node.outerHTML)),
          ['<rect width="18" height="18" x="3" y="3" rx="2"></rect>', '<path d="M9 3v18"></path>'],
          "the header's trigger draws Lucide 0.474.0's PanelLeft, as shadcn's block does",
        )
        assert.ok(await header.getByRole('textbox', { name: 'Search' }).isVisible(), 'the search is a plain text field')
        let playground = page.getByRole('link', { name: 'Playground', exact: true })
        assert.equal(
          await playground.evaluate((node) => getComputedStyle(node).paddingInlineEnd),
          '32px',
          "a section's row leaves room for its toggle",
        )

        let user = page.getByRole('button', { name: 'AM Alex Morgan alex@example.com' })
        assert.equal(
          (await box(page.getByRole('link', { name: 'Acme Inc Enterprise' }).getByText('Enterprise'))).height,
          16,
        )
        assert.equal((await box(user.getByText('alex@example.com'))).height, 16)

        await user.click()
        let menu = page.getByRole('menu')
        await menu.waitFor()
        let label = menu.locator('[data-slot="dropdown-menu-label"]')
        assert.equal(await label.evaluate((node) => getComputedStyle(node).fontSize), '14px')
        assert.equal((await box(label)).height, 45.5, "the label is as tall as shadcn's")
        assert.equal(
          Math.round((await box(menu)).width),
          Math.round((await box(user)).width),
          'the menu is as wide as its row',
        )
        await page.keyboard.press('Escape')
        await menu.waitFor({ state: 'hidden' })

        await page.setViewportSize({ width: 390, height: 720 })
        await visit(page, '/sidebar-16')
        await trigger(page).click()
        await page.getByRole('dialog').waitFor()
        let row = page.getByRole('dialog').getByRole('button', { name: 'AM Alex Morgan alex@example.com' })
        await row.click()
        await menu.waitFor()
        assert.equal(
          Math.round((await box(menu)).width),
          Math.round((await box(row)).width),
          'in the drawer, the menu is as wide as its row',
        )
      },
    },
  ],
} satisfies SidebarBlockTests
