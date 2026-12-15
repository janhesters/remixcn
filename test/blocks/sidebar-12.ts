// Sidebar 12's parameters and own cases, which test/blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title:
        "lines Sidebar 12's header up with the page's, and picks days, months and calendars by pointer and keyboard",
      async run(t, { open, waitForFocus }) {
        let page = await open(t, '/sidebar-12')
        // Both headers are 64px tall, as in shadcn's block, so the sidebar's border continues the page header's.
        let bottom = (selector: string) =>
          page
            .locator(selector)
            .first()
            .evaluate((element) => element.getBoundingClientRect().bottom)
        assert.equal(await bottom('[data-slot="sidebar-header"]'), await bottom('[data-slot="sidebar-inset"] > header'))

        let picked = () => page.locator('[data-slot="calendar"] td[aria-selected="true"]').getAttribute('data-day')
        assert.equal(await picked(), '2026-10-12')
        let day = (name: string) => page.getByRole('button', { name })
        await day('Tuesday, October 20, 2026').click()
        assert.equal(await picked(), '2026-10-20')
        await page.keyboard.press('ArrowRight')
        await page.keyboard.press('ArrowDown')
        await waitForFocus(day('Wednesday, October 28, 2026'))
        await page.keyboard.press('Enter')
        assert.equal(await picked(), '2026-10-28')

        await page.getByRole('button', { name: 'Next month' }).click()
        await page.getByRole('grid', { name: 'November 2026' }).waitFor()
        await page.getByRole('combobox', { name: 'Month' }).selectOption({ label: 'Oct' })
        await page.getByRole('grid', { name: 'October 2026' }).waitFor()
        assert.equal(await picked(), '2026-10-28')

        let list = (name: string) => page.locator('[data-slot="sidebar-content"] summary', { hasText: name })
        let calendar = (name: string) => page.getByRole('checkbox', { name, exact: true })
        await list('Favorites').click()
        await calendar('Holidays').waitFor()
        await list('Other').focus()
        await page.keyboard.press('Enter')
        await calendar('Travel').waitFor()
        await page.keyboard.press('Space')
        await calendar('Travel').waitFor({ state: 'hidden' })
      },
    },
    {
      title:
        "shows and hides Sidebar 12's calendars as native check boxes by pointer and keyboard, also without JavaScript",
      async run(t, { open }) {
        for (let javaScript of [true, false]) {
          let page = await open(t, '/sidebar-12', { javaScript })
          let calendar = (name: string) => page.getByRole('checkbox', { name, exact: true })
          let checked = (names: string[]) => Promise.all(names.map((name) => calendar(name).isChecked()))

          // The first two of each list start on, in the server's HTML too.
          assert.deepEqual(await checked(['Personal', 'Work', 'Family']), [true, true, false])
          let row = page.locator('[data-slot="sidebar-menu-button"]', { has: calendar('Family') })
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

          // The other lists open natively and keep their own boxes.
          await page.locator('summary', { hasText: 'Favorites' }).click()
          assert.deepEqual(await checked(['Holidays', 'Birthdays']), [true, true])
        }
      },
    },
  ],
} satisfies SidebarBlockTests
