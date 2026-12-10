import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import {
  Tooltip,
  TooltipContent,
  TooltipOpenChangeEvent,
  TooltipProvider,
  TooltipTrigger,
  tooltipOpenChangeType,
  tooltipTrigger,
} from './tooltip.tsx'
import type { TooltipOpenChangeReason, TooltipTrackCursorAxis } from './tooltip.tsx'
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

function isOpen(content: HTMLElement) {
  return content.matches(':popover-open')
}

const fixed = (left: number, top: number) =>
  css({ position: 'fixed', left: `${left}px`, top: `${top}px`, width: '100px', height: '30px', margin: 0 })

describe('Tooltip in the browser', () => {
  it('opens on hover above its trigger in the top layer, and closes as the pointer leaves', async (t) => {
    let { container } = mount(
      t,
      <Tooltip>
        <TooltipTrigger mix={fixed(200, 200)}>Archive</TooltipTrigger>
        <TooltipContent>Moves the invoice to the archive</TooltipContent>
      </Tooltip>,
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
      <Tooltip>
        <TooltipTrigger delay={1000}>Archive</TooltipTrigger>
        <TooltipContent>Moves the invoice to the archive</TooltipContent>
      </Tooltip>,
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
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger mix={fixed(200, 200)}>Archive</TooltipTrigger>
          <TooltipContent>Moves the invoice to the archive</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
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
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger mix={fixed(200, 200)}>Archive</TooltipTrigger>
          <TooltipContent sideOffset={-35}>Moves the invoice to the archive</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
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
    let reasons: Array<[boolean, TooltipOpenChangeReason]> = []
    let open = false

    function Controlled(handle: Handle) {
      return () => (
        <Tooltip open={open}>
          <TooltipTrigger mix={fixed(200, 200)}>Archive</TooltipTrigger>
          <TooltipContent
            mix={on(tooltipOpenChangeType, (event) => {
              reasons.push([event.open, event.reason])
              if (event.reason === 'escape-key') return event.preventDefault()
              open = event.open
              void handle.update()
            })}
          >
            Moves the invoice to the archive
          </TooltipContent>
        </Tooltip>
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
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger delay={80}>Archive</TooltipTrigger>
          <TooltipContent>Moves the invoice to the archive</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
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
        <Tooltip disableHoverablePopup={!hoverable}>
          <TooltipTrigger mix={fixed(200, 200)}>Archive</TooltipTrigger>
          <TooltipContent>Moves the invoice to the archive</TooltipContent>
        </Tooltip>,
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
        <Tooltip>
          <TooltipTrigger>Archive</TooltipTrigger>
          <TooltipContent>Moves the invoice to the archive</TooltipContent>
        </Tooltip>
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
    let reasons: Array<[boolean, TooltipOpenChangeReason]> = []
    let open = false

    function Controlled(handle: Handle) {
      return () => (
        <Tooltip open={open}>
          <TooltipTrigger>Archive</TooltipTrigger>
          <TooltipContent
            mix={on(tooltipOpenChangeType, (event) => {
              assert.ok(event instanceof TooltipOpenChangeEvent)
              reasons.push([event.open, event.reason])
              open = event.open
              void handle.update()
            })}
          >
            Moves the invoice to the archive
          </TooltipContent>
        </Tooltip>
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
      <Tooltip>
        <TooltipTrigger>Archive</TooltipTrigger>
        <TooltipContent mix={on(tooltipOpenChangeType, (event) => event.preventDefault())}>Archive</TooltipContent>
      </Tooltip>,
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
        <Tooltip defaultOpen disabled={disabled}>
          <TooltipTrigger>Archive</TooltipTrigger>
          <TooltipContent>Archive</TooltipContent>
        </Tooltip>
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

  it('updates the description when the content id changes', async (t) => {
    let id = 'first-tip'
    let rename: () => Promise<AbortSignal>

    function Renamed(handle: Handle) {
      rename = () => {
        id = 'second-tip'
        return handle.update()
      }
      return () => (
        <Tooltip>
          <TooltipTrigger>Archive</TooltipTrigger>
          <TooltipContent id={id}>Archive</TooltipContent>
        </Tooltip>
      )
    }

    let { container } = mount(t, <Renamed />)
    await settle()
    assert.equal(parts(container).trigger.getAttribute('aria-describedby'), 'first-tip')

    await rename!()
    assert.equal(parts(container).trigger.getAttribute('aria-describedby'), 'second-tip')
    assert.equal(parts(container).content.id, 'second-tip')
  })

  it('follows the id of content inside another component, also as it changes', async (t) => {
    let id = 'first-tip'
    let rename: () => Promise<AbortSignal>

    function Wrapped(handle: Handle) {
      rename = () => {
        id = 'second-tip'
        return handle.update()
      }
      return () => <TooltipContent id={id}>Archive</TooltipContent>
    }

    let { container } = mount(
      t,
      <Tooltip>
        <TooltipTrigger>Archive</TooltipTrigger>
        <Wrapped />
      </Tooltip>,
    )
    await settle()
    assert.equal(parts(container).trigger.getAttribute('aria-describedby'), 'first-tip')

    await rename!()
    await settle()
    assert.equal(parts(container).content.id, 'second-tip')
    assert.equal(parts(container).trigger.getAttribute('aria-describedby'), 'second-tip')
  })

  it('opens the next tooltip of a provider at once and closes the one before', async (t) => {
    let { container } = mount(
      t,
      <TooltipProvider delay={150}>
        <Tooltip>
          <TooltipTrigger>Archive</TooltipTrigger>
          <TooltipContent>Archive</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger>Delete</TooltipTrigger>
          <TooltipContent>Delete</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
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
        <Tooltip>
          <TooltipTrigger>Archive</TooltipTrigger>
          <TooltipContent>Archive</TooltipContent>
        </Tooltip>
        <Tooltip defaultOpen>
          <TooltipTrigger>Delete</TooltipTrigger>
          <TooltipContent>Delete</TooltipContent>
        </Tooltip>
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
      <Tooltip>
        <TooltipTrigger delay={40}>Archive</TooltipTrigger>
        <TooltipContent>Archive</TooltipContent>
      </Tooltip>,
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
    let reasons: TooltipOpenChangeReason[] = []

    function Removable(handle: Handle) {
      remove = () => {
        shown = false
        return handle.update()
      }
      return () => (
        <Tooltip defaultOpen>
          {shown ? <TooltipTrigger>Archive</TooltipTrigger> : null}
          <TooltipContent mix={on(tooltipOpenChangeType, (event) => void reasons.push(event.reason))}>
            Archive
          </TooltipContent>
        </Tooltip>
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
      <Tooltip defaultOpen>
        <TooltipTrigger mix={css({ position: 'fixed', left: '10px', top: '200px', width: '24px', height: '24px' })}>
          A
        </TooltipTrigger>
        <TooltipContent>Archive the invoice and every reminder sent for it</TooltipContent>
      </Tooltip>,
    )
    await settle()
    let { trigger, content } = parts(container)
    let arrow = content.querySelector('[data-slot="tooltip-arrow"]')!
    let triggerBox = trigger.getBoundingClientRect()
    let arrowBox = arrow.getBoundingClientRect()

    assert.equal(content.dataset.side, 'top')
    assert.ok(content.getBoundingClientRect().left >= 5)
    assert.ok(
      Math.abs(arrowBox.left + arrowBox.width / 2 - (triggerBox.left + triggerBox.width / 2)) <= 1,
      `arrow at ${arrowBox.left + arrowBox.width / 2}, trigger center at ${triggerBox.left + triggerBox.width / 2}`,
    )
    // Its center sits 2px inside the edge that faces the trigger.
    assert.ok(Math.abs(arrowBox.top + arrowBox.height / 2 - (content.getBoundingClientRect().bottom - 2)) <= 1)
  })

  it('tightens its end padding around a keyboard key, as shadcn does', async (t) => {
    let spacing = css({ '--spacing': '4px' })
    let { container } = mount(
      t,
      // The content renders through a portal, outside this wrapper, so it sets the token itself.
      <div>
        <Tooltip defaultOpen>
          <TooltipTrigger>Save</TooltipTrigger>
          <TooltipContent mix={spacing}>Save changes</TooltipContent>
        </Tooltip>
        <Tooltip defaultOpen>
          <TooltipTrigger>Save draft</TooltipTrigger>
          <TooltipContent mix={spacing}>
            Save changes <kbd data-slot="kbd">S</kbd>
          </TooltipContent>
        </Tooltip>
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
        <Tooltip defaultOpen>
          <TooltipTrigger mix={fixed(300, 200)}>أرشفة</TooltipTrigger>
          <TooltipContent side="inline-start">أرشفة الفاتورة</TooltipContent>
        </Tooltip>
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
        <Tooltip defaultOpen>
          <TooltipTrigger>Archive</TooltipTrigger>
          <TooltipContent>Moves the invoice to the archive</TooltipContent>
        </Tooltip>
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
      <Tooltip>
        <a
          href="#terms"
          mix={[
            tooltipTrigger(),
            on('click', (event) => {
              event.preventDefault()
              followed++
            }),
          ]}
        >
          Payment terms
        </a>
        <TooltipContent>Net 30</TooltipContent>
      </Tooltip>,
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
      <TooltipProvider>
        <Tooltip trackCursorAxis={handle.props.axis}>
          <TooltipTrigger mix={handle.props.trigger ?? big}>Due date</TooltipTrigger>
          <TooltipContent>Due 4 Dec</TooltipContent>
        </Tooltip>
      </TooltipProvider>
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
      let arrow = content.querySelector('[data-slot="tooltip-arrow"]')!.getBoundingClientRect()
      near(Math.round(arrow.left + arrow.width / 2), followsX ? end.x : atTrigger.centerX, 'arrow')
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
    let arrow = content.querySelector('[data-slot="tooltip-arrow"]')!.getBoundingClientRect()
    near(Math.round(arrow.left + arrow.width / 2), corner.x, 'arrow at the pointer')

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
      <Tooltip>
        <TooltipTrigger mix={fixed(200, 200)}>Archive</TooltipTrigger>
        <TooltipContent mix={slowExit}>Archive the invoice</TooltipContent>
      </Tooltip>,
    )
    await settle()
    let { trigger, content } = parts(container)
    hover(trigger)
    await settle(250)
    let before = content.getBoundingClientRect()

    unhover(trigger)
    await settle()
    assert.equal(isOpen(content), true, 'still shown while it fades')
    assert.ok(content.hasAttribute('inert'))
    assert.equal(content.getBoundingClientRect().top, before.top)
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
      <TooltipProvider delay={150}>
        <Tooltip>
          <TooltipTrigger mix={fixed(100, 200)}>Archive</TooltipTrigger>
          <TooltipContent mix={slowExit}>Archive</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger mix={fixed(220, 200)}>Delete</TooltipTrigger>
          <TooltipContent mix={slowExit}>Delete</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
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
