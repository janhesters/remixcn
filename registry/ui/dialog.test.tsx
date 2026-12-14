import type { Handle } from 'remix/component'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { dialog } from './dialog.tsx'

/** Reads the attributes of every tag with this name, in document order. */
function tags(html: string, tag: string) {
  return [...html.matchAll(new RegExp(`<${tag}(\\s[^>]*)?>`, 'g'))].map(
    ([, source = '']) =>
      new Map([...source.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, name, value]) => [name, value ?? ''])),
  )
}

function InvoiceDialog(handle: Handle<{ defaultOpen?: boolean }>) {
  return () => (
    <dialog.Context defaultOpen={handle.props.defaultOpen}>
      <button mix={dialog.trigger()}>Edit invoice</button>
      <dialog mix={dialog.content()}>
        <div mix={dialog.header()}>
          <h2 mix={dialog.title()}>Edit invoice</h2>
          <p mix={dialog.description()}>Change the due date of INV-0042.</p>
        </div>
        <div mix={dialog.footer()}>
          <button mix={dialog.close()}>Cancel</button>
        </div>
        <button mix={dialog.close({ corner: true })}>
          <span>Close</span>
        </button>
      </dialog>
    </dialog.Context>
  )
}

describe('Dialog on the server', () => {
  it('renders a closed native dialog, named by its title and described by its description', async () => {
    let html = await renderToString(<InvoiceDialog />)
    let [native] = tags(html, 'dialog')
    let [title] = tags(html, 'h2')
    let [description] = tags(html, 'p')

    assert.equal(native.has('open'), false, 'a closed dialog stays out of the tab order and the accessibility tree')
    assert.equal(native.get('data-slot'), 'dialog-content')
    assert.ok(native.has('data-closed'))
    assert.ok(native.get('id'))
    assert.equal(native.get('aria-labelledby'), title.get('id'))
    assert.equal(native.get('aria-describedby'), description.get('id'))
    assert.equal(title.get('data-slot'), 'dialog-title')
    assert.equal(description.get('data-slot'), 'dialog-description')
    assert.ok(html.includes('data-slot="dialog-header"'))
    assert.ok(html.includes('data-slot="dialog-footer"'))
  })

  it('renders a trigger that opens the dialog natively, before any script runs', async () => {
    let html = await renderToString(<InvoiceDialog />)
    let [native] = tags(html, 'dialog')
    let [trigger] = tags(html, 'button')

    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('data-slot'), 'dialog-trigger')
    assert.equal(trigger.get('aria-haspopup'), 'dialog')
    assert.equal(trigger.get('aria-expanded'), 'false')
    assert.equal(trigger.get('aria-controls'), native.get('id'))
    assert.equal(trigger.get('commandfor'), native.get('id'))
    assert.equal(trigger.get('command'), 'show-modal')
    assert.equal(trigger.has('data-popup-open'), false)
  })

  it('makes your buttons close the dialog natively, and marks the one in the corner', async () => {
    let html = await renderToString(<InvoiceDialog />)
    let [native] = tags(html, 'dialog')
    let closes = tags(html, 'button').filter((button) => button.get('command') === 'close')

    assert.equal(closes.length, 2)
    for (let close of closes) {
      assert.equal(close.get('type'), 'button')
      assert.equal(close.get('commandfor'), native.get('id'))
      assert.equal(close.get('data-slot'), 'dialog-close')
    }
    assert.deepEqual(
      closes.map((close) => close.has('data-corner')),
      [false, true],
    )
  })

  it('keeps the slot and name you write on your own elements', async () => {
    let html = await renderToString(
      <dialog.Context>
        <button data-slot="invoice-trigger" mix={dialog.trigger()}>
          Open
        </button>
        <dialog data-slot="invoice-dialog" aria-labelledby="custom-name" mix={dialog.surface()}>
          <h2 id="custom-name">Invoice</h2>
        </dialog>
      </dialog.Context>,
    )
    let [trigger] = tags(html, 'button')
    let [surface] = tags(html, 'dialog')

    assert.equal(trigger.get('data-slot'), 'invoice-trigger')
    assert.equal(surface.get('data-slot'), 'invoice-dialog')
    assert.equal(surface.get('aria-labelledby'), 'custom-name')
    assert.equal(surface.get('class'), undefined, 'dialog.surface() brings no look')
  })

  it('renders a dialog that starts open as visible content, so it reads without a script', async () => {
    let html = await renderToString(<InvoiceDialog defaultOpen />)
    let [native] = tags(html, 'dialog')
    let [trigger] = tags(html, 'button')

    assert.ok(native.has('open'))
    assert.ok(native.has('data-open'))
    assert.equal(trigger.get('aria-expanded'), 'true')
    assert.ok(trigger.has('data-popup-open'))
  })

  it('passes your attributes to the native dialog, and lets aria-label name it instead of the title', async () => {
    let html = await renderToString(
      <dialog.Context>
        <dialog aria-label="Invoice settings" class="wide" data-test="settings" mix={dialog.content()}>
          <p>Settings</p>
        </dialog>
      </dialog.Context>,
    )
    let [native] = tags(html, 'dialog')

    assert.equal(native.get('aria-label'), 'Invoice settings')
    assert.equal(native.has('aria-labelledby'), false)
    assert.equal(native.get('data-test'), 'settings')
    assert.ok(native.get('class')?.split(' ').includes('wide'), native.get('class'))
  })

  it('gives each instance its own ids', async () => {
    let html = await renderToString(
      <div>
        <InvoiceDialog />
        <InvoiceDialog />
      </div>,
    )
    let [first, second] = tags(html, 'dialog')
    let triggers = tags(html, 'button').filter((button) => button.get('data-slot') === 'dialog-trigger')

    assert.notEqual(first.get('id'), second.get('id'))
    assert.notEqual(first.get('aria-labelledby'), second.get('aria-labelledby'))
    assert.deepEqual(
      triggers.map((trigger) => trigger.get('commandfor')),
      [first.get('id'), second.get('id')],
    )
  })
})
