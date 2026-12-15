import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes, shown, tags, text } from '../../test/html.ts'
import { SourcesDemo, SourcesExample } from './sources.tsx'

function withoutScripts(html: string) {
  return html.replaceAll(/<script[^>]*>[\s\S]*?<\/script>/g, '')
}

describe('Sources examples on the server', () => {
  it('render an open row with its count and a new-tab link for each unique URL', async () => {
    let html = withoutScripts(await renderToString(<SourcesExample />))

    assert.equal(attributes(html, 'button').get('aria-expanded'), 'true')
    assert.deepEqual(
      tags(html, 'a').map((link) => [
        link.attributes.get('href'),
        link.attributes.get('target'),
        link.attributes.get('rel'),
      ]),
      [
        ['https://docs.example.com/install', '_blank', 'noreferrer'],
        ['https://registry.example.org/package/create-starter', '_blank', 'noreferrer'],
        ['https://www.example.net/cli/create', '_blank', 'noreferrer'],
      ],
    )
    assert.ok(text(html).includes('Used 3 sources'))
    assert.ok(text(html).includes('example.net (opens in a new tab)'))
  })

  it('show a URL that is not http or https as text, and caller text never as markup', async () => {
    let html = withoutScripts(
      await renderToString(
        <SourcesExample
          sources={[
            { url: 'javascript:alert(1)', title: 'Script' },
            { url: 'https://example.com/', title: '<img src=x onerror=alert(1)>' },
          ]}
        />,
      ),
    )

    assert.deepEqual(
      tags(html, 'a').map((link) => link.attributes.get('href')),
      ['https://example.com/'],
    )
    assert.equal(tags(html, 'img').length, 0)
    assert.ok(text(html).includes('Script'))
    assert.ok(text(html).includes('<img src=x onerror=alert(1)> (opens in a new tab)'))
  })

  it('show nothing without sources', async () => {
    let html = withoutScripts(await renderToString(<SourcesExample sources={[]} defaultOpen={false} />))
    assert.equal(text(shown(html)).trim(), '')
  })

  it('render the demo with its finished reply, its links in the closed row, before any script runs', async () => {
    let html = withoutScripts(await renderToString(<SourcesDemo />))
    assert.ok(text(html).includes('Run pnpm create starter'))
    assert.ok(text(shown(html)).includes('Used 3 sources'))
    assert.ok(text(html).includes('Replay'))
    assert.equal(tags(html, 'a').length, 3)
    assert.equal(tags(shown(html), 'a').length, 0)
  })
})
