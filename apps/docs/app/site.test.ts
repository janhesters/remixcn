import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { seoPhrase as approvedPhrase } from '../../../scripts/contracts.ts'
import { basePath, canonicalUrl, homepage, href, markdownAliases, markdownHref, seoPhrase, siteTitle } from './site.ts'

describe('the site identity', () => {
  it('keeps the approved phrase (C-976) and serves the site at the root of remixcn.com (R-1202)', () => {
    assert.equal(seoPhrase, approvedPhrase)
    assert.equal(homepage, 'https://remixcn.com/')
    assert.equal(siteTitle, 'RemixCN - shadcn components for Remix V3')
    assert.equal(basePath, '/')
  })
})

describe('href', () => {
  it('puts every page under the base path, ending in a slash so a static host serves its index.html', () => {
    assert.equal(href(), '/')
    assert.equal(href('docs/'), '/docs/')
    assert.equal(href('docs/components/button/'), '/docs/components/button/')
  })

  it('keeps a fragment and refuses paths that would leave the base path or skip the slash', () => {
    assert.equal(href('docs/#install'), '/docs/#install')
    assert.throws(() => href('/docs/'), /docs\//)
    assert.throws(() => href('../other/'), /\.\.\/other\//)
    assert.throws(() => href('docs'), /end in a slash/)
    assert.throws(() => href('https://example.com/'), /example\.com/)
  })

  it('makes canonical URLs on the approved homepage', () => {
    assert.equal(canonicalUrl(''), 'https://remixcn.com/')
    assert.equal(canonicalUrl('docs/cli/'), 'https://remixcn.com/docs/cli/')
  })
})

describe('markdownHref', () => {
  it("names a page's Markdown file after its path without the slash, as shadcn/ui's site does", () => {
    assert.equal(markdownHref('docs/components/button/'), '/docs/components/button.md')
    assert.equal(markdownHref('blocks/view/sidebar-07/'), '/blocks/view/sidebar-07.md')
  })

  it("names home's and the docs landing's Markdown files as their folders' index.md, and keeps /docs.md as an alias", () => {
    assert.equal(markdownHref(''), '/index.md')
    assert.equal(markdownHref('docs/'), '/docs/index.md')
    assert.deepEqual(markdownAliases, [{ path: 'docs/', url: '/docs.md' }])
  })

  it('refuses a fragment and a path that is no page path', () => {
    assert.throws(() => markdownHref('docs/#install'), /fragment/)
    assert.throws(() => markdownHref('docs'), /end in a slash/)
  })
})
