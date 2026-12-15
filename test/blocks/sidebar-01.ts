// Sidebar 01's parameters and own cases, which test/blocks.test.e2e.ts runs.
import type { Locator } from 'playwright'
import * as assert from 'remix/assert'

import { findAccessibilityViolations } from '../accessibility.ts'
import type { SidebarBlockTests } from '../block-tests.ts'

export default {
  params: { trigger: true },
  cases: [
    {
      title: "lists Sidebar 01's pages under their sections' labels, after its version switcher and plain search field",
      async run(t, { open }) {
        let page = await open(t, '/sidebar-01')
        // A plain text field, as shadcn's, so typing shows no native clear button beside the text.
        let search = page.getByRole('textbox', { name: 'Search' })
        assert.ok(await search.isVisible())
        let docs = page.getByRole('navigation', { name: 'Documentation' })
        assert.deepEqual(await docs.locator('[data-slot="sidebar-group-label"]').allTextContents(), [
          'Getting Started',
          'Build Your Application',
          'API Reference',
          'Architecture',
        ])
        assert.deepEqual(
          await docs.getByRole('list', { name: 'Getting Started' }).getByRole('link').allTextContents(),
          ['Installation', 'Project Structure'],
        )
        assert.equal(await docs.locator('[aria-current="page"]').textContent(), 'Data Fetching')
        // The sections keep the content's 8px gap between them inside the landmark, as shadcn's do.
        let [first, second] = await docs
          .locator('[data-slot="sidebar-group"]')
          .evaluateAll((groups) => groups.slice(0, 2).map((group) => group.getBoundingClientRect()))
        assert.equal(second!.top - first!.bottom, 8)

        let version = page.getByRole('button', { name: 'Documentation v1.0.1' })
        await version.focus()
        let stops: string[] = []
        for (let press = 0; press < 5; press++) {
          await page.keyboard.press('Tab')
          stops.push(
            await page.evaluate(() => {
              let focused = document.activeElement!
              let slot = focused.getAttribute('data-slot')
              return slot === 'sidebar-input' || slot === 'sidebar-content' ? slot : (focused.textContent ?? '').trim()
            }),
          )
        }
        // Firefox makes every scroll container a Tab stop, so there the list that scrolls is one of its own,
        // between the search field and its first page.
        let pages = ['Installation', 'Project Structure', 'Routing']
        assert.deepEqual(
          stops,
          page.context().browser()?.browserType().name() === 'firefox'
            ? ['sidebar-input', 'sidebar-content', ...pages]
            : ['sidebar-input', ...pages, 'Data Fetching'],
          JSON.stringify(stops),
        )
      },
    },
    {
      title: "chooses Sidebar 01's version from the keyboard, names it on the switcher and gives focus back to it",
      async run(t, { open, waitForFocus }) {
        let page = await open(t, '/sidebar-01')
        let switcher = page.getByRole('button', { name: 'Documentation v1.0.1' })
        await switcher.focus()
        await page.keyboard.press('Enter')
        let menu = page.getByRole('menu')
        await menu.waitFor()
        let versions = menu.getByRole('group', { name: 'Version' }).getByRole('menuitemradio')
        assert.deepEqual(await versions.allTextContents(), ['v1.0.1', 'v1.1.0-alpha', 'v2.0.0-beta1'])
        assert.deepEqual(await checked(versions), ['true', 'false', 'false'])
        // Enter opens the menu on its first item, and the arrow keys move through the versions.
        await waitForFocus(versions.nth(0))
        assert.deepEqual(await findAccessibilityViolations(page), [])
        await page.keyboard.press('ArrowDown')
        await waitForFocus(versions.nth(1))
        await page.keyboard.press('Enter')
        await menu.waitFor({ state: 'hidden' })

        let chosen = page.getByRole('button', { name: 'Documentation v1.1.0-alpha' })
        await waitForFocus(chosen)
        await page.keyboard.press('Enter')
        await menu.waitFor()
        assert.deepEqual(await checked(versions), ['false', 'true', 'false'])
        await page.keyboard.press('Escape')
        await menu.waitFor({ state: 'hidden' })
        await waitForFocus(chosen)
      },
    },
    {
      title: "renders Sidebar 01's chosen version and its menu without JavaScript",
      async run(t, { open }) {
        let page = await open(t, '/sidebar-01', { javaScript: false })
        let switcher = page.getByRole('button', { name: 'Documentation v1.0.1' })
        assert.ok(await switcher.isVisible())
        // The trigger opens its menu natively, which marks the chosen version before any script runs.
        await switcher.click()
        let versions = page.getByRole('menu').getByRole('menuitemradio')
        await versions.first().waitFor()
        assert.deepEqual(await versions.allTextContents(), ['v1.0.1', 'v1.1.0-alpha', 'v2.0.0-beta1'])
        assert.deepEqual(await checked(versions), ['true', 'false', 'false'])
      },
    },
  ],
} satisfies SidebarBlockTests

/** Each radio item's aria-checked, in order. */
function checked(items: Locator) {
  return items.evaluateAll((elements) => elements.map((element) => element.getAttribute('aria-checked')))
}
