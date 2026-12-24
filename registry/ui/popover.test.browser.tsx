import { css } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'

import { hoverCard } from './hover-card.tsx'
import { tooltip } from './tooltip.tsx'
import { onPopoverOpenChange, popover, PopoverOpenChangeEvent } from './popover.tsx'
import type { PopoverContentOptions, PopoverOpenChangeReason } from './popover.tsx'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function wait(ms = 30) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Waits for the render, the positioning frame and the focus frame after it. */
async function settle(ms = 20) {
  await wait(ms)
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

function center(element: Element) {
  let rect = element.getBoundingClientRect()
  return { clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 }
}

/** A mouse press on `element`, as the browser sends it. */
function press(element: Element) {
  let at = center(element)
  let init = {
    bubbles: true,
    cancelable: true,
    composed: true,
    pointerId: 1,
    isPrimary: true,
    pointerType: 'mouse',
    ...at,
  }
  element.dispatchEvent(new PointerEvent('pointerdown', init))
  element.dispatchEvent(new PointerEvent('pointerup', init))
  element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, ...at }))
}

/** A tap on `element` up to where the finger lifts, before the browser sends its mouse events. */
function liftFinger(element: Element) {
  let init = { bubbles: true, cancelable: true, composed: true, pointerId: 2, isPrimary: true, pointerType: 'touch' }
  element.dispatchEvent(new PointerEvent('pointerdown', { ...init, ...center(element) }))
  element.dispatchEvent(new PointerEvent('pointerup', { ...init, ...center(element) }))
}

/** The mouse events after a tap on plain content, whose mousedown takes focus off the page's control, as the browser's does. */
function sendTapMouse(element: Element) {
  let init = { bubbles: true, cancelable: true, detail: 1, ...center(element) }
  element.dispatchEvent(new MouseEvent('mousedown', init))
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
  element.dispatchEvent(new MouseEvent('mouseup', init))
  element.dispatchEvent(new MouseEvent('click', init))
}

function escape(target: Element = document.activeElement ?? document.body) {
  target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
}

/** Listens for the popover's open-change event on `element`. */
function listen(element: Element, listener: (event: PopoverOpenChangeEvent) => void) {
  element.addEventListener(PopoverOpenChangeEvent.type, (event) => listener(event as PopoverOpenChangeEvent))
}

function isOpen(content: Element) {
  return content.matches(':popover-open')
}

function byText(container: ParentNode, text: string) {
  let found = [...container.querySelectorAll<HTMLElement>('button, a, input, p')].find(
    (element) => element.textContent?.trim() === text || element.getAttribute('aria-label') === text,
  )
  assert.ok(found, `nothing named ${text}`)
  return found
}

function parts(container: ParentNode, index = 0) {
  // A nested popover's trigger sits in the content around it, which renders through a portal.
  let trigger = (container.isConnected ? document : container).querySelectorAll<HTMLElement>(
    '[data-slot="popover-trigger"]',
  )[index]
  let content = trigger && document.getElementById(trigger.getAttribute('aria-controls') ?? '')
  assert.ok(trigger && content, 'no popover')
  return { trigger, content }
}

const at = (left: number, top: number) => css({ position: 'fixed', left: `${left}px`, top: `${top}px`, margin: 0 })

function Dimensions(handle: Handle<PopoverContentOptions & { trigger?: string; mix?: MixInput<HTMLElement> }>) {
  return () => {
    let { trigger = 'Dimensions', mix, ...options } = handle.props
    return (
      <popover.Context>
        <button mix={[at(200, 200), popover.trigger()]}>{trigger}</button>
        <popover.Portal>
          <div mix={[popover.content(options), mix]}>
            <h2 mix={popover.title()}>Dimensions</h2>
            <p mix={popover.description()}>Set the dimensions for the layer.</p>
            <input aria-label="Width" defaultValue="100%" />
            <button mix={popover.close()}>Done</button>
          </div>
        </popover.Portal>
      </popover.Context>
    )
  }
}

describe('Popover in the browser', () => {
  it('opens below its trigger on click with focus inside, and a second click closes it with focus back', async (t) => {
    let { container } = mount(t, <Dimensions />)
    await settle()
    let { trigger, content } = parts(container)
    assert.equal(trigger.getAttribute('aria-expanded'), 'false')
    assert.ok(!trigger.hasAttribute('popovertarget'), 'the native fallback stops once it runs')
    assert.equal(content.getAttribute('popover'), 'manual')

    trigger.focus()
    press(trigger)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.equal(content.dataset.side, 'bottom')
    assert.equal(
      Math.round(content.getBoundingClientRect().top),
      Math.round(trigger.getBoundingClientRect().bottom) + 4,
    )
    assert.equal(document.activeElement, byText(content, 'Width'))

    press(trigger)
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)
  })

  it('closes on Escape with focus back on the trigger, and on a press elsewhere without taking focus back', async (t) => {
    let { container } = mount(
      t,
      <div>
        <Dimensions />
        <button type="button" mix={at(500, 500)}>
          Elsewhere
        </button>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let elsewhere = byText(container, 'Elsewhere')

    trigger.click()
    await settle()
    escape()
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)

    trigger.click()
    await settle()
    elsewhere.focus()
    press(elsewhere)
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, elsewhere)
  })

  it('closes with its close button and when Tab takes focus out of it', async (t) => {
    let { container } = mount(
      t,
      <div>
        <Dimensions />
        <button type="button">After</button>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)

    trigger.click()
    await settle()
    byText(content, 'Done').click()
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)

    trigger.click()
    await settle()
    byText(container, 'After').focus()
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, byText(container, 'After'))
  })

  it('closes when focus leaves through its trigger, also when it never took focus', async (t) => {
    for (let initialFocus of [undefined, false] as const) {
      let { container, cleanup } = render(
        <div>
          <button type="button">Before</button>
          <Dimensions initialFocus={initialFocus} />
        </div>,
      )
      t.after(cleanup)
      await settle()
      let { trigger, content } = parts(container)

      trigger.focus()
      trigger.click()
      await settle()
      // Back to the trigger keeps it open; on past the trigger closes it.
      trigger.focus()
      await settle()
      assert.equal(isOpen(content), true, `initialFocus ${initialFocus}`)
      byText(container, 'Before').focus()
      await settle()
      assert.equal(isOpen(content), false, `initialFocus ${initialFocus}`)
      cleanup()
    }
  })

  it('keeps an outer popover open for presses and focus in a nested one, and Escape closes the inner first', async (t) => {
    let { container } = mount(
      t,
      <div>
        <popover.Context>
          <button mix={[at(100, 100), popover.trigger()]}>Filters</button>
          <popover.Portal>
            <div mix={popover.content()}>
              <p>Status</p>
              <popover.Context>
                <button mix={popover.trigger()}>Customer</button>
                <popover.Portal>
                  <div mix={popover.content({ side: 'right' })}>
                    <input aria-label="Customer name" />
                  </div>
                </popover.Portal>
              </popover.Context>
            </div>
          </popover.Portal>
        </popover.Context>
        <p mix={at(600, 500)}>Elsewhere</p>
      </div>,
    )
    await settle()
    let outer = parts(container, 0)
    let inner = parts(container, 1)

    outer.trigger.click()
    await settle()
    inner.trigger.click()
    await settle()
    assert.equal(isOpen(inner.content), true)
    assert.equal(document.activeElement, byText(inner.content, 'Customer name'))

    press(byText(inner.content, 'Customer name'))
    await settle()
    assert.equal(isOpen(outer.content), true)

    escape()
    await settle()
    assert.equal(isOpen(inner.content), false)
    assert.equal(isOpen(outer.content), true)
    assert.equal(document.activeElement, inner.trigger)

    inner.trigger.click()
    await settle()
    press(byText(container, 'Elsewhere'))
    await settle()
    assert.equal(isOpen(inner.content), false)
    assert.equal(isOpen(outer.content), false)
  })

  it('lets Escape close a tooltip inside it before the popover', async (t) => {
    let { container } = mount(
      t,
      <popover.Context>
        <button mix={popover.trigger()}>Filters</button>
        <popover.Portal>
          <div mix={popover.content()}>
            <tooltip.Context>
              <button type="button" mix={tooltip.trigger()}>
                Status
              </button>
              <tooltip.Portal>
                <div mix={tooltip.content()}>Paid, open or overdue</div>
              </tooltip.Portal>
            </tooltip.Context>
          </div>
        </popover.Portal>
      </popover.Context>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let tip = document.querySelector<HTMLElement>('[data-slot="tooltip-content"]')!

    trigger.click()
    await settle()
    // Focus moved to the tooltip's trigger, the first tabbable element, and opened the tooltip.
    assert.equal(isOpen(tip), true)

    escape()
    await settle()
    assert.equal(isOpen(tip), false)
    assert.equal(isOpen(content), true)

    escape()
    await settle()
    assert.equal(isOpen(content), false)
  })

  it('lets Escape close only a tooltip inside it, which the pointer resting on its trigger opens no more', async (t) => {
    let { container } = mount(
      t,
      <popover.Context>
        <button mix={popover.trigger()}>Filters</button>
        <popover.Portal>
          <div mix={popover.content()}>
            <tooltip.Context>
              <button type="button" mix={tooltip.trigger()}>
                Status
              </button>
              <tooltip.Portal>
                <div mix={tooltip.content()}>Paid, open or overdue</div>
              </tooltip.Portal>
            </tooltip.Context>
          </div>
        </popover.Portal>
      </popover.Context>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let tip = document.querySelector<HTMLElement>('[data-slot="tooltip-content"]')!
    let tooltipTrigger = byText(content, 'Status')

    trigger.click()
    await settle()
    tooltipTrigger.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse', ...center(tooltipTrigger) }))
    await settle()
    assert.equal(isOpen(tip), true)

    escape()
    await settle()
    assert.equal(isOpen(tip), false)
    assert.equal(isOpen(content), true)
    assert.equal(document.activeElement, tooltipTrigger)
    // The pointer moves off the trigger while focus stays on it: the tooltip stays closed.
    tooltipTrigger.dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse', clientX: 1, clientY: 1 }))
    await settle(50)
    assert.equal(isOpen(tip), false)
    assert.equal(isOpen(content), true)

    escape()
    await settle()
    assert.equal(isOpen(content), false)
  })

  it('keeps a hover card inside it open for presses in the card, and Escape closes the card first', async (t) => {
    let { container } = mount(
      t,
      <popover.Context>
        <button mix={popover.trigger()}>Customer</button>
        <popover.Portal>
          <div mix={popover.content()}>
            <hoverCard.Context>
              <a href="#acme" mix={hoverCard.trigger()}>
                Acme Labs
              </a>
              <hoverCard.Portal>
                <div mix={hoverCard.content()}>
                  <p>Customer since 2021</p>
                </div>
              </hoverCard.Portal>
            </hoverCard.Context>
          </div>
        </popover.Portal>
      </popover.Context>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let card = document.querySelector<HTMLElement>('[data-slot="hover-card-content"]')!

    trigger.click()
    await settle()
    // Focus moved to the card's link, the first tabbable element, and opened the card.
    assert.equal(isOpen(card), true)

    press(byText(card, 'Customer since 2021'))
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(isOpen(card), true)

    escape()
    await settle()
    assert.equal(isOpen(card), false)
    assert.equal(isOpen(content), true)
  })

  it('makes the rest of the page inert and still while modal, until it closes', async (t) => {
    let { container } = mount(
      t,
      <div>
        <popover.Context modal>
          <button mix={popover.trigger()}>Filters</button>
          <popover.Portal>
            <div mix={popover.content()}>
              <button type="button">Apply</button>
            </div>
          </popover.Portal>
        </popover.Context>
        <button type="button">Elsewhere</button>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let elsewhere = byText(container, 'Elsewhere')

    trigger.click()
    await settle()
    assert.ok(elsewhere.closest('[inert]'), 'the page outside is inert')
    assert.equal(trigger.closest('[inert]'), null, 'the trigger can still close it')
    assert.equal(getComputedStyle(document.documentElement).overflowY, 'hidden')

    escape()
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(elsewhere.closest('[inert]'), null)
    assert.notEqual(getComputedStyle(document.documentElement).overflowY, 'hidden')
  })

  it('leaves Tab to the browser while modal, so focus moves between it and its trigger', async (t) => {
    let { container } = mount(
      t,
      <div>
        <popover.Context modal>
          <button mix={popover.trigger()}>Filters</button>
          <popover.Portal>
            <div mix={popover.content()}>
              <button type="button">Apply</button>
            </div>
          </popover.Portal>
        </popover.Context>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)

    trigger.click()
    await settle()
    let apply = byText(content, 'Apply')
    assert.equal(document.activeElement, apply)
    for (let shiftKey of [true, false]) {
      let event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true, cancelable: true })
      apply.dispatchEvent(event)
      assert.equal(event.defaultPrevented, false, shiftKey ? 'Shift+Tab' : 'Tab')
    }
    assert.equal(isOpen(content), true)
  })

  it('asks before each change with a cancelable event, and follows its open prop', async (t) => {
    let reasons: Array<[boolean, PopoverOpenChangeReason]> = []
    let open = false
    let keepOpen = false

    function Controlled(handle: Handle) {
      return () => (
        <popover.Context open={open}>
          <button mix={popover.trigger()}>Filters</button>
          <popover.Portal>
            <div
              mix={[
                popover.content(),
                onPopoverOpenChange((event) => {
                  assert.ok(event instanceof PopoverOpenChangeEvent)
                  reasons.push([event.open, event.reason])
                  if (keepOpen && !event.open) return event.preventDefault()
                  open = event.open
                  void handle.update()
                }),
              ]}
            >
              <button mix={popover.close()}>Done</button>
            </div>
          </popover.Portal>
        </popover.Context>
      )
    }

    let { container } = mount(t, <Controlled />)
    await settle()
    let { trigger, content } = parts(container)

    trigger.click()
    await settle()
    keepOpen = true
    escape()
    await settle()
    assert.equal(isOpen(content), true)

    keepOpen = false
    byText(content, 'Done').click()
    await settle()
    assert.equal(isOpen(content), false)
    assert.deepEqual(reasons, [
      [true, 'trigger-press'],
      [false, 'escape-key'],
      [false, 'close-press'],
    ])
  })

  it('leaves focus on the trigger with initialFocus false', async (t) => {
    let { container } = mount(t, <Dimensions initialFocus={false} />)
    await settle()
    let { trigger, content } = parts(container)

    trigger.focus()
    trigger.click()
    await settle()
    assert.equal(isOpen(content), true)
    assert.ok(document.activeElement === trigger, `focus on ${document.activeElement?.outerHTML.slice(0, 80)}`)
  })

  it('returns focus where finalFocus says, and nowhere with finalFocus false', async (t) => {
    let target: HTMLElement | null = null
    let { container } = mount(
      t,
      <div>
        <Dimensions finalFocus={() => target} trigger="First" />
        <Dimensions finalFocus={false} trigger="Second" />
        <button type="button">Summary</button>
      </div>,
    )
    await settle()
    target = byText(container, 'Summary')
    let first = parts(container, 0)
    let second = parts(container, 1)

    first.trigger.click()
    await settle()
    escape()
    await settle()
    assert.ok(document.activeElement === target, `focus on ${document.activeElement?.outerHTML.slice(0, 80)}`)

    second.trigger.click()
    await settle()
    assert.ok(second.content.contains(document.activeElement))
    escape()
    await settle()
    assert.notEqual(document.activeElement, second.trigger)
  })

  it('keeps the focus it returned through the mouse events after a tap outside, unless the user moved on', async (t) => {
    let target: HTMLElement | null = null
    let { container } = mount(
      t,
      <div>
        <Dimensions trigger="First" />
        <Dimensions finalFocus={() => target} trigger="Second" />
        <Dimensions finalFocus={false} trigger="Third" />
        <button type="button">Summary</button>
        <p mix={at(500, 500)}>Plain text</p>
      </div>,
    )
    await settle()
    target = byText(container, 'Summary')
    let plain = byText(container, 'Plain text')
    let [first, second, third] = [0, 1, 2].map((index) => parts(container, index)) as [
      ReturnType<typeof parts>,
      ReturnType<typeof parts>,
      ReturnType<typeof parts>,
    ]
    let openAndLift = async ({ trigger, content }: ReturnType<typeof parts>) => {
      trigger.click()
      await settle()
      assert.ok(content.contains(document.activeElement))
      liftFinger(plain)
      await settle()
      assert.equal(isOpen(content), false)
    }

    await openAndLift(first)
    sendTapMouse(plain)
    await settle()
    assert.ok(document.activeElement === first.trigger, 'back on the trigger')

    // It keeps focus for one tap: a mouse press on the text after it takes focus as ever.
    sendTapMouse(plain)
    await settle()
    assert.equal(document.activeElement, document.body)

    await openAndLift(second)
    sendTapMouse(plain)
    await settle()
    assert.ok(document.activeElement === target, 'back where finalFocus says')

    await openAndLift(third)
    sendTapMouse(plain)
    await settle()
    assert.equal(document.activeElement, document.body, 'nowhere with finalFocus false')

    // A key or a new press before the mouse events is a new interaction.
    for (let next of [
      new KeyboardEvent('keydown', { key: 'a', bubbles: true }),
      new PointerEvent('pointerdown', { bubbles: true, pointerType: 'mouse' }),
    ]) {
      await openAndLift(first)
      plain.dispatchEvent(next)
      sendTapMouse(plain)
      await settle()
      assert.equal(document.activeElement, document.body, `after ${next.type}`)
    }
  })

  it('places on the side and alignment asked, flips at the edge, and mirrors start in right-to-left text', async (t) => {
    let cases = [
      { dir: 'ltr', top: 200, props: { side: 'right', sideOffset: 8 }, side: 'right' },
      { dir: 'ltr', top: innerHeight - 40, props: {}, side: 'top' },
      { dir: 'rtl', top: 200, props: { align: 'start' }, side: 'bottom' },
    ] as const
    for (let { dir, top, props, side } of cases) {
      let { container, cleanup } = render(
        <div dir={dir}>
          <popover.Context defaultOpen>
            <button
              mix={[css({ position: 'fixed', left: '300px', top: `${top}px`, width: '100px' }), popover.trigger()]}
            >
              Filters
            </button>
            <popover.Portal>
              <div mix={[popover.content(props), css({ width: '160px', height: '80px', padding: 0 })]}>Filters</div>
            </popover.Portal>
          </popover.Context>
        </div>,
      )
      t.after(cleanup)
      await settle()
      let { trigger, content } = parts(container)
      let box = content.getBoundingClientRect()
      let anchor = trigger.getBoundingClientRect()

      assert.equal(content.dataset.side, side, `${dir} ${JSON.stringify(props)}`)
      if (side === 'right') assert.equal(Math.round(box.left), Math.round(anchor.right) + 8)
      if (side === 'top') assert.equal(Math.round(box.bottom), Math.round(anchor.top) - 4)
      if (dir === 'rtl') assert.equal(Math.round(box.right), Math.round(anchor.right))
      cleanup()
    }
  })

  it('follows its trigger as a box scrolls, and hides while the trigger is scrolled out of view', async (t) => {
    let { container } = mount(
      t,
      <div
        mix={css({ position: 'fixed', left: '100px', top: '100px', width: '300px', height: '200px', overflow: 'auto' })}
      >
        <div mix={css({ height: '1000px', paddingTop: '50px' })}>
          <popover.Context defaultOpen>
            <button mix={popover.trigger()}>Filters</button>
            <popover.Portal>
              <div mix={popover.content()}>Filters</div>
            </popover.Portal>
          </popover.Context>
        </div>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let scroller = container.firstElementChild!
    let gap = () => Math.round(content.getBoundingClientRect().top - trigger.getBoundingClientRect().bottom)
    assert.equal(gap(), 4)

    scroller.scrollTop = 30
    await settle()
    assert.equal(gap(), 4)
    assert.ok(!content.hasAttribute('data-anchor-hidden'))

    scroller.scrollTop = 400
    await settle()
    assert.ok(content.hasAttribute('data-anchor-hidden'))
    assert.equal(getComputedStyle(content).visibility, 'hidden')
  })

  it('stays at its gap when it renders into a transformed portal container that scrolls, as the page does', async (t) => {
    let { container } = mount(
      t,
      <div>
        <div
          data-portal-container
          mix={css({
            position: 'absolute',
            left: '100px',
            top: '100px',
            width: '300px',
            height: '200px',
            overflow: 'auto',
            transform: 'translate(10px, 20px)',
          })}
        >
          <div mix={css({ height: '1000px', paddingTop: '50px' })}>
            <popover.Context defaultOpen>
              <button mix={popover.trigger()}>Filters</button>
              <popover.Portal>
                <div mix={popover.content({ align: 'start' })}>Filters</div>
              </popover.Portal>
            </popover.Context>
          </div>
        </div>
        <div mix={css({ height: '3000px' })} />
      </div>,
    )
    let root = document.scrollingElement!
    t.after(() => {
      root.scrollTop = 0
    })
    await settle()
    let { trigger, content } = parts(container)
    let portal = container.querySelector('[data-portal-container]')!
    assert.equal(content.parentElement, portal)
    let gap = () => {
      let from = trigger.getBoundingClientRect()
      let to = content.getBoundingClientRect()
      return { x: Math.round(to.left - from.left), y: Math.round(to.top - from.bottom) }
    }
    assert.deepEqual(gap(), { x: 0, y: 4 })

    portal.scrollTop = 30
    await settle()
    assert.deepEqual(gap(), { x: 0, y: 4 })

    root.scrollTop = 25
    await settle()
    assert.equal(root.scrollTop, 25)
    assert.deepEqual(gap(), { x: 0, y: 4 })
  })

  it('shows in full inside a box that clips its overflow', async (t) => {
    let { container } = mount(
      t,
      <div
        mix={css({
          position: 'fixed',
          left: '100px',
          top: '100px',
          width: '120px',
          height: '40px',
          overflow: 'hidden',
        })}
      >
        <popover.Context defaultOpen>
          <button mix={popover.trigger()}>Filters</button>
          <popover.Portal>
            <div mix={popover.content()}>
              <button type="button">Apply</button>
            </div>
          </popover.Portal>
        </popover.Context>
      </div>,
    )
    await settle()
    let apply = byText(parts(container).content, 'Apply')
    let box = apply.getBoundingClientRect()
    // A point of the button outside the clipping box, which spans 100px to 220px across.
    let x = box.right - 4
    let y = box.top + box.height / 2

    assert.ok(x > 220, `the button ends at ${box.right}`)
    assert.equal(document.elementFromPoint(x, y), apply)
  })

  it('closes when its trigger is removed and puts focus on a neighbor', async (t) => {
    let shown = true
    let remove: () => Promise<AbortSignal>
    let reasons: PopoverOpenChangeReason[] = []

    function Removable(handle: Handle) {
      remove = () => {
        shown = false
        return handle.update()
      }
      return () => (
        <section>
          <button type="button">Before</button>
          <popover.Context>
            {shown ? <button mix={popover.trigger()}>Filters</button> : null}
            <popover.Portal>
              <div mix={[popover.content(), onPopoverOpenChange((event) => void reasons.push(event.reason))]}>
                <button type="button">Apply</button>
              </div>
            </popover.Portal>
          </popover.Context>
        </section>
      )
    }

    let { container } = mount(t, <Removable />)
    await settle()
    let { trigger, content } = parts(container)
    trigger.click()
    await settle()
    assert.equal(document.activeElement, byText(content, 'Apply'))

    await remove!()
    await settle()
    assert.equal(isOpen(content), false)
    assert.deepEqual(reasons, ['trigger-press', 'trigger-removed'])
    assert.equal(document.activeElement, byText(container, 'Before'))
  })

  it("follows the Context's id in its trigger, content and title, also as it changes", async (t) => {
    let suffix = 'first'
    let rename: () => Promise<AbortSignal>

    function Heading() {
      return () => <h2 mix={popover.title()}>Filters</h2>
    }

    function Renamed(handle: Handle) {
      rename = () => {
        suffix = 'second'
        return handle.update()
      }
      return () => (
        <popover.Context id={`${suffix}-popover`}>
          <button mix={popover.trigger()}>Filters</button>
          <popover.Portal>
            <div mix={popover.content()}>
              <Heading />
            </div>
          </popover.Portal>
        </popover.Context>
      )
    }

    let { container } = mount(t, <Renamed />)
    await settle()
    let { trigger, content } = parts(container)
    assert.equal(trigger.getAttribute('aria-controls'), 'first-popover')
    assert.equal(content.getAttribute('aria-labelledby'), 'first-popover-title')

    await rename!()
    await settle()
    assert.equal(content.id, 'second-popover')
    assert.equal(trigger.getAttribute('aria-controls'), 'second-popover')
    assert.equal(content.getAttribute('aria-labelledby'), 'second-popover-title')
    assert.equal(document.getElementById('second-popover-title')?.textContent, 'Filters')
  })

  it('names and describes the dialog only with the title and description that joined, and follows them as they come and go', async (t) => {
    let labelled = true
    let toggle: () => Promise<AbortSignal>

    function Toggled(handle: Handle) {
      toggle = () => {
        labelled = !labelled
        return handle.update()
      }
      return () => (
        <popover.Context>
          <button mix={popover.trigger()}>Filters</button>
          <popover.Portal>
            <div mix={popover.content()}>
              {labelled ? <h2 mix={popover.title()}>Filters</h2> : null}
              {labelled ? <p mix={popover.description()}>Show invoices that match.</p> : null}
            </div>
          </popover.Portal>
        </popover.Context>
      )
    }

    let { container } = mount(t, <Toggled />)
    await settle()
    let { content } = parts(container)
    let title = document.querySelector('[data-slot="popover-title"]')!
    let description = document.querySelector('[data-slot="popover-description"]')!
    assert.equal(content.getAttribute('aria-labelledby'), title.id)
    assert.equal(content.getAttribute('aria-describedby'), description.id)

    await toggle!()
    await settle()
    assert.ok(!content.hasAttribute('aria-labelledby'))
    assert.ok(!content.hasAttribute('aria-describedby'))

    await toggle!()
    await settle()
    assert.equal(content.getAttribute('aria-labelledby'), document.querySelector('[data-slot="popover-title"]')!.id)
  })

  it('renders its content through a portal into the body, the popover around a nested one, or the modal dialog around its trigger', async (t) => {
    let { container, cleanup } = render(
      <div>
        <popover.Context>
          <button mix={popover.trigger()}>Filters</button>
          <popover.Portal>
            <div mix={popover.content()}>
              <popover.Context>
                <button mix={popover.trigger()}>Customer</button>
                <popover.Portal>
                  <div mix={popover.content()}>
                    <input aria-label="Customer name" />
                  </div>
                </popover.Portal>
              </popover.Context>
            </div>
          </popover.Portal>
        </popover.Context>
        <dialog>
          <button type="button">Close</button>
          <popover.Context>
            <button mix={popover.trigger()}>Terms</button>
            <popover.Portal>
              <div mix={popover.content()}>
                <input aria-label="Days" />
              </div>
            </popover.Portal>
          </popover.Context>
        </dialog>
        <button type="button">After</button>
      </div>,
    )
    t.after(cleanup)
    let dialog = container.querySelector('dialog')!
    dialog.showModal()
    t.after(() => dialog.close())
    await settle()
    // Triggers in document order: two in the container, then the one inside the outer content.
    let [outer, terms, inner] = [0, 1, 2].map((index) => parts(container, index))

    assert.equal(outer.content.parentElement, document.body)
    assert.equal(inner.content.parentElement, outer.content)
    assert.equal(terms.content.parentElement, dialog)
    // Each still reads its own root: its trigger opens it.
    terms.trigger.click()
    await settle()
    assert.equal(isOpen(terms.content), true)
    assert.equal(document.activeElement, byText(terms.content, 'Days'))
    // Tab from its last field, with no stop after the trigger in the dialog, is the browser's to move
    // within the dialog, never toward the inert page after it, where focus would stay stuck.
    let tab = (shiftKey: boolean) => {
      let event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true, cancelable: true })
      document.activeElement!.dispatchEvent(event)
      return event.defaultPrevented
    }
    assert.equal(tab(false), false)
    assert.equal(document.activeElement, byText(terms.content, 'Days'))
    assert.equal(tab(true), true)
    assert.equal(document.activeElement, terms.trigger)

    cleanup()
    assert.equal(document.querySelector('[data-slot="popover-content"]'), null)
  })

  it('keeps each instance apart', async (t) => {
    let { container } = mount(
      t,
      <div>
        <Dimensions trigger="First" />
        <popover.Context>
          <button mix={[at(400, 200), popover.trigger()]}>Second</button>
          <popover.Portal>
            <div mix={popover.content()}>Second</div>
          </popover.Portal>
        </popover.Context>
      </div>,
    )
    await settle()
    let first = parts(container, 0)
    let second = parts(container, 1)

    first.trigger.click()
    await settle()
    assert.equal(isOpen(first.content), true)
    assert.equal(isOpen(second.content), false)
    assert.notEqual(first.content.id, second.content.id)
  })
})

function pointer(
  type: 'pointerenter' | 'pointerleave' | 'pointermove',
  target: Element,
  x: number,
  y: number,
  pointerType = 'mouse',
) {
  target.dispatchEvent(
    new PointerEvent(type, {
      bubbles: type === 'pointermove',
      cancelable: true,
      composed: true,
      pointerId: pointerType === 'touch' ? 2 : 1,
      isPrimary: true,
      pointerType,
      clientX: x,
      clientY: y,
    }),
  )
}

/** The pointer arrives on `element`'s middle. */
function enter(element: Element, pointerType?: string) {
  let { clientX, clientY } = center(element)
  pointer('pointerenter', element, clientX, clientY, pointerType)
}

/** The pointer leaves `element` for a point far from it and its popover. */
function leaveAway(element: Element) {
  pointer('pointerleave', element, 700, 600)
}

/** The pointer leaves the trigger into the gap above the popover below it, then arrives on the popover. */
function travel(trigger: Element, content: Element) {
  let from = trigger.getBoundingClientRect()
  let to = content.getBoundingClientRect()
  let x = from.left + from.width / 2
  let y = (from.bottom + to.top) / 2
  pointer('pointerleave', trigger, x, y)
  pointer('pointermove', document.body, x, y)
  enter(content)
}

function HoverDimensions(
  handle: Handle<{
    delay?: number
    closeDelay?: number
    openOnHover?: boolean
    modal?: boolean
    disabled?: boolean
    autofocus?: boolean
  }>,
) {
  return () => {
    let { openOnHover = true, delay, closeDelay, modal, autofocus, disabled } = handle.props
    return (
      <popover.Context modal={modal}>
        <button disabled={disabled} mix={[at(200, 200), popover.trigger({ openOnHover, delay, closeDelay })]}>
          Dimensions
        </button>
        <popover.Portal>
          <div mix={popover.content()}>
            <h2 mix={popover.title()}>Dimensions</h2>
            <input aria-label="Width" defaultValue="100%" />
            <button type="button" autofocus={autofocus}>
              Apply
            </button>
          </div>
        </popover.Portal>
      </popover.Context>
    )
  }
}

describe('Popover opening on hover', () => {
  it('opens after the delay without moving focus, stays open on the way into it, and closes after the close delay unless the pointer comes back', async (t) => {
    let reasons: Array<[boolean, PopoverOpenChangeReason]> = []
    let { container } = mount(
      t,
      <div>
        <button type="button">Before</button>
        <HoverDimensions delay={80} closeDelay={80} />
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    listen(content, (event) => reasons.push([event.open, event.reason]))
    let before = byText(container, 'Before')
    before.focus()

    enter(trigger)
    await wait(40)
    assert.equal(isOpen(content), false, 'not before the delay')
    await settle(80)
    assert.equal(isOpen(content), true)
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.equal(document.activeElement, before, 'hover leaves focus where it is')

    travel(trigger, content)
    await settle(120)
    assert.equal(isOpen(content), true, 'the way into it and the popover keep it open')

    leaveAway(content)
    await wait(30)
    enter(content)
    await settle(120)
    assert.equal(isOpen(content), true, 'coming back cancels the pending close')

    leaveAway(content)
    await wait(30)
    assert.equal(isOpen(content), true, 'not before the close delay')
    await settle(80)
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, before, 'closing leaves focus where it is')
    assert.deepEqual(reasons, [
      [true, 'trigger-hover'],
      [false, 'trigger-hover'],
    ])
  })

  it("waits Base UI's 300ms by default, closes at once on leaving, and never opens when the pointer leaves first", async (t) => {
    let { container } = mount(t, <HoverDimensions />)
    await settle()
    let { trigger, content } = parts(container)

    enter(trigger)
    await wait(100)
    leaveAway(trigger)
    await settle(300)
    assert.equal(isOpen(content), false, 'a quick pass opens nothing')

    enter(trigger)
    await wait(200)
    assert.equal(isOpen(content), false)
    await settle(150)
    assert.equal(isOpen(content), true)

    leaveAway(trigger)
    await settle()
    assert.equal(isOpen(content), false)
  })

  it('opens only on press without openOnHover, and keyboard focus never opens it', async (t) => {
    let { container } = mount(
      t,
      <div>
        <HoverDimensions openOnHover={false} delay={0} />
        <popover.Context>
          <button mix={[at(400, 200), popover.trigger({ openOnHover: true, delay: 0 })]}>Hoverable</button>
          <popover.Portal>
            <div mix={popover.content()}>
              <input aria-label="Name" />
            </div>
          </popover.Portal>
        </popover.Context>
      </div>,
    )
    await settle()
    let plain = parts(container, 0)
    let hoverable = parts(container, 1)

    enter(plain.trigger)
    await settle()
    assert.equal(isOpen(plain.content), false)

    hoverable.trigger.focus()
    await settle()
    assert.equal(isOpen(hoverable.content), false)
  })

  it('keeps a popover hover opened when its trigger is pressed, with focus inside, until the next press', async (t) => {
    let reasons: Array<[boolean, PopoverOpenChangeReason]> = []
    let { container } = mount(t, <HoverDimensions delay={0} />)
    await settle()
    let { trigger, content } = parts(container)
    listen(content, (event) => reasons.push([event.open, event.reason]))

    enter(trigger)
    await settle()
    assert.equal(isOpen(content), true)

    trigger.focus()
    press(trigger)
    await settle()
    assert.equal(isOpen(content), true, 'the press keeps it')
    assert.equal(document.activeElement, byText(content, 'Width'))

    leaveAway(trigger)
    await settle()
    assert.equal(isOpen(content), true, 'leaving no longer closes a pressed popover')

    press(trigger)
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)
    assert.deepEqual(reasons, [
      [true, 'trigger-hover'],
      [false, 'trigger-press'],
    ])
  })

  it('opens on a press or Enter while a delay runs, and the delay ends then', async (t) => {
    let reasons: Array<[boolean, PopoverOpenChangeReason]> = []
    let { container } = mount(t, <HoverDimensions delay={60} />)
    await settle()
    let { trigger, content } = parts(container)
    listen(content, (event) => reasons.push([event.open, event.reason]))

    enter(trigger)
    trigger.focus()
    // Enter on a button clicks it.
    trigger.click()
    await settle(100)
    assert.equal(isOpen(content), true)
    assert.equal(document.activeElement, byText(content, 'Width'))

    leaveAway(trigger)
    await settle(100)
    assert.equal(isOpen(content), true)
    assert.deepEqual(reasons, [[true, 'trigger-press']])
  })

  it('closes a popover hover opened on Escape and a press elsewhere, and stays closed while the pointer rests', async (t) => {
    let { container } = mount(
      t,
      <div>
        <HoverDimensions delay={0} />
        <p mix={at(600, 500)}>Elsewhere</p>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)

    enter(trigger)
    await settle()
    assert.equal(isOpen(content), true)
    escape()
    await settle()
    assert.equal(isOpen(content), false)
    await settle(50)
    assert.equal(isOpen(content), false, 'the resting pointer opens nothing')

    leaveAway(trigger)
    enter(trigger)
    await settle()
    assert.equal(isOpen(content), true, 'coming back opens it again')

    leaveAway(trigger)
    await settle()
    enter(trigger)
    await settle()
    press(byText(container, 'Elsewhere'))
    await settle()
    assert.equal(isOpen(content), false)
  })

  it('opens on a tap as a press, not as hover', async (t) => {
    let { container } = mount(t, <HoverDimensions delay={0} />)
    await settle()
    let { trigger, content } = parts(container)

    enter(trigger, 'touch')
    await settle()
    assert.equal(isOpen(content), false, 'touch never hovers')

    trigger.click()
    await settle()
    assert.equal(isOpen(content), true)
    pointer('pointerleave', trigger, 700, 600, 'touch')
    await settle()
    assert.equal(isOpen(content), true)
  })

  it('never opens from a disabled trigger, and a focused trigger keeps no popover hover opened', async (t) => {
    let { container } = mount(
      t,
      <div>
        <HoverDimensions delay={0} disabled />
        <popover.Context>
          <button aria-disabled="true" mix={[at(400, 200), popover.trigger({ openOnHover: true, delay: 0 })]}>
            Soon
          </button>
          <popover.Portal>
            <div mix={popover.content()}>Soon</div>
          </popover.Portal>
        </popover.Context>
        <popover.Context>
          <button mix={[at(600, 200), popover.trigger({ openOnHover: true, delay: 0 })]}>Focused</button>
          <popover.Portal>
            <div mix={popover.content()}>Focused</div>
          </popover.Portal>
        </popover.Context>
      </div>,
    )
    await settle()
    for (let index of [0, 1]) {
      let { trigger, content } = parts(container, index)
      enter(trigger)
      await settle()
      assert.equal(isOpen(content), false, `trigger ${index}`)
    }

    let { trigger, content } = parts(container, 2)
    trigger.focus()
    enter(trigger)
    await settle()
    assert.equal(isOpen(content), true)
    leaveAway(trigger)
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)
  })

  it('asks a controlled owner with the hover reason, and hovers again after the owner turned it down', async (t) => {
    let reasons: Array<[boolean, PopoverOpenChangeReason]> = []
    let open = false
    let refuse = true

    function Controlled(handle: Handle) {
      return () => (
        <popover.Context open={open}>
          <button mix={popover.trigger({ openOnHover: true, delay: 0 })}>Filters</button>
          <popover.Portal>
            <div
              mix={[
                popover.content(),
                onPopoverOpenChange((event) => {
                  reasons.push([event.open, event.reason])
                  if (refuse) return event.preventDefault()
                  open = event.open
                  void handle.update()
                }),
              ]}
            >
              Status
            </div>
          </popover.Portal>
        </popover.Context>
      )
    }

    let { container } = mount(t, <Controlled />)
    await settle()
    let { trigger, content } = parts(container)

    enter(trigger)
    await settle()
    assert.equal(isOpen(content), false)
    leaveAway(trigger)
    await settle()

    refuse = false
    enter(trigger)
    await settle()
    assert.equal(isOpen(content), true)
    leaveAway(trigger)
    await settle()
    assert.equal(isOpen(content), false)
    assert.deepEqual(reasons, [
      [true, 'trigger-hover'],
      [true, 'trigger-hover'],
      [false, 'trigger-hover'],
    ])
  })

  it('stays non-modal while hover opened it, and turns modal once its trigger is pressed', async (t) => {
    let { container } = mount(
      t,
      <div>
        <HoverDimensions delay={0} modal />
        <button type="button">Elsewhere</button>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let elsewhere = byText(container, 'Elsewhere')

    enter(trigger)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(elsewhere.closest('[inert]'), null)

    press(trigger)
    await settle()
    assert.equal(isOpen(content), true)
    assert.ok(elsewhere.closest('[inert]'), 'the page outside is inert')
  })

  it('stops a pending open when hover is turned off or the popover goes away', async (t) => {
    let reasons: PopoverOpenChangeReason[] = []
    let openOnHover = true
    let shown = true
    let update = () => {}

    function Toggle(handle: Handle) {
      update = () => void handle.update()
      return () =>
        shown ? (
          <popover.Context>
            <button mix={popover.trigger({ openOnHover, delay: 40 })}>Filters</button>
            <popover.Portal>
              <div mix={[popover.content(), onPopoverOpenChange((event) => void reasons.push(event.reason))]}>
                Status
              </div>
            </popover.Portal>
          </popover.Context>
        ) : null
    }

    let { container } = mount(t, <Toggle />)
    await settle()
    let { trigger, content } = parts(container)

    enter(trigger)
    openOnHover = false
    update()
    await settle(80)
    assert.equal(isOpen(content), false)

    openOnHover = true
    update()
    await settle()
    leaveAway(trigger)
    enter(trigger)
    shown = false
    update()
    await settle(80)
    assert.deepEqual(reasons, [])
  })

  // Regression: a press during the hover delay, then Escape, reopened it on hover; https://github.com/janhesters/remixcn/pull/461#pullrequestreview-6180467894
  it("keeps Escape's close after a press made while the hover delay ran, until the pointer comes back", async (t) => {
    let reasons: Array<[boolean, PopoverOpenChangeReason]> = []
    let { container } = mount(t, <HoverDimensions delay={80} />)
    await settle()
    let { trigger, content } = parts(container)
    listen(content, (event) => reasons.push([event.open, event.reason]))

    enter(trigger)
    trigger.focus()
    press(trigger)
    await settle()
    escape()
    await settle(120)
    assert.equal(isOpen(content), false, 'the delay that ran opens nothing')

    leaveAway(trigger)
    enter(trigger)
    await settle(120)
    assert.equal(isOpen(content), true)
    assert.deepEqual(reasons, [
      [true, 'trigger-press'],
      [false, 'escape-key'],
      [true, 'trigger-hover'],
    ])
  })

  // Regression: showPopover() moved focus to an [autofocus] element on hover; https://github.com/janhesters/remixcn/pull/461#pullrequestreview-6180467894
  it('leaves focus where it is on hover with an [autofocus] element inside, which a press then focuses', async (t) => {
    let { container } = mount(t, <HoverDimensions delay={0} autofocus />)
    await settle()
    let { trigger, content } = parts(container)
    let apply = byText(content, 'Apply')

    trigger.focus()
    enter(trigger)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(document.activeElement, trigger)
    assert.ok(apply.hasAttribute('autofocus'), 'its autofocus stays')

    press(trigger)
    await settle()
    assert.equal(document.activeElement, apply)
  })

  // Regression: a trigger in a disabled fieldset opened on hover; https://github.com/janhesters/remixcn/pull/461#pullrequestreview-6180467894
  it('never opens from a trigger a disabled fieldset disables', async (t) => {
    let { container } = mount(
      t,
      <fieldset disabled>
        <HoverDimensions delay={0} />
      </fieldset>,
    )
    await settle()
    let { trigger, content } = parts(container)
    assert.ok(trigger.matches(':disabled'))

    enter(trigger)
    await settle()
    assert.equal(isOpen(content), false)
  })

  // Regression: an owner that kept it open after a hover close request made it modal and focused it; https://github.com/janhesters/remixcn/pull/461#pullrequestreview-6180467894
  it('stays a hover popover when a controlled owner keeps it open after a close request', async (t) => {
    let reasons: Array<[boolean, PopoverOpenChangeReason]> = []
    let open = false

    function Controlled(handle: Handle) {
      return () => (
        <div>
          <popover.Context open={open} modal>
            <button mix={[at(200, 200), popover.trigger({ openOnHover: true, delay: 0 })]}>Filters</button>
            <popover.Portal>
              <div
                mix={[
                  popover.content(),
                  onPopoverOpenChange((event) => {
                    reasons.push([event.open, event.reason])
                    // The owner opens it, and keeps it open.
                    if (!event.open) return
                    open = true
                    void handle.update()
                  }),
                ]}
              >
                <input aria-label="Filter" />
              </div>
            </popover.Portal>
          </popover.Context>
          <button type="button" mix={at(600, 500)}>
            Elsewhere
          </button>
        </div>
      )
    }

    let { container } = mount(t, <Controlled />)
    await settle()
    let { trigger, content } = parts(container)
    let elsewhere = byText(container, 'Elsewhere')
    elsewhere.focus()

    enter(trigger)
    await settle()
    leaveAway(trigger)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(document.activeElement, elsewhere, 'focus stays where it was')
    assert.equal(elsewhere.closest('[inert]'), null, 'the page stays usable')
    assert.deepEqual(reasons, [
      [true, 'trigger-hover'],
      [false, 'trigger-hover'],
    ])
  })
})

// Browser tests run without the theme, so a popover fades only where a test gives it a duration.
const slowExit = css({ '--duration-fast': '200ms' })

const opacityOf = (element: Element) => Number(getComputedStyle(element).opacity)

describe('Popover closing', () => {
  it('fades out after a close, out of reach and with focus back at once, and hides once the fade ends', async (t) => {
    let { container } = mount(t, <Dimensions mix={slowExit} />)
    await settle()
    let { trigger, content } = parts(container)
    trigger.click()
    await settle(250)
    let before = [content.offsetLeft, content.offsetTop]

    escape()
    await settle()
    assert.equal(isOpen(content), true, 'still shown while it fades')
    assert.ok(content.hasAttribute('data-closed'))
    assert.ok(content.hasAttribute('inert'), 'out of reach while it fades')
    assert.ok(opacityOf(content) < 1, 'fading out')
    assert.equal(document.activeElement, trigger, 'focus came back at the close')
    // Its layout box stays while it shrinks away.
    assert.deepEqual([content.offsetLeft, content.offsetTop], before, 'it fades where it was')

    await wait(250)
    assert.equal(isOpen(content), false)
    assert.ok(!content.hasAttribute('inert'))
    assert.equal(document.activeElement, trigger)
  })

  it('keeps a popover opened again during its fade, with focus inside, and the first close hides nothing', async (t) => {
    let { container } = mount(t, <Dimensions mix={slowExit} />)
    await settle()
    let { trigger, content } = parts(container)
    trigger.click()
    await settle(250)
    escape()
    await settle()
    assert.equal(document.activeElement, trigger)

    trigger.click()
    await settle()
    assert.equal(isOpen(content), true)
    assert.ok(!content.hasAttribute('inert'))
    assert.ok(content.contains(document.activeElement), 'focus went back inside')

    await wait(300)
    assert.equal(isOpen(content), true, 'the first fade ended without hiding it')
    // WebKit can end the transition back a hair short of 1.
    assert.ok(opacityOf(content) > 0.99, `fully shown again, at ${opacityOf(content)}`)
    assert.ok(content.contains(document.activeElement))
  })

  it('leaves focus on a button pressed outside, also when focus moves there while it fades', async (t) => {
    let { container } = mount(
      t,
      <div>
        <Dimensions mix={slowExit} />
        <button type="button" mix={at(500, 500)}>
          Elsewhere
        </button>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let elsewhere = byText(container, 'Elsewhere')

    trigger.click()
    await settle(250)
    elsewhere.focus()
    press(elsewhere)
    await settle()
    assert.equal(isOpen(content), true, 'it fades')
    assert.equal(document.activeElement, elsewhere)
    await wait(250)
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, elsewhere, 'the end of the fade takes no focus')

    trigger.click()
    await settle(250)
    escape()
    await settle()
    assert.equal(document.activeElement, trigger)
    elsewhere.focus()
    await wait(250)
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, elsewhere, 'focus moved during the fade stays')
  })

  it("returns focus from a control that went away, and keeps finalFocus's choice", async (t) => {
    let target: HTMLElement | null = null
    let { container } = mount(
      t,
      <div>
        <Dimensions mix={slowExit} trigger="First" />
        <Dimensions mix={slowExit} finalFocus={() => target} trigger="Second" />
        <Dimensions mix={slowExit} finalFocus={false} trigger="Third" />
        <button type="button">Summary</button>
      </div>,
    )
    await settle()
    target = byText(container, 'Summary')
    let first = parts(container, 0)
    first.trigger.click()
    await settle(250)
    let field = first.content.querySelector('input')!
    field.focus()
    field.remove()
    t.after(() => first.content.querySelector('p')?.after(field))
    first.trigger.click()
    await settle()
    assert.equal(document.activeElement, first.trigger, 'focus that fell to the page comes back')

    let second = parts(container, 1)
    second.trigger.click()
    await settle(250)
    escape()
    await settle()
    assert.equal(document.activeElement, target)

    let third = parts(container, 2)
    third.trigger.click()
    await settle(250)
    let inside = document.activeElement
    assert.ok(third.content.contains(inside))
    escape()
    await wait(300)
    assert.notEqual(document.activeElement, third.trigger, 'finalFocus false never moves focus back')
  })

  it('hides at once without a duration, as with reduced motion', async (t) => {
    let { container } = mount(t, <Dimensions />)
    await settle()
    let { trigger, content } = parts(container)
    trigger.click()
    await settle()
    escape()
    await settle(0)
    assert.equal(isOpen(content), false)
    assert.ok(!content.hasAttribute('inert'))
  })
})

describe('popover roles on plain elements', () => {
  /** A Context with a plain content, so an element mounts beside it as a trigger, or `inside` it. */
  let terms =
    (inside = false) =>
    (element: RemixNode) => (
      <popover.Context id="terms">
        {inside ? null : element}
        <div mix={popover.content()}>
          <h2 mix={popover.title()}>Payment terms</h2>
          {inside ? element : <p>Net 30</p>}
        </div>
      </popover.Context>
    )

  it('renders a plain button as a native popovertarget trigger on the server, and a stateful one once it runs', async (t) => {
    let html = await serverHtml(<button mix={popover.trigger()}>Terms</button>, terms())
    assert.match(html, /<button[^>]*popovertarget="terms"/)
    assert.match(html, /<button[^>]*type="button"/)
    assert.match(html, /<button[^>]*aria-haspopup="dialog"/)
    assert.match(html, /<button[^>]*aria-controls="terms"/)
    assert.doesNotMatch(html, /aria-expanded/)
    assert.match(html, /<div[^>]*id="terms"[^>]*popover="auto"|<div[^>]*popover="auto"[^>]*id="terms"/)
    assert.match(html, /aria-labelledby="terms-title"/)
    assert.match(html, /<h2[^>]*id="terms-title"/)

    let mount = await mountMixins<HTMLButtonElement>(t, <button mix={popover.trigger()}>Terms</button>, {
      within: terms(),
      server: true,
    })
    await settle()
    let content = document.getElementById('terms')!
    assert.equal(mount.element.hasAttribute('popovertarget'), false)
    assert.equal(mount.element.getAttribute('aria-expanded'), 'false')
    assert.equal(content.getAttribute('popover'), 'manual')
    assert.equal(content.getAttribute('aria-labelledby'), 'terms-title')

    press(mount.element)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(mount.element.getAttribute('aria-expanded'), 'true')
  })

  it('gives a trigger that is no button neither popovertarget nor a type, and still opens on a press once it runs', async (t) => {
    let element = (
      <span role="button" tabIndex={0} mix={popover.trigger()}>
        Terms
      </span>
    )
    let html = await serverHtml(element, terms())
    assert.doesNotMatch(html, /popovertarget/)
    assert.doesNotMatch(html, /<span[^>]*type=/)

    let mount = await mountMixins(t, element, { within: terms() })
    await settle()
    press(mount.element)
    await settle()
    assert.equal(isOpen(document.getElementById('terms')!), true)
  })

  it('keeps it closed when a listener cancels the open-change event, and lets the next press through', async (t) => {
    let cancel = true
    let reasons: Array<[boolean, PopoverOpenChangeReason]> = []
    let within = (element: RemixNode) => (
      <div
        mix={onPopoverOpenChange((event) => {
          reasons.push([event.open, event.reason])
          if (cancel) event.preventDefault()
        })}
      >
        {terms()(element)}
      </div>
    )
    let mount = await mountMixins<HTMLButtonElement>(t, <button mix={popover.trigger()}>Terms</button>, { within })
    await settle()
    let content = document.getElementById('terms')!

    press(mount.element)
    await settle()
    assert.equal(isOpen(content), false)

    cancel = false
    press(mount.element)
    await settle()
    assert.equal(isOpen(content), true)
    assert.deepEqual(reasons, [
      [true, 'trigger-press'],
      [true, 'trigger-press'],
    ])
  })

  it('closes from a plain close button, natively before it runs and with focus back once it runs', async (t) => {
    let close = <button mix={popover.close()}>Done</button>
    let within = (element: RemixNode) => (
      <popover.Context id="terms" defaultOpen>
        <button mix={popover.trigger()}>Terms</button>
        <div mix={popover.content()}>{element}</div>
      </popover.Context>
    )
    let html = await serverHtml(close, within)
    assert.match(
      html,
      /<button[^>]*popovertargetaction="hide"[^>]*>Done|popovertarget="terms"[^>]*popovertargetaction="hide"/,
    )
    assert.match(html, /<button[^>]*data-slot="popover-close"/)

    let mount = await mountMixins<HTMLButtonElement>(t, close, { within })
    await settle()
    let content = document.getElementById('terms')!
    assert.equal(isOpen(content), true)
    assert.equal(mount.element.hasAttribute('popovertarget'), false)

    press(mount.element)
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement?.textContent, 'Terms')
  })

  it('takes the title and description off the content as they leave it', async (t) => {
    let mount = await mountMixins(t, <p mix={popover.description()}>Due in 30 days.</p>, { within: terms(true) })
    await settle()
    let content = document.getElementById('terms')!
    assert.equal(mount.element.id, 'terms-description')
    assert.equal(content.getAttribute('aria-describedby'), 'terms-description')

    await mount.unmount()
    await settle()
    assert.equal(content.hasAttribute('aria-describedby'), false)
    assert.equal(content.getAttribute('aria-labelledby'), 'terms-title')
  })

  it("opens and closes natively by the content's own id before any script runs, inline and inside popover.Portal", async (t) => {
    let trigger = <button mix={popover.trigger()}>Payment terms</button>
    let inline = (
      <div id="payment-terms" mix={popover.content()}>
        <button mix={popover.close()}>Done</button>
      </div>
    )
    for (let content of [inline, <popover.Portal>{inline}</popover.Portal>]) {
      let page = document.createElement('div')
      page.innerHTML = await serverHtml(trigger, (element) => (
        <popover.Context>
          {element}
          {content}
        </popover.Context>
      ))
      document.body.append(page)
      t.after(() => page.remove())
      let panel = page.querySelector<HTMLElement>('#payment-terms')!

      page.querySelector<HTMLButtonElement>('[aria-haspopup="dialog"]')!.click()
      assert.equal(isOpen(panel), true)
      page.querySelector<HTMLButtonElement>('[data-slot="popover-close"]')!.click()
      assert.equal(isOpen(panel), false)
      page.remove()
    }
  })

  it("keeps the title's and description's own ids once it runs, so the dialog's references still name it", async (t) => {
    let element = (
      <div aria-labelledby="terms-heading" aria-describedby="terms-note" mix={popover.content()}>
        <h2 id="terms-heading" mix={popover.title()}>
          Payment terms
        </h2>
        <p id="terms-note" mix={popover.description()}>
          Invoices are due 30 days after they are sent.
        </p>
      </div>
    )
    for (let own of [true, false]) {
      let content = own ? element : <div mix={popover.content()}>{element.props.children}</div>
      let mount = await mountMixins(t, content, {
        within: (node) => (
          <popover.Context>
            <button mix={popover.trigger()}>Payment terms</button>
            <popover.Portal>{node}</popover.Portal>
          </popover.Context>
        ),
        server: true,
      })
      await settle()
      let dialog = mount.element
      let title = document.getElementById(dialog.getAttribute('aria-labelledby') ?? '')
      let description = document.getElementById(dialog.getAttribute('aria-describedby') ?? '')

      assert.equal(dialog.getAttribute('aria-labelledby'), 'terms-heading')
      assert.equal(dialog.getAttribute('aria-describedby'), 'terms-note')
      assert.equal(title?.textContent, 'Payment terms')
      assert.equal(description?.textContent, 'Invoices are due 30 days after they are sent.')
      await mount.unmount()
    }
  })

  it('lets a label of your own on the content take the place of the title', async (t) => {
    let mount = await mountMixins(t, <div aria-label="Invoice filters" mix={popover.content()} />, {
      within: (element) => (
        <popover.Context>
          <button mix={popover.trigger()}>Filters</button>
          {element}
        </popover.Context>
      ),
      server: true,
    })
    await settle()
    assert.equal(mount.element.getAttribute('aria-label'), 'Invoice filters')
    assert.equal(mount.element.hasAttribute('aria-labelledby'), false)
    assert.equal(mount.element.getAttribute('role'), 'dialog')
  })
})
