// Sidebar 02's parameters and own cases, which test/blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title: "opens and closes Sidebar 02's five sections by pointer and keyboard, its chevron turned down while open",
      async run(t, { open, isFocused }) {
        let page = await open(t, '/sidebar-02')
        // A plain text field, as shadcn's, so typing shows no native clear button beside the text.
        assert.ok(await page.getByRole('textbox', { name: 'Search' }).isVisible())
        let sections = page.locator('[data-slot="sidebar-content"] button[aria-expanded]')
        assert.deepEqual(await sections.allTextContents(), [
          'Getting Started',
          'Build Your Application',
          'API Reference',
          'Architecture',
          'Community',
        ])
        let section = (name: string) => sections.filter({ hasText: name })
        let chevron = (name: string) =>
          section(name).evaluate((button) => getComputedStyle(button.querySelector('svg')!).rotate)
        for (let name of ['Getting Started', 'Community']) {
          assert.equal(await section(name).getAttribute('aria-expanded'), 'true', name)
          assert.equal(await chevron(name), '90deg', name)
        }

        await section('Getting Started').click()
        await page.getByRole('link', { name: 'Installation' }).waitFor({ state: 'hidden' })
        assert.equal(await section('Getting Started').getAttribute('aria-expanded'), 'false')
        assert.equal(await chevron('Getting Started'), 'none')

        await section('Community').focus()
        await page.keyboard.press('Enter')
        await page.getByRole('link', { name: 'Contribution Guide' }).waitFor({ state: 'hidden' })
        await page.keyboard.press('Space')
        let guide = page.getByRole('link', { name: 'Contribution Guide' })
        await guide.waitFor()
        await page.keyboard.press('Tab')
        assert.ok(await isFocused(guide))
      },
    },
  ],
} satisfies SidebarBlockTests
