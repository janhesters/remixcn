// Sidebar 01's parameters and own cases, which test/blocks.test.e2e.ts runs.
import type { Locator, Page } from 'playwright'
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
        // The sections touch, as shadcn's do: their own 8px padding is the room between them.
        let [first, second] = await docs
          .locator('[data-slot="sidebar-group"]')
          .evaluateAll((groups) => groups.slice(0, 2).map((group) => group.getBoundingClientRect()))
        assert.equal(second!.top - first!.bottom, 0)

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
    {
      title: "keeps focus on Sidebar 01's link when it's followed again, so Tab goes on to the next page",
      async run(t, { open, visit, isFocused }) {
        let page = await open(t, '/sidebar-01')
        let link = currentLink(page)
        let next = page.getByRole('link', { name: 'Rendering', exact: true })
        for (let press of [() => page.keyboard.press('Enter'), () => link.click()]) {
          await visit(page, '/sidebar-01')
          await link.focus()
          // The first press only moves the hash. The second is to the address the page is on, which Remix renders again.
          for (let time of ['first', 'second', 'third']) {
            await followed(page, press)
            assert.equal(new URL(page.url()).href.endsWith('/sidebar-01#'), true, page.url())
            assert.ok(await isFocused(link), `focus stays on the link after the ${time} press`)
          }
          await page.keyboard.press('Tab')
          assert.ok(await isFocused(next), 'Tab goes on to Rendering')
        }
      },
    },
    {
      title: "goes back once from Sidebar 01's repeated link, to the page before it",
      async run(t, { open, isFocused }) {
        let page = await open(t, '/sidebar-01')
        let link = currentLink(page)
        await link.focus()
        await followed(page, () => page.keyboard.press('Enter'))
        await followed(page, () => page.keyboard.press('Enter'))
        await followed(page, () => page.evaluate(() => history.back()))
        assert.ok(page.url().endsWith('/sidebar-01'), page.url())
        assert.ok(await isFocused(link))
      },
    },
    {
      title: "opens Sidebar 01's link in a new tab with Ctrl or ⌘, and leaves the page and its focus as they were",
      async run(t, { open, isFocused }) {
        let page = await open(t, '/sidebar-01')
        let link = currentLink(page)
        let modified = () => link.click({ modifiers: ['ControlOrMeta'] })
        let openTab = async () => {
          let [tab] = await Promise.all([page.context().waitForEvent('page', { timeout: 10_000 }), modified()])
          await tab.waitForURL('**/sidebar-01#')
          await tab.close()
        }
        await openTab()
        assert.ok(page.url().endsWith('/sidebar-01'), page.url())
        assert.ok(await isFocused(link))

        await followed(page, () => page.keyboard.press('Enter'))
        // WebKit reports a modified press as a navigation of this page. Remix leaves that alone while the hash changes,
        // but takes it once the page is at #, so no tab opens there. The page and its focus stay in every browser.
        if (page.context().browser()?.browserType().name() === 'webkit') await followed(page, modified)
        else await openTab()
        assert.ok(page.url().endsWith('/sidebar-01#'), page.url())
        assert.ok(await isFocused(link))
      },
    },
    {
      title: "starts at the top of the page a link of Sidebar 01's opens once it has an app's own URL",
      async run(t, { open, visit }) {
        // Another block first, since WebKit reuses a module it loaded before the route was there.
        let page = await open(t, '/sidebar-02')
        // The edit an app makes in its copy: Routing gets a URL of its own, on the server and in the browser.
        let edited = 0
        await page.route(/sidebar-01(\/app-sidebar[^/]*)?$/, async (route) => {
          let response = await route.fetch()
          let body = await response.text()
          let own = body
            .replace(/(title: ["']Routing["'],\s*url: ["'])#/, '$1/sidebar-01?page=routing')
            .replace(/<a (?=[^>]*>Routing<)[^>]*>/, (tag) =>
              tag.replace('href="#"', 'href="/sidebar-01?page=routing"').replace(/ data-rmx-reset-focus="[^"]*"/, ''),
            )
          if (own !== body) edited++
          await route.fulfill({ response, body: own })
        })
        await visit(page, '/sidebar-01')
        assert.equal(edited, 2)
        let link = page.getByRole('link', { name: 'Routing' })
        assert.equal(await link.getAttribute('href'), '/sidebar-01?page=routing')
        assert.equal(await link.getAttribute('data-rmx-reset-focus'), null)
        await link.focus()
        await page.keyboard.press('Enter')
        await page.waitForURL('**/sidebar-01?page=routing')
        await page.waitForFunction(() => document.activeElement === document.body)
      },
    },
    {
      title: "closes Sidebar 01's drawer and gives focus back to the trigger each time its link is followed",
      async run(t, { open, trigger, waitForFocus, isFocused }) {
        let page = await open(t, '/sidebar-01', { width: 390 })
        let drawer = page.getByRole('dialog')
        let link = currentLink(page)
        let presses = [() => link.click(), () => link.press('Enter'), () => link.click()]
        for (let press of presses) {
          await trigger(page).click()
          await drawer.waitFor()
          await followed(page, press)
          await drawer.waitFor({ state: 'hidden' })
          await waitForFocus(trigger(page))
          await page.waitForTimeout(100)
          assert.ok(await isFocused(trigger(page)), 'focus stays on the trigger')
        }
      },
    },
    {
      title: "keeps focus on Sidebar 01's repeated link without JavaScript",
      async run(t, { open, isFocused }) {
        let page = await open(t, '/sidebar-01', { javaScript: false })
        let link = currentLink(page)
        await link.focus()
        for (let press = 0; press < 2; press++) {
          await page.keyboard.press('Enter')
          await page.waitForURL('**/sidebar-01#')
          assert.ok(await isFocused(link))
        }
        await page.keyboard.press('Tab')
        assert.ok(await isFocused(page.getByRole('link', { name: 'Rendering', exact: true })))
      },
    },
  ],
} satisfies SidebarBlockTests

/** Data Fetching in the sidebar, or in its drawer, not the breadcrumb's page of that name. */
function currentLink(page: Page) {
  return page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Data Fetching' })
}

/** Runs `act` and waits until the navigation it starts settled, which is after the browser's own focus reset. */
async function followed(page: Page, act: () => Promise<unknown>) {
  let settled = await page.evaluateHandle(() => {
    let navigation = (window as Window & { navigation?: EventTarget }).navigation
    let done = navigation
      ? new Promise<void>((resolve, reject) => {
          navigation.addEventListener('navigatesuccess', () => resolve(), { once: true })
          navigation.addEventListener('navigateerror', () => reject(new Error('The navigation failed')), { once: true })
        })
      : new Promise<void>((resolve) => setTimeout(resolve, 300))
    return { done }
  })
  await act()
  await settled.evaluate(async ({ done }) => {
    await done
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })
}

/** Each radio item's aria-checked, in order. */
function checked(items: Locator) {
  return items.evaluateAll((elements) => elements.map((element) => element.getAttribute('aria-checked')))
}
