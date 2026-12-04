// Every page of the site, on the static build as GitHub Pages serves it.
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { heroTitle as blocksTitle } from '../apps/docs/app/content/blocks.tsx'
import { heroTitle as chartsTitle } from '../apps/docs/app/content/charts.tsx'
import { navigation, navigationGroups, pages } from '../apps/docs/app/pages.ts'
import { href } from '../apps/docs/app/site.ts'
import { heading, open, useSiteBuild } from './site.ts'

useSiteBuild()

/** The pages the sidebar leaves out, such as the MCP guide and the Blocks page (C-3608, #229). */
const unlisted = new Set(navigationGroups.flatMap((group) => group.unlisted ?? []).map((page) => page.path))

/** Each link of the sidebar, by its URL: a setup guide that Get Started links again appears twice (#237). */
const links = (url: string) => navigation.flatMap((group) => group.items).filter((item) => item.href === url)

/** A gallery's hero: the Charts pages open with their own, the Blocks pages with theirs. */
const galleryTitle = (path: string) => (path.startsWith('charts/') ? chartsTitle : blocksTitle)

/** A link's page, without the fragment a gallery's category links add, such as `#charts`. */
const pageOf = (link: string | null) => link?.split('#')[0] ?? null

// One visit per page checks both, since each page load is most of a test's
// time, and WebKit's end-to-end job is close to its time limit.
// The AI Elements pages have their own file, test/site-ai-elements.test.e2e.ts,
// so another worker loads them at the same time.
describe('every page', () => {
  for (let page of pages.filter((candidate) => !candidate.path.startsWith('docs/ai-elements/'))) {
    let url = href(page.path)

    it(`loads ${url} directly, with every module it asks for, and reflows it to 320px without scrolling sideways, also with text at 200%`, async (t) => {
      let opened = await open(t, url)

      // A gallery page opens with its gallery's hero, and its title names it in the search and the tab.
      assert.equal(await heading(opened.page).textContent(), page.gallery ? galleryTitle(page.path) : page.title)
      assert.deepEqual(opened.problems, [])
      let current = await opened.page
        .locator('#docs-navigation [aria-current="page"]')
        .evaluateAll((marked) => marked.map((link) => link.getAttribute('href')))
      if (page.gallery) {
        // A gallery page has no sidebar: its row of categories marks it, when the row lists it.
        let categories = opened.page.locator('[data-docs-gallery-categories] a')
        let listed = (await categories.evaluateAll((all) => all.map((link) => link.getAttribute('href'))))
          .map(pageOf)
          .includes(url)
        assert.deepEqual(current, [])
        assert.deepEqual(
          (
            await categories
              .and(opened.page.locator('[aria-current="page"]'))
              .evaluateAll((marked) => marked.map((link) => link.getAttribute('href')))
          ).map(pageOf),
          listed ? [url] : [],
        )
      } else if (unlisted.has(page.path)) assert.deepEqual(current, [], `${url} has no link in the sidebar`)
      else if (page.path !== '') {
        assert.deepEqual(current, [url])
        // The first link is the current page, and a repeat, as in Get Started, is current in its list (#230).
        assert.deepEqual(
          await opened.page
            .locator(`#docs-navigation a[href="${url}"]`)
            .evaluateAll((marked) => marked.map((link) => link.getAttribute('aria-current'))),
          links(url).map((_, index) => (index === 0 ? 'page' : 'true')),
        )
      }

      await opened.page.setViewportSize({ width: 320, height: 800 })
      for (let fontSize of ['', '32px']) {
        await opened.page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)
        let width = await opened.page.evaluate(() => document.documentElement.scrollWidth)
        assert.equal(width, 320, `${url} at ${fontSize || 'the default size'}`)
      }
      assert.deepEqual(opened.problems, [])
    })
  }
})
