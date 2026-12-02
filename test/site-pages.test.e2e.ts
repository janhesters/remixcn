// Every page of the site, on the static build as GitHub Pages serves it.
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { navigationGroups, pages } from '../apps/docs/app/pages.ts'
import { href } from '../apps/docs/app/site.ts'
import { heading, open, useSiteBuild } from './site.ts'

useSiteBuild()

/** The pages the sidebar leaves out, such as the MCP guide and the Blocks page (C-3608, #229). */
const unlisted = new Set(navigationGroups.flatMap((group) => group.unlisted ?? []).map((page) => page.path))

// One visit per page checks both, since each page load is most of a test's
// time, and WebKit's end-to-end job is close to its time limit.
// The AI Elements pages have their own file, test/site-ai-elements.test.e2e.ts,
// so another worker loads them at the same time.
describe('every page', () => {
  for (let page of pages.filter((candidate) => !candidate.path.startsWith('docs/ai-elements/'))) {
    let url = href(page.path)

    it(`loads ${url} directly, with every module it asks for, and reflows it to 320px without scrolling sideways, also with text at 200%`, async (t) => {
      let opened = await open(t, url)

      assert.equal(await heading(opened.page).textContent(), page.title)
      assert.deepEqual(opened.problems, [])
      let current = opened.page.locator('#docs-navigation [aria-current="page"]')
      if (unlisted.has(page.path)) assert.equal(await current.count(), 0, `${url} has no link in the sidebar`)
      else if (page.path !== '') assert.equal(await current.getAttribute('href'), url)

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
