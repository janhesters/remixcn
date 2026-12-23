// Sidebar 07's parameters and own cases, which test/blocks.test.e2e.ts runs.
import type { Locator } from 'playwright'
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title: 'collapses Sidebar 07 to its icons, whose names show as tooltips',
      async run(t, { open, sidebar }) {
        let page = await open(t, '/sidebar-07')
        await page.getByRole('main').getByRole('button', { name: 'Toggle Sidebar' }).click()
        let collapsed = page.locator(`${sidebar}[data-state="collapsed"][data-collapsible="icon"]`)
        await collapsed.waitFor({ state: 'attached' })
        assert.ok(await collapsed.locator('summary', { hasText: 'Playground' }).isVisible())
        let box = await collapsed.locator('[data-slot="sidebar-container"]').boundingBox()
        assert.ok(box && box.width < 80, `the icon column is ${box?.width}px wide`)
      },
    },
    {
      title: "keeps Sidebar 07's rows, team menu and icon column where shadcn's block has them",
      async run(t, { open, sidebar, trigger }) {
        let page = await open(t, '/sidebar-07')
        let box = async (locator: Locator) => {
          let found = await locator.boundingBox()
          assert.ok(found, `${locator} has a box`)
          return found
        }
        let groups = page.locator('[data-slot="sidebar-content"] [data-slot="sidebar-group"]')
        let platform = await box(groups.nth(0))
        let projects = await box(groups.nth(1))
        assert.equal(
          projects.y - (platform.y + platform.height),
          0,
          'the groups touch, and their own padding is the room between them',
        )
        let team = page.getByRole('button', { name: 'Acme Inc Enterprise' })
        assert.equal((await box(team.getByText('Enterprise'))).height, 16, 'the plan takes the line height of its size')

        await team.click()
        let menu = page.getByRole('menu')
        await menu.waitFor()
        let rows = menu.getByRole('menuitem')
        assert.deepEqual(await rows.evaluateAll((items) => items.map((item) => item.textContent?.trim())), [
          'Acme Inc⌘1',
          'Acme Corp.⌘2',
          'Evil Corp.⌘3',
          'Add team',
        ])
        for (let index = 0; index < 4; index++) assert.equal((await box(rows.nth(index))).height, 40, `row ${index}`)
        await rows.nth(1).click()
        await page.getByRole('button', { name: 'Acme Corp. Startup' }).waitFor()

        await trigger(page).click()
        await page.locator(`${sidebar}[data-collapsible="icon"]`).waitFor({ state: 'attached' })
        let icons = await Promise.all(
          [
            page.getByRole('button', { name: 'Acme Corp. Startup' }),
            page.locator('summary', { hasText: 'Playground' }),
            page.getByRole('button', { name: 'AM Alex Morgan alex@example.com' }),
          ].map(box),
        )
        assert.deepEqual(
          icons.map(({ y, width, height }) => [y, width, height]),
          [
            [8, 32, 32],
            [56, 32, 32],
            [720 - 8 - 32, 32, 32],
          ],
          'the team, the first section and the account are 2rem squares, as in shadcn',
        )
      },
    },
    // A block renders sidebar.Context with no props, as an app that installed it does, so this checks that the
    // registry's Context remembers the state itself, not only the docs examples (#435).
    {
      title: "remembers Sidebar 07's wide state across reloads in the sidebar_state cookie, as an installed app would",
      async run(t, { open, visit, sidebar }) {
        let page = await open(t, '/sidebar-07')
        let button = page.getByRole('main').getByRole('button', { name: 'Toggle Sidebar' })
        let saved = async () =>
          (await page.context().cookies())
            .filter((cookie) => cookie.name === 'sidebar_state')
            .map((cookie) => cookie.value)

        assert.deepEqual(await saved(), [])
        await button.click()
        await page.locator(`${sidebar}[data-state="collapsed"]`).waitFor({ state: 'attached' })
        assert.deepEqual(await saved(), ['false'])

        await visit(page, '/sidebar-07')
        await page.locator(`${sidebar}[data-state="collapsed"][data-collapsible="icon"]`).waitFor({ state: 'attached' })
        assert.equal(await button.getAttribute('aria-expanded'), 'false')
        await button.click()
        await page.locator(`${sidebar}[data-state="expanded"]`).waitFor({ state: 'attached' })
        assert.deepEqual(await saved(), ['true'])

        await visit(page, '/sidebar-07')
        assert.equal(await page.locator(`${sidebar}[data-state]`).first().getAttribute('data-state'), 'expanded')
        assert.equal(await button.getAttribute('aria-expanded'), 'true')
      },
    },
    {
      title: 'opens nested menus from the keyboard, in Sidebar 07',
      async run(t, { open, isFocused }) {
        let page = await open(t, '/sidebar-07')
        let models = page.locator('summary', { hasText: 'Models' })
        await models.focus()
        await page.keyboard.press('Enter')
        let genesis = page.getByRole('link', { name: 'Genesis' })
        await genesis.waitFor()
        await page.keyboard.press('Tab')
        assert.ok(await isFocused(genesis))
        await models.focus()
        await page.keyboard.press('Enter')
        await genesis.waitFor({ state: 'hidden' })
      },
    },
    {
      title: 'moves through a dropdown menu with the arrow keys, and gives focus back to its trigger',
      async run(t, { open, waitForFocus }) {
        let page = await open(t, '/sidebar-07')
        let teams = page.getByRole('button', { name: 'Acme Inc Enterprise' })
        await teams.focus()
        await page.keyboard.press('Enter')
        let menu = page.getByRole('menu')
        await menu.waitFor()
        await page.keyboard.press('ArrowDown')
        let focused = () => page.evaluate(() => document.activeElement?.textContent?.trim() ?? '')
        let first = await focused()
        await page.keyboard.press('ArrowDown')
        assert.notEqual(await focused(), first)
        await page.keyboard.press('Escape')
        await menu.waitFor({ state: 'hidden' })
        await waitForFocus(teams)

        let user = page.getByRole('button', { name: 'AM Alex Morgan alex@example.com' })
        await user.click()
        await page.getByRole('menuitem', { name: 'Log out' }).waitFor()
        await page.keyboard.press('Escape')
        await waitForFocus(user)
      },
    },
    {
      title: 'shows the sidebar and opens nested menus without JavaScript',
      async run(t, { open, sidebar }) {
        let page = await open(t, '/sidebar-07', { javaScript: false })
        assert.ok(await page.locator(sidebar).first().isVisible())
        await page.locator('summary', { hasText: 'Models' }).click()
        assert.ok(await page.getByRole('link', { name: 'Genesis' }).isVisible())
      },
    },
  ],
} satisfies SidebarBlockTests
