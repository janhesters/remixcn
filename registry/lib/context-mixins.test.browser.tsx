import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { hoverCard } from '../ui/hover-card.tsx'
import { contextMeter } from './context-mixins.ts'

function wait(ms = 30) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function settle(ms = 30) {
  await wait(ms)
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

function pointer(type: 'pointerenter' | 'pointerleave', target: Element, at?: { x: number; y: number }) {
  let rect = target.getBoundingClientRect()
  target.dispatchEvent(
    new PointerEvent(type, {
      cancelable: true,
      composed: true,
      pointerId: 1,
      isPrimary: true,
      pointerType: 'mouse',
      clientX: at?.x ?? rect.left + rect.width / 2,
      clientY: at?.y ?? rect.top + rect.height / 2,
    }),
  )
}

function card() {
  let found = document.querySelector<HTMLElement>('[data-slot="context-content"]')
  assert.ok(found, 'no card')
  return found
}

const isOpen = (element: HTMLElement) => element.matches(':popover-open')

const tokens = css({ '--spacing': '0.25rem', '--text-sm': '0.875rem', '--text-sm--line-height': '1.25rem' })

// The card stays in place, inside the tokens, rather than in hoverCard.Portal.
function meter(element: RemixNode) {
  return (
    <div mix={tokens}>
      <hoverCard.Context>
        {element}
        <div mix={contextMeter.content()}>
          <div mix={contextMeter.header()}>
            <span mix={contextMeter.title()}>Context</span>
            <span mix={contextMeter.used()}>10.7k / 128k</span>
          </div>
          <dl mix={contextMeter.body()}>
            <div mix={contextMeter.row()}>
              <dt>Input</dt>
              <dd>8.4k</dd>
            </div>
          </dl>
          <div mix={contextMeter.footer()}>Cost so far</div>
        </div>
      </hoverCard.Context>
    </div>
  )
}

describe('contextMeter on plain elements', () => {
  it("hydrates the server's button, and opens the card on keyboard focus and closes it with Escape", async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, <button mix={contextMeter.trigger()}>8% context</button>, {
      within: meter,
      server: true,
    })
    await settle()
    assert.equal(mount.container.querySelectorAll('button').length, 1, 'one button after hydration')
    assert.equal(mount.element.textContent, '8% context')
    assert.equal(isOpen(card()), false)

    mount.element.focus()
    await settle()
    assert.equal(isOpen(card()), true)

    mount.element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    await settle()
    assert.equal(isOpen(card()), false)
  })

  it("opens after shadcn's 10ms on hover and stacks the card's parts while it's open", async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, <button mix={contextMeter.trigger()}>8% context</button>, {
      within: meter,
    })
    await settle()

    pointer('pointerenter', mount.element)
    await settle(40)
    let open = card()
    assert.equal(isOpen(open), true)
    let style = getComputedStyle(open)
    assert.equal(style.display, 'flex')
    assert.equal(style.flexDirection, 'column')
    assert.equal(style.rowGap, '12px')
    let row = open.querySelector<HTMLElement>('[data-slot="context-usage-row"]')!
    assert.equal(getComputedStyle(row).justifyContent, 'space-between')
    assert.equal(getComputedStyle(row.querySelector('dd')!).marginInlineStart, '0px')

    pointer('pointerleave', mount.element, { x: 1, y: 1 })
    await settle(150)
    assert.equal(isOpen(card()), false)
  })

  it('marks the button over its limit as the option changes, and leaves the closed card hidden', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(t, <button mix={contextMeter.trigger()}>100% context</button>, {
      within: meter,
    })
    await settle()
    assert.equal(mount.element.hasAttribute('data-over-limit'), false)
    assert.equal(card().checkVisibility(), false)

    await mount.update({ element: <button mix={contextMeter.trigger({ overLimit: true })}>106% context</button> })
    assert.equal(mount.element.getAttribute('data-over-limit'), '')
    await mount.update({ element: <button mix={contextMeter.trigger()}>99% context</button> })
    assert.equal(mount.element.hasAttribute('data-over-limit'), false)
  })
})
