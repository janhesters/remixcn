// Sidebar 13's parameters and own cases, which test/blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: false },
  cases: [
    {
      title: 'shows the settings of Sidebar 13 in a dialog, with its sidebar only on a wide window',
      async run(t, { open, sidebar, waitForFocus }) {
        let page = await open(t, '/sidebar-13')
        let dialog = page.getByRole('dialog', { name: 'Settings' })
        await dialog.waitFor()
        // As in shadcn's block, each section is a link to # and Messages & media stays the current one.
        let sections = dialog.getByRole('list', { name: 'Settings' }).getByRole('link')
        assert.equal(await sections.count(), 12)
        assert.equal(await dialog.getByRole('link', { name: 'Appearance' }).getAttribute('href'), '#')
        assert.deepEqual(await dialog.locator('[aria-current="page"]').allInnerTexts(), [
          'Messages & media',
          'Messages & media',
        ])

        // The dialog is shadcn's 500px tall, and its sidebar reaches the bottom edge.
        let box = await dialog.boundingBox()
        let column = await dialog.locator(sidebar).boundingBox()
        assert.ok(box && column)
        assert.equal(box.height, 500)
        assert.ok(
          column.y + column.height >= box.y + box.height - 1,
          `the sidebar ends at ${column.y + column.height}px`,
        )

        await page.keyboard.press('Escape')
        await dialog.waitFor({ state: 'hidden' })
        let opener = page.getByRole('button', { name: 'Open Dialog' })
        await waitForFocus(opener)
        await opener.click()
        await dialog.waitFor()

        // Narrow, only the settings show, still 480px tall at the dialog's top.
        await page.setViewportSize({ width: 390, height: 720 })
        await page.waitForFunction(() => {
          let nav = document.querySelector('dialog [data-slot="sidebar"]')
          return nav && getComputedStyle(nav).display === 'none'
        })
        let main = await dialog.locator('main').boundingBox()
        let narrowBox = await dialog.boundingBox()
        assert.ok(main && narrowBox)
        assert.equal(main.height, 480)
        assert.equal(main.y, narrowBox.y + 1)
      },
    },
  ],
} satisfies SidebarBlockTests
