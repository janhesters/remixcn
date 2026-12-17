import * as assert from 'remix/assert'
import { on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import {
  createScrollFollow,
  followScroll,
  onScrollFollowChange,
  ScrollFollowChangeEvent,
} from '#remixcn/lib/scroll-follow.ts'
import type { ScrollFollow, ScrollFollowOptions } from '#remixcn/lib/scroll-follow.ts'

function mount(t: TestContext, node: RemixNode) {
  let result = render(node)
  t.after(result.cleanup)
  return result
}

// Resize observers report at the next rendering step, and scroll events with it.
async function frames() {
  for (let index = 0; index < 3; index++) await new Promise((resolve) => requestAnimationFrame(resolve))
}

const surfaceStyle = { height: '100px', overflowY: 'auto', margin: 0, padding: 0 } as const
const rowStyle = { height: '40px', margin: 0 } as const

interface Log {
  following: boolean
  cause: string
}

/**
 * A plain scroll surface: a div of fixed height with rows of fixed height,
 * one button that adds a row, one that streams text into the last row, and
 * one that takes the mixin off while the surface stays.
 */
function Surface(
  handle: Handle<{
    follower: ScrollFollow
    rows?: number
    log?: Log[]
    veto?: (event: ScrollFollowChangeEvent) => boolean
  }>,
) {
  let rows = handle.props.rows ?? 4
  let streamed = 0
  let attached = true

  return () => (
    <div>
      <button
        type="button"
        id="add"
        mix={on('click', () => {
          rows++
          void handle.update()
        })}
      >
        Add
      </button>
      <button
        type="button"
        id="stream"
        mix={on('click', () => {
          streamed++
          void handle.update()
        })}
      >
        Stream
      </button>
      <button
        type="button"
        id="detach"
        mix={on('click', () => {
          attached = false
          void handle.update()
        })}
      >
        Detach
      </button>
      <div
        id="surface"
        style={surfaceStyle}
        mix={[
          attached && followScroll(handle.props.follower),
          onScrollFollowChange((event) => {
            handle.props.log?.push({ following: event.following, cause: event.cause })
            if (handle.props.veto?.(event)) event.preventDefault()
          }),
        ]}
      >
        {Array.from({ length: rows }, (_, index) => (
          <p key={index} style={rowStyle}>
            Row {index + 1}
          </p>
        ))}
        <p id="last" style={{ margin: 0, height: `${streamed * 30}px` }}>
          {streamed > 0 ? 'Streaming' : ''}
        </p>
        <input id="field" />
      </div>
    </div>
  )
}

function surface(get: (selector: string) => Element | null) {
  return get('#surface') as HTMLElement
}

function end(element: HTMLElement) {
  return element.scrollHeight - element.clientHeight
}

async function setup(
  t: TestContext,
  options: ScrollFollowOptions = {},
  props: { log?: Log[]; veto?: (event: ScrollFollowChangeEvent) => boolean } = {},
) {
  let controller = new AbortController()
  t.after(() => controller.abort())
  let follower = createScrollFollow({ signal: controller.signal, ...options })
  let result = mount(t, <Surface follower={follower} {...props} />)
  await frames()
  return { ...result, follower, element: surface(result.$) }
}

// A reader's wheel toward the start: the event, then the scroll it causes.
async function wheelUp(element: HTMLElement, by = 60) {
  let accepted = element.dispatchEvent(new WheelEvent('wheel', { deltaY: -by, bubbles: true, cancelable: true }))
  element.scrollTop -= by
  await frames()
  return accepted
}

function touch(target: HTMLElement, clientY: number) {
  return new Touch({ identifier: 1, target, clientX: 10, clientY })
}

function canTouch(target: HTMLElement) {
  try {
    return touch(target, 0) instanceof Touch
  } catch {
    return false
  }
}

describe('followScroll', () => {
  it('opens at the end and follows new rows and a row that grows', async (t) => {
    let { $, act, element, follower } = await setup(t)
    assert.equal(element.scrollTop, end(element))
    assert.deepEqual({ following: follower.following, atEnd: follower.atEnd }, { following: true, atEnd: true })

    await act(() => $('#add')!.click())
    await frames()
    assert.equal(element.scrollTop, end(element))

    for (let chunk = 0; chunk < 3; chunk++) {
      let before = end(element)
      await act(() => $('#stream')!.click())
      await frames()
      assert.ok(end(element) > before)
      assert.equal(element.scrollTop, end(element))
    }
  })

  it('leaves a reader who scrolls toward the start in place while content arrives', async (t) => {
    let log: Log[] = []
    let { $, act, element, follower } = await setup(t, {}, { log })

    assert.equal(await wheelUp(element), true, 'the wheel keeps its default action')
    assert.equal(follower.following, false)
    let place = element.scrollTop

    await act(() => $('#add')!.click())
    await act(() => $('#stream')!.click())
    await frames()
    assert.equal(element.scrollTop, place)
    assert.ok(end(element) > place)
    assert.deepEqual(log, [{ following: false, cause: 'reader' }])
  })

  it('stops at a gesture toward the start, before a chunk that lands ahead of its scroll', async (t) => {
    let { $, act, element, follower } = await setup(t)
    let place = element.scrollTop

    element.dispatchEvent(new WheelEvent('wheel', { deltaY: -60, bubbles: true, cancelable: true }))
    await act(() => $('#stream')!.click())
    await frames()
    assert.equal(follower.following, false)
    // WebKit also scrolls for an untrusted wheel event, so the surface may have moved toward the start.
    assert.ok(element.scrollTop <= place)
    assert.ok(end(element) - element.scrollTop >= 30)

    // Desktop Firefox and WebKit make no touch events; the end-to-end suite drives real touch in Chromium.
    if (typeof Touch !== 'function' || !canTouch(element)) return
    follower.scrollToEnd()
    await frames()
    place = element.scrollTop
    element.dispatchEvent(new TouchEvent('touchstart', { touches: [touch(element, 20)], bubbles: true }))
    element.dispatchEvent(
      new TouchEvent('touchmove', { touches: [touch(element, 50)], bubbles: true, cancelable: true }),
    )
    await act(() => $('#add')!.click())
    await frames()
    assert.equal(follower.following, false)
    assert.ok(element.scrollTop <= place)
    assert.ok(end(element) - element.scrollTop >= 40)
  })

  it('leaves a reader in place when chunks land before the event of their scroll, unless a listener cancels it', async (t) => {
    for (let canceled of [false, true]) {
      let log: Log[] = []
      let { element, follower } = await setup(t, {}, { log, veto: () => canceled })
      let last = element.querySelector('#last')!
      last.append('First chunk\n')
      last.setAttribute('style', 'height: 60px')
      // The observer follows in a microtask, and the reader scrolls before the event of that jump too.
      await Promise.resolve()
      assert.equal(element.scrollTop, end(element))
      let place = element.scrollTop - 30
      element.scrollTop = place
      last.append('Second chunk\n')
      last.setAttribute('style', 'height: 120px')
      await frames()

      assert.equal(follower.following, canceled)
      assert.equal(element.scrollTop, canceled ? end(element) : place)
      assert.deepEqual(log, [{ following: false, cause: 'reader' }])
    }
  })

  it('keeps following content that shrinks, which lowers scrollTop without a reader', async (t) => {
    let log: Log[] = []
    let { element, follower } = await setup(t, {}, { log })
    let last = element.querySelector('#last')!
    for (let height of [200, 20, 160]) {
      last.textContent = `${height}px`
      last.setAttribute('style', `height: ${height}px`)
      await Promise.resolve()
      assert.equal(element.scrollTop, end(element))
    }
    await frames()
    assert.equal(follower.following, true)
    assert.deepEqual(log, [])
  })

  it('follows text streamed into one text node of a surface whose size stays', async (t) => {
    let follower = createScrollFollow()
    let log = document.createElement('pre')
    Object.assign(log.style, { height: '100px', overflowY: 'auto', margin: '0', whiteSpace: 'pre' })
    let output = document.createTextNode(Array.from({ length: 8 }, (_, index) => `Line ${index + 1}`).join('\n'))
    log.append(output)
    document.body.append(log)
    t.after(() => log.remove())
    let attachment = new AbortController()
    t.after(() => attachment.abort())
    follower.attach(log, attachment.signal)
    assert.equal(log.scrollTop, end(log))

    for (let chunk = 0; chunk < 3; chunk++) {
      let before = end(log)
      output.appendData(`\nChunk ${chunk + 1}\nChunk ${chunk + 1} more`)
      await frames()
      assert.ok(end(log) > before)
      assert.equal(log.scrollTop, end(log))
    }
  })

  it('keeps following for a gesture toward the start while the surface has nowhere to scroll', async (t) => {
    let log: Log[] = []
    let follower = createScrollFollow()
    let host = document.createElement('div')
    Object.assign(host.style, { height: '100px', overflowY: 'auto' })
    host.tabIndex = 0
    host.addEventListener(ScrollFollowChangeEvent.type, (event) => {
      let change = event as ScrollFollowChangeEvent
      log.push({ following: change.following, cause: change.cause })
    })
    document.body.append(host)
    t.after(() => host.remove())
    let attachment = new AbortController()
    t.after(() => attachment.abort())
    follower.attach(host, attachment.signal)

    for (let key of ['ArrowUp', 'PageUp', 'Home', ' ']) {
      host.dispatchEvent(new KeyboardEvent('keydown', { key, shiftKey: key === ' ', bubbles: true, cancelable: true }))
    }
    host.dispatchEvent(new WheelEvent('wheel', { deltaY: -60, bubbles: true, cancelable: true }))
    if (typeof Touch === 'function' && canTouch(host)) {
      host.dispatchEvent(new TouchEvent('touchstart', { touches: [touch(host, 20)], bubbles: true }))
      host.dispatchEvent(new TouchEvent('touchmove', { touches: [touch(host, 50)], bubbles: true, cancelable: true }))
    }
    await frames()
    assert.equal(follower.following, true)

    host.innerHTML = '<p style="height: 300px; margin: 0">Output</p>'
    await frames()
    assert.ok(end(host) > 0)
    assert.equal(host.scrollTop, end(host))
    assert.deepEqual(log, [])
  })

  it('follows again after an explicit jump, or once the reader is back at the end', async (t) => {
    let log: Log[] = []
    let { $, act, element, follower } = await setup(t, {}, { log })
    await wheelUp(element)

    assert.equal(follower.scrollToEnd(), true)
    await frames()
    assert.equal(follower.following, true)
    await act(() => $('#add')!.click())
    await frames()
    assert.equal(element.scrollTop, end(element))

    await wheelUp(element)
    element.scrollTop = end(element)
    await frames()
    assert.equal(follower.following, true)
    await act(() => $('#stream')!.click())
    await frames()
    assert.equal(element.scrollTop, end(element))

    assert.deepEqual(log, [
      { following: false, cause: 'reader' },
      { following: true, cause: 'command' },
      { following: false, cause: 'reader' },
      { following: true, cause: 'reader' },
    ])
  })

  it('stops for a drag of the scrollbar and the scroll keys toward the start, not for keys in a field or a canceled key', async (t) => {
    let { element, follower, $ } = await setup(t, { threshold: 4 })

    element.scrollTop = 0
    await frames()
    assert.equal(follower.following, false, 'a scroll toward the start without a gesture, as a scrollbar drag')

    for (let key of ['ArrowUp', 'PageUp', 'Home', ' ']) {
      follower.scrollToEnd()
      await frames()
      let event = new KeyboardEvent('keydown', { key, shiftKey: key === ' ', bubbles: true, cancelable: true })
      assert.equal(element.dispatchEvent(event), true, `${key} keeps its default action`)
      assert.equal(follower.following, false, key)
    }

    follower.scrollToEnd()
    await frames()
    $('#field')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true, cancelable: true }))
    let canceled = new KeyboardEvent('keydown', { key: 'PageUp', bubbles: true, cancelable: true })
    canceled.preventDefault()
    element.dispatchEvent(canceled)
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }))
    element.dispatchEvent(new WheelEvent('wheel', { deltaY: 60, bubbles: true, cancelable: true }))
    assert.equal(follower.following, true)
  })

  it('lets a listener cancel a change, and a release stays until a jump', async (t) => {
    let log: Log[] = []
    let veto = (event: ScrollFollowChangeEvent) => event.cause === 'reader' && !event.following
    let { $, act, element, follower } = await setup(t, {}, { log, veto })

    await wheelUp(element)
    assert.equal(follower.following, true)
    await act(() => $('#add')!.click())
    await frames()
    assert.equal(element.scrollTop, end(element), 'the canceled change keeps following')

    assert.equal(follower.release(), true)
    await act(() => $('#add')!.click())
    await frames()
    assert.ok(element.scrollTop < end(element))
    assert.deepEqual(log.at(-1), { following: false, cause: 'command' })
  })

  it('starts in place when asked, and reports reaching the end', async (t) => {
    let states: string[] = []
    let { element, follower } = await setup(t, { following: false })
    follower.subscribe((state) => void states.push(`${state.following} ${state.atEnd}`))
    assert.equal(element.scrollTop, 0)
    assert.equal(follower.atEnd, false)

    element.scrollTop = end(element)
    await frames()
    assert.equal(follower.following, true)
    assert.deepEqual(states, ['true true'])
  })

  it('cleans up when the mixin leaves a surface that stays, and when the follower ends', async (t) => {
    let calls = 0
    let { $, act, element, follower } = await setup(t)
    follower.subscribe(() => void calls++)

    await act(() => $('#detach')!.click())
    await frames()
    let place = element.scrollTop
    await act(() => $('#add')!.click())
    await act(() => $('#stream')!.click())
    await frames()
    element.dispatchEvent(new WheelEvent('wheel', { deltaY: -60, bubbles: true, cancelable: true }))
    element.scrollTop = 0
    await frames()

    assert.equal(follower.scrollToEnd(), false)
    assert.equal(follower.following, true)
    assert.equal(calls, 0)
    assert.ok(place < end(element))

    let controller = new AbortController()
    let ending = createScrollFollow({ signal: controller.signal })
    let host = document.createElement('div')
    Object.assign(host.style, { height: '50px', overflowY: 'auto' })
    host.innerHTML = '<p style="height: 200px; margin: 0">Long</p>'
    document.body.append(host)
    t.after(() => host.remove())
    let attachment = new AbortController()
    ending.attach(host, attachment.signal)
    assert.equal(host.scrollTop, end(host))
    controller.abort()
    host.append(Object.assign(document.createElement('p'), { textContent: 'More' }))
    await frames()
    assert.ok(host.scrollTop < end(host))
    assert.equal(ending.scrollToEnd(), false)
  })
})
