import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes } from '../../test/html.ts'
import { aspectRatio } from './aspect-ratio.tsx'

describe('aspectRatio', () => {
  it('sets the ratio as the --ratio property its rule reads, so the box keeps its shape before any script runs', async () => {
    let box = attributes(await renderToString(<div mix={aspectRatio(16 / 9)} />), 'div')

    assert.equal(box.get('data-slot'), 'aspect-ratio')
    assert.equal(box.get('style'), `--ratio: ${16 / 9};`)
  })

  it('keeps the style the caller sets next to the ratio, as an object or a string', async () => {
    let object = attributes(await renderToString(<div style={{ maxWidth: '12rem' }} mix={aspectRatio(1)} />), 'div')
    let string = attributes(await renderToString(<div style="max-width: 12rem" mix={aspectRatio(1)} />), 'div')

    assert.equal(object.get('style'), '--ratio: 1; max-width: 12rem;')
    assert.equal(string.get('style'), '--ratio: 1; max-width: 12rem')
  })

  it('works on the element the caller picks, such as a figure', async () => {
    let box = attributes(await renderToString(<figure mix={aspectRatio(4 / 3)} />), 'figure')

    assert.equal(box.get('data-slot'), 'aspect-ratio')
  })

  it('drops a ratio that is not a positive finite number, so the box sizes by its content instead', async () => {
    for (let ratio of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      let box = attributes(await renderToString(<div mix={aspectRatio(ratio)} />), 'div')

      assert.equal(box.has('style'), false, `ratio ${ratio}`)
    }
  })
})
