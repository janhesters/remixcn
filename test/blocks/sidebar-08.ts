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
    {
      title: "shows the whole focus ring of Feedback at the end of Sidebar 08's scrolling drawer",
      async run(t, { open, trigger, waitForFocus }) {
        let page = await open(t, '/sidebar-08', { width: 390 })
        await page.setViewportSize({ width: 390, height: 673 })
        await trigger(page).click()
        let drawer = page.getByRole('dialog')
        await drawer.waitFor()
        let content = drawer.locator('[data-slot="sidebar-content"]')
        assert.ok(
          await content.evaluate((node) => node.scrollHeight > node.clientHeight),
          "the drawer's content scrolls at 673px",
        )
        await drawer.getByRole('link', { name: 'Support' }).focus()
        await page.keyboard.press('Tab')
        let feedback = drawer.getByRole('link', { name: 'Feedback' })
        await waitForFocus(feedback)
        let room = await feedback.evaluate((node) => {
          let style = getComputedStyle(node)
          let ring = parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset)
          let box = node.getBoundingClientRect()
          let scroller = node.closest('[data-slot="sidebar-content"]')!
          let top = scroller.getBoundingClientRect().top + scroller.clientTop
          return { ring, above: box.top - ring - top, below: top + scroller.clientHeight - (box.bottom + ring) }
        })
        assert.ok(room.ring > 0, 'Feedback shows a focus ring')
        assert.ok(room.above >= 0 && room.below >= -0.5, `the ring shows whole: ${JSON.stringify(room)}`)
      },
    },
    {
      title: "keeps a wheel over Sidebar 08's drawer backdrop from moving its page, and a gallery around its frame",
      async run(t, { open, trigger }) {
        let page = await open(t, '/sidebar-08', { width: 390 })
        let wheelOverBackdrop = async (frame: { x: number; y: number }) => {
          await page.mouse.move(frame.x + 330, frame.y + 300)
          for (let step = 0; step < 4; step++) await page.mouse.wheel(0, 200)
          await page.waitForTimeout(500)
        }
        let scrollY = () => page.evaluate(() => window.scrollY)

        await trigger(page).click()
        await page.getByRole('dialog').waitFor()
        await wheelOverBackdrop({ x: 0, y: 0 })
        assert.equal(await scrollY(), 0, 'the page stays still')

        await page.route('**/gallery', (route) =>
          route.fulfill({
            contentType: 'text/html',
            body: '<!doctype html><title>Gallery</title><body style="margin: 0"><p style="height: 120px">Blocks</p><iframe title="Sidebar 08" src="/sidebar-08" style="display: block; width: 360px; height: 673px; border: 0"></iframe><p style="height: 3000px">More blocks</p></body>',
          }),
        )
        await page.goto('/gallery')
        let frame = page.frameLocator('iframe')
        await frame.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
        await page.evaluate(() => window.scrollTo(0, 60))
        await frame.getByRole('button', { name: 'Toggle Sidebar' }).click()
        await frame.getByRole('dialog').waitFor()
        await page.waitForTimeout(300)
        let box = await page.locator('iframe').boundingBox()
        assert.ok(box)
        await wheelOverBackdrop(box)
        assert.equal(await scrollY(), 60, 'the gallery stays still')
        assert.ok(await frame.getByRole('dialog').isVisible(), 'the drawer stays open')
      },
    },
  ],
} satisfies SidebarBlockTests
