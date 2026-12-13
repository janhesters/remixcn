import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { tags, text } from '../../test/html.ts'
import { kbd } from './kbd.tsx'

describe('kbd()', () => {
  it('gives the native kbd you render for one key its slot and look', async () => {
    let html = await renderToString(<kbd mix={kbd()}>Esc</kbd>)
    let [key] = tags(html, 'kbd')

    assert.equal(key.attributes.get('data-slot'), 'kbd')
    assert.ok(key.attributes.get('class'))
    assert.equal(text(html), 'Esc')
  })

  it('nests the keys of a combination in an outer kbd with kbd.group(), as HTML marks up key combinations', async () => {
    let html = await renderToString(
      <kbd mix={kbd.group()}>
        <kbd mix={kbd()}>Ctrl</kbd>
        <span>+</span>
        <kbd mix={kbd()}>B</kbd>
      </kbd>,
    )

    assert.deepEqual(
      tags(html, 'kbd').map((tag) => tag.attributes.get('data-slot')),
      ['kbd-group', 'kbd', 'kbd'],
    )
    assert.equal(text(html), 'Ctrl+B')
  })

  it("keeps the caller's titles, ARIA and data attributes", async () => {
    let [key] = tags(
      await renderToString(
        <kbd title="Command" aria-hidden="true" data-test="cmd" mix={kbd()}>
          ⌘
        </kbd>,
      ),
      'kbd',
    )

    assert.equal(key.attributes.get('title'), 'Command')
    assert.equal(key.attributes.get('aria-hidden'), 'true')
    assert.equal(key.attributes.get('data-test'), 'cmd')
  })
})
