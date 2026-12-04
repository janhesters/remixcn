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
    {
      title:
        "opens Sidebar 14's table of contents from the right edge on a narrow window, its trigger at the header's end",
      async run(t, { open, trigger }) {
        let page = await open(t, '/sidebar-14', { width: 390 })
        let header = await page.locator('[data-slot="sidebar-inset"] > header').boundingBox()
        let button = await trigger(page).boundingBox()
        assert.ok(header && button)
        let gap = header.x + header.width - (button.x + button.width)
        assert.ok(gap >= 0 && gap <= 16, `the trigger ends ${gap}px before the header's end`)
        await trigger(page).click()
        let sheet = page.getByRole('dialog')
        await sheet.waitFor()
        assert.equal(await sheet.getAttribute('data-side'), 'right')
        await page.waitForFunction(() => {
          let box = document.querySelector('dialog[open][data-slot="sidebar"]')?.getBoundingClientRect()
          return box && Math.abs(box.right - innerWidth) < 1 && box.left > 0
        })
        let links = sheet.getByRole('link')
        assert.equal(await links.count(), 31)
        assert.equal(await sheet.getByRole('link', { name: 'Data Fetching' }).getAttribute('aria-current'), 'page')
      },
    },
  ],
} satisfies SidebarBlockTests
