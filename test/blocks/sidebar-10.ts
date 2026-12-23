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
      title: 'opens the page actions of Sidebar 10 from their button without JavaScript, and closes them with Escape',
      async run(t, { open }) {
        let page = await open(t, '/sidebar-10', { javaScript: false })
        let actions = page.getByRole('button', { name: 'Page actions' })
        let popover = page.getByLabel('Page actions').and(page.locator('[popover]'))
        let target = await actions.getAttribute('popovertarget')
        assert.ok(target, 'the server renders the button with popovertarget')
        assert.equal(await popover.getAttribute('id'), target, 'popovertarget names the page actions')
        assert.equal(await popover.evaluate((node) => node.matches(':popover-open')), false, 'it starts closed')

        await actions.click()
        await popover.waitFor()
        assert.ok(await popover.evaluate((node) => node.matches(':popover-open')))
        assert.ok(await popover.getByRole('button', { name: 'Customize Page' }).isVisible())
        assert.ok(await popover.getByRole('button', { name: 'Export' }).count())

        await page.keyboard.press('Escape')
        await popover.waitFor({ state: 'hidden' })
        assert.equal(await popover.evaluate((node) => node.matches(':popover-open')), false)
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
        await page.getByRole('button', { name: 'Personal Life Management pages' }).click()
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
      title:
        'tabs through a workspace of Sidebar 10 as it reads: its link, the button that opens it, then its add button',
      async run(t, { open }) {
        let page = await open(t, '/sidebar-10')
        await page.keyboard.press('Escape')
        let toggle = page.getByRole('button', { name: 'Personal Life Management pages' })
        let focused = () => page.evaluate(() => document.activeElement?.textContent?.trim())
        await page.getByRole('link', { name: 'Personal Life Management' }).focus()
        await page.keyboard.press('Tab')
        assert.equal(await focused(), 'Personal Life Management pages')
        assert.equal(await toggle.evaluate((node) => getComputedStyle(node).opacity), '1', 'focus shows the button')
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
        await page.keyboard.press('Enter')
        let subpage = page.getByRole('link', { name: 'Personal Growth & Learning Goals' })
        await subpage.waitFor()
        assert.equal(await toggle.getAttribute('aria-expanded'), 'true')
        await page.keyboard.press('Tab')
        assert.equal(await focused(), 'Add a page to Personal Life Management')
      },
    },
    {
      title: "shows the pages of Sidebar 10's workspaces without JavaScript, without the buttons that would open them",
      async run(t, { open }) {
        let page = await open(t, '/sidebar-10', { javaScript: false })
        assert.ok(await page.getByRole('link', { name: 'Personal Growth & Learning Goals' }).isVisible())
        assert.equal(await page.getByRole('button', { name: 'Personal Life Management pages' }).count(), 0)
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
      title:
        'lets the keyboard and the pointer each reach Export in a fresh Page actions popover of Sidebar 10 at 390 by 400',
      async run(t, { open, visit, waitForFocus }) {
        let page = await open(t, '/sidebar-10', { width: 390 })
        await page.setViewportSize({ width: 390, height: 400 })
        let popover = page.getByLabel('Page actions').and(page.locator(':popover-open'))
        let exportAction = popover.getByRole('button', { name: 'Export' })
        let presses = () => page.evaluate(() => (window as { presses?: number }).presses)
        let inView = () =>
          exportAction.evaluate((node) => {
            let box = node.getBoundingClientRect()
            return document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2) === node
          })

        // Each part opens the page afresh, so its popover starts at the top, with Export below it, out of view.
        let openAfresh = async () => {
          await visit(page, '/sidebar-10')
          await popover.waitFor()
          await exportAction.evaluate((node) => {
            ;(window as { presses?: number }).presses = 0
            node.addEventListener('click', () => (window as { presses?: number }).presses!++)
          })
          let [popup, action] = await Promise.all([popover.boundingBox(), exportAction.boundingBox()])
          assert.ok(popup && action)
          assert.ok(popup.y + popup.height <= 400, 'the popover fits the window')
          assert.ok(action.y > popup.y + popup.height, 'Export starts below the popover, out of view')
          assert.equal(await inView(), false, 'Export starts out of view')
          return popup
        }

        await openAfresh()
        await waitForFocus(popover.getByRole('button', { name: 'Customize Page' }))
        let tabs = 0
        while (!(await exportAction.evaluate((node) => node === document.activeElement)) && tabs < 20) {
          await page.keyboard.press('Tab')
          tabs++
          assert.ok(
            await popover.evaluate((node) => node.contains(document.activeElement)),
            `Tab ${tabs} keeps focus in the popover`,
          )
        }
        await waitForFocus(exportAction)
        assert.equal(tabs, 12, 'Tab reaches Export from the first action, past the eleven between them')
        assert.ok(await inView(), 'focus brings Export into view')
        await page.keyboard.press('Enter')
        assert.equal(await presses(), 1, 'Enter reaches Export')

        let popup = await openAfresh()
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
      },
    },
  ],
} satisfies SidebarBlockTests
