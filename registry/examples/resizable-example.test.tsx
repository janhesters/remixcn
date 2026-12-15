import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { readExample } from '../../apps/docs/app/source.ts'
import { tags } from '../../test/html.ts'
import { ResizableNested, ResizableRightToLeft } from './resizable-example.tsx'

const opening = (html: string, slot: string) => tags(html).filter((tag) => tag.attributes.get('data-slot') === slot)

describe('Resizable examples', () => {
  it('lead with shadcn’s demo: One beside Two over Three, a grip on each line', async () => {
    let html = await renderToString(<ResizableNested />)

    assert.equal(opening(html, 'resizable-panel-group').length, 2)
    assert.equal(opening(html, 'resizable-panel').length, 4)
    assert.equal(opening(html, 'resizable-handle').filter((tag) => tag.attributes.has('data-with-handle')).length, 2)
  })

  // Regression: the right-to-left example rendered left to right on the site, where no page sets dir; https://github.com/janhesters/remixcn/issues/245
  it('render the right-to-left example in Arabic text that runs right to left by itself', async () => {
    let html = await renderToString(<ResizableRightToLeft />)
    let root = tags(html).find((tag) => tag.attributes.has('dir'))

    assert.equal(root?.attributes.get('dir'), 'rtl')
    assert.equal(root?.attributes.get('lang'), 'ar')
    assert.equal(opening(html, 'resizable-handle').filter((tag) => tag.attributes.has('data-with-handle')).length, 2)
  })

  it('show how the nested demos assemble their parts in View Code', () => {
    for (let name of ['ResizableNested', 'ResizableRightToLeft']) {
      let source = readExample('registry/examples/resizable-example.tsx', name)

      assert.equal(source.match(/<resizable\.Context\b/g)?.length, 2, name)
      assert.equal(source.match(/resizable\.group\(\)/g)?.length, 2, name)
      assert.equal(source.match(/resizable\.panel\(/g)?.length, 4, name)
      assert.equal(source.match(/resizable\.handle\(\{ withHandle: true \}\)/g)?.length, 2, name)
    }
  })
})
