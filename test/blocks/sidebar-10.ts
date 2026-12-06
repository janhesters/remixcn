// Sidebar 10's parameters and own cases, which test/blocks.test.e2e.ts runs.
import type { Locator } from 'playwright'
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title: 'opens the page actions of Sidebar 10 in a popover as the page loads, and gives focus back to its button',
      async run(t, { open, waitForFocus }) {
        let page = await open(t, '/sidebar-10')
        let actions = page.getByRole('button', { name: 'Page actions' })
        let popover = page.getByLabel('Page actions').and(page.locator(':popover-open'))
        await popover.waitFor()
        await waitForFocus(popover.getByRole('button', { name: 'Customize Page' }))
        await page.keyboard.press('Escape')
        await popover.waitFor({ state: 'hidden' })
        await waitForFocus(actions)
        await actions.click()
        await popover.waitFor()
        assert.ok(await popover.getByRole('button', { name: 'Copy Link' }).isVisible())
      },
    },
    {
      title: "keeps Sidebar 10's pages on one line and its team menu as shadcn's block has them",
      async run(t, { open }) {
        let page = await open(t, '/sidebar-10')
        let height = async (locator: Locator) => (await locator.boundingBox())?.height
        let favorite = page.getByRole('link', { name: 'Project Management & Task Tracking' }).first()
        assert.equal(await height(favorite), 32, 'a favorite keeps to one 32px row')
        assert.equal(await favorite.getAttribute('title'), 'Project Management & Task Tracking')
        await page.locator('summary', { hasText: 'Personal Life Management pages' }).click()
        let subpage = page.getByRole('link', { name: 'Personal Growth & Learning Goals' })
        assert.equal(await height(subpage), 28, "a workspace's page keeps to one 28px row")

        let team = page.getByRole('button', { name: 'Acme Inc' })
        await team.click()
        let menu = page.getByRole('menu')
        await menu.waitFor()
        assert.deepEqual(
          await menu.getByRole('menuitem').evaluateAll((items) => items.map((item) => item.textContent?.trim())),
          ['Acme Inc⌘1', 'Acme Corp.⌘2', 'Evil Corp.⌘3', 'Add team'],
        )
        await menu.getByRole('menuitem', { name: /Evil Corp\./ }).click()
        await page.getByRole('button', { name: 'Evil Corp.' }).waitFor()
      },
    },
    {
      title: "fills Sidebar 10's page with its two tiles on wide and narrow windows",
      async run(t, { open, visit }) {
        let page = await open(t, '/sidebar-10')
        let tiles = page.locator('[data-slot="sidebar-inset"] > div:last-child > div')
        let heights = async () =>
          (await tiles.evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().height))).map(Math.round)
        let [intro, text] = await heights()
        assert.ok(intro! < 96, `the first tile gives up some of its 96px for the second, as shadcn's does (${intro}px)`)
        assert.ok(text! > 400, `the second tile fills the page (${text}px)`)
        await page.setViewportSize({ width: 390, height: 720 })
        await visit(page, '/sidebar-10')
        ;[intro, text] = await heights()
        assert.ok(intro! > 0 && text! > 400, `both tiles show at 390px (${intro}px and ${text}px)`)
      },
    },
    {
      title: "lets the pointer and the keyboard reach Export in Sidebar 10's page actions at 390 by 500",
      async run(t, { open, visit, waitForFocus }) {
        let page = await open(t, '/sidebar-10', { width: 390 })
        await page.setViewportSize({ width: 390, height: 500 })
        await visit(page, '/sidebar-10')
        let popover = page.getByLabel('Page actions').and(page.locator(':popover-open'))
        await popover.waitFor()
        let exportAction = popover.getByRole('button', { name: 'Export' })
        await exportAction.evaluate((node) => {
          ;(window as { presses?: number }).presses = 0
          node.addEventListener('click', () => (window as { presses?: number }).presses!++)
        })
        let presses = () => page.evaluate(() => (window as { presses?: number }).presses)
        let [popup, action] = await Promise.all([popover.boundingBox(), exportAction.boundingBox()])
        assert.ok(popup && action)
        assert.ok(popup.y + popup.height <= 500, 'the popover fits the window')
        assert.ok(action.y > popup.y + popup.height, 'Export starts below the popover, out of view')

        await page.mouse.move(popup.x + popup.width / 2, popup.y + popup.height / 2)
        for (let step = 0; step < 4; step++) await page.mouse.wheel(0, 150)
        await page.waitForFunction(
          (node) => {
            let box = node.getBoundingClientRect()
            return document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2) === node
          },
          await exportAction.elementHandle(),
          { timeout: 5_000 },
        )
        let shown = (await exportAction.boundingBox())!
        await page.mouse.click(shown.x + shown.width / 2, shown.y + shown.height / 2)
        assert.equal(await presses(), 1, 'a click reaches Export')

        await popover.getByRole('button', { name: 'Import' }).focus()
        await page.keyboard.press('Tab')
        await waitForFocus(exportAction)
        await page.keyboard.press('Enter')
        assert.equal(await presses(), 2, 'Enter reaches Export')
      },
    },
  ],
} satisfies SidebarBlockTests
