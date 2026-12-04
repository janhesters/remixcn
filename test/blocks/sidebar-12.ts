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
        await list('Favorites').click()
        await day('Holidays').waitFor()
        await list('Other').focus()
        await page.keyboard.press('Enter')
        await day('Travel').waitFor()
        await page.keyboard.press('Space')
        await day('Travel').waitFor({ state: 'hidden' })

        let family = day('Family')
        assert.equal(await family.getAttribute('aria-pressed'), 'false')
        await family.click()
        assert.equal(await family.getAttribute('aria-pressed'), 'true')
      },
    },
  ],
} satisfies SidebarBlockTests
