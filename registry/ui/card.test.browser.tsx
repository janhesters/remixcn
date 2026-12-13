import { css, on } from 'remix/component'
import type { RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { card } from './card.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function box(container: HTMLElement, slot: string) {
  return container.querySelector(`[data-slot="${slot}"]`)!.getBoundingClientRect()
}

describe('card in the browser', () => {
  it('puts the action in the end column, beside the title and the description', async (t) => {
    let { container } = mount(
      t,
      <div style={{ width: '320px', '--spacing': '4px' }}>
        <div mix={card()}>
          <div mix={card.header()}>
            <h3 mix={card.title()}>Send a reminder</h3>
            <p mix={card.description()}>Acme Labs gets an email with a link to pay.</p>
            <div mix={card.action()}>
              <button type="button">Preview</button>
            </div>
          </div>
        </div>
      </div>,
    )
    let title = box(container, 'card-title')
    let description = box(container, 'card-description')
    let action = box(container, 'card-action')

    assert.ok(action.left >= title.right, `action at ${action.left}, title ends at ${title.right}`)
    assert.ok(action.left >= description.right)
    assert.equal(Math.round(action.top), Math.round(title.top))
    assert.equal(Math.round(box(container, 'card-header').right - action.right), 16)
  })

  it('spaces its parts by 1rem, or 0.75rem when small, and lays the footer along its bottom edge', async (t) => {
    let { container } = mount(
      t,
      <div style={{ width: '320px', '--spacing': '4px' }}>
        {(['default', 'sm'] as const).map((size) => (
          <div key={size} data-test={size} mix={card({ size })}>
            <div mix={card.header()}>
              <h3 mix={card.title()}>Scheduled reports</h3>
            </div>
            <div mix={card.content()}>Weekly snapshots.</div>
            <div mix={card.footer()}>
              <button type="button">Set up</button>
            </div>
          </div>
        ))}
      </div>,
    )

    for (let [size, spacing] of [
      ['default', 16],
      ['sm', 12],
    ] as const) {
      let element = container.querySelector(`[data-test="${size}"]`)!
      let part = (slot: string) => element.querySelector(`[data-slot="${slot}"]`)!.getBoundingClientRect()
      let outer = element.getBoundingClientRect()
      let border = element.clientTop

      assert.equal(Math.round(part('card-header').top - outer.top - border), spacing, `${size} top`)
      assert.equal(Math.round(part('card-content').top - part('card-header').bottom), spacing, `${size} gap`)
      assert.equal(Math.round(outer.bottom - border - part('card-footer').bottom), 0, `${size} footer at the edge`)
      let button = element.querySelector('button')!.getBoundingClientRect()
      assert.equal(Math.round(button.left - part('card-footer').left), spacing, `${size} footer padding`)
    }
  })

  it('gives a heading title no margin of its own, so it sits where a div title does', async (t) => {
    let { container } = mount(
      t,
      <div style={{ width: '320px', '--spacing': '4px' }}>
        {(['h2', 'div'] as const).map((tag) => {
          let Tag = tag as 'div'
          return (
            <div key={tag} data-test={tag} mix={card()}>
              <div mix={card.header()}>
                <Tag mix={card.title()}>Scheduled reports</Tag>
              </div>
            </div>
          )
        })}
      </div>,
    )
    let offset = (tag: string) => {
      let element = container.querySelector(`[data-test="${tag}"]`)!
      return (
        element.querySelector('[data-slot="card-title"]')!.getBoundingClientRect().top -
        element.getBoundingClientRect().top
      )
    }

    assert.equal(Math.round(offset('h2')), Math.round(offset('div')))
    assert.equal(
      getComputedStyle(container.querySelector('h2')!).fontSize,
      getComputedStyle(container.querySelector('[data-test="div"] [data-slot="card-title"]')!).fontSize,
    )
  })

  it('draws a line under a header with border, spaced by the card spacing', async (t) => {
    let { container } = mount(
      t,
      <div style={{ width: '320px', '--spacing': '4px', '--border': 'rgb(0, 0, 0)' }}>
        <div mix={card()}>
          <div mix={card.header({ border: true })}>
            <h3 mix={card.title()}>Scheduled reports</h3>
          </div>
          <div mix={card.content()}>Weekly snapshots.</div>
        </div>
      </div>,
    )
    let header = container.querySelector<HTMLElement>('[data-slot="card-header"]')!

    assert.equal(getComputedStyle(header).borderBottomWidth, '1px')
    assert.equal(getComputedStyle(header).paddingBottom, '16px')
  })
})

describe('card() on plain elements', () => {
  it("hydrates the server's elements and keeps their slots, size and the caller's attributes", async (t) => {
    let mounted = await mountMixins(
      t,
      <section aria-labelledby="card-test-title" mix={card({ size: 'sm' })}>
        <h2 id="card-test-title" mix={card.title()}>
          Invoice INV-0042
        </h2>
      </section>,
      { server: true },
    )

    assert.equal(mounted.container.querySelectorAll('section').length, 1, 'one card after hydration')
    assert.equal(mounted.element.getAttribute('data-slot'), 'card')
    assert.equal(mounted.element.getAttribute('data-size'), 'sm')
    assert.equal(mounted.element.getAttribute('aria-labelledby'), 'card-test-title')
    assert.equal(mounted.element.querySelector('h2')!.getAttribute('data-slot'), 'card-title')
  })

  it('gives a title, a description, an action and content on their own elements their slot and look, and takes both off when removed', async (t) => {
    let title = await mountMixins(t, <h3 mix={card.title()}>Invoice INV-0042</h3>, { server: true })
    assert.equal(title.container.querySelectorAll('h3').length, 1, 'one title after hydration')
    assert.equal(title.element.getAttribute('data-slot'), 'card-title')
    assert.equal(getComputedStyle(title.element).marginBlockStart, '0px')
    assert.equal(getComputedStyle(title.element).fontWeight, '500')
    await title.update({ element: <h3>Invoice INV-0042</h3> })
    assert.equal(title.element.hasAttribute('data-slot'), false)
    assert.notEqual(getComputedStyle(title.element).marginBlockStart, '0px', 'the heading keeps its own margin again')
    assert.equal(getComputedStyle(title.element).fontWeight, '700')

    let description = await mountMixins(t, <p mix={card.description()}>Due 4 November</p>, { server: true })
    assert.equal(description.element.getAttribute('data-slot'), 'card-description')
    assert.equal(getComputedStyle(description.element).overflowWrap, 'anywhere')
    await description.update({ element: <p>Due 4 November</p> })
    assert.equal(description.element.hasAttribute('data-slot'), false)
    assert.equal(getComputedStyle(description.element).overflowWrap, 'normal')

    let action = await mountMixins(t, <div mix={card.action()}>Edit</div>, { server: true })
    assert.equal(action.element.getAttribute('data-slot'), 'card-action')
    assert.equal(getComputedStyle(action.element).justifySelf, 'end')
    assert.equal(getComputedStyle(action.element).gridColumnStart, '2')
    await action.update({ element: <div>Edit</div> })
    assert.equal(action.element.hasAttribute('data-slot'), false)
    assert.equal(getComputedStyle(action.element).justifySelf, 'auto')

    let content = await mountMixins(
      t,
      <div style={{ '--card-spacing': '8px' }} mix={card.content()}>
        €1,200.00
      </div>,
      { server: true },
    )
    assert.equal(content.element.getAttribute('data-slot'), 'card-content')
    assert.equal(getComputedStyle(content.element).paddingInlineStart, '8px', 'it reads the card spacing')
    await content.update({ element: <div style={{ '--card-spacing': '8px' }}>€1,200.00</div> })
    assert.equal(content.element.hasAttribute('data-slot'), false)
    assert.equal(getComputedStyle(content.element).paddingInlineStart, '0px')
  })

  it('changes the size and the header border when the owner changes its options', async (t) => {
    let mounted = await mountMixins(t, <div mix={card()} />)
    await mounted.update({ element: <div mix={card({ size: 'sm' })} /> })
    assert.equal(mounted.element.getAttribute('data-size'), 'sm')

    let header = await mountMixins(t, <div mix={card.header({ border: true })} />)
    assert.equal(header.element.getAttribute('data-border'), '')
    await header.update({ element: <div mix={card.header()} /> })
    assert.equal(header.element.hasAttribute('data-border'), false)
  })

  it("runs the caller's events on its element", async (t) => {
    let clicks = 0
    let mounted = await mountMixins(t, <div mix={[card.footer(), on('click', () => void clicks++)]}>Total</div>)

    await mounted.act(() => mounted.element.click())

    assert.equal(clicks, 1)
  })

  it('lets a css() mixed in after it change its look', async (t) => {
    let { element } = await mountMixins(t, <div mix={[card(), css({ borderRadius: '3px' })]} />)

    assert.equal(getComputedStyle(element).borderTopLeftRadius, '3px')
  })

  it('takes its look off the element when the owner removes it', async (t) => {
    let mounted = await mountMixins(t, <div mix={card()} />)
    await mounted.update({ element: <div /> })

    assert.equal(mounted.element.hasAttribute('data-slot'), false)
    assert.equal(getComputedStyle(mounted.element).borderTopStyle, 'none')
  })
})
