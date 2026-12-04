// Sidebar 10's parameters and own cases, which test/blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title: 'opens the page actions of Sidebar 10 in a popover, and gives focus back to its button',
      async run(t, { open, waitForFocus }) {
        let page = await open(t, '/sidebar-10')
        let actions = page.getByRole('button', { name: 'Page actions' })
        await actions.click()
        let popover = page.getByLabel('Page actions').and(page.locator(':popover-open'))
        await popover.waitFor()
        assert.ok(await popover.getByRole('button', { name: 'Copy Link' }).isVisible())
        await page.keyboard.press('Escape')
        await popover.waitFor({ state: 'hidden' })
        await waitForFocus(actions)
      },
    },
  ],
} satisfies SidebarBlockTests
