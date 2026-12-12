import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { DirectionDemo, DirectionNested, DirectionSwitch } from '../examples/direction-example.tsx'
import { tags, text } from '../../test/html.ts'

function directions(html: string) {
  return tags(html)
    .filter((tag) => tag.attributes.has('dir'))
    .map((tag) => `${tag.name} ${tag.attributes.get('dir')} ${tag.attributes.get('lang')}`)
}

describe('Direction on the server', () => {
  it('writes dir and lang on the authored host, without a wrapper of its own', async () => {
    let html = await renderToString(<DirectionDemo />)

    assert.deepEqual(directions(html), ['div rtl ar'])
    let host = tags(html).find((tag) => tag.attributes.has('dir'))!
    assert.equal(host.attributes.get('data-slot'), 'card')
    assert.equal(html.includes('data-slot="direction"'), false)
    assert.match(text(html), /تسجيل الدخول إلى حسابك/)
  })

  it('keeps a nested subtree in its own direction and language, with words from its locale', async () => {
    let html = await renderToString(<DirectionNested />)

    assert.deepEqual(directions(html), ['div rtl ar', 'div ltr en'])
    let words = text(html)
    assert.ok(words.indexOf('الفاتورة INV-0042') < words.indexOf('Invoice INV-0042'), words)
    assert.equal(
      tags(html, 'nav')
        .map((nav) => nav.attributes.get('aria-label'))
        .join(),
      'المسار,Location',
    )
  })

  it('starts the switch left to right in English, before any script runs', async () => {
    let html = await renderToString(<DirectionSwitch />)

    assert.deepEqual(directions(html), ['div ltr en'])
    assert.match(text(html), /Invoice INV-0042/)
    assert.equal(tags(html, 'button')[0]!.attributes.get('aria-pressed'), 'false')
  })
})
