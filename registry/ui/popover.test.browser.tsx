import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { hoverCard } from './hover-card.tsx'
import { tooltip } from './tooltip.tsx'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverOpenChangeEvent,
  PopoverTitle,
  PopoverTrigger,
  popoverOpenChangeType,
} from './popover.tsx'
import type { PopoverContentProps, PopoverOpenChangeReason } from './popover.tsx'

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

function escape(target: Element = document.activeElement ?? document.body) {
  target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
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

function Dimensions(handle: Handle<Partial<PopoverContentProps> & { trigger?: string }>) {
  return () => {
    let { trigger = 'Dimensions', ...content } = handle.props
    return (
      <Popover>
        <PopoverTrigger mix={at(200, 200)}>{trigger}</PopoverTrigger>
        <PopoverContent {...content}>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the dimensions for the layer.</PopoverDescription>
          <input aria-label="Width" defaultValue="100%" />
          <PopoverClose>Done</PopoverClose>
        </PopoverContent>
      </Popover>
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
        <Popover>
          <PopoverTrigger mix={at(100, 100)}>Filters</PopoverTrigger>
          <PopoverContent>
            <p>Status</p>
            <Popover>
              <PopoverTrigger>Customer</PopoverTrigger>
              <PopoverContent side="right">
                <input aria-label="Customer name" />
              </PopoverContent>
            </Popover>
          </PopoverContent>
        </Popover>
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
      <Popover>
        <PopoverTrigger>Filters</PopoverTrigger>
        <PopoverContent>
          <tooltip.Context>
            <button type="button" mix={tooltip.trigger()}>
              Status
            </button>
            <tooltip.Portal>
              <div mix={tooltip.content()}>Paid, open or overdue</div>
            </tooltip.Portal>
          </tooltip.Context>
        </PopoverContent>
      </Popover>,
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
      <Popover>
        <PopoverTrigger>Filters</PopoverTrigger>
        <PopoverContent>
          <tooltip.Context>
            <button type="button" mix={tooltip.trigger()}>
              Status
            </button>
            <tooltip.Portal>
              <div mix={tooltip.content()}>Paid, open or overdue</div>
            </tooltip.Portal>
          </tooltip.Context>
        </PopoverContent>
      </Popover>,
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
      <Popover>
        <PopoverTrigger>Customer</PopoverTrigger>
        <PopoverContent>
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
        </PopoverContent>
      </Popover>,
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
        <Popover modal>
          <PopoverTrigger>Filters</PopoverTrigger>
          <PopoverContent>
            <button type="button">Apply</button>
          </PopoverContent>
        </Popover>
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

  it('asks before each change with a cancelable event, and follows its open prop', async (t) => {
    let reasons: Array<[boolean, PopoverOpenChangeReason]> = []
    let open = false
    let keepOpen = false

    function Controlled(handle: Handle) {
      return () => (
        <Popover open={open}>
          <PopoverTrigger>Filters</PopoverTrigger>
          <PopoverContent
            mix={on(popoverOpenChangeType, (event) => {
              assert.ok(event instanceof PopoverOpenChangeEvent)
              reasons.push([event.open, event.reason])
              if (keepOpen && !event.open) return event.preventDefault()
              open = event.open
              void handle.update()
            })}
          >
            <PopoverClose>Done</PopoverClose>
          </PopoverContent>
        </Popover>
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

  it('places on the side and alignment asked, flips at the edge, and mirrors start in right-to-left text', async (t) => {
    let cases = [
      { dir: 'ltr', top: 200, props: { side: 'right', sideOffset: 8 }, side: 'right' },
      { dir: 'ltr', top: innerHeight - 40, props: {}, side: 'top' },
      { dir: 'rtl', top: 200, props: { align: 'start' }, side: 'bottom' },
    ] as const
    for (let { dir, top, props, side } of cases) {
      let { container, cleanup } = render(
        <div dir={dir}>
          <Popover defaultOpen>
            <PopoverTrigger mix={css({ position: 'fixed', left: '300px', top: `${top}px`, width: '100px' })}>
              Filters
            </PopoverTrigger>
            <PopoverContent {...props} mix={css({ width: '160px', height: '80px', padding: 0 })}>
              Filters
            </PopoverContent>
          </Popover>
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
          <Popover defaultOpen>
            <PopoverTrigger>Filters</PopoverTrigger>
            <PopoverContent>Filters</PopoverContent>
          </Popover>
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
            <Popover defaultOpen>
              <PopoverTrigger>Filters</PopoverTrigger>
              <PopoverContent align="start">Filters</PopoverContent>
            </Popover>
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
        <Popover defaultOpen>
          <PopoverTrigger>Filters</PopoverTrigger>
          <PopoverContent>
            <button type="button">Apply</button>
          </PopoverContent>
        </Popover>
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
          <Popover>
            {shown ? <PopoverTrigger>Filters</PopoverTrigger> : null}
            <PopoverContent mix={on(popoverOpenChangeType, (event) => void reasons.push(event.reason))}>
              <button type="button">Apply</button>
            </PopoverContent>
          </Popover>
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

  it('follows the ids of content and a title inside other components, also as they change', async (t) => {
    let suffix = 'first'
    let rename: () => Promise<AbortSignal>

    function Heading() {
      return () => <PopoverTitle id={`${suffix}-title`}>Filters</PopoverTitle>
    }

    function Wrapped(handle: Handle) {
      rename = () => {
        suffix = 'second'
        return handle.update()
      }
      return () => (
        <PopoverContent id={`${suffix}-popover`}>
          <Heading />
        </PopoverContent>
      )
    }

    let { container } = mount(
      t,
      <Popover>
        <PopoverTrigger>Filters</PopoverTrigger>
        <Wrapped />
      </Popover>,
    )
    await settle()
    let { trigger, content } = parts(container)
    assert.equal(trigger.getAttribute('aria-controls'), 'first-popover')
    assert.equal(content.getAttribute('aria-labelledby'), 'first-title')

    await rename!()
    await settle()
    assert.equal(content.id, 'second-popover')
    assert.equal(trigger.getAttribute('aria-controls'), 'second-popover')
    assert.equal(content.getAttribute('aria-labelledby'), 'second-title')
  })

  it('names the dialog from a title inside another component without an id of its own', async (t) => {
    function Heading() {
      return () => <PopoverTitle>Filters</PopoverTitle>
    }

    let { container } = mount(
      t,
      <Popover>
        <PopoverTrigger>Filters</PopoverTrigger>
        <PopoverContent>
          <Heading />
        </PopoverContent>
      </Popover>,
    )
    await settle()
    let { content } = parts(container)
    let title = document.querySelector('[data-slot="popover-title"]')!

    assert.ok(title.id)
    assert.equal(content.getAttribute('aria-labelledby'), title.id)
  })

  it('renders its content through a portal into the body, the popover around a nested one, or the modal dialog around its trigger', async (t) => {
    let { container, cleanup } = render(
      <div>
        <Popover>
          <PopoverTrigger>Filters</PopoverTrigger>
          <PopoverContent>
            <Popover>
              <PopoverTrigger>Customer</PopoverTrigger>
              <PopoverContent>
                <input aria-label="Customer name" />
              </PopoverContent>
            </Popover>
          </PopoverContent>
        </Popover>
        <dialog>
          <button type="button">Close</button>
          <Popover>
            <PopoverTrigger>Terms</PopoverTrigger>
            <PopoverContent>
              <input aria-label="Days" />
            </PopoverContent>
          </Popover>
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
        <Popover>
          <PopoverTrigger mix={at(400, 200)}>Second</PopoverTrigger>
          <PopoverContent>Second</PopoverContent>
        </Popover>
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
    let { openOnHover = true, modal, autofocus, ...trigger } = handle.props
    return (
      <Popover modal={modal}>
        <PopoverTrigger openOnHover={openOnHover} {...trigger} mix={at(200, 200)}>
          Dimensions
        </PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Dimensions</PopoverTitle>
          <input aria-label="Width" defaultValue="100%" />
          <button type="button" autofocus={autofocus}>
            Apply
          </button>
        </PopoverContent>
      </Popover>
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
    content.addEventListener(popoverOpenChangeType, (event) => reasons.push([event.open, event.reason]))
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
        <Popover>
          <PopoverTrigger openOnHover delay={0} mix={at(400, 200)}>
            Hoverable
          </PopoverTrigger>
          <PopoverContent>
            <input aria-label="Name" />
          </PopoverContent>
        </Popover>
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
    content.addEventListener(popoverOpenChangeType, (event) => reasons.push([event.open, event.reason]))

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
    content.addEventListener(popoverOpenChangeType, (event) => reasons.push([event.open, event.reason]))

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
        <Popover>
          <PopoverTrigger openOnHover delay={0} aria-disabled="true" mix={at(400, 200)}>
            Soon
          </PopoverTrigger>
          <PopoverContent>Soon</PopoverContent>
        </Popover>
        <Popover>
          <PopoverTrigger openOnHover delay={0} mix={at(600, 200)}>
            Focused
          </PopoverTrigger>
          <PopoverContent>Focused</PopoverContent>
        </Popover>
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
        <Popover open={open}>
          <PopoverTrigger openOnHover delay={0}>
            Filters
          </PopoverTrigger>
          <PopoverContent
            mix={on(popoverOpenChangeType, (event) => {
              reasons.push([event.open, event.reason])
              if (refuse) return event.preventDefault()
              open = event.open
              void handle.update()
            })}
          >
            Status
          </PopoverContent>
        </Popover>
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
          <Popover>
            <PopoverTrigger openOnHover={openOnHover} delay={40}>
              Filters
            </PopoverTrigger>
            <PopoverContent mix={on(popoverOpenChangeType, (event) => void reasons.push(event.reason))}>
              Status
            </PopoverContent>
          </Popover>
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
    content.addEventListener(popoverOpenChangeType, (event) => reasons.push([event.open, event.reason]))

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
          <Popover open={open} modal>
            <PopoverTrigger openOnHover delay={0} mix={at(200, 200)}>
              Filters
            </PopoverTrigger>
            <PopoverContent
              mix={on(popoverOpenChangeType, (event) => {
                reasons.push([event.open, event.reason])
                // The owner opens it, and keeps it open.
                if (!event.open) return
                open = true
                void handle.update()
              })}
            >
              <input aria-label="Filter" />
            </PopoverContent>
          </Popover>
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
    let before = content.getBoundingClientRect()

    escape()
    await settle()
    assert.equal(isOpen(content), true, 'still shown while it fades')
    assert.ok(content.hasAttribute('data-closed'))
    assert.ok(content.hasAttribute('inert'), 'out of reach while it fades')
    assert.ok(opacityOf(content) < 1, 'fading out')
    assert.equal(document.activeElement, trigger, 'focus came back at the close')
    let during = content.getBoundingClientRect()
    assert.deepEqual([during.left, during.top], [before.left, before.top], 'it fades where it was')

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
