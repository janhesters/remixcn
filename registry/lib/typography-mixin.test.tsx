import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { tags } from '../../test/html.ts'
import { typographyMixin } from './typography-mixin.ts'

describe('typographyMixin()', () => {
  it('marks the element you render as the scope and leaves the native elements inside it as you wrote them', async () => {
    let html = await renderToString(
      <article mix={typographyMixin()}>
        <h1>Payment terms</h1>
        <p data-variant="lead">When invoices are due.</p>
        <ul>
          <li>Due in 14 days</li>
        </ul>
      </article>,
    )
    let [article, ...inside] = tags(html)

    assert.equal(article.name, 'article')
    assert.equal(article.attributes.get('data-slot'), 'typography')
    assert.ok(article.attributes.get('class'), 'the scope has its rule')
    assert.deepEqual(
      inside.map((tag) => [tag.name, [...tag.attributes.keys()]]),
      [
        ['h1', []],
        ['p', ['data-variant']],
        ['ul', []],
        ['li', []],
      ],
    )
  })

  it('keeps a data-slot you set on the scope, as every RemixCN part does', async () => {
    let [section] = tags(await renderToString(<section data-slot="notes" mix={typographyMixin()} />))

    assert.equal(section.attributes.get('data-slot'), 'notes')
  })

  it('reaches only elements inside the scope: every rule nests under its class', async () => {
    let html = await renderToString(<article mix={typographyMixin()} />)
    let [article] = tags(html, 'article')
    let rules = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(([, css]) => css).join('\n')
    let selectors = [...rules.matchAll(/^\s*(?:@layer [^{]+\{\s*)?([^@{}\n][^{}\n]*)\{/gm)].map(([, selector]) =>
      selector.trim(),
    )

    assert.ok(selectors.length > 1)
    assert.equal(selectors[0], `.${article.attributes.get('class')}`)
    for (let selector of selectors.slice(1)) assert.match(selector, /^&/, `${selector} styles outside the scope`)
  })
})
