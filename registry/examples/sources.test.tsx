import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, tags, text } from '../../test/html.ts'

import {
  Source,
  SourceList,
  SourcesDemo,
  SourcesExample,
  sourceHost,
  sourceHref,
  sourceTitle,
  uniqueSources,
  usedSourcesTitle,
} from './sources.tsx'

function withoutScripts(html: string) {
  return html.replaceAll(/<script[^>]*>[\s\S]*?<\/script>/g, '')
}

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

describe('Sources', () => {
  it('renders an open row with its count and a new-tab link for each unique URL', async () => {
    let html = await renderToString(
      <SourceList
        defaultOpen
        sources={[
          { url: 'https://docs.example.com/install', title: 'Install' },
          { url: 'https://docs.example.com/install', title: 'Install' },
          { url: 'https://www.example.net/cli' },
        ]}
      />,
    )

    assert.equal(attributes(html, 'button').get('aria-expanded'), 'true')
    let links = tags(html, 'a')
    assert.deepEqual(
      links.map((link) => [link.attributes.get('href'), link.attributes.get('target'), link.attributes.get('rel')]),
      [
        ['https://docs.example.com/install', '_blank', 'noreferrer'],
        ['https://www.example.net/cli', '_blank', 'noreferrer'],
      ],
    )
    assert.ok(text(html).includes('Used 2 sources'))
    assert.ok(text(html).includes('Install (opens in a new tab)'))
    assert.ok(text(html).includes('example.net (opens in a new tab)'))
  })

  it('renders a closed row with its links hidden, and nothing without sources', async () => {
    let closed = await renderToString(<SourceList sources={[{ url: 'https://example.com' }]} />)
    assert.equal(attributes(closed, 'button').get('aria-expanded'), 'false')
    assert.equal(tags(closed, 'a').length, 1)
    assert.equal(tags(shown(closed), 'a').length, 0)

    assert.equal(text(await renderToString(<SourceList sources={[]} />)).trim(), '')
  })

  it('shows a URL that is not http or https as text, and caller text never as markup', async () => {
    let html = await renderToString(
      <SourceList
        defaultOpen
        sources={[
          { url: 'javascript:alert(1)', title: 'Script' },
          { url: 'https://example.com/', title: '<img src=x onerror=alert(1)>' },
        ]}
      />,
    )

    assert.deepEqual(
      tags(html, 'a').map((link) => link.attributes.get('href')),
      ['https://example.com/'],
    )
    assert.equal(tags(html, 'img').length, 0)
    assert.ok(text(html).includes('Script'))
    assert.ok(text(html).includes('<img src=x onerror=alert(1)> (opens in a new tab)'))
  })

  it('takes a translated title for its count', async () => {
    let html = await renderToString(
      <SourceList sources={[{ url: 'https://example.com' }]} title={(count) => `Quellen: ${count}`} />,
    )
    assert.ok(text(html).includes('Quellen: 1'))
  })

  it('lets a Source take its own text', async () => {
    let html = await renderToString(<Source href="https://example.com">Example docs</Source>)
    assert.ok(text(html).includes('Example docs (opens in a new tab)'))
  })

  it('renders the examples with their finished sources before any script runs', async () => {
    let example = withoutScripts(await renderToString(<SourcesExample />))
    assert.ok(text(example).includes('Used 3 sources'))
    assert.equal(tags(example, 'a').length, 3)

    let demo = withoutScripts(await renderToString(<SourcesDemo />))
    assert.ok(text(demo).includes('Run pnpm create starter'))
    assert.ok(text(demo).includes('Used 3 sources'))
    assert.ok(text(demo).includes('Replay'))
  })
})
