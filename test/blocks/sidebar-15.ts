// Sidebar 15's parameters and own cases, which test/blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title: 'puts the sidebar of Sidebar 15 on both sides from 64rem',
      async run(t, { open, sidebar }) {
        let page = await open(t, '/sidebar-15')
        assert.equal(await page.locator(`${sidebar}:visible`).count(), 2)
        await page.setViewportSize({ width: 900, height: 720 })
        await page.waitForFunction(
          (selector) => [...document.querySelectorAll(selector)].filter((node) => node.checkVisibility()).length === 1,
          sidebar,
        )
      },
    },
    {
      title:
        "opens Sidebar 15's workspaces and calendar lists as buttons by pointer and keyboard, and switches its team",
      async run(t, { open, sidebar, isFocused }) {
        let page = await open(t, '/sidebar-15')
        let left = page.locator(sidebar).filter({ hasText: 'Workspaces' })
        let row = (name: string) => left.locator('li', { has: page.getByRole('link', { name }) })
        let toggle = (name: string) => row(name).getByRole('button', { name: `${name} pages` })
        let chevron = (name: string) =>
          toggle(name).evaluate((button) => getComputedStyle(button.querySelector('svg')!).rotate)

        // As in shadcn's row, the toggle comes right after the workspace's link, then the button that adds a page.
        await row('Personal Life Management').getByRole('link', { name: 'Personal Life Management' }).focus()
        await page.keyboard.press('Tab')
        assert.ok(await isFocused(toggle('Personal Life Management')))
        await page.keyboard.press('Tab')
        assert.ok(await isFocused(row('Personal Life Management').getByRole('button', { name: 'Add a page' })))

        assert.equal(await toggle('Personal Life Management').getAttribute('aria-expanded'), 'false')
        await toggle('Personal Life Management').click()
        await page.getByRole('link', { name: 'Daily Journal & Reflection' }).waitFor()
        assert.equal(await toggle('Personal Life Management').getAttribute('aria-expanded'), 'true')
        assert.equal(await chevron('Personal Life Management'), '90deg')

        await toggle('Creative Projects').focus()
        await page.keyboard.press('Enter')
        let story = page.getByRole('link', { name: 'Writing Ideas & Story Outlines' })
        await story.waitFor()
        await page.keyboard.press('Space')
        await story.waitFor({ state: 'hidden' })
        assert.ok(await isFocused(toggle('Creative Projects')))

        let right = page.locator(sidebar).filter({ hasText: 'New Calendar' })
        let lists = right.locator('[data-slot="sidebar-content"] button[aria-expanded]')
        assert.deepEqual(await lists.allTextContents(), ['My Calendars', 'Favorites', 'Other'])
        assert.deepEqual(
          await lists.evaluateAll((buttons) => buttons.map((button) => button.getAttribute('aria-expanded'))),
          ['true', 'false', 'false'],
        )
        await lists.filter({ hasText: 'Favorites' }).click()
        await right.getByRole('checkbox', { name: 'Holidays', exact: true }).waitFor()
        await lists.filter({ hasText: 'Other' }).focus()
        await page.keyboard.press('Enter')
        await right.getByRole('checkbox', { name: 'Travel', exact: true }).waitFor()

        // Plain menu items with shadcn's shortcuts, and no unread count on Inbox, as shadcn's block shows none.
        assert.equal(await row('Inbox').locator('[data-slot="sidebar-menu-badge"]').count(), 0)
        await left.getByRole('button', { name: 'Acme Inc' }).click()
        let teams = page.getByRole('menu').getByRole('menuitem')
        assert.deepEqual(await teams.allTextContents(), ['Acme Inc⌘1', 'Acme Corp.⌘2', 'Evil Corp.⌘3', 'Add team'])
        await teams.filter({ hasText: 'Evil Corp.' }).click()
        await left.getByRole('button', { name: 'Evil Corp.' }).waitFor()
      },
    },
    {
      title:
        "shows and hides Sidebar 15's calendars as native check boxes by pointer and keyboard, also without JavaScript",
      async run(t, { open, sidebar }) {
        for (let javaScript of [true, false]) {
          let page = await open(t, '/sidebar-15', { javaScript })
          let right = page.locator(sidebar).filter({ hasText: 'New Calendar' })
          let calendar = (name: string) => right.getByRole('checkbox', { name, exact: true })
          let checked = (names: string[]) => Promise.all(names.map((name) => calendar(name).isChecked()))

          // The first two of each list start on, in the server's HTML too.
          assert.deepEqual(await checked(['Personal', 'Work', 'Family']), [true, true, false])
          let row = right.locator('[data-slot="sidebar-menu-button"]', {
            has: page.getByRole('checkbox', { name: 'Family', exact: true }),
          })
          assert.equal(await row.evaluate((node) => node.localName), 'label')

          // A click on the row's name turns it on, and Space from the keyboard turns it off again.
          await row.getByText('Family', { exact: true }).click()
          assert.equal(await calendar('Family').isChecked(), true)
          await calendar('Work').focus()
          await page.keyboard.press('Tab')
          assert.ok(await calendar('Family').evaluate((box) => box === document.activeElement))
          await page.keyboard.press('Space')
          assert.equal(await calendar('Family').isChecked(), false)
          await page.keyboard.press('Shift+Tab')
          await page.keyboard.press('Space')
          assert.equal(await calendar('Work').isChecked(), false)

          // A list the script opens keeps its own boxes.
          if (javaScript) {
            await right.getByRole('button', { name: 'Favorites' }).click()
            assert.deepEqual(await checked(['Holidays', 'Birthdays']), [true, true])
          }
        }
      },
    },
  ],
} satisfies SidebarBlockTests
