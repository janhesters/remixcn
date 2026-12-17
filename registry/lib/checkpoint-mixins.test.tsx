import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { attributes } from '../../test/html.ts'
import { serverHtml } from '../../test/mixin-mount.tsx'
import { button } from '../ui/button.tsx'
import { marker } from '../ui/marker.tsx'
import { checkpoint } from './checkpoint-mixins.tsx'

const within = (element: RemixNode) => <checkpoint.Context>{element}</checkpoint.Context>

describe('checkpoint mixins on the server', () => {
  it('make a separator that can take focus, with its content centered', async () => {
    let html = await serverHtml(
      <div mix={checkpoint.root()}>
        <span mix={checkpoint.content()}>Button renamed</span>
      </div>,
      within,
    )
    let root = attributes(html, 'slot:checkpoint')

    assert.equal(root.get('data-variant'), 'separator')
    assert.equal(root.get('tabindex'), '-1')
    assert.ok(html.includes('Button renamed'))
  })

  it('keep Restore disabled, named as you name it, inside a Context or a plain marker', async () => {
    let restore = (
      <button
        aria-label="Restore to Button renamed"
        mix={[button({ variant: 'ghost', size: 'sm' }), checkpoint.restore('m2')]}
      >
        Restore
      </button>
    )

    for (let parent of [within, (element: RemixNode) => <div mix={marker()}>{element}</div>]) {
      let restoreButton = attributes(await serverHtml(restore, parent), 'button')
      assert.ok(restoreButton.has('disabled'))
      assert.equal(restoreButton.get('type'), 'button')
      assert.equal(restoreButton.get('aria-label'), 'Restore to Button renamed')
      assert.equal(restoreButton.get('data-variant'), 'ghost')
    }
  })

  it('render the status empty, so it is in the page before it speaks', async () => {
    let html = await serverHtml(<span mix={checkpoint.status('Restored to Button renamed')} />, within)

    assert.equal(attributes(html, 'slot:checkpoint-status').get('role'), 'status')
    assert.ok(!html.includes('Restored to'))
  })
})
