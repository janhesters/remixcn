import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { createPopup, definePopupOpenChange, popupSurface, popupTrigger } from '#remixcn/lib/popup.tsx'
import type { Popup, PopupOpenChangeReason } from '#remixcn/lib/popup.tsx'

import { mountMixins, serverHtml } from '../../test/mixin-mount.tsx'

import { onTooltipOpenChange, tooltip, TooltipOpenChangeEvent } from './tooltip.tsx'
import type { TooltipTrackCursorAxis } from './tooltip.tsx'
import { getOpenLayers } from '#remixcn/lib/layer.ts'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

function wait(ms = 30) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Waits for timers, the render they cause, and the positioning frame after it. */
async function settle(ms = 30) {
  await wait(ms)
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
}

function pointer(type: string, target: Element, pointerType = 'mouse', at?: { x: number; y: number }) {
  let rect = target.getBoundingClientRect()
  target.dispatchEvent(
    new PointerEvent(type, {
      bubbles: type !== 'pointerenter' && type !== 'pointerleave',
      cancelable: true,
      composed: true,
      pointerId: pointerType === 'touch' ? 2 : 1,
      isPrimary: true,
      pointerType,
      clientX: at?.x ?? rect.left + rect.width / 2,
      clientY: at?.y ?? rect.top + rect.height / 2,
    }),
  )
}

const hover = (target: Element) => pointer('pointerenter', target)
const unhover = (target: Element, at = { x: 1, y: 1 }) => pointer('pointerleave', target, 'mouse', at)

function escape(target: Element) {
  target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
}

function parts(container: HTMLElement, index = 0) {
  let trigger = container.querySelectorAll<HTMLElement>('[data-slot="tooltip-trigger"]')[index]
  let content = document.querySelectorAll<HTMLElement>('[data-slot="tooltip-content"]')[index]
  assert.ok(trigger && content, 'no tooltip')
  return { trigger, content }
}

// The arrow is the content's ::before, placed by its center.
function arrowCenterX(content: HTMLElement) {
  return content.getBoundingClientRect().left + parseFloat(getComputedStyle(content, '::before').left)
}

function isOpen(content: HTMLElement) {
  return content.matches(':popover-open')
}

const fixed = (left: number, top: number) =>
  css({ position: 'fixed', left: `${left}px`, top: `${top}px`, width: '100px', height: '30px', margin: 0 })

describe('Tooltip in the browser', () => {
  it('opens on hover above its trigger in the top layer, and closes as the pointer leaves', async (t) => {
    let { container } = mount(
      t,
      <tooltip.Context>
        <button type="button" mix={[fixed(200, 200), tooltip.trigger()]}>
          Archive
        </button>
        <tooltip.Portal>
          <div mix={tooltip.content()}>Moves the invoice to the archive</div>
        </tooltip.Portal>
      </tooltip.Context>,
    )
    await settle()
    let { trigger, content } = parts(container)
    assert.equal(isOpen(content), false)

    hover(trigger)
    await settle()
    assert.equal(isOpen(content), true)
    assert.ok(content.hasAttribute('data-open'))
    assert.ok(trigger.hasAttribute('data-popup-open'))
    assert.equal(content.dataset.side, 'top')
    assert.equal(Math.round(content.getBoundingClientRect().bottom), 196)

    unhover(trigger)
    await settle()
    assert.equal(isOpen(content), false)
    assert.ok(content.hasAttribute('data-closed'))
    assert.ok(!trigger.hasAttribute('data-popup-open'))
  })

  it('opens at once on keyboard focus despite a delay, and Escape closes it with focus kept', async (t) => {
    let { container } = mount(
      t,
      <tooltip.Context>
        <button type="button" mix={tooltip.trigger({ delay: 1000 })}>
          Archive
        </button>
        <tooltip.Portal>
          <div mix={tooltip.content()}>Moves the invoice to the archive</div>
        </tooltip.Portal>
      </tooltip.Context>,
    )
    await settle()
    let { trigger, content } = parts(container)

    trigger.focus()
    await settle()
    assert.equal(isOpen(content), true)

    escape(trigger)
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)

    // Still focused, so only coming back opens it again.
    await settle(50)
    assert.equal(isOpen(content), false)
    trigger.blur()
    trigger.focus()
    await settle()
    assert.equal(isOpen(content), true)
  })

  it('stays closed after Escape while the pointer and focus rest on it, until each leaves and comes back', async (t) => {
    let { container } = mount(
      t,
      <tooltip.GroupContext>
        <tooltip.Context>
          <button type="button" mix={[fixed(200, 200), tooltip.trigger()]}>
            Archive
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>Moves the invoice to the archive</div>
          </tooltip.Portal>
        </tooltip.Context>
      </tooltip.GroupContext>,
    )
    await settle()
    let { trigger, content } = parts(container)

    trigger.focus()
    hover(trigger)
    await settle()
    assert.equal(isOpen(content), true)
    // The pointer crosses onto the tooltip and rests there.
    let onContent = content.getBoundingClientRect()
    unhover(trigger, { x: onContent.left + 5, y: onContent.top + 5 })
    hover(content)
    await settle()

    escape(trigger)
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(document.activeElement, trigger)
    // The hidden tooltip lets the pointer go, and focus is still where it was: neither opens it again.
    unhover(content, { x: 1, y: 1 })
    await settle(50)
    assert.equal(isOpen(content), false)

    hover(trigger)
    await settle()
    assert.equal(isOpen(content), true, 'the pointer coming back opens it')
    unhover(trigger)
    await settle()
    assert.equal(isOpen(content), false, 'focus, still on the trigger since Escape, keeps it open no more')

    trigger.blur()
    trigger.focus()
    await settle()
    assert.equal(isOpen(content), true, 'focus coming back opens it')
  })

  it('stays closed after Escape when it covered its trigger and the still pointer enters the trigger', async (t) => {
    let { container } = mount(
      t,
      <tooltip.GroupContext>
        <tooltip.Context>
          <button type="button" mix={[fixed(200, 200), tooltip.trigger()]}>
            Archive
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content({ sideOffset: -35 })}>Moves the invoice to the archive</div>
          </tooltip.Portal>
        </tooltip.Context>
      </tooltip.GroupContext>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let still = { x: 250, y: 215 }

    trigger.focus()
    await settle()
    assert.equal(isOpen(content), true)
    pointer('pointerenter', content, 'mouse', still)
    await settle()

    escape(trigger)
    // The tooltip goes from under the still pointer, which the browser now places on the trigger.
    pointer('pointerleave', content, 'mouse', still)
    pointer('pointerenter', trigger, 'mouse', still)
    await settle(50)
    assert.equal(isOpen(content), false)
    pointer('pointermove', trigger, 'mouse', { x: still.x + 2, y: still.y })
    await settle(50)
    assert.equal(isOpen(content), false, 'moving on the trigger is the same hover')

    unhover(trigger)
    hover(trigger)
    await settle()
    assert.equal(isOpen(content), true, 'a new hover opens it')
  })

  it('keeps counting the hover when its owner declines Escape, so leaving still closes it', async (t) => {
    let reasons: Array<[boolean, PopupOpenChangeReason]> = []
    let open = false

    function Controlled(handle: Handle) {
      return () => (
        <tooltip.Context open={open}>
          <button type="button" mix={[fixed(200, 200), tooltip.trigger()]}>
            Archive
          </button>
          <tooltip.Portal>
            <div
              mix={[
                tooltip.content(),
                onTooltipOpenChange((event) => {
                  reasons.push([event.open, event.reason])
                  if (event.reason === 'escape-key') return event.preventDefault()
                  open = event.open
                  void handle.update()
                }),
              ]}
            >
              Moves the invoice to the archive
            </div>
          </tooltip.Portal>
        </tooltip.Context>
      )
    }

    let { container } = mount(t, <Controlled />)
    await settle()
    let { trigger, content } = parts(container)

    hover(trigger)
    await settle()
    escape(trigger)
    await settle()
    assert.equal(isOpen(content), true)

    unhover(trigger)
    await settle()
    assert.equal(isOpen(content), false)
    assert.deepEqual(reasons, [
      [true, 'trigger-hover'],
      [false, 'escape-key'],
      [false, 'trigger-hover'],
    ])
  })

  it('waits for the delay on hover and opens nothing if the pointer leaves first', async (t) => {
    // Its own provider, so no tooltip that just closed in another test opens it at once.
    let { container } = mount(
      t,
      <tooltip.GroupContext>
        <tooltip.Context>
          <button type="button" mix={tooltip.trigger({ delay: 80 })}>
            Archive
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>Moves the invoice to the archive</div>
          </tooltip.Portal>
        </tooltip.Context>
      </tooltip.GroupContext>,
    )
    await settle()
    let { trigger, content } = parts(container)

    hover(trigger)
    await wait(20)
    unhover(trigger)
    await settle(100)
    assert.equal(isOpen(content), false)

    // A timer shorter than the delay fires first: frames, which settle() waits for, may lag far behind.
    hover(trigger)
    await wait(20)
    assert.equal(isOpen(content), false)
    await settle(100)
    assert.equal(isOpen(content), true)
  })

  it('stays open while the pointer crosses to it, unless it is not hoverable', async (t) => {
    for (let hoverable of [true, false]) {
      let { container, cleanup } = render(
        <tooltip.Context disableHoverablePopup={!hoverable}>
          <button type="button" mix={[fixed(200, 200), tooltip.trigger()]}>
            Archive
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>Moves the invoice to the archive</div>
          </tooltip.Portal>
        </tooltip.Context>,
      )
      t.after(cleanup)
      await settle()
      let { trigger, content } = parts(container)

      hover(trigger)
      await settle()
      let gap = { x: 250, y: 198 }
      unhover(trigger, gap)
      pointer('pointermove', document.body, 'mouse', gap)
      hover(content)
      await settle()
      assert.equal(isOpen(content), hoverable, hoverable ? 'closed on the way' : 'stayed open')
      cleanup()
    }
  })

  it('closes on a click on the trigger and on a press elsewhere', async (t) => {
    let { container } = mount(
      t,
      <div>
        <tooltip.Context>
          <button type="button" mix={tooltip.trigger()}>
            Archive
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>Moves the invoice to the archive</div>
          </tooltip.Portal>
        </tooltip.Context>
        <p>Elsewhere</p>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)

    hover(trigger)
    await settle()
    trigger.click()
    await settle()
    assert.equal(isOpen(content), false)

    unhover(trigger)
    hover(trigger)
    await settle()
    assert.equal(isOpen(content), true)
    let elsewhere = container.querySelector('p')!
    pointer('pointerdown', elsewhere)
    pointer('pointerup', elsewhere)
    elsewhere.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }))
    await settle()
    assert.equal(isOpen(content), false)
  })

  it('asks before each change with a cancelable event on the content, and follows its open prop', async (t) => {
    let reasons: Array<[boolean, PopupOpenChangeReason]> = []
    let open = false

    function Controlled(handle: Handle) {
      return () => (
        <tooltip.Context open={open}>
          <button type="button" mix={tooltip.trigger()}>
            Archive
          </button>
          <tooltip.Portal>
            <div
              mix={[
                tooltip.content(),
                onTooltipOpenChange((event) => {
                  assert.ok(event instanceof TooltipOpenChangeEvent)
                  reasons.push([event.open, event.reason])
                  open = event.open
                  void handle.update()
                }),
              ]}
            >
              Moves the invoice to the archive
            </div>
          </tooltip.Portal>
        </tooltip.Context>
      )
    }

    let { container } = mount(t, <Controlled />)
    await settle()
    let { trigger, content } = parts(container)

    trigger.focus()
    await settle()
    assert.equal(isOpen(content), true)
    escape(trigger)
    await settle()
    assert.equal(isOpen(content), false)
    assert.deepEqual(reasons, [
      [true, 'trigger-focus'],
      [false, 'escape-key'],
    ])
  })

  it('stays as it is when the change is canceled', async (t) => {
    let { container } = mount(
      t,
      <tooltip.Context>
        <button type="button" mix={tooltip.trigger()}>
          Archive
        </button>
        <tooltip.Portal>
          <div mix={[tooltip.content(), onTooltipOpenChange((event) => event.preventDefault())]}>Archive</div>
        </tooltip.Portal>
      </tooltip.Context>,
    )
    await settle()
    let { trigger, content } = parts(container)

    hover(trigger)
    await settle()
    assert.equal(isOpen(content), false)
  })

  it('opens by default once it runs, and closes when disabled', async (t) => {
    let disabled = false
    let setDisabled: (value: boolean) => Promise<AbortSignal>

    function Toggle(handle: Handle) {
      setDisabled = (value) => {
        disabled = value
        return handle.update()
      }
      return () => (
        <tooltip.Context defaultOpen disabled={disabled}>
          <button type="button" mix={tooltip.trigger()}>
            Archive
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>Archive</div>
          </tooltip.Portal>
        </tooltip.Context>
      )
    }

    let { container } = mount(t, <Toggle />)
    await settle()
    let { trigger, content } = parts(container)
    assert.equal(isOpen(content), true)

    await setDisabled!(true)
    await settle()
    assert.equal(isOpen(content), false)
    assert.ok(trigger.hasAttribute('data-trigger-disabled'))
    hover(trigger)
    trigger.focus()
    await settle()
    assert.equal(isOpen(content), false)
  })

  it('opens the next tooltip of a provider at once and closes the one before', async (t) => {
    let { container } = mount(
      t,
      <tooltip.GroupContext delay={150}>
        <tooltip.Context>
          <button type="button" mix={tooltip.trigger()}>
            Archive
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>Archive</div>
          </tooltip.Portal>
        </tooltip.Context>
        <tooltip.Context>
          <button type="button" mix={tooltip.trigger()}>
            Delete
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>Delete</div>
          </tooltip.Portal>
        </tooltip.Context>
      </tooltip.GroupContext>,
    )
    await settle()
    let first = parts(container, 0)
    let second = parts(container, 1)

    hover(first.trigger)
    await wait(60)
    assert.equal(isOpen(first.content), false)
    await settle(150)
    assert.equal(isOpen(first.content), true)

    // Straight from one trigger to the next: no delay.
    unhover(first.trigger)
    hover(second.trigger)
    await settle()
    assert.equal(isOpen(first.content), false)
    assert.equal(isOpen(second.content), true)

    // One open by focus closes when another opens by hover.
    unhover(second.trigger)
    await settle()
    first.trigger.focus()
    await settle()
    hover(second.trigger)
    await settle()
    assert.equal(isOpen(second.content), true)
    assert.equal(isOpen(first.content), false)
  })

  it('gives tooltips outside a provider no delay, and each instance its own state', async (t) => {
    let { container } = mount(
      t,
      <div>
        <tooltip.Context>
          <button type="button" mix={tooltip.trigger()}>
            Archive
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>Archive</div>
          </tooltip.Portal>
        </tooltip.Context>
        <tooltip.Context defaultOpen>
          <button type="button" mix={tooltip.trigger()}>
            Delete
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>Delete</div>
          </tooltip.Portal>
        </tooltip.Context>
      </div>,
    )
    await settle()
    let first = parts(container, 0)
    let second = parts(container, 1)
    assert.equal(isOpen(second.content), true)
    assert.equal(isOpen(first.content), false)

    hover(first.trigger)
    await settle(0)
    assert.equal(isOpen(first.content), true)
  })

  it('never opens after it unmounts with a delay running', async (t) => {
    let errors: unknown[] = []
    let onError = (event: ErrorEvent) => errors.push(event.error)
    window.addEventListener('error', onError)
    t.after(() => window.removeEventListener('error', onError))
    let { container, cleanup } = render(
      <tooltip.Context>
        <button type="button" mix={tooltip.trigger({ delay: 40 })}>
          Archive
        </button>
        <tooltip.Portal>
          <div mix={tooltip.content()}>Archive</div>
        </tooltip.Portal>
      </tooltip.Context>,
    )
    await settle()

    hover(parts(container).trigger)
    cleanup()
    await settle(80)
    assert.deepEqual(errors, [])
    assert.equal(document.querySelector(':popover-open'), null)
  })

  it('closes when its trigger is removed', async (t) => {
    let shown = true
    let remove: () => Promise<AbortSignal>
    let reasons: PopupOpenChangeReason[] = []

    function Removable(handle: Handle) {
      remove = () => {
        shown = false
        return handle.update()
      }
      return () => (
        <tooltip.Context defaultOpen>
          {shown ? (
            <button type="button" mix={tooltip.trigger()}>
              Archive
            </button>
          ) : null}
          <tooltip.Portal>
            <div mix={[tooltip.content(), onTooltipOpenChange((event) => void reasons.push(event.reason))]}>
              Archive
            </div>
          </tooltip.Portal>
        </tooltip.Context>
      )
    }

    mount(t, <Removable />)
    await settle()
    let content = document.querySelector<HTMLElement>('[data-slot="tooltip-content"]')!
    assert.equal(isOpen(content), true)

    await remove!()
    await settle()
    assert.equal(isOpen(content), false)
    assert.deepEqual(reasons, ['trigger-removed'])
  })

  it('points its arrow at the trigger when it shifts away from the edge', async (t) => {
    let { container } = mount(
      t,
      <tooltip.Context defaultOpen>
        <button
          type="button"
          mix={[
            css({ position: 'fixed', left: '10px', top: '200px', width: '24px', height: '24px' }),
            tooltip.trigger(),
          ]}
        >
          A
        </button>
        <tooltip.Portal>
          <div mix={tooltip.content()}>Archive the invoice and every reminder sent for it</div>
        </tooltip.Portal>
      </tooltip.Context>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let arrow = getComputedStyle(content, '::before')
    let triggerBox = trigger.getBoundingClientRect()
    let contentBox = content.getBoundingClientRect()
    let arrowX = contentBox.left + parseFloat(arrow.left)
    let arrowY = contentBox.top + parseFloat(arrow.top)

    assert.equal(content.dataset.side, 'top')
    assert.equal(arrow.display, 'block')
    assert.ok(contentBox.left >= 5)
    assert.ok(
      Math.abs(arrowX - (triggerBox.left + triggerBox.width / 2)) <= 1,
      `arrow at ${arrowX}, trigger center at ${triggerBox.left + triggerBox.width / 2}`,
    )
    assert.ok(Math.abs(arrowY - (contentBox.bottom - 2)) <= 1)
  })

  it('tightens its end padding around a keyboard key, as shadcn does', async (t) => {
    let spacing = css({ '--spacing': '4px' })
    let { container } = mount(
      t,
      // The content renders through a portal, outside this wrapper, so it sets the token itself.
      <div>
        <tooltip.Context defaultOpen>
          <button type="button" mix={tooltip.trigger()}>
            Save
          </button>
          <tooltip.Portal>
            <div mix={[tooltip.content(), spacing]}>Save changes</div>
          </tooltip.Portal>
        </tooltip.Context>
        <tooltip.Context defaultOpen>
          <button type="button" mix={tooltip.trigger()}>
            Save draft
          </button>
          <tooltip.Portal>
            <div mix={[tooltip.content(), spacing]}>
              Save changes <kbd data-slot="kbd">S</kbd>
            </div>
          </tooltip.Portal>
        </tooltip.Context>
      </div>,
    )
    await settle()
    let [plain, withKey] = [0, 1].map((index) => getComputedStyle(parts(container, index).content))

    assert.equal(plain.paddingInlineEnd, '12px')
    assert.equal(withKey.paddingInlineEnd, '6px')
    assert.equal(withKey.paddingInlineStart, '12px')
  })

  it('places inline sides by the text direction', async (t) => {
    let { container } = mount(
      t,
      <div dir="rtl">
        <tooltip.Context defaultOpen>
          <button type="button" mix={[fixed(300, 200), tooltip.trigger()]}>
            أرشفة
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content({ side: 'inline-start' })}>أرشفة الفاتورة</div>
          </tooltip.Portal>
        </tooltip.Context>
      </div>,
    )
    await settle()
    let { trigger, content } = parts(container)

    assert.equal(content.dataset.side, 'right')
    assert.equal(
      Math.round(content.getBoundingClientRect().left),
      Math.round(trigger.getBoundingClientRect().right) + 4,
    )
  })

  it('shows in full inside a box that clips its overflow', async (t) => {
    let { container } = mount(
      t,
      <div
        mix={css({
          position: 'fixed',
          left: '200px',
          top: '200px',
          width: '120px',
          height: '40px',
          overflow: 'hidden',
        })}
      >
        <tooltip.Context defaultOpen>
          <button type="button" mix={tooltip.trigger()}>
            Archive
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>Moves the invoice to the archive</div>
          </tooltip.Portal>
        </tooltip.Context>
      </div>,
    )
    await settle()
    let { content } = parts(container)
    let box = content.getBoundingClientRect()

    assert.ok(box.bottom <= 200, 'not above the clipping box')
    let hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)
    assert.ok(content.contains(hit), 'covered or clipped')
  })

  it('opens nothing on touch, so the first tap on a link follows it', async (t) => {
    let followed = 0
    let { container } = mount(
      t,
      <tooltip.Context>
        <a
          href="#terms"
          mix={[
            tooltip.trigger(),
            on('click', (event) => {
              event.preventDefault()
              followed++
            }),
          ]}
        >
          Payment terms
        </a>
        <tooltip.Portal>
          <div mix={tooltip.content()}>Net 30</div>
        </tooltip.Portal>
      </tooltip.Context>,
    )
    await settle()
    let link = container.querySelector('a')!
    let { content } = parts(container)

    pointer('pointerenter', link, 'touch')
    pointer('pointerdown', link, 'touch')
    pointer('pointerup', link, 'touch')
    link.click()
    pointer('pointerleave', link, 'touch')
    await settle()

    assert.equal(followed, 1)
    assert.equal(isOpen(content), false)
    assert.equal(link.getAttribute('aria-describedby'), content.id)
  })
})

describe('Tooltip following the pointer', () => {
  // A large trigger, so the pointer can move on both axes inside it.
  const big = css({ position: 'fixed', left: '200px', top: '200px', width: '240px', height: '120px', margin: 0 })
  const start = { x: 240, y: 230 }
  const end = { x: 340, y: 290 }

  const move = (target: Element, at: { x: number; y: number }) => pointer('pointermove', target, 'mouse', at)

  function placement(content: HTMLElement) {
    let box = content.getBoundingClientRect()
    return { centerX: Math.round(box.left + box.width / 2), bottom: Math.round(box.bottom), side: content.dataset.side }
  }

  function near(actual: number, expected: number, what: string) {
    assert.ok(Math.abs(actual - expected) <= 1, `${what}: ${actual}, expected ${expected}`)
  }

  function Tracked(handle: Handle<{ axis?: TooltipTrackCursorAxis; trigger?: ReturnType<typeof css> }>) {
    return () => (
      <tooltip.GroupContext>
        <tooltip.Context trackCursorAxis={handle.props.axis}>
          <button type="button" mix={[handle.props.trigger ?? big, tooltip.trigger()]}>
            Due date
          </button>
          <tooltip.Portal>
            <div mix={tooltip.content()}>Due 4 Dec</div>
          </tooltip.Portal>
        </tooltip.Context>
      </tooltip.GroupContext>
    )
  }

  // The trigger's center is 320 across, and its top 200, so the tooltip's bottom sits at 196.
  const atTrigger = { centerX: 320, bottom: 196 }
  const cases: Array<[TooltipTrackCursorAxis | undefined, boolean, boolean]> = [
    [undefined, false, false],
    ['none', false, false],
    ['x', true, false],
    ['y', false, true],
    ['both', true, true],
  ]

  for (let [axis, followsX, followsY] of cases) {
    it(`moves only on the axes it follows, with trackCursorAxis ${axis ?? 'left out'}`, async (t) => {
      let { container } = mount(t, <Tracked axis={axis} />)
      await settle()
      let { trigger, content } = parts(container)

      pointer('pointerenter', trigger, 'mouse', start)
      await settle()
      assert.equal(isOpen(content), true)
      let first = placement(content)
      assert.equal(first.side, 'top')
      near(first.centerX, followsX ? start.x : atTrigger.centerX, 'center at the start')
      near(first.bottom, followsY ? start.y - 4 : atTrigger.bottom, 'bottom at the start')

      move(trigger, end)
      await settle()
      let second = placement(content)
      near(second.centerX - first.centerX, followsX ? end.x - start.x : 0, 'horizontal move')
      near(second.bottom - first.bottom, followsY ? end.y - start.y : 0, 'vertical move')

      // The arrow points at the pointer on a followed axis, and at the trigger's center otherwise.
      near(Math.round(arrowCenterX(content)), followsX ? end.x : atTrigger.centerX, 'arrow')
    })
  }

  it('opens at the trigger from the keyboard, and stays there as the pointer moves', async (t) => {
    let { container } = mount(t, <Tracked axis="both" />)
    await settle()
    let { trigger, content } = parts(container)

    trigger.focus()
    await settle()
    assert.equal(isOpen(content), true)
    assert.deepEqual(placement(content), { ...atTrigger, side: 'top' })

    pointer('pointerenter', trigger, 'mouse', start)
    move(trigger, end)
    await settle()
    assert.deepEqual(placement(content), { ...atTrigger, side: 'top' })
  })

  it('still flips and shifts into the room there is', async (t) => {
    let edge = css({ position: 'fixed', right: 0, top: 0, width: '200px', height: '60px', margin: 0 })
    let { container } = mount(t, <Tracked axis="both" trigger={edge} />)
    await settle()
    let { trigger, content } = parts(container)
    // The window without its scroll bar, as placement measures it.
    let width = document.documentElement.clientWidth
    let corner = { x: width - 20, y: 10 }

    pointer('pointerenter', trigger, 'mouse', corner)
    await settle()
    let box = content.getBoundingClientRect()
    // No room above the pointer, so it shows below it, and it shifts in from the window's right edge.
    assert.equal(content.dataset.side, 'bottom')
    near(Math.round(box.top), corner.y + 4, 'top below the pointer')
    near(Math.round(box.right), width - 5, 'right edge inside the padding')
    near(Math.round(arrowCenterX(content)), corner.x, 'arrow at the pointer')

    // Lower down there is room above it again.
    move(trigger, { x: width - 100, y: 55 })
    await settle()
    assert.equal(content.dataset.side, 'top')
    near(placement(content).bottom, 51, 'bottom above the pointer')
  })

  it('lets the pointer through with both axes, so the tooltip under it never holds it open', async (t) => {
    let { container } = mount(t, <Tracked axis="both" />)
    await settle()
    let { trigger, content } = parts(container)
    assert.equal(getComputedStyle(content).pointerEvents, 'none')

    pointer('pointerenter', trigger, 'mouse', start)
    await settle()
    let box = content.getBoundingClientRect()
    let onTooltip = { x: box.left + box.width / 2, y: box.top + box.height / 2 }
    unhover(trigger, onTooltip)
    await settle()
    assert.equal(isOpen(content), false)
  })

  it('starts from the pointer anew each time it opens', async (t) => {
    let { container } = mount(t, <Tracked axis="x" />)
    await settle()
    let { trigger, content } = parts(container)

    pointer('pointerenter', trigger, 'mouse', start)
    move(trigger, end)
    await settle()
    near(placement(content).centerX, end.x, 'center after the move')

    unhover(trigger)
    await settle()
    assert.equal(isOpen(content), false)

    // Keyboard focus finds the trigger, not where the pointer was.
    trigger.focus()
    await settle()
    assert.deepEqual(placement(content), { ...atTrigger, side: 'top' })
    trigger.blur()
    await settle()
    assert.equal(isOpen(content), false)

    let later = { x: 400, y: 250 }
    pointer('pointerenter', trigger, 'mouse', later)
    await settle()
    near(placement(content).centerX, later.x, 'center when it opens again')
  })

  it('points at the trigger once the option goes, and forgets the old pointer when it comes back', async (t) => {
    let axis: TooltipTrackCursorAxis | undefined = 'x'
    let setAxis: (next: TooltipTrackCursorAxis | undefined) => Promise<AbortSignal>

    function Switchable(handle: Handle) {
      setAxis = (next) => {
        axis = next
        return handle.update()
      }
      return () => <Tracked axis={axis} />
    }

    let { container } = mount(t, <Switchable />)
    await settle()
    let { trigger, content } = parts(container)

    pointer('pointerenter', trigger, 'mouse', start)
    move(trigger, end)
    await settle()
    near(placement(content).centerX, end.x, 'center while it follows')

    await setAxis!(undefined)
    await settle()
    assert.equal(isOpen(content), true)
    assert.deepEqual(placement(content), { ...atTrigger, side: 'top' })
    move(trigger, start)
    await settle()
    assert.deepEqual(placement(content), { ...atTrigger, side: 'top' })

    // Back on, it waits at the trigger for the next move rather than jump to an old position.
    await setAxis!('x')
    await settle()
    assert.deepEqual(placement(content), { ...atTrigger, side: 'top' })
    move(trigger, { x: 260, y: 240 })
    await settle()
    near(placement(content).centerX, 260, 'center after the next move')
  })
})

// Browser tests run without the theme, so a tooltip fades only where a test gives it a duration.
const slowExit = css({ '--duration-fast': '200ms' })

describe('Tooltip closing', () => {
  it('fades out where it was, out of reach, and keeps its description and Escape for the next one', async (t) => {
    let { container } = mount(
      t,
      <tooltip.Context>
        <button type="button" mix={[fixed(200, 200), tooltip.trigger()]}>
          Archive
        </button>
        <tooltip.Portal>
          <div mix={[tooltip.content(), slowExit]}>Archive the invoice</div>
        </tooltip.Portal>
      </tooltip.Context>,
    )
    await settle()
    let { trigger, content } = parts(container)
    hover(trigger)
    await settle(250)
    let before = content.offsetTop

    unhover(trigger)
    await settle()
    assert.equal(isOpen(content), true, 'still shown while it fades')
    assert.ok(content.hasAttribute('inert'))
    // Its layout box stays while it shrinks away.
    assert.equal(content.offsetTop, before)
    assert.equal(trigger.getAttribute('aria-describedby'), content.id)

    // A fading tooltip is no layer: Escape now belongs to whatever is open.
    assert.ok(!getOpenLayers(document).some((layer) => layer.element === content))

    hover(trigger)
    await settle()
    assert.ok(!content.hasAttribute('inert'), 'hover brings it back during the fade')
    await wait(250)
    assert.equal(isOpen(content), true)
    escape(trigger)
    await wait(300)
    assert.equal(isOpen(content), false)
  })

  it('ends the fade of the tooltip before when the next one of its group opens at once', async (t) => {
    let { container } = mount(
      t,
      <tooltip.GroupContext delay={150}>
        <tooltip.Context>
          <button type="button" mix={[fixed(100, 200), tooltip.trigger()]}>
            Archive
          </button>
          <tooltip.Portal>
            <div mix={[tooltip.content(), slowExit]}>Archive</div>
          </tooltip.Portal>
        </tooltip.Context>
        <tooltip.Context>
          <button type="button" mix={[fixed(220, 200), tooltip.trigger()]}>
            Delete
          </button>
          <tooltip.Portal>
            <div mix={[tooltip.content(), slowExit]}>Delete</div>
          </tooltip.Portal>
        </tooltip.Context>
      </tooltip.GroupContext>,
    )
    await settle()
    let first = parts(container, 0)
    let second = parts(container, 1)

    hover(first.trigger)
    await settle(400)
    assert.equal(isOpen(first.content), true)

    // The pointer leaves first, so the tooltip starts its fade, and the next one opens at once.
    unhover(first.trigger)
    await settle()
    assert.equal(isOpen(first.content), true, 'fading')
    hover(second.trigger)
    await settle()
    assert.equal(isOpen(second.content), true)
    assert.equal(isOpen(first.content), false, 'two tooltips never show together')

    // Straight from one to the next, the open one hides at once.
    await settle(250)
    unhover(second.trigger)
    hover(first.trigger)
    await settle()
    assert.equal(isOpen(first.content), true)
    assert.equal(isOpen(second.content), false)
  })
})

const MenuOpenChange = definePopupOpenChange('remixcn:test-menu-open-change')

/** A stand-in for a menu that hasn't migrated yet: a pressed popup on the shared primitive. */
function Menu(handle: Handle<{ render: (menu: Popup) => RemixNode }>) {
  let menu = createPopup(handle, { open: () => undefined, event: MenuOpenChange })
  return () => handle.props.render(menu)
}

describe('tooltip.trigger() and tooltip.content() on plain elements', () => {
  let tip = (element: RemixNode) => (
    <tooltip.Context>
      {element}
      <span id="tip-text" mix={tooltip.content()}>
        Moves the invoice to the archive
      </span>
    </tooltip.Context>
  )

  it("hydrates the server's trigger with its description, keeping the caller's own and the content's id", async (t) => {
    let html = await serverHtml(
      <button type="button" aria-describedby="hint" mix={tooltip.trigger()}>
        Archive
      </button>,
      tip,
    )
    let content = /<span[^>]*role="tooltip"[^>]*>/.exec(html)?.[0] ?? ''
    assert.match(content, /id="tip-text"/)
    assert.match(content, /popover="manual"/)
    assert.match(html, /aria-describedby="hint tip-text"/)
    assert.doesNotMatch(html, /popovertarget|aria-haspopup|aria-expanded/)

    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button type="button" aria-describedby="hint" mix={tooltip.trigger()}>
        Archive
      </button>,
      { within: tip, server: true },
    )
    assert.equal(mount.container.querySelectorAll('button').length, 1, 'one button after hydration')
    let hydrated = mount.container.querySelector<HTMLElement>('[role="tooltip"]')!
    assert.equal(hydrated.id, 'tip-text')
    assert.equal(mount.element.getAttribute('aria-describedby'), 'hint tip-text')
  })

  it("follows the content's id when the Context can't see it, and when it changes", async (t) => {
    let Wrapped = (handle: Handle<{ id?: string }>) => () => (
      <span id={handle.props.id} mix={tooltip.content()}>
        Moves the invoice to the archive
      </span>
    )
    let withId = (id?: string) => (element: RemixNode) => (
      <tooltip.Context>
        {element}
        <Wrapped id={id} />
      </tooltip.Context>
    )
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button type="button" mix={tooltip.trigger()}>
        Archive
      </button>,
      { within: withId('archive-tip') },
    )
    let content = () => mount.container.querySelector<HTMLElement>('[role="tooltip"]')!
    await settle()
    assert.equal(content().id, 'archive-tip')
    assert.equal(mount.element.getAttribute('aria-describedby'), 'archive-tip')

    await mount.update({ within: withId('moved-tip') })
    await settle()
    assert.equal(content().id, 'moved-tip')
    assert.equal(mount.element.getAttribute('aria-describedby'), 'moved-tip')

    await mount.update({ within: withId() })
    await settle()
    assert.ok(content().id, 'it falls back to an id of its own')
    assert.notEqual(content().id, 'moved-tip')
    assert.equal(mount.element.getAttribute('aria-describedby'), content().id)
  })

  it('closes a tooltip that starts open on a press of its trigger', async (t) => {
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button type="button" mix={tooltip.trigger()}>
        Archive
      </button>,
      {
        within: (element) => (
          <tooltip.Context defaultOpen>
            {element}
            <span mix={tooltip.content()}>Moves the invoice to the archive</span>
          </tooltip.Context>
        ),
      },
    )
    let content = mount.container.querySelector<HTMLElement>('[role="tooltip"]')!
    await settle()
    assert.equal(isOpen(content), true)

    await mount.act(() => mount.element.click())
    await settle()
    assert.equal(isOpen(content), false)
  })

  it('opens on hover and focus, follows changed options, and closes once its trigger goes', async (t) => {
    let reasons: PopupOpenChangeReason[] = []
    let within = (element: RemixNode) => (
      <div mix={onTooltipOpenChange((event) => void reasons.push(event.reason))}>{tip(element)}</div>
    )
    let mount = await mountMixins<HTMLButtonElement>(
      t,
      <button type="button" mix={tooltip.trigger()}>
        Archive
      </button>,
      { within },
    )
    let content = document.querySelector<HTMLElement>('[data-slot="tooltip-content"]')!
    await settle()

    hover(mount.element)
    await settle()
    assert.equal(isOpen(content), true)
    unhover(mount.element)
    await settle()
    assert.equal(isOpen(content), false)

    await mount.update({
      element: (
        <button type="button" mix={tooltip.trigger({ describe: false, delay: 200 })}>
          Archive
        </button>
      ),
    })
    assert.equal(mount.element.hasAttribute('aria-describedby'), false)
    // Past the group's 400ms, so the next hover waits for its delay rather than opening at once.
    await wait(450)
    hover(mount.element)
    await settle()
    assert.equal(isOpen(content), false, 'the new delay still runs')
    unhover(mount.element)

    mount.element.focus()
    await settle()
    assert.equal(isOpen(content), true)
    await mount.unmount()
    await settle()
    assert.equal(isOpen(content), false)
    assert.equal(reasons.at(-1), 'trigger-removed')
  })

  it('lets a css() mixed in after the content win over its look, and keeps it closed when the change is canceled', async (t) => {
    let mount = await mountMixins(
      t,
      <span
        mix={[
          tooltip.content(),
          css({ backgroundColor: 'rgb(0, 120, 0)' }),
          onTooltipOpenChange((event) => event.preventDefault()),
        ]}
      >
        Archive invoice
      </span>,
      {
        within: (element) => (
          <tooltip.Context>
            <button type="button" mix={tooltip.trigger()}>
              Archive
            </button>
            {element}
          </tooltip.Context>
        ),
      },
    )
    await settle()
    assert.equal(getComputedStyle(mount.element).backgroundColor, 'rgb(0, 120, 0)')
    assert.equal(mount.element.getAttribute('role'), 'tooltip')

    hover(mount.container.querySelector('button')!)
    await settle()
    assert.equal(isOpen(mount.element), false)
  })

  it('stacks on one button with a menu trigger: hover describes it, a press opens the menu', async (t) => {
    let { container, act } = mount(
      t,
      <Menu
        render={(menu) => (
          <tooltip.Context>
            <button type="button" mix={[fixed(200, 200), popupTrigger(menu, { haspopup: 'menu' }), tooltip.trigger()]}>
              Actions
            </button>
            <div role="menu" aria-label="Actions" mix={popupSurface(menu)}>
              <button type="button" role="menuitem">
                Archive
              </button>
            </div>
            <div mix={tooltip.content()}>Invoice actions</div>
          </tooltip.Context>
        )}
      />,
    )
    await settle()
    let { trigger, content } = parts(container)
    let menu = container.querySelector<HTMLElement>('[role="menu"]')!

    assert.equal(trigger.getAttribute('aria-haspopup'), 'menu')
    assert.equal(trigger.getAttribute('aria-controls'), menu.id)
    assert.equal(trigger.getAttribute('aria-describedby'), content.id)

    hover(trigger)
    await settle()
    assert.equal(isOpen(content), true)
    assert.equal(menu.matches(':popover-open'), false)

    await act(() => trigger.click())
    await settle()
    assert.equal(menu.matches(':popover-open'), true)
    assert.equal(trigger.getAttribute('aria-expanded'), 'true')
    assert.equal(isOpen(content), false, 'the press closes the tooltip')
  })
})
