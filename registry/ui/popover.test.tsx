import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { css } from 'remix/component'
import { describe, it } from 'remix/test'

import { button } from '#remixcn/ui/button.tsx'

import { popover } from './popover.tsx'

/** Reads the attributes of every tag that has `marker` among its attributes. */
function tags(html: string, marker: string) {
  return [...html.matchAll(/<[\w-]+(\s[^>]*)?>/g)]
    .map((match) => match[1] ?? '')
    .filter((tag) => tag.includes(marker))
    .map((tag) => new Map([...tag.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, name, value]) => [name, value ?? ''])))
}

function attributes(html: string, marker: string) {
  let [first] = tags(html, marker)
  assert.ok(first, `no tag with ${marker}`)
  return first
}

function Dimensions() {
  return () => (
    <popover.Context>
      <button mix={popover.trigger()}>Dimensions</button>
      <popover.Portal>
        <div mix={popover.content()}>
          <div mix={popover.header()}>
            <h2 mix={popover.title()}>Dimensions</h2>
            <p mix={popover.description()}>Set the dimensions for the layer.</p>
          </div>
          <button mix={popover.close()}>Done</button>
        </div>
      </popover.Portal>
    </popover.Context>
  )
}

describe('Popover on the server', () => {
  it('renders a dialog popover the trigger opens natively until the browser runs it', async () => {
    let html = await renderToString(<Dimensions />)
    let trigger = attributes(html, 'data-slot="popover-trigger"')
    let content = attributes(html, 'data-slot="popover-content"')
    let close = attributes(html, 'data-slot="popover-close"')
    let id = content.get('id')

    assert.ok(id)
    assert.equal(trigger.get('type'), 'button')
    assert.equal(trigger.get('aria-haspopup'), 'dialog')
    assert.equal(trigger.get('aria-controls'), id)
    // The browser reports the expanded state of a popovertarget button itself.
    assert.equal(trigger.get('popovertarget'), id)
    assert.ok(!trigger.has('aria-expanded'))
    assert.equal(content.get('role'), 'dialog')
    assert.equal(content.get('popover'), 'auto')
    assert.ok(content.has('data-closed'))
    assert.equal(close.get('popovertarget'), id)
    assert.equal(close.get('popovertargetaction'), 'hide')
    assert.equal(close.get('type'), 'button')
  })

  it('names and describes the dialog with its title and description, on the elements the caller wrote', async () => {
    let html = await renderToString(<Dimensions />)
    let content = attributes(html, 'data-slot="popover-content"')
    let title = attributes(html, 'data-slot="popover-title"')
    let description = attributes(html, 'data-slot="popover-description"')

    assert.match(html, /<div\s[^>]*data-slot="popover-header"/)
    assert.match(html, /<h2\s[^>]*data-slot="popover-title"/)
    assert.match(html, /<p\s[^>]*data-slot="popover-description"/)
    assert.equal(title.get('id'), `${content.get('id')}-title`)
    assert.equal(description.get('id'), `${content.get('id')}-description`)
    assert.equal(content.get('aria-labelledby'), title.get('id'))
    assert.equal(content.get('aria-describedby'), description.get('id'))
  })

  it("gives the content the Context's id, and keeps the caller's own label in place of the title's", async () => {
    let html = await renderToString(
      <popover.Context id="filters">
        <button mix={popover.trigger()}>Filters</button>
        <div aria-label="Invoice filters" aria-describedby="filters-hint" mix={popover.content()}>
          <p id="filters-hint">Show invoices that match.</p>
        </div>
      </popover.Context>,
    )
    let content = attributes(html, 'id="filters"')

    assert.equal(attributes(html, 'popover-trigger').get('aria-controls'), 'filters')
    assert.equal(attributes(html, 'popover-trigger').get('popovertarget'), 'filters')
    assert.equal(content.get('aria-label'), 'Invoice filters')
    assert.equal(content.get('aria-describedby'), 'filters-hint')
    assert.ok(!content.has('aria-labelledby'))
  })

  it("names the content's own id from the trigger and close button, inline and inside popover.Portal", async () => {
    let inline = (
      <div id="payment-terms" mix={popover.content()}>
        <button mix={popover.close()}>Done</button>
      </div>
    )
    for (let content of [inline, <popover.Portal>{inline}</popover.Portal>]) {
      let html = await renderToString(
        <popover.Context>
          <button mix={popover.trigger()}>Payment terms</button>
          {content}
        </popover.Context>,
      )
      let trigger = attributes(html, 'popover-trigger')

      assert.equal(attributes(html, 'role="dialog"').get('id'), 'payment-terms')
      assert.equal(trigger.get('popovertarget'), 'payment-terms')
      assert.equal(trigger.get('aria-controls'), 'payment-terms')
      assert.equal(attributes(html, 'popover-close').get('popovertarget'), 'payment-terms')
    }
  })

  it("keeps the title's and description's own ids, which the content's own references name, also from a component of yours", async () => {
    function Terms() {
      return () => (
        <div mix={popover.header()}>
          <h2 id="terms-heading" mix={popover.title()}>
            Payment terms
          </h2>
          <p id="terms-note" mix={popover.description()}>
            Invoices are due 30 days after they are sent.
          </p>
        </div>
      )
    }
    let html = await renderToString(
      <popover.Context>
        <button mix={popover.trigger()}>Payment terms</button>
        <popover.Portal>
          <div aria-labelledby="terms-heading" aria-describedby="terms-note" mix={popover.content()}>
            <Terms />
          </div>
        </popover.Portal>
      </popover.Context>,
    )
    let dialog = attributes(html, 'role="dialog"')

    assert.equal(attributes(html, 'popover-title').get('id'), 'terms-heading')
    assert.equal(attributes(html, 'popover-description').get('id'), 'terms-note')
    assert.equal(dialog.get('aria-labelledby'), 'terms-heading')
    assert.equal(dialog.get('aria-describedby'), 'terms-note')
  })

  it('renders closed until the browser shows it, also when open or open by default', async () => {
    for (let node of [
      <popover.Context open>
        <button mix={popover.trigger()}>Filters</button>
        <div mix={popover.content()}>Filters</div>
      </popover.Context>,
      <popover.Context defaultOpen>
        <button mix={popover.trigger()}>Filters</button>
        <div mix={popover.content()}>Filters</div>
      </popover.Context>,
    ]) {
      let html = await renderToString(node)
      assert.ok(!attributes(html, 'popover-trigger').has('data-popup-open'))
      assert.ok(attributes(html, 'popover-content').has('data-closed'))
      assert.equal(attributes(html, 'popover-content').get('popover'), 'auto')
    }
  })

  it("keeps a styled button's own slot and look, and gives each instance its own ids", async () => {
    let html = await renderToString(
      <div>
        <popover.Context>
          <button mix={[button({ variant: 'outline' }), popover.trigger()]}>Filters</button>
          <div mix={popover.content()}>Filters</div>
        </popover.Context>
        <popover.Context>
          <button mix={popover.trigger()}>Columns</button>
          <div mix={popover.content()}>Columns</div>
        </popover.Context>
      </div>,
    )
    let [styled, plain] = tags(html, 'aria-haspopup="dialog"')
    let contents = tags(html, 'role="dialog"').map((content) => content.get('id'))

    assert.equal(styled.get('data-slot'), 'button', "the Button's own slot stays")
    assert.equal(styled.get('data-variant'), 'outline')
    assert.deepEqual([styled.get('aria-controls'), plain.get('aria-controls')], contents)
    assert.equal(new Set(contents).size, 2)
  })

  it("puts each role's look before the caller's own styles, so a css() mixed in after it wins", async () => {
    let flush = css({ padding: 0 })
    let html = await renderToString(
      <popover.Context>
        <button mix={popover.trigger()}>Filters</button>
        <div mix={[popover.content(), flush]}>Filters</div>
      </popover.Context>,
    )
    let classes = (attributes(html, 'popover-content').get('class') ?? '').split(' ')
    let rules = [...html.matchAll(/data-rmx-style="([^"]+)"/g)].map(([, selector]) => selector!)
    let [own, caller] = classes

    assert.equal(classes.length, 2)
    assert.ok(rules.includes(own!) && rules.includes(caller!))
    assert.ok(rules.indexOf(own!) < rules.indexOf(caller!), "the content's rule renders before the caller's")
  })
})
