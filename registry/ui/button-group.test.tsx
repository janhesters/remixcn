import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { button } from './button.tsx'
import { buttonGroup } from './button-group.tsx'

/** Reads the attributes of the first tag with this name. */
function attributes(html: string, tag: string) {
  let source = new RegExp(`<${tag}(\\s[^>]*)?>`).exec(html)?.[1] ?? ''
  return new Map([...source.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, name, value]) => [name, value ?? '']))
}

describe('buttonGroup()', () => {
  it('makes a labelled div a group in a row by default, without a tab stop of its own', async () => {
    let group = attributes(
      await renderToString(
        <div aria-label="Invoice actions" mix={buttonGroup()}>
          <button mix={button({ variant: 'outline' })}>Archive</button>
          <button mix={button({ variant: 'outline' })}>Report</button>
        </div>,
      ),
      'div',
    )

    assert.equal(group.get('role'), 'group')
    assert.equal(group.get('aria-label'), 'Invoice actions')
    assert.equal(group.get('data-slot'), 'button-group')
    assert.equal(group.get('data-orientation'), 'horizontal')
    assert.equal(group.has('tabindex'), false)
    assert.ok(group.get('class'))
  })

  it("stacks its parts in a column when vertical, and keeps the caller's own attributes", async () => {
    let group = attributes(
      await renderToString(
        <div role="toolbar" aria-labelledby="zoom" id="zoom-controls" mix={buttonGroup({ orientation: 'vertical' })}>
          <button aria-label="Zoom in" mix={button({ size: 'icon' })}>
            +
          </button>
        </div>,
      ),
      'div',
    )

    assert.equal(group.get('data-orientation'), 'vertical')
    assert.equal(group.get('role'), 'toolbar')
    assert.equal(group.get('aria-labelledby'), 'zoom')
    assert.equal(group.get('id'), 'zoom-controls')
  })

  it('leaves a nav its own landmark role', async () => {
    let nav = attributes(
      await renderToString(
        <nav aria-label="Pages" mix={buttonGroup()}>
          <a href="/1">1</a>
        </nav>,
      ),
      'nav',
    )

    assert.equal(nav.has('role'), false)
    assert.equal(nav.get('data-slot'), 'button-group')
    assert.equal(nav.get('data-orientation'), 'horizontal')
  })
})

describe('buttonGroup.separator()', () => {
  it('makes an hr a vertical separator by default, for a row of buttons', async () => {
    let separator = attributes(await renderToString(<hr mix={buttonGroup.separator()} />), 'hr')

    assert.equal(separator.get('role'), 'separator')
    assert.equal(separator.get('aria-orientation'), 'vertical')
    assert.equal(separator.get('data-orientation'), 'vertical')
    assert.equal(separator.get('data-slot'), 'button-group-separator')
  })

  it('turns horizontal for a column of buttons', async () => {
    let separator = attributes(
      await renderToString(<hr mix={buttonGroup.separator({ orientation: 'horizontal' })} />),
      'hr',
    )

    assert.equal(separator.get('aria-orientation'), 'horizontal')
    assert.equal(separator.get('data-orientation'), 'horizontal')
  })
})

describe('buttonGroup.text()', () => {
  it('marks text inside the group', async () => {
    let html = await renderToString(<div mix={buttonGroup.text()}>Due in 14 days</div>)
    let text = attributes(html, 'div')

    assert.equal(text.get('data-slot'), 'button-group-text')
    assert.ok(text.get('class'))
    assert.ok(html.includes('>Due in 14 days</div>'), html)
  })

  it('styles a native label as group text, so it keeps labelling its field', async () => {
    let label = attributes(
      await renderToString(
        <label for="amount" mix={buttonGroup.text()}>
          Amount
        </label>,
      ),
      'label',
    )

    assert.equal(label.get('for'), 'amount')
    assert.equal(label.get('data-slot'), 'button-group-text')
  })
})
