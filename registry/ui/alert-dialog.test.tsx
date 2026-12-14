import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { alertDialog } from './alert-dialog.tsx'
import { button } from './button.tsx'
import { dialog } from './dialog.tsx'

function tags(html: string, tag: string) {
  return [...html.matchAll(new RegExp(`<${tag}(\\s[^>]*)?>`, 'g'))].map(
    ([, source = '']) =>
      new Map([...source.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, name, value]) => [name, value ?? ''])),
  )
}

const deleteInvoice = (
  <dialog.Context role="alertdialog">
    <button mix={dialog.trigger()}>Delete invoice</button>
    <dialog mix={alertDialog.content({ size: 'sm' })}>
      <div mix={alertDialog.header()}>
        <div mix={alertDialog.media()}>!</div>
        <h2 mix={dialog.title()}>Delete INV-0042?</h2>
        <p mix={dialog.description()}>The invoice and its reminders go away for good.</p>
      </div>
      <div mix={alertDialog.footer()}>
        <button mix={[button({ variant: 'outline' }), dialog.close()]}>Keep invoice</button>
        <button mix={[button({ variant: 'destructive' }), alertDialog.action()]}>Delete</button>
      </div>
    </dialog>
  </dialog.Context>
)

describe('Alert Dialog on the server', () => {
  it('renders a closed native dialog with the alertdialog role, named and described by its text', async () => {
    let html = await renderToString(deleteInvoice)
    let [native] = tags(html, 'dialog')
    let [title] = tags(html, 'h2')
    let [description] = tags(html, 'p')

    assert.equal(native.get('role'), 'alertdialog')
    assert.equal(native.has('open'), false)
    assert.equal(native.get('data-slot'), 'alert-dialog-content')
    assert.equal(native.get('data-size'), 'sm')
    assert.equal(native.get('aria-labelledby'), title.get('id'))
    assert.equal(native.get('aria-describedby'), description.get('id'))
    assert.ok(html.includes('data-slot="alert-dialog-media"'))
    assert.ok(html.includes('data-slot="alert-dialog-header"'))
    assert.ok(html.includes('data-slot="alert-dialog-footer"'))
  })

  it('renders the cancel button that closes natively and an action that only confirms', async () => {
    let html = await renderToString(deleteInvoice)
    let [native] = tags(html, 'dialog')
    let [trigger, cancel, action] = tags(html, 'button')

    assert.equal(trigger.get('commandfor'), native.get('id'))
    assert.equal(trigger.get('command'), 'show-modal')
    assert.equal(cancel.get('commandfor'), native.get('id'))
    assert.equal(cancel.get('command'), 'close')
    assert.equal(action.has('command'), false)
    assert.equal(action.has('commandfor'), false)
    assert.equal(action.get('type'), 'button')
    assert.equal(action.get('data-variant'), 'destructive')
  })

  it('keeps the size default and the action a submit button when you say so', async () => {
    let html = await renderToString(
      <dialog.Context role="alertdialog">
        <dialog mix={alertDialog.content()}>
          <h2 mix={dialog.title()}>Send reminder?</h2>
          <form method="post" action="/reminders">
            <button type="submit" name="intent" value="send" mix={[button(), alertDialog.action()]}>
              Send
            </button>
          </form>
        </dialog>
      </dialog.Context>,
    )
    let [native] = tags(html, 'dialog')
    let [action] = tags(html, 'button')

    assert.equal(native.get('data-size'), 'default')
    assert.equal(action.get('type'), 'submit')
    assert.equal(action.get('name'), 'intent')
  })

  it('leaves a dialog without the role a plain dialog, with the look only', async () => {
    let html = await renderToString(
      <dialog.Context>
        <dialog mix={alertDialog.content()}>
          <h2 mix={dialog.title()}>Send reminder?</h2>
        </dialog>
      </dialog.Context>,
    )

    assert.equal(tags(html, 'dialog')[0].has('role'), false)
    assert.equal(tags(html, 'dialog')[0].get('data-slot'), 'alert-dialog-content')
  })
})
