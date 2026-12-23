import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { item } from './item-mixins.ts'
import type { ItemSize } from './item-mixins.ts'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function row(width: string) {
  return (
    <div style={{ width, '--spacing': '4px', fontSize: '14px' }}>
      <div mix={item({ variant: 'outline' })}>
        <div mix={item.media({ variant: 'image' })}>
          <span style={{ display: 'block', width: '40px', height: '40px' }} />
        </div>
        <div mix={item.content()}>
          <div mix={item.title()}>Quarterly revenue report</div>
        </div>
        <div mix={item.actions()}>
          <button type="button">Open</button>
        </div>
      </div>
    </div>
  )
}

describe('Item in the browser', () => {
  it('keeps media, content and actions on one row when they fit', async (t) => {
    let { container } = mount(t, row('480px'))
    let media = container.querySelector('[data-slot="item-media"]')!.getBoundingClientRect()
    let content = container.querySelector('[data-slot="item-content"]')!.getBoundingClientRect()
    let actions = container.querySelector('[data-slot="item-actions"]')!.getBoundingClientRect()

    assert.ok(content.left > media.right && actions.left > content.right)
    assert.ok(Math.abs(content.top - media.top) < 20)
  })

  it('wraps the content onto a line of its own instead of squeezing it on a narrow row', async (t) => {
    let { container } = mount(t, row('180px'))
    let content = container.querySelector<HTMLElement>('[data-slot="item-content"]')!
    let title = container.querySelector<HTMLElement>('[data-slot="item-title"]')!

    assert.ok(content.getBoundingClientRect().width >= 128, `${content.getBoundingClientRect().width}px`)
    assert.ok(title.scrollWidth <= title.clientWidth)
  })
})

describe('item() on plain elements', () => {
  it("hydrates the server's link row, which stays one link inside the list item the caller writes", async (t) => {
    let mounted = await mountMixins<HTMLAnchorElement>(
      t,
      <a href="#plans-pro" mix={item({ variant: 'outline', size: 'sm' })}>
        <h4 mix={item.title()}>Pro</h4>
      </a>,
      {
        server: true,
        within: (element) => (
          <div role="list" mix={item.group()}>
            <div role="listitem">{element}</div>
          </div>
        ),
      },
    )

    assert.equal(mounted.container.querySelectorAll('a').length, 1, 'one link after hydration')
    assert.equal(mounted.element.hasAttribute('role'), false, 'the link keeps its own role')
    assert.equal(mounted.element.parentElement!.getAttribute('role'), 'listitem')
    assert.equal(mounted.element.getAttribute('data-size'), 'sm')
    assert.equal(getComputedStyle(mounted.element).textDecorationLine, 'none')
    let title = mounted.element.querySelector('h4')!
    assert.equal(getComputedStyle(title).marginTop, '0px')
    assert.equal(getComputedStyle(title).fontWeight, '500')
  })

  it('follows a changed variant and size', async (t) => {
    let mounted = await mountMixins(t, <div style={{ '--spacing': '4px' }} mix={item()} />)
    assert.equal(getComputedStyle(mounted.element).paddingInlineStart, '12px')

    await mounted.update({ element: <div style={{ '--spacing': '4px' }} mix={item({ size: 'xs' })} /> })
    assert.equal(mounted.element.getAttribute('data-size'), 'xs')
    assert.equal(getComputedStyle(mounted.element).paddingInlineStart, '10px')
  })

  it("has Nova's padding, gap and text size at each size", async (t) => {
    let measure = async (size: ItemSize) => {
      let { element } = await mountMixins(
        t,
        <div style={{ '--spacing': '4px', '--text-sm': '14px', '--text-xs': '12px' }} mix={item({ size })}>
          <p mix={item.description()}>3 open invoices</p>
        </div>,
      )
      let row = getComputedStyle(element)
      let text = getComputedStyle(element.querySelector('p')!)
      return [row.paddingBlock, row.paddingInline, row.columnGap, text.fontSize, text.lineHeight]
    }

    assert.deepEqual(await measure('default'), ['10px', '12px', '10px', '14px', '21px'])
    assert.deepEqual(await measure('sm'), ['10px', '12px', '10px', '14px', '21px'])
    assert.deepEqual(await measure('xs'), ['8px', '10px', '8px', '12px', '18px'])
  })

  it('grows with a long label, which stays inside a narrow link row that takes a press up to its edges', async (t) => {
    let { element } = await mountMixins<HTMLAnchorElement>(
      t,
      <a href="#ledger" style={{ '--spacing': '4px', '--text-sm': '14px', boxSizing: 'border-box' }} mix={item()}>
        <div mix={item.content()}>
          <div mix={item.title()}>Quarterly-reconciliation-of-international-subsidiaries</div>
          <p mix={item.description()}>Every invoice, credit note and payment since the last closing date.</p>
        </div>
      </a>,
      { within: (link) => <div style={{ width: '180px' }}>{link}</div> },
    )
    let row = element.getBoundingClientRect()
    let title = element.querySelector('[data-slot="item-title"]')!
    let words = document.createRange()
    words.selectNodeContents(title)

    assert.ok(title.getBoundingClientRect().height > 20, 'the title takes several lines')
    assert.ok(words.getBoundingClientRect().right <= row.right - 12, 'the title stays inside the padding')
    assert.ok(element.scrollHeight <= element.clientHeight, 'the row holds every line')
    for (let [x, y] of [
      [row.left + 2, row.top + row.height / 2],
      [row.right - 2, row.top + row.height / 2],
      [row.left + row.width / 2, row.top + 2],
      [row.left + row.width / 2, row.bottom - 2],
    ])
      assert.equal(document.elementFromPoint(x, y)?.closest('a'), element)
  })

  it('spaces the line between items, hidden from the accessibility tree', async (t) => {
    let { element } = await mountMixins(
      t,
      <hr style={{ '--spacing': '4px', '--border': 'rgb(10, 20, 30)' }} mix={item.separator()} />,
    )

    assert.equal(element.getAttribute('aria-hidden'), 'true')
    assert.equal(getComputedStyle(element).marginTop, '8px')
    assert.equal(getComputedStyle(element).borderTopWidth, '1px')
  })

  it('lets a css() mixed in after it change its look', async (t) => {
    let { element } = await mountMixins(t, <div mix={[item.description(), css({ fontWeight: 700 })]} />)

    assert.equal(getComputedStyle(element).fontWeight, '700')
  })
})
