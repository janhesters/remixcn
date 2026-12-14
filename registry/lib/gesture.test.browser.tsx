import * as assert from 'remix/assert'
import { on } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import {
  createDrag,
  drag,
  DragCancelEvent,
  dragCancelType,
  dragEndType,
  dragMoveType,
  dragStartType,
} from '#remixcn/lib/gesture.ts'
import type { Drag, DragOptions, PointerDragEvent } from '#remixcn/lib/gesture.ts'

const types = [dragStartType, dragMoveType, dragEndType, dragCancelType] as const

interface PointerInit {
  pointerId?: number
  pointerType?: string
  isPrimary?: boolean
  button?: number
  buttons?: number
  timeStamp?: number
}

function pointer(type: string, target: EventTarget, x: number, y: number, init: PointerInit = {}) {
  let { pointerType = 'mouse', pointerId = pointerType === 'touch' ? 2 : 1, isPrimary = true, button } = init
  let buttons = init.buttons ?? (type === 'pointerup' || type === 'pointercancel' ? 0 : 1)
  let event = new PointerEvent(type, {
    bubbles: true,
    cancelable: type !== 'pointercancel',
    composed: true,
    pointerId,
    pointerType,
    isPrimary,
    button: button ?? (type === 'pointermove' ? -1 : 0),
    buttons,
    clientX: x,
    clientY: y,
  })
  target.dispatchEvent(event)
  return event
}

const press = (target: EventTarget, x: number, y: number, init?: PointerInit) =>
  pointer('pointerdown', target, x, y, init)
const move = (target: EventTarget, x: number, y: number, init?: PointerInit) =>
  pointer('pointermove', target, x, y, init)
const release = (target: EventTarget, x: number, y: number, init?: PointerInit) =>
  pointer('pointerup', target, x, y, init)

/** A 200×100 box at (100, 100) with a button inside, both plain elements. */
function setup(t: TestContext) {
  let host = document.createElement('div')
  host.style.cssText = 'position: fixed; left: 100px; top: 100px; width: 200px; height: 100px; touch-action: none'
  let button = document.createElement('button')
  button.type = 'button'
  button.textContent = 'Inside'
  host.append(button)
  document.body.append(host)
  t.after(() => host.remove())
  return { host, button }
}

type Record = [type: string, ...values: Array<string | number | null>]

/** Lists the drag events on `host` with the fields a test names. */
function listen(host: EventTarget, fields: Array<keyof PointerDragEvent | 'reason'> = ['deltaX', 'deltaY']) {
  let log: Record[] = []
  let events: PointerDragEvent[] = []
  for (let type of types) {
    host.addEventListener(type, (event) => {
      let drag = event as PointerDragEvent
      events.push(drag)
      log.push([type.replace('remixcn:drag-', ''), ...fields.map((field) => (drag as any)[field])])
    })
  }
  return { log, events }
}

function track(t: TestContext, host: HTMLElement, options: DragOptions = {}) {
  let tracker = createDrag(host, options)
  t.after(() => tracker.release())
  return tracker
}

function frame() {
  return new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve)))
}

describe('createDrag', () => {
  it('starts at the press with a threshold of 0, moves and ends with the release', (t) => {
    let { host } = setup(t)
    let { log, events } = listen(host, ['deltaX', 'deltaY', 'clientX', 'startX', 'pointerType'])
    track(t, host, { threshold: 0 })

    press(host, 150, 120)
    move(host, 160, 125)
    release(host, 170, 130)

    assert.deepEqual(log, [
      ['start', 0, 0, 150, 150, 'mouse'],
      ['move', 10, 5, 160, 150, 'mouse'],
      ['end', 20, 10, 170, 150, 'mouse'],
    ])
    assert.equal(events[0].bubbles, false)
    assert.ok(events[1].pointerEvent instanceof PointerEvent)
  })

  it('waits for the threshold, then reports movement since the press and since its last event', (t) => {
    let { host } = setup(t)
    let { log } = listen(host, ['deltaX', 'movementX'])
    track(t, host, { threshold: 8 })

    press(host, 150, 120)
    move(host, 155, 120)
    assert.deepEqual(log, [])
    move(host, 160, 120)
    move(host, 163, 120)
    release(host, 163, 120)

    assert.deepEqual(log, [
      ['start', 10, 10],
      ['move', 13, 3],
      ['end', 13, 0],
    ])
  })

  it('waits 3 pixels by default, so a press that wobbles keeps its click', (t) => {
    let { host, button } = setup(t)
    let clicks: string[] = []
    button.addEventListener('click', () => clicks.push('button'))
    let { log } = listen(host)
    track(t, host)

    let down = press(button, 150, 120)
    move(button, 152, 121)
    release(button, 152, 121)
    let click = new MouseEvent('click', { bubbles: true, cancelable: true })
    button.dispatchEvent(click)
    assert.equal(down.defaultPrevented, false)
    assert.equal(click.defaultPrevented, false)
    assert.deepEqual(clicks, ['button'])
    assert.deepEqual(log, [])

    press(button, 150, 120)
    move(button, 153, 120)
    release(button, 153, 120)
    assert.deepEqual(log, [
      ['start', 3, 0],
      ['end', 3, 0],
    ])
  })

  it('keeps the click of a drag that starts at its press and never moves', (t) => {
    let { host, button } = setup(t)
    let clicks: string[] = []
    button.addEventListener('click', () => clicks.push('button'))
    let { log } = listen(host)
    track(t, host, { threshold: 0 })

    press(button, 150, 120)
    move(button, 150, 120)
    release(button, 150, 120)
    let click = new MouseEvent('click', { bubbles: true, cancelable: true })
    button.dispatchEvent(click)

    assert.deepEqual(log, [
      ['start', 0, 0],
      ['move', 0, 0],
      ['end', 0, 0],
    ])
    assert.equal(click.defaultPrevented, false)
    assert.deepEqual(clicks, ['button'])
  })

  it('reads a threshold function at each press, such as a wider slop for touch', (t) => {
    let { host } = setup(t)
    let { log } = listen(host, ['pointerType'])
    let presses: string[] = []
    track(t, host, { threshold: (event) => (presses.push(event.pointerType), event.pointerType === 'touch' ? 10 : 2) })

    press(host, 150, 120, { pointerType: 'touch' })
    move(host, 155, 120, { pointerType: 'touch' })
    assert.deepEqual(log, [])
    move(host, 161, 120, { pointerType: 'touch' })
    release(host, 161, 120, { pointerType: 'touch' })

    press(host, 150, 120)
    move(host, 153, 120)
    release(host, 153, 120)

    assert.deepEqual(presses, ['touch', 'mouse'])
    assert.deepEqual(log, [
      ['start', 'touch'],
      ['end', 'touch'],
      ['start', 'mouse'],
      ['end', 'mouse'],
    ])
  })

  it('locks a fixed axis, reporting 0 across it, and lets go of a pointer that moves across it first', (t) => {
    let { host } = setup(t)
    let { log } = listen(host, ['axis', 'deltaX', 'deltaY', 'clientY', 'movementY', 'velocityY'])
    track(t, host, { axis: 'x', threshold: 4 })

    press(host, 150, 120)
    move(host, 151, 126)
    move(host, 170, 126)
    release(host, 170, 126)
    assert.deepEqual(log, [])

    press(host, 150, 120)
    move(host, 156, 122)
    move(host, 160, 140)
    release(host, 160, 140)
    assert.deepEqual(log, [
      ['start', 'x', 6, 0, 122, 0, 0],
      ['move', 'x', 10, 0, 140, 0, 0],
      ['end', 'x', 10, 0, 140, 0, 0],
    ])
  })

  it("locks 'auto' to the axis the pointer first moves farther along", (t) => {
    let { host } = setup(t)
    let { log } = listen(host, ['axis', 'deltaX', 'deltaY'])
    track(t, host, { axis: 'auto', threshold: 5 })

    press(host, 150, 150)
    move(host, 152, 144)
    move(host, 180, 140)
    release(host, 180, 140)

    assert.deepEqual(log, [
      ['start', 'y', 0, -6],
      ['move', 'y', 0, -10],
      ['end', 'y', 0, -10],
    ])
  })

  it('reports the velocity of the last 100 ms, and 0 for a release after the pointer rested', async (t) => {
    let { host } = setup(t)
    let { events } = listen(host)
    track(t, host, { threshold: 0 })

    press(host, 100, 100)
    await new Promise((resolve) => setTimeout(resolve, 20))
    move(host, 140, 100)
    release(host, 140, 100)
    let flick = events.at(-1)!
    assert.equal(flick.type, dragEndType)
    assert.ok(flick.velocityX > 0.2, `velocity ${flick.velocityX}`)
    assert.equal(flick.velocityY, 0)

    press(host, 100, 100)
    move(host, 140, 100)
    await new Promise((resolve) => setTimeout(resolve, 150))
    release(host, 140, 100)
    let rested = events.at(-1)!
    assert.equal(rested.type, dragEndType)
    assert.equal(rested.velocityX, 0)
  })

  it('cancels on the browser’s pointercancel, a lost capture and a mouse let go elsewhere, never after a release', (t) => {
    let { host, button } = setup(t)
    let { log } = listen(host, ['reason', 'deltaX'])
    track(t, host, { threshold: 0 })

    press(host, 150, 120, { pointerType: 'touch' })
    move(host, 160, 120, { pointerType: 'touch' })
    pointer('pointercancel', host, 0, 0, { pointerType: 'touch' })
    move(host, 170, 120, { pointerType: 'touch' })

    press(host, 150, 120)
    move(host, 155, 120)
    // A touched element inside loses its implicit capture when the host takes the pointer: not the host's.
    pointer('lostpointercapture', button, 155, 120)
    move(host, 158, 120)
    pointer('lostpointercapture', host, 158, 120)
    move(host, 165, 120)

    press(host, 150, 120)
    move(host, 156, 120, { buttons: 0 })
    release(host, 156, 120)

    // WebKit can send the host's lostpointercapture after the release ended the drag.
    press(host, 150, 120)
    move(host, 160, 120)
    release(host, 160, 120)
    pointer('lostpointercapture', host, 160, 120)
    pointer('pointercancel', host, 160, 120)

    assert.deepEqual(log, [
      ['start', undefined, 0],
      ['move', undefined, 10],
      ['cancel', 'pointercancel', 10],
      ['start', undefined, 0],
      ['move', undefined, 5],
      ['move', undefined, 8],
      ['cancel', 'lostpointercapture', 8],
      ['start', undefined, 0],
      ['cancel', 'buttons-released', 0],
      ['start', undefined, 0],
      ['move', undefined, 10],
      ['end', undefined, 10],
    ])
  })

  it('keeps a mouse drag whose pointer leaves the window, where the move reports no buttons', (t) => {
    let { host } = setup(t)
    let { log } = listen(host, ['reason', 'deltaX'])
    track(t, host, { threshold: 0 })

    press(host, 150, 120)
    move(host, 120, 140)
    // Firefox reports the pointer leaving the window as a move outside it without buttons, while the button is down.
    move(host, 0, -86, { buttons: 0 })
    move(host, 110, 140)
    release(host, 110, 140)

    assert.deepEqual(log, [
      ['start', undefined, 0],
      ['move', undefined, -30],
      ['move', undefined, -40],
      ['end', undefined, -40],
    ])
  })

  it('lets the owner cancel through connect, and cancels when disabled turns on', (t) => {
    let { host } = setup(t)
    let { log, events } = listen(host, ['reason'])
    let connected: Drag | undefined
    let tracker = track(t, host, { threshold: 0, connect: (drag) => (connected = drag) })
    assert.equal(connected, tracker)

    press(host, 150, 120)
    assert.equal(tracker.cancel(), true)
    assert.equal(tracker.cancel(), false)
    move(host, 170, 120)
    assert.equal(events.at(-1)?.pointerEvent, null)

    press(host, 150, 120)
    tracker.update({ threshold: 0, disabled: true })
    press(host, 150, 120)
    tracker.update({ threshold: 0 })
    press(host, 150, 120)
    release(host, 150, 120)

    assert.deepEqual(log, [
      ['start', undefined],
      ['cancel', 'owner'],
      ['start', undefined],
      ['cancel', 'disabled'],
      ['start', undefined],
      ['end', undefined],
    ])
    assert.ok(events.find((event) => event.type === dragCancelType) instanceof DragCancelEvent)
  })

  it('lets go of a press that never passed the threshold without an event', (t) => {
    let { host } = setup(t)
    let { log } = listen(host)
    let tracker = track(t, host, { threshold: 10 })

    press(host, 150, 120)
    move(host, 152, 120)
    pointer('pointercancel', host, 152, 120)
    press(host, 150, 120)
    assert.equal(tracker.cancel(), true)
    move(host, 190, 120)
    press(host, 150, 120)
    release(host, 152, 120)

    assert.deepEqual(log, [])
  })

  it('leaves the drag to its own pointer: a second finger, another button and another pointer change nothing', (t) => {
    let { host } = setup(t)
    let { log } = listen(host, ['pointerId', 'deltaX'])
    track(t, host, { threshold: 4 })

    press(host, 150, 120, { button: 2, buttons: 2 })
    move(host, 170, 120, { buttons: 2 })
    release(host, 170, 120, { button: 2 })
    press(host, 150, 120, { pointerType: 'touch', pointerId: 7, isPrimary: false })
    move(host, 170, 120, { pointerType: 'touch', pointerId: 7, isPrimary: false })
    release(host, 170, 120, { pointerType: 'touch', pointerId: 7, isPrimary: false })
    assert.deepEqual(log, [])

    press(host, 150, 120, { pointerType: 'touch', pointerId: 5 })
    move(host, 160, 120, { pointerType: 'touch', pointerId: 5 })
    // A second finger and a mouse while the first finger drags.
    press(host, 120, 120, { pointerType: 'touch', pointerId: 6, isPrimary: false })
    move(host, 100, 120, { pointerType: 'touch', pointerId: 6, isPrimary: false })
    release(host, 100, 120, { pointerType: 'touch', pointerId: 6, isPrimary: false })
    press(host, 200, 120)
    move(host, 260, 120)
    release(host, 260, 120)
    pointer('pointercancel', host, 100, 120, { pointerType: 'touch', pointerId: 6, isPrimary: false })
    move(host, 165, 120, { pointerType: 'touch', pointerId: 5 })
    release(host, 165, 120, { pointerType: 'touch', pointerId: 5 })

    assert.deepEqual(log, [
      ['start', 5, 10],
      ['move', 5, 15],
      ['end', 5, 15],
    ])
  })

  it('starts only where canStart allows it', (t) => {
    let { host, button } = setup(t)
    let { log } = listen(host)
    track(t, host, { threshold: 0, canStart: (event) => event.target !== button })

    press(button, 150, 120)
    move(button, 160, 120)
    release(button, 160, 120)
    assert.deepEqual(log, [])

    press(host, 150, 120)
    release(host, 150, 120)
    assert.deepEqual(log, [
      ['start', 0, 0],
      ['end', 0, 0],
    ])
  })

  it('leaves a click without a drag to the browser, and drops the click a drag ends in', async (t) => {
    let { host, button } = setup(t)
    let clicks: string[] = []
    button.addEventListener('click', () => clicks.push('button'))
    let { log } = listen(host)
    track(t, host, { threshold: 5 })

    let down = press(button, 150, 120)
    release(button, 152, 120)
    button.click()
    assert.equal(down.defaultPrevented, false)
    assert.deepEqual(clicks, ['button'])
    assert.deepEqual(log, [])

    press(button, 150, 120)
    move(button, 170, 120)
    release(host, 170, 120)
    let click = new MouseEvent('click', { bubbles: true, cancelable: true })
    button.dispatchEvent(click)
    assert.equal(click.defaultPrevented, true)
    assert.deepEqual(clicks, ['button'])

    // A key press after the drag counts at once, and so does any click after a frame.
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    button.click()
    assert.deepEqual(clicks, ['button', 'button'])

    press(button, 150, 120)
    move(button, 170, 120)
    release(host, 170, 120)
    await frame()
    button.click()
    assert.deepEqual(clicks, ['button', 'button', 'button'])
  })

  it('removes every listener once released, also in the middle of a drag', (t) => {
    let { host } = setup(t)
    let { log } = listen(host)
    let tracker = track(t, host, { threshold: 0 })

    press(host, 150, 120)
    tracker.release()
    tracker.release()
    move(host, 160, 120)
    release(host, 160, 120)
    press(host, 150, 120)

    assert.deepEqual(log, [['start', 0, 0]])
  })

  it('gives a press to the innermost host that takes it, and to the host around it once the inner one lets go', (t) => {
    let { host: outer } = setup(t)
    let inner = document.createElement('div')
    inner.style.cssText = 'width: 100px; height: 50px'
    outer.append(inner)
    let outerLog = listen(outer, ['axis', 'deltaY']).log
    let innerLog = listen(inner, ['axis', 'deltaX']).log
    track(t, outer, { axis: 'y', threshold: 3 })
    track(t, inner, { axis: 'x', threshold: 6 })

    // The outer host's threshold passes first, but the inner one decides first.
    press(inner, 150, 120, { pointerType: 'touch' })
    move(inner, 151, 124, { pointerType: 'touch' })
    assert.deepEqual(outerLog, [])
    move(inner, 152, 128, { pointerType: 'touch' })
    move(inner, 152, 140, { pointerType: 'touch' })
    release(inner, 152, 140, { pointerType: 'touch' })

    press(inner, 150, 120)
    move(inner, 160, 121)
    move(inner, 170, 140)
    release(inner, 170, 140)

    assert.deepEqual(outerLog, [
      ['start', 'y', 8],
      ['move', 'y', 20],
      ['end', 'y', 20],
    ])
    assert.deepEqual(innerLog, [
      ['start', 'x', 10],
      ['move', 'x', 20],
      ['end', 'x', 20],
    ])
  })
})

describe('drag', () => {
  function mount(t: TestContext) {
    let log: string[] = []
    let view = (options: DragOptions | null) => (
      <div
        style={{ position: 'fixed', left: '100px', top: '100px', width: '200px', height: '100px' }}
        mix={[
          options ? drag(options) : null,
          on(dragStartType, () => void log.push('start')),
          on(dragMoveType, (event) => void log.push(`move ${event.deltaX}`)),
          on(dragEndType, (event) => void log.push(`end ${event.deltaX}`)),
          on(dragCancelType, (event) => void log.push(`cancel ${event.reason}`)),
        ]}
      >
        Drag me
      </div>
    )
    let result = render(view({ threshold: 2 }))
    t.after(result.cleanup)
    let host = result.container.firstElementChild as HTMLElement
    let update = (options: DragOptions | null) => result.act(() => result.root.render(view(options)))
    return { ...result, log, host, update }
  }

  it('renders no attributes of its own and tracks its host while mounted', (t) => {
    let { host, log } = mount(t)

    assert.deepEqual(
      host.getAttributeNames().filter((name) => name !== 'style'),
      [],
    )
    press(host, 150, 120)
    move(host, 151, 120)
    move(host, 155, 120)
    move(host, 160, 120)
    release(host, 160, 120)
    assert.deepEqual(log, ['start', 'move 10', 'end 10'])
  })

  it('lets go of the pointer without an event when its host is removed in the middle of a drag', (t) => {
    let { host, log, cleanup } = mount(t)

    press(host, 150, 120)
    move(host, 155, 120)
    cleanup()
    assert.equal(host.isConnected, false)
    move(document.body, 165, 120)
    release(document.body, 165, 120)
    pointer('pointercancel', document.body, 165, 120)

    assert.deepEqual(log, ['start'])
  })

  it('lets go without an event when only the mixin goes, and stops listening', async (t) => {
    let { host, log, update } = mount(t)

    press(host, 150, 120)
    move(host, 155, 120)
    await update(null)
    assert.equal(host.isConnected, true)
    move(host, 165, 120)
    release(host, 165, 120)
    press(host, 150, 120)
    move(host, 165, 120)

    assert.deepEqual(log, ['start'])
  })

  it('cancels a drag when an update disables it, and ignores presses until it is enabled again', async (t) => {
    let { host, log, update } = mount(t)

    press(host, 150, 120)
    move(host, 155, 120)
    await update({ threshold: 2, disabled: true })
    move(host, 160, 120)
    release(host, 160, 120)
    press(host, 150, 120)
    move(host, 160, 120)
    release(host, 160, 120)
    await update({ threshold: 2 })
    press(host, 150, 120)
    move(host, 153, 120)
    release(host, 153, 120)

    assert.deepEqual(log, ['start', 'cancel disabled', 'start', 'end 3'])
  })
})
