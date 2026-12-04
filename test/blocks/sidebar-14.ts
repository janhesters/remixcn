// Sidebar 14's parameters and own cases, which test/blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title: 'puts the sidebar of Sidebar 14 on the right',
      async run(t, { open, sidebar }) {
        let page = await open(t, '/sidebar-14')
        let box = await page.locator(`${sidebar} [data-slot="sidebar-container"]`).boundingBox()
        assert.ok(box && box.x > 640, `the sidebar starts at ${box?.x}px`)
      },
    },
  ],
} satisfies SidebarBlockTests
