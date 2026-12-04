// Sidebar 03's parameters and own cases, which test/blocks.test.e2e.ts runs.
import * as assert from 'remix/assert'

import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title:
        'lists the pages of Sidebar 03 under their sections, marks the current one, and reaches them in order from the keyboard',
      async run(t, { open, trigger, waitForFocus }) {
        let page = await open(t, '/sidebar-03')
        let nav = page.getByRole('navigation', { name: 'Documentation' })
        let sections = nav.locator(':scope > ul > li > a')
        assert.deepEqual(await sections.allTextContents(), [
          'Getting Started',
          'Build Your Application',
          'API Reference',
          'Architecture',
          'Community',
        ])
        let build = nav.locator(':scope > ul > li').nth(1).getByRole('link')
        assert.equal(await build.count(), 13)
        let current = nav.getByRole('link', { name: 'Data Fetching' })
        assert.equal(await current.getAttribute('aria-current'), 'page')
        assert.equal(await nav.locator('[aria-current]').count(), 1)

        // Firefox also stops on the sidebar's scrolling content, which isn't a link, so only the links' order counts.
        await page.getByRole('link', { name: /^Documentation/ }).focus()
        let stops: string[] = []
        for (let index = 0; index < 8 && stops.at(-1) !== 'Data Fetching'; index++) {
          await page.keyboard.press('Tab')
          let stop = await page.evaluate(() => {
            let focused = document.activeElement
            return focused?.closest('a') ? focused.textContent : null
          })
          if (stop) stops.push(stop.trim())
        }
        assert.deepEqual(stops, [
          'Getting Started',
          'Installation',
          'Project Structure',
          'Build Your Application',
          'Routing',
          'Data Fetching',
        ])
        await waitForFocus(current)

        let inset = await page.getByRole('main').boundingBox()
        let toggle = await trigger(page).boundingBox()
        let here = await page.getByRole('main').getByRole('link', { name: 'Data Fetching' }).boundingBox()
        assert.ok(inset && toggle && here)
        assert.equal(toggle.x - inset.x, 12)
        assert.ok(
          Math.abs(toggle.y + toggle.height / 2 - (here.y + here.height / 2)) < 1,
          'the trigger and the breadcrumb share a row',
        )

        await page.setViewportSize({ width: 390, height: 720 })
        await page.getByRole('main').getByRole('link', { name: 'Build Your Application' }).waitFor({ state: 'hidden' })
        assert.ok(await page.getByRole('main').getByRole('link', { name: 'Data Fetching' }).isVisible())
      },
    },
  ],
} satisfies SidebarBlockTests
