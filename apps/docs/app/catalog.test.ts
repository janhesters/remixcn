import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { allBlocks } from './blocks.ts'
import {
  aiCrawlers,
  entriesWithoutPages,
  isSitemapDate,
  itemUrlTemplate,
  llmsFullRoutes,
  llmsFullTxt,
  llmsTxt,
  registryIndexUrl,
  robotsTxt,
  sitemap,
  sitemapDateProblems,
} from './catalog.ts'
import type { SiteRoute } from './catalog.ts'
import { createMetadata } from './create.tsx'
import { blockPreviewMetadata, docsPageMetadata, notFoundMetadata } from './metadata.ts'
import { navigationGroups, pages } from './pages.ts'
import { componentReference } from './reference.ts'
import { canonicalUrl, href, markdownHref, publicUrl, seoPhrase } from './site.ts'

/** The route inventory the router makes, but with one block preview and without the Create editor's canvases. */
function inventory(): SiteRoute[] {
  let block = allBlocks[0]!
  return [
    ...pages.map((page) => ({ url: href(page.path), kind: 'page' as const, metadata: docsPageMetadata(page), page })),
    { url: block.preview, kind: 'block-preview', metadata: blockPreviewMetadata(block) },
    { url: href('create/'), kind: 'create', metadata: createMetadata },
    { url: '/404.html', kind: 'not-found', metadata: notFoundMetadata('No page here.') },
  ]
}

/** The Markdown links of llms.txt, each by its URL. */
function links(text: string) {
  return [...text.matchAll(/\]\((https:[^)\s]+)\)/g)].map(([, url]) => url!)
}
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

  it('let every crawler read every page, name each AI crawler, and point to the sitemap and llms.txt on the homepage', () => {
    let text = robotsTxt()
    let groups = text
      .split('\n\n')
      .map((group) => group.trim().split('\n'))
      .filter((lines) => lines[0]!.startsWith('User-agent:'))
    assert.deepEqual(
      groups.map((lines) => lines.slice(0, 2)),
      ['*', ...aiCrawlers].map((agent) => [`User-agent: ${agent}`, 'Allow: /']),
    )
    assert.deepEqual(aiCrawlers, [
      'GPTBot',
      'OAI-SearchBot',
      'ChatGPT-User',
      'ClaudeBot',
      'Claude-User',
      'PerplexityBot',
      'Google-Extended',
      'Applebot-Extended',
    ])
    assert.match(text, /^Sitemap: https:\/\/remixcn\.com\/sitemap\.xml$/m)
    assert.match(text, /^# .*https:\/\/remixcn\.com\/llms\.txt$/m)
    assert.doesNotMatch(text, /Disallow/)
  })

  it("link every page's and preview's Markdown twin once, with a one-line description, and each component's registry item", () => {
    let routes = inventory()
    let text = llmsTxt(routes, navigationGroups)
    assert.ok(text.startsWith('# RemixCN\n\n> '))
    let summary = text.split('\n').filter((line) => line.startsWith('>'))
    assert.equal(summary.length, 1)
    assert.ok(summary[0]!.includes(seoPhrase) && summary[0]!.includes('Remix V3 component library'), summary[0])

    let linked = links(text)
    for (let route of routes.filter((candidate) => candidate.kind !== 'not-found')) {
      let twin = publicUrl(route.metadata.markdown)
      assert.equal(linked.filter((url) => url === twin).length, 1, twin)
      let entry = text.split('\n').find((line) => line.includes(`](${twin}): `))!
      assert.ok(/\]\([^)]+\): \S/.test(entry), `${twin} has a description`)
    }
    assert.ok(!linked.some((url) => url.includes('404')), 'the not-found page stays out')
    assert.ok(!linked.some((url) => url.endsWith('/docs.md')), 'the alias stays out')
    assert.ok(!linked.some((url) => url.endsWith('/')), 'every page links its Markdown, not its HTML')
    for (let page of pages.filter((candidate) => candidate.reference)) {
      assert.ok(text.includes(`Registry item: ${componentReference(page.reference!.name).payload}`), page.title)
    }
    let preview = text.split('\n').find((line) => line.includes(markdownHref(allBlocks[0]!.previewPath)))!
    assert.match(preview, /\): Preview: /)

    // The AI installation section comes first, with the MCP guide, the Installation guide, the registry and the bundle.
    let install = text.slice(text.indexOf('\n## Install with an AI assistant\n'), text.indexOf('\n## Site\n'))
    for (let url of [
      publicUrl(markdownHref('docs/mcp/')),
      publicUrl(markdownHref('docs/installation/')),
      registryIndexUrl,
      'https://remixcn.com/docs/installation/#map-registry',
      'https://remixcn.com/llms-full.txt',
    ]) {
      assert.ok(install.includes(`(${url})`), url)
    }
    assert.equal(itemUrlTemplate, 'https://remixcn.com/r/{name}.json')
    assert.ok(install.includes(itemUrlTemplate))

    // Each section has a heading of its own, so the Registry guides read apart from the registry's files.
    let headings = text.split('\n').filter((line) => line.startsWith('## '))
    assert.deepEqual(headings, [...new Set(headings)])
    let registryStart = text.indexOf('\n## Registry\n')
    assert.ok(registryStart > 0, 'llms.txt has a Registry section')
    let registryGuides = text.slice(registryStart, text.indexOf('\n## ', registryStart + 1))
    assert.ok(
      registryGuides.includes(`(${publicUrl(markdownHref('docs/registry/examples/'))})`),
      'it lists the Registry guides',
    )
    assert.ok(!registryGuides.includes(registryIndexUrl), 'the registry index stays out of the Registry guides')

    let aiElementsStart = text.indexOf('\n## AI Elements\n')
    let aiElements = text.slice(aiElementsStart, text.indexOf('\n## ', aiElementsStart + 1))
    assert.ok(
      aiElements.startsWith(
        `\n## AI Elements\n\n- [Chain of Thought](${publicUrl(markdownHref('docs/ai-elements/chain-of-thought/'))})`,
      ),
    )
    assert.equal(aiElements.split('\n').filter((line) => line.startsWith('- [')).length, 21)
    for (let line of text.split('\n').filter((candidate) => candidate.startsWith('- ['))) {
      assert.doesNotMatch(line, /\s{2}|\t/, 'each entry stays on one line')
    }
  })

  it('refuse a page llms.txt has no place for', () => {
    let routes = inventory()
    let stray = { ...pages.find((page) => page.path === 'docs/licenses/')!, path: 'docs/stray/' }
    routes.push({ url: href(stray.path), kind: 'page', metadata: docsPageMetadata(stray), page: stray })
    assert.throws(() => llmsTxt(routes, navigationGroups), /no place for \/docs\/stray\//)
  })

  it('join the docs pages in llms-full.txt in order, the same way each time, and refuse a bundle over its limit', () => {
    let routes = llmsFullRoutes(inventory())
    assert.equal(routes[0]!.page!.path, 'docs/')
    assert.ok(routes.every((route) => route.page!.path.startsWith('docs/')))
    assert.ok(!routes.some((route) => route.page!.path.startsWith('blocks/')))
    let twins = routes.map(
      (route) => `---\ntitle: "${route.page!.title}"\nurl: "${route.metadata.url}"\n---\n\nSome text: é ✓\n`,
    )
    let text = llmsFullTxt(twins)
    assert.equal(llmsFullTxt(twins), text)
    let at = -1
    for (let [index, twin] of twins.entries()) {
      let url = routes[index]!.metadata.url
      let found = text.indexOf(twin)
      assert.ok(found > at, `${url} comes once, in order`)
      assert.equal(text.indexOf(twin, found + 1), -1, url)
      at = found
    }

    let size = new TextEncoder().encode(text).byteLength
    assert.throws(
      () => llmsFullTxt(twins, size - 1),
      new RegExp(`is ${size} bytes, over its limit of ${size - 1} bytes`),
    )
    assert.equal(llmsFullTxt(twins, size), text)
    assert.throws(() => llmsFullTxt(['broken \ud800\n']), /isn't valid UTF-8/)
  })

  it('name the catalog entries without a page, so the site refuses to build', () => {
    assert.deepEqual(entriesWithoutPages(pages), [])
    let withoutTable = pages.filter((page) => page.reference?.name !== 'table')
    assert.deepEqual(entriesWithoutPages(withoutTable), ['table'])
    let withoutChat = pages.filter((page) => page.reference?.name !== 'chat')
    assert.deepEqual(entriesWithoutPages(withoutChat), ['chat'])
  })
})
