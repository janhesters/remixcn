import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { canonicalDocumentUrl, docsHtmlCacheControl, isEligibleDocsHref, isEligibleDocsPath } from './docs-nav.ts'

describe('docs navigation eligibility', () => {
  it('marks stable read-only docs HTML routes eligible at root and custom base paths', () => {
    assert.equal(docsHtmlCacheControl, 'public, max-age=60')
    for (let path of [
      '/',
      '/docs/',
      '/docs/installation/',
      '/docs/components/',
      '/docs/components/button/',
      '/docs/ai-elements/chat/',
      '/blocks/',
      '/blocks/sidebar/',
      '/charts/',
      '/charts/area/',
    ]) {
      assert.equal(isEligibleDocsPath(path), true, path)
      assert.equal(isEligibleDocsPath(`/remixcn${path}`, '/remixcn/'), true, `/remixcn${path}`)
    }
  })

  it('excludes interactive editor, block/canvas previews, errors, assets, and non-HTML files', () => {
    for (let path of [
      '/create/',
      '/create/preview/sample/',
      '/blocks/view/',
      '/blocks/view/login-01/',
      '/blocks/view/sidebar-13/embedded/',
      '/404.html',
      '/llms.txt',
      '/llms-full.txt',
      '/sitemap.xml',
      '/r/button.json',
      '/docs/components/button.md',
      '/assets/docs/public/entry.ts',
      '/search-index.json',
      '/other/page/',
    ]) {
      assert.equal(isEligibleDocsPath(path), false, path)
    }
    assert.equal(isEligibleDocsPath('/docs/', '/remixcn/'), false)
  })

  it('filters hrefs for same-origin eligible docs pages only', () => {
    let origin = 'https://remixcn.com/docs/components/'
    assert.equal(isEligibleDocsHref('/docs/components/button/', origin), true)
    assert.equal(isEligibleDocsHref('/docs/components/button/#usage', origin), true)
    assert.equal(isEligibleDocsHref('https://remixcn.com/charts/bar/', origin), true)

    assert.equal(isEligibleDocsHref('#usage', origin), false)
    assert.equal(isEligibleDocsHref('', origin), false)
    assert.equal(isEligibleDocsHref('/create/', origin), false)
    assert.equal(isEligibleDocsHref('/blocks/view/login-01/', origin), false)
    assert.equal(isEligibleDocsHref('/llms.txt', origin), false)
    assert.equal(isEligibleDocsHref('https://github.com/janhesters/remixcn', origin), false)
    assert.equal(isEligibleDocsHref('mailto:ada@example.com', origin), false)
  })

  it('normalizes canonical document URLs by stripping fragments', () => {
    assert.equal(
      canonicalDocumentUrl('/docs/components/button/#api', 'https://remixcn.com/docs/'),
      'https://remixcn.com/docs/components/button/',
    )
    assert.equal(canonicalDocumentUrl('mailto:ada@example.com', 'https://remixcn.com/'), undefined)
  })
})
