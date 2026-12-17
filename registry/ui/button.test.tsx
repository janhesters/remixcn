import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { button, buttonSizes, buttonVariantNames } from './button.tsx'

/** Reads the attributes of the first tag with this name. */
function attributes(html: string, tag: string) {
  let source = new RegExp(`<${tag}(\\s[^>]*)?>`).exec(html)?.[1] ?? ''
  return new Map([...source.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, name, value]) => [name, value ?? '']))
}

describe('button()', () => {
  it('renders a native button that never submits a form by accident', async () => {
    let host = attributes(await renderToString(<button mix={button()}>Preview</button>), 'button')

    assert.equal(host.get('type'), 'button')
    assert.equal(host.get('data-slot'), 'button')
    assert.equal(host.get('data-variant'), 'default')
    assert.equal(host.get('data-size'), 'default')
  })

  it('keeps an explicit submit or reset type, and the submitter name and value', async () => {
    let html = await renderToString(
      <form>
        <button type="submit" name="intent" value="send" formAction="/reminders/send" formNoValidate mix={button()}>
          Send
        </button>
        <button type="reset" mix={button()}>
          Clear
        </button>
      </form>,
    )
    let [submit, reset] = html.split('</button>').map((part) => attributes(part, 'button'))

    assert.equal(submit.get('type'), 'submit')
    assert.equal(submit.get('name'), 'intent')
    assert.equal(submit.get('value'), 'send')
    assert.equal(submit.get('formaction'), '/reminders/send')
    assert.ok(submit.has('formnovalidate'))
    assert.equal(reset.get('type'), 'reset')
  })

  it("keeps the caller's ARIA, data, id, form, class and slot attributes", async () => {
    let host = attributes(
      await renderToString(
        <button
          aria-label="Add invoice"
          id="add"
          form="invoice"
          class="toolbar-button"
          data-test="add"
          data-slot="toolbar-add"
          mix={button({ size: 'icon' })}
        >
          +
        </button>,
      ),
      'button',
    )

    assert.equal(host.get('aria-label'), 'Add invoice')
    assert.equal(host.get('id'), 'add')
    assert.equal(host.get('form'), 'invoice')
    assert.equal(host.get('data-test'), 'add')
    assert.equal(host.get('data-slot'), 'toolbar-add')
    assert.equal(host.get('data-size'), 'icon')
    assert.ok(host.get('class')?.split(' ').includes('toolbar-button'), host.get('class'))
  })

  it('disables natively on the server, also when it should keep focus once hydrated', async () => {
    for (let node of [
      <button disabled mix={button()}>
        Archive
      </button>,
      <button type="submit" disabled mix={button({ focusableWhenDisabled: true })}>
        Saving
      </button>,
    ]) {
      let host = attributes(await renderToString(node), 'button')

      assert.ok(host.has('disabled'))
      assert.equal(host.has('aria-disabled'), false)
    }
  })

  it('disables an aria-disabled button natively on the server, so it never submits before it runs in the browser', async () => {
    let host = attributes(
      await renderToString(
        <button type="submit" aria-disabled="true" mix={button()}>
          Pay
        </button>,
      ),
      'button',
    )

    assert.ok(host.has('disabled'))
    assert.equal(host.get('aria-disabled'), 'true')
  })

  it('renders one rule per variant and size, in the rmx layer', async () => {
    let html = await renderToString(
      <html>
        <head />
        <body>
          {buttonVariantNames.flatMap((variant) =>
            buttonSizes.map((size) => (
              <button key={`${variant}-${size}`} mix={button({ variant, size })}>
                {variant} {size}
              </button>
            )),
          )}
        </body>
      </html>,
    )

    let rules = [...html.matchAll(/<style data-rmx-style="([^"]+)">(.*?)<\/style>/gs)]
    assert.equal(rules.length, buttonVariantNames.length * buttonSizes.length)
    assert.equal(new Set(rules.map(([, selector]) => selector)).size, rules.length)
    for (let [, selector, rule] of rules) assert.ok(rule.startsWith(`@layer rmx { .${selector} {`), rule)
  })

  it('gives a native link the button look without changing its role, type or href', async () => {
    let html = await renderToString(
      <a href="/invoices" mix={button({ variant: 'outline', size: 'sm' })}>
        Invoices
      </a>,
    )
    let link = attributes(html, 'a')

    assert.equal(link.get('href'), '/invoices')
    assert.equal(link.get('data-slot'), 'button')
    assert.equal(link.get('data-variant'), 'outline')
    assert.equal(link.get('data-size'), 'sm')
    assert.equal(link.has('role'), false)
    assert.equal(link.has('type'), false)
    assert.equal(link.has('disabled'), false)
    assert.ok(link.get('class'), html)
  })

  it('shares one rule between a button and a link of the same variant and size', async () => {
    let html = await renderToString(
      <html>
        <head />
        <body>
          <button mix={button({ variant: 'ghost' })}>Cancel</button>
          <a href="/" mix={button({ variant: 'ghost' })}>
            Home
          </a>
        </body>
      </html>,
    )

    assert.equal(attributes(html, 'button').get('class'), attributes(html, 'a').get('class'))
  })
})
