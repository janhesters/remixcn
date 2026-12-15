import { css } from 'remix/component'
import type { RemixNode } from 'remix/component'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'
import { hoverCard, onHoverCardOpenChange } from '../ui/hover-card.tsx'
import type { HoverCardOpenChangeEvent } from '../ui/hover-card.tsx'
import { inlineCitation } from './inline-citation-mixins.ts'

function wait(ms = 30) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function settle(ms = 30) {
  await wait(ms)
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

/** Sends a click and says whether it would go ahead, then cancels it, so the test page never moves. */
function click(target: HTMLElement) {
  let ahead = false
  let record = (event: Event) => {
    ahead = !event.defaultPrevented
    event.preventDefault()
  }
  document.addEventListener('click', record, { once: true })
  target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, composed: true }))
  document.removeEventListener('click', record)
  return ahead
}

/** A press as the browser sends it: the pointer goes down, then the click follows. Says whether the click went ahead. */
function press(target: HTMLElement, pointerType: 'mouse' | 'touch' | 'pen') {
  target.dispatchEvent(
    new PointerEvent('pointerdown', { bubbles: true, cancelable: true, composed: true, pointerType, isPrimary: true }),
  )
  return click(target)
}

function card() {
  let found = document.querySelector<HTMLElement>('[data-slot="inline-citation-card-body"]')
  assert.ok(found, 'no card')
  return found
}

const isOpen = (element: HTMLElement) => element.matches(':popover-open')

const tokens = css({ '--spacing': '0.25rem', '--text-sm': '0.875rem', '--text-sm--line-height': '1.25rem' })

/** The chip's card in an italic, centered paragraph, as a citation sits in a reply. */
function inParagraph(heard?: (event: HoverCardOpenChangeEvent) => void) {
  return (chip: RemixNode) => (
    <p style={{ fontStyle: 'italic', textAlign: 'center' }} mix={[tokens, heard ? onHoverCardOpenChange(heard) : []]}>
      Pages stream.{' '}
      <hoverCard.Context>
        {chip}
        <span mix={[inlineCitation.card(), hoverCard.content()]}>
          <span mix={inlineCitation.source()}>
            <span mix={inlineCitation.title()}>Streaming</span>
            <a href="#streaming" mix={inlineCitation.link()}>
              docs.example.com
            </a>
          </span>
        </span>
      </hoverCard.Context>
    </p>
  )
}

const link = (
  <a href="#streaming" mix={[inlineCitation.trigger(), hoverCard.trigger({ delay: 0, closeDelay: 0 })]}>
    docs.example.com
  </a>
)

describe('inlineCitation on plain elements', () => {
  it("hydrates the server's link chip, which a mouse click follows at once", async (t) => {
    let mount = await mountMixins<HTMLAnchorElement>(t, link, { within: inParagraph(), server: true })
    await settle()

    assert.equal(mount.container.querySelectorAll('[data-slot="inline-citation-card-trigger"]').length, 1)
    assert.equal(mount.element.dataset.variant, 'secondary')
    assert.equal(mount.element.hasAttribute('aria-expanded'), false)
    assert.equal(press(mount.element, 'mouse'), true, 'the link is followed')
    assert.equal(isOpen(card()), false)
  })

  it('opens the card on the first tap, without leaving, and follows the link on the second', async (t) => {
    let heard: string[] = []
    let mount = await mountMixins<HTMLAnchorElement>(t, link, {
      within: inParagraph((event) => heard.push(`${event.open} ${event.reason}`)),
    })
    await settle()

    assert.equal(press(mount.element, 'touch'), false, 'the first tap stays on the page')
    await settle()
    assert.equal(isOpen(card()), true)
    assert.deepEqual(heard, ['true trigger-press'])

    assert.equal(press(mount.element, 'touch'), true, 'the second tap follows the link')
    await settle()
    assert.equal(isOpen(card()), true)

    await mount.unmount()
  })

  it('treats a pen as a tap, and a key press after a tap as a key press', async (t) => {
    let mount = await mountMixins<HTMLAnchorElement>(t, link, { within: inParagraph() })
    await settle()

    mount.element.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }))
    mount.element.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Enter' }))
    assert.equal(click(mount.element), true)

    assert.equal(press(mount.element, 'pen'), false)
    await settle()
    assert.equal(isOpen(card()), true)
  })

  it('keeps the card closed when a listener cancels the open-change event', async (t) => {
    let mount = await mountMixins<HTMLAnchorElement>(t, link, {
      within: inParagraph((event) => event.preventDefault()),
    })
    await settle()

    assert.equal(press(mount.element, 'touch'), false)
    await settle()
    assert.equal(isOpen(card()), false)
  })

  it('opens and closes the card from a button chip, and reports it with aria-expanded', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button mix={[inlineCitation.trigger(), hoverCard.trigger({ delay: 0, closeDelay: 0 })]}>notes</button>,
      { within: inParagraph(), server: true },
    )
    await settle()
    assert.equal(mount.element.type, 'button')
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')

    assert.equal(press(mount.element, 'mouse'), false)
    await settle()
    assert.equal(isOpen(card()), true)
    assert.equal(mount.element.getAttribute('aria-expanded'), 'true')

    // A mouse click on an open card keeps it; a tap closes it.
    press(mount.element, 'mouse')
    await settle()
    assert.equal(isOpen(card()), true)
    press(mount.element, 'touch')
    await settle()
    assert.equal(isOpen(card()), false)
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')
  })

  it("keeps a hover card's size, and the card's own text upright and at the start, inside the sentence", async (t) => {
    let mount = await mountMixins<HTMLAnchorElement>(t, link, { within: inParagraph() })
    await settle()
    press(mount.element, 'touch')
    await settle()

    let body = card()
    let style = getComputedStyle(body)
    assert.equal(body.parentElement?.closest('p')?.localName, 'p', 'the card stays in its paragraph')
    assert.equal(style.display, 'flex')
    assert.equal(style.flexDirection, 'column')
    assert.equal(style.fontStyle, 'normal')
    assert.equal(style.textAlign, 'start')
    assert.equal(Math.round(body.getBoundingClientRect().width), 256)
  })

  it('stops opening the card on a tap once its mixin leaves the chip', async (t) => {
    let mount = await mountMixins<HTMLAnchorElement>(t, link, { within: inParagraph() })
    await settle()
    await mount.update({
      element: (
        <a href="#streaming" mix={hoverCard.trigger({ delay: 0, closeDelay: 0 })}>
          docs.example.com
        </a>
      ),
    })
    await settle()

    assert.equal(press(mount.element, 'touch'), true)
    await settle()
    assert.equal(isOpen(card()), false)
  })
})
