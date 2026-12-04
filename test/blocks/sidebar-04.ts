// Sidebar 04's parameters and own cases, which test/blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title: "ends Sidebar 04's page rows 20px before their section's end, as shadcn's do",
      async run(t, { open }) {
        let page = await open(t, '/sidebar-04')
        let sections = page.locator('[data-slot="sidebar-content"] [data-slot="sidebar-menu-item"] > a')
        assert.deepEqual(await sections.allTextContents(), [
          'Getting Started',
          'Build Your Application',
          'API Reference',
          'Architecture',
          'Community',
        ])
        let current = page
          .getByRole('navigation', { name: 'Documentation' })
          .getByRole('link', { name: 'Data Fetching' })
        assert.equal(await current.getAttribute('aria-current'), 'page')
        let section = (await sections.nth(1).boundingBox())!
        let row = (await current.boundingBox())!
        // The list drops its start margin and line, so a page's row starts 6px in, and keeps its 14px end margin.
        assert.equal(Math.round(row.x - section.x), 6)
        assert.equal(Math.round(section.x + section.width - (row.x + row.width)), 20)
      },
    },
  ],
} satisfies SidebarBlockTests
