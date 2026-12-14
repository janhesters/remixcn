import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { dialog } from './dialog.tsx'
import { sheet } from './sheet.tsx'

function tags(html: string, tag: string) {
  return [...html.matchAll(new RegExp(`<${tag}(\\s[^>]*)?>`, 'g'))].map(
    ([, source = '']) =>
      new Map([...source.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, name, value]) => [name, value ?? ''])),
  )
}

describe('Sheet on the server', () => {
  it('renders a closed native dialog on the right edge, named and described by its header', async () => {
    let html = await renderToString(
      <dialog.Context>
        <button mix={dialog.trigger()}>Filters</button>
        <dialog mix={sheet.content()}>
          <div mix={sheet.header()}>
            <h2 mix={dialog.title()}>Filter invoices</h2>
            <p mix={dialog.description()}>Show only the invoices you need.</p>
          </div>
          <div mix={sheet.footer()}>
            <button mix={dialog.close()}>Done</button>
          </div>
          <button mix={sheet.close()}>Close</button>
        </dialog>
      </dialog.Context>,
    )
    let [native] = tags(html, 'dialog')
    let [title] = tags(html, 'h2')
    let [description] = tags(html, 'p')
    let buttons = tags(html, 'button')

    assert.equal(native.has('open'), false)
    assert.equal(native.has('role'), false)
    assert.equal(native.get('data-slot'), 'sheet-content')
    assert.equal(native.get('data-side'), 'right')
    assert.equal(native.get('aria-labelledby'), title.get('id'))
    assert.equal(native.get('aria-describedby'), description.get('id'))
    assert.ok(html.includes('data-slot="sheet-header"'))
    assert.ok(html.includes('data-slot="sheet-footer"'))
    assert.deepEqual(
      buttons.map((button) => [button.get('command'), button.get('commandfor'), button.has('data-corner')]),
      [
        ['show-modal', native.get('id'), false],
        ['close', native.get('id'), false],
        ['close', native.get('id'), true],
      ],
    )
  })

  it('renders each side', async () => {
    for (let side of ['top', 'right', 'bottom', 'left'] as const) {
      let html = await renderToString(
        <dialog.Context>
          <dialog mix={sheet.content({ side })}>
            <h2 mix={dialog.title()}>Filters</h2>
          </dialog>
        </dialog.Context>,
      )

      assert.equal(tags(html, 'dialog')[0].get('data-side'), side)
      assert.equal(html.includes('<button'), false)
    }
  })
})
