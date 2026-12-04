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
  ],
} satisfies SidebarBlockTests
