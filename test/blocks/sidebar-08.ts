// Sidebar 08's parameters and own cases, which test/blocks.test.e2e.ts runs.
import type { Locator } from 'playwright'
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title: 'opens nested menus from the keyboard, in Sidebar 08',
      async run(t, { open }) {
        let page = await open(t, '/sidebar-08')
        let toggle = page.locator('summary', { hasText: 'Models pages' })
        await toggle.focus()
        await page.keyboard.press('Space')
        await page.getByRole('link', { name: 'Genesis' }).waitFor()
      },
    },
    {
      title: "keeps Sidebar 08's two-line rows and account menu as shadcn's block has them",
      async run(t, { open, visit, trigger }) {
        let page = await open(t, '/sidebar-08')
        let height = async (locator: Locator) => {
          let found = await locator.boundingBox()
          assert.ok(found, `${locator} has a box`)
          return found.height
        }
        let user = page.getByRole('button', { name: 'AM Alex Morgan alex@example.com' })
        assert.equal(await height(page.getByRole('link', { name: 'Acme Inc Enterprise' }).getByText('Enterprise')), 16)
        assert.equal(await height(user.getByText('alex@example.com')), 16)

        await user.click()
        let menu = page.getByRole('menu')
        await menu.waitFor()
        let label = menu.locator('[data-slot="dropdown-menu-label"]')
        assert.equal(await label.evaluate((node) => getComputedStyle(node).fontSize), '14px')
        assert.equal(await height(label), 45.5, "the label is as tall as shadcn's")
        await page.keyboard.press('Escape')
        await menu.waitFor({ state: 'hidden' })

        await page.setViewportSize({ width: 390, height: 720 })
        await visit(page, '/sidebar-08')
        await trigger(page).click()
        await page.getByRole('dialog').waitFor()
        let row = page.getByRole('dialog').getByRole('button', { name: 'AM Alex Morgan alex@example.com' })
        await row.click()
        await menu.waitFor()
        let [rowBox, menuBox] = await Promise.all([row.boundingBox(), menu.boundingBox()])
        assert.ok(rowBox && menuBox)
        assert.equal(
          Math.round(menuBox.width),
          Math.round(rowBox.width),
          'in the drawer, the menu is as wide as its row',
        )
      },
    },
  ],
} satisfies SidebarBlockTests
