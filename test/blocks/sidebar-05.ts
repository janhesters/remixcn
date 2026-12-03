// Sidebar 05's parameters and own cases, which test/blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title:
        "opens and closes Sidebar 05's sections by pointer and keyboard, with a plus while closed and a minus while open",
      async run(t, { open, isFocused }) {
        let page = await open(t, '/sidebar-05')
        // A plain text field, as shadcn's, so typing shows no native clear button beside the text.
        assert.ok(await page.getByRole('textbox', { name: 'Search' }).isVisible())
        let section = (name: string) => page.locator('summary', { hasText: name })
        let shownIcons = (name: string) =>
          section(name).evaluate((summary) =>
            [...summary.querySelectorAll('svg')].filter((icon) => icon.checkVisibility()).map((icon) => icon.innerHTML),
          )
        let expanded = (name: string) =>
          section(name).evaluate((summary) => (summary.parentElement as HTMLDetailsElement).open)
        let plus = (await shownIcons('Getting Started'))[0]
        let minus = (await shownIcons('Build Your Application'))[0]
        assert.equal((await shownIcons('Getting Started')).length, 1)
        assert.notEqual(plus, minus)

        await section('Getting Started').click()
        await page.getByRole('link', { name: 'Installation' }).waitFor()
        assert.deepEqual(await shownIcons('Getting Started'), [minus])
        await section('Build Your Application').click()
        await page.getByRole('link', { name: 'Routing' }).waitFor({ state: 'hidden' })
        assert.deepEqual(await shownIcons('Build Your Application'), [plus])

        await section('Architecture').focus()
        await page.keyboard.press('Enter')
        await page.getByRole('link', { name: 'Fast Refresh' }).waitFor()
        assert.ok(await expanded('Architecture'))
        assert.deepEqual(await shownIcons('Architecture'), [minus])
        await page.keyboard.press('Tab')
        assert.ok(await isFocused(page.getByRole('link', { name: 'Accessibility' })))
        await section('Architecture').focus()
        await page.keyboard.press('Space')
        await page.getByRole('link', { name: 'Fast Refresh' }).waitFor({ state: 'hidden' })
        assert.deepEqual(await shownIcons('Architecture'), [plus])
      },
    },
  ],
} satisfies SidebarBlockTests
