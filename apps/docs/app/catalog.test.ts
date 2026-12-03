import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import {
  entriesWithoutPages,
  isSitemapDate,
  llmsTxt,
  registryIndexUrl,
  robotsTxt,
  sitemap,
  sitemapDateProblems,
} from './catalog.ts'
import { navigationGroups, pages } from './pages.ts'
import { componentReference } from './reference.ts'
import { canonicalUrl, seoPhrase } from './site.ts'
import pageDates from './sitemap-dates.json' with { type: 'json' }

describe("the site's machine-readable files", () => {
  it('list every indexed page in the sitemap by its canonical URL, once, with the date of its latest edit', () => {
    let paths = ['', 'docs/', 'docs/components/button/']
    let xml = sitemap(paths, { '': '2026-12-01', 'docs/': '2026-11-30', 'docs/components/button/': '2026-10-29' })
    let entries = [...xml.matchAll(/<url><loc>([^<]*)<\/loc><lastmod>([^<]*)<\/lastmod><\/url>/g)].map(
      ([, url, date]) => [url, date],
    )
    assert.deepEqual(entries, [
      [canonicalUrl(''), '2026-12-01'],
      [canonicalUrl('docs/'), '2026-11-30'],
      [canonicalUrl('docs/components/button/'), '2026-10-29'],
    ])
    assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>\n<urlset xmlns="http:\/\/www\.sitemaps\.org\//)
    assert.throws(() => sitemap(['docs/', 'docs/'], { 'docs/': '2026-11-30' }), /lists "docs\/" twice/)
  })

  it('refuse a page without a date, a date for no indexed page, and a date that is no real day', () => {
    let paths = ['', 'docs/', 'blocks/sidebar/']
    assert.deepEqual(
      sitemapDateProblems(paths, { '': '2026-12-01', 'docs/': '2026-11-30', 'blocks/sidebar/': '2026-12-02' }),
      [],
    )
    assert.deepEqual(
      sitemapDateProblems(paths, {
        '': '2026-12-01',
        'docs/': '2026-02-30',
        'blocks/view/sidebar-07/': '2026-12-02',
      }),
      [
        '"blocks/sidebar/" has no date',
        '"blocks/view/sidebar-07/" has a date but is no indexed page',
        '"docs/" has "2026-02-30", not a day such as 2026-12-03',
      ],
    )
    assert.throws(() => sitemap(paths, { '': '2026-12-01', 'docs/': '2026-11-30' }), /"blocks\/sidebar\/" has no date/)
    for (let date of ['2026-12-3', '2026-13-01', '03.12.2026', '2026-12-03T10:00', '', 20261203]) {
      assert.equal(isSitemapDate(date), false, String(date))
    }
    assert.equal(isSitemapDate('2028-02-29'), true)
  })

  it('date every page the site lists, and nothing else, in sitemap-dates.json', () => {
    assert.deepEqual(sitemapDateProblems([...pages.map((page) => page.path), 'create/'], pageDates), [])
  })

  it('let every crawler read every page, and point it to the sitemap on the homepage', () => {
    assert.equal(robotsTxt(), 'User-agent: *\nAllow: /\n\nSitemap: https://remixcn.com/sitemap.xml\n')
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
