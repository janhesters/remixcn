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
    // The MCP guide stays out of the sidebar (C-3608), and llms.txt still lists it under Sections.
    let sections = text.slice(text.indexOf('\n## Sections\n'), text.indexOf('\n## Components\n'))
    assert.ok(sections.includes(`[MCP server](${canonicalUrl('docs/mcp/')})`))
    let aiElementsStart = text.indexOf('\n## AI Elements\n')
    let aiElements = text.slice(aiElementsStart, text.indexOf('\n## ', aiElementsStart + 1))
    assert.ok(
      aiElements.startsWith(
        `\n## AI Elements\n\n- [Chain of Thought](${canonicalUrl('docs/ai-elements/chain-of-thought/')})`,
      ),
    )
    assert.ok(aiElements.includes(`- [Message](${canonicalUrl('docs/ai-elements/ai-message/')})`))
    assert.ok(aiElements.includes(`Registry item: ${componentReference('ai-message').payload}`))
    assert.equal(aiElements.split('\n').filter((line) => line.startsWith('- [')).length, 21)
    for (let line of text.split('\n').filter((candidate) => candidate.startsWith('- ['))) {
      assert.doesNotMatch(line, /\s{2}|\t/, 'each entry stays on one line')
    }
  })

  it('name the catalog entries without a page, so the site refuses to build', () => {
    assert.deepEqual(entriesWithoutPages(pages), [])
    let withoutTable = pages.filter((page) => page.reference?.name !== 'table')
    assert.deepEqual(entriesWithoutPages(withoutTable), ['table'])
    let withoutChat = pages.filter((page) => page.reference?.name !== 'chat')
    assert.deepEqual(entriesWithoutPages(withoutChat), ['chat'])
  })
})
