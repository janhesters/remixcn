import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, tags } from '../../test/html.ts'
import { collapsible } from '../ui/collapsible.tsx'
import { sourceHost, sourceHref, sourceTitle, sources, uniqueSources, usedSourcesTitle } from './sources-mixins.ts'

describe('Sources helpers', () => {
  it('turns only absolute http and https URLs into link destinations', () => {
    assert.equal(sourceHref('https://docs.example.com/a b'), 'https://docs.example.com/a%20b')
    assert.equal(sourceHref('http://example.com'), 'http://example.com/')
    for (let url of [
      'javascript:alert(1)',
      ' JavaScript:alert(1)',
      'data:text/html,hi',
      'vbscript:x',
      '/relative',
      'not a url',
      '',
    ]) {
      assert.equal(sourceHref(url), undefined, url)
    }
  })

  it('names a source by its title, then its host without www, then the URL as it came', () => {
    assert.equal(sourceTitle({ url: 'https://www.example.com/x', title: ' Install ' }), 'Install')
    assert.equal(sourceTitle({ url: 'https://www.example.com/x', title: '  ' }), 'example.com')
    assert.equal(sourceTitle({ url: 'not a url' }), 'not a url')
    assert.equal(sourceHost('javascript:alert(1)'), undefined)
  })

  it('keeps the first source of each URL, in order', () => {
    let sources = [
      { url: 'https://a.example.com', title: 'A' },
      { url: 'https://b.example.com' },
      { url: 'https://a.example.com', title: 'A again' },
    ]
    assert.deepEqual(uniqueSources(sources), [sources[0], sources[1]])
  })

  it('counts sources in the row title', () => {
    assert.equal(usedSourcesTitle(1), 'Used 1 source')
    assert.equal(usedSourcesTitle(3), 'Used 3 sources')
  })
})

describe('sources on the server', () => {
  let row = (open: boolean, count = 1) => (
    <collapsible.Context id="used" defaultOpen={open}>
      <button mix={[sources.trigger({ count }), collapsible.trigger()]}>Used {count} source</button>
      <ul mix={[sources.content(), collapsible.panel()]}>
        <li>
          <a href="https://example.com/" mix={sources.source()}>
            example.com
          </a>
        </li>
      </ul>
    </collapsible.Context>
  )

  it("gives the caller's button the collapsible's state, and adds no element of its own", async () => {
    let html = await renderToString(row(true))
    assert.deepEqual(
      tags(html).map((tag) => tag.name),
      ['button', 'ul', 'li', 'a'],
    )
    let trigger = attributes(html, 'slot:sources-trigger')
    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('aria-expanded'), 'true')
    assert.equal(trigger.get('aria-controls'), 'used-panel')
    assert.equal(trigger.has('hidden'), false)
    assert.equal(attributes(html, 'slot:sources-content').get('id'), 'used-panel')
    assert.equal(attributes(html, 'slot:sources-content').get('role'), 'list')
    assert.equal(attributes(html, 'slot:source').get('href'), 'https://example.com/')
  })

  it("keeps a closed row's links in the HTML, hidden", async () => {
    let html = await renderToString(row(false))
    assert.equal(tags(html, 'a').length, 1)
    assert.equal(tags(shown(html), 'a').length, 0)
  })

  it('hides the button while there is no source', async () => {
    let html = await renderToString(row(false, 0))
    assert.equal(attributes(html, 'slot:sources-trigger').has('hidden'), true)
  })
})
