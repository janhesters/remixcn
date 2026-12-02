import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { entriesWithoutPages, llmsTxt, registryIndexUrl, sitemap } from './catalog.ts'
import { navigationGroups, pages } from './pages.ts'
import { componentReference } from './reference.ts'
import { canonicalUrl, seoPhrase } from './site.ts'

describe("the site's machine-readable files", () => {
  it('list every page in the sitemap by its canonical URL, once', () => {
    let xml = sitemap(pages)
    let urls = [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map(([, url]) => url!)
    assert.deepEqual(
      urls,
      pages.map((page) => canonicalUrl(page.path)),
    )
    assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>\n<urlset xmlns="http:\/\/www\.sitemaps\.org\//)
  })

  it('give language models every page with its summary, each component with its registry item, and the registry', () => {
    let text = llmsTxt(pages, navigationGroups)
    assert.ok(text.startsWith(`# RemixCN\n\n> ${seoPhrase}.`))
    // The home page belongs to no group: the heading and the summary stand for it.
    for (let page of pages.filter((candidate) => candidate.path !== '')) {
      assert.ok(text.includes(`[${page.title}](${canonicalUrl(page.path)})`), page.title)
      if (page.reference) {
        assert.ok(text.includes(`Registry item: ${componentReference(page.reference.name).payload}`), page.title)
      }
    }
    assert.ok(text.includes(registryIndexUrl))
    for (let line of text.split('\n').filter((candidate) => candidate.startsWith('- ['))) {
      assert.doesNotMatch(line, /\s{2}|\t/, 'each entry stays on one line')
    }
  })

  it('name the catalog entries without a page, so the site refuses to build', () => {
    assert.deepEqual(entriesWithoutPages(pages), [])
    let withoutTable = pages.filter((page) => page.reference?.name !== 'table')
    assert.deepEqual(entriesWithoutPages(withoutTable), ['table'])
  })
})
