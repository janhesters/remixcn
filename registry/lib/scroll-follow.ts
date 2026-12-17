// RemixCN Scroll follow: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin } from 'remix/component'
import type { MixinFactory } from 'remix/component'

import { defineChangeEvent } from '#remixcn/lib/state.ts'
import type { ChangeEventOf } from '#remixcn/lib/state.ts'

// Keeps a native scroll surface at its end while new content arrives, as a
// transcript or a streamed log does. A reader who scrolls toward the start
// stops it and keeps their place. Scrolling back to the end, or an explicit
// jump, starts it again. It never moves focus, and it renders nothing on the
// server: the surface scrolls as usual without JavaScript. What the surface
// shows while it follows, such as a jump button or a fade, stays the
// caller's.

/** What started or stopped following: the reader's own scrolling, or a call of the caller's. */
export type ScrollFollowCause = 'reader' | 'command'

/**
 * Proposes that the surface start or stop following its end. It bubbles from
 * the surface and is cancelable: `preventDefault()` keeps the current state,
 * such as a caller that holds a turn near the top while its reply streams.
 */
export const ScrollFollowChangeEvent = defineChangeEvent(
  'remixcn:scroll-follow-change',
  (following: boolean, cause: ScrollFollowCause) => ({ following, cause }),
)
export type ScrollFollowChangeEvent = ChangeEventOf<typeof ScrollFollowChangeEvent>

/** Listens for ScrollFollowChangeEvent on the element it's mixed into and inside it. */
export const onScrollFollowChange = ScrollFollowChangeEvent.on

export interface ScrollFollowState {
  /** The surface follows its end: content that grows it scrolls it there. */
  following: boolean
  /** The surface is within the threshold of its end now. */
  atEnd: boolean
}

export interface ScrollFollowOptions {
  /** Starts following, so the surface opens at its end. Defaults to true. */
  following?: boolean
  /** Pixels from the end that still count as being at it. Defaults to 8. */
  threshold?: number
  /** Ends the follower, such as the owner's `handle.signal`: it forgets every listener. */
  signal?: AbortSignal
}

export interface ScrollToEndOptions {
  /** The native scroll behavior. Defaults to auto. Smooth turns instant for reduced motion. */
  behavior?: ScrollBehavior
}

/**
 * One scroll surface's following. Make it in setup and attach the surface
 * with `followScroll()`, or with `attach()` on any DOM.
 */
export interface ScrollFollow extends Readonly<ScrollFollowState> {
  /**
   * Scrolls to the end and proposes following again, as a jump button does.
   * Returns false while no surface is attached.
   */
  scrollToEnd(options?: ScrollToEndOptions): boolean
  /** Proposes to stop following, so the surface stays where it is. Returns whether it stopped. */
  release(): boolean
  /** Calls `listener` whenever `following` or `atEnd` changes. */
  subscribe(listener: (state: ScrollFollowState) => void, signal?: AbortSignal): void
  /** Watches `surface` until `signal` aborts. A second surface replaces the first. */
  attach(surface: HTMLElement, signal: AbortSignal): void
}

// Two scroll positions this close are the same, for zoom and HiDPI rounding.
const epsilon = 0.5
// Keys that scroll a surface toward its start.
const upKeys = new Set(['ArrowUp', 'PageUp', 'Home'])

function prefersReducedMotion() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

function maxScrollTop(surface: HTMLElement) {
  return Math.max(0, surface.scrollHeight - surface.clientHeight)
}

// A key in a field scrolls the field, not the surface around it.
function isEditable(target: EventTarget | null) {
  if (!(target instanceof Element)) return false
  return target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])') !== null
}

function isUpKey(event: KeyboardEvent) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || isEditable(event.target)) return false
  return upKeys.has(event.key) || (event.key === ' ' && event.shiftKey)
}

/** Makes one surface's following. Nothing happens until a surface is attached. */
export function createScrollFollow({
  following: initial = true,
  threshold = 8,
  signal,
}: ScrollFollowOptions = {}): ScrollFollow {
  let following = initial
  let atEnd = false
  let surface: HTMLElement | undefined
  let lastTop = 0
  let ended = signal?.aborted ?? false
  let listeners = new Set<(state: ScrollFollowState) => void>()
  let detach: AbortController | undefined

  signal?.addEventListener(
    'abort',
    () => {
      ended = true
      detach?.abort()
      listeners.clear()
    },
    { once: true },
  )

  function measureAtEnd() {
    if (!surface) return false
    return surface.scrollHeight - surface.scrollTop - surface.clientHeight <= threshold
  }

  function commit() {
    let next = measureAtEnd()
    if (next === atEnd) return
    atEnd = next
    notify()
  }

  function notify() {
    let state = { following, atEnd }
    for (let listener of listeners) listener(state)
  }

  function propose(next: boolean, cause: ScrollFollowCause) {
    if (ended) return false
    if (following === next) return true
    if (surface && !surface.dispatchEvent(new ScrollFollowChangeEvent(next, cause))) return false
    following = next
    atEnd = measureAtEnd()
    notify()
    return true
  }

  // Instant, also under the page's `scroll-behavior: smooth`, so each chunk lands at once.
  // A reader's scroll toward the start, such as a scrollbar drag, can wait for its event while a chunk lands, so it
  // counts here too. Content that shrank also lowers scrollTop, but leaves it at the end.
  function follow() {
    if (!surface || ended) return
    if (following && surface.scrollTop < lastTop - threshold && !measureAtEnd()) propose(false, 'reader')
    if (following) {
      let end = maxScrollTop(surface)
      if (Math.abs(surface.scrollTop - end) > epsilon) surface.scrollTo({ top: end, behavior: 'instant' })
      lastTop = surface.scrollTop
    }
    commit()
  }

  function scrolled() {
    if (!surface) return
    let top = surface.scrollTop
    // Content that grows past the end also leaves it, but only a reader moves scrollTop toward the start.
    let up = top < lastTop - epsilon
    lastTop = top
    let end = measureAtEnd()
    if (following && up && !end) propose(false, 'reader')
    else if (!following && end && !up) propose(true, 'reader')
    commit()
  }

  let follower: ScrollFollow = {
    get following() {
      return following
    },
    get atEnd() {
      return atEnd
    },

    scrollToEnd({ behavior = 'auto' } = {}) {
      if (!surface || ended) return false
      propose(true, 'command')
      let smooth = behavior === 'smooth' && !prefersReducedMotion()
      surface.scrollTo({
        top: maxScrollTop(surface),
        behavior: behavior === 'smooth' && !smooth ? 'instant' : behavior,
      })
      commit()
      return true
    },

    release() {
      return propose(false, 'command') && !following
    },

    subscribe(listener, listenerSignal) {
      if (ended || listenerSignal?.aborted) return
      let entry = (state: ScrollFollowState) => listener(state)
      listeners.add(entry)
      listenerSignal?.addEventListener('abort', () => listeners.delete(entry), { once: true })
    },

    attach(node, attachSignal) {
      if (ended || attachSignal.aborted) return
      detach?.abort()
      let attachment = new AbortController()
      detach = attachment
      attachSignal.addEventListener('abort', () => attachment.abort(), { once: true, signal: attachment.signal })
      surface = node
      lastTop = node.scrollTop

      // The surface's own size, and each child's, so a reply streaming inside a row counts too.
      let sizes = new ResizeObserver(follow)
      let observed = new Set<Element>()
      function observeChildren() {
        let children = new Set(node.children)
        for (let child of observed) {
          if (children.has(child)) continue
          sizes.unobserve(child)
          observed.delete(child)
        }
        for (let child of children) {
          if (observed.has(child)) continue
          sizes.observe(child)
          observed.add(child)
        }
      }
      sizes.observe(node)
      observeChildren()

      // Text that streams into a node already there, as a log's one text node, resizes nothing in a fixed-height surface.
      let rows = new MutationObserver((records) => {
        if (records.some((record) => record.type === 'childList' && record.target === node)) observeChildren()
        follow()
      })
      rows.observe(node, { childList: true, subtree: true, characterData: true })

      // Passive, so they never hold up scrolling. A gesture toward the start stops
      // following before the scroll it starts, so a chunk that lands first can't undo it.
      // A surface already at its start has nowhere to go, so it keeps following.
      let listen = { passive: true, signal: attachment.signal }
      let touchY: number | undefined
      function reach() {
        if (node.scrollTop > epsilon) propose(false, 'reader')
      }
      node.addEventListener('scroll', scrolled, listen)
      node.addEventListener(
        'wheel',
        (event) => {
          if (!event.defaultPrevented && !event.ctrlKey && event.deltaY < 0) reach()
        },
        listen,
      )
      node.addEventListener(
        'touchstart',
        (event) => {
          touchY = event.touches.length === 1 ? event.touches[0]?.clientY : undefined
        },
        listen,
      )
      node.addEventListener(
        'touchmove',
        (event) => {
          let y = event.touches.length === 1 ? event.touches[0]?.clientY : undefined
          if (touchY === undefined || y === undefined) return
          // A finger that moves down drags the content toward its start.
          if (!event.defaultPrevented && y > touchY) reach()
          touchY = y
        },
        listen,
      )
      node.addEventListener(
        'keydown',
        (event) => {
          if (isUpKey(event)) reach()
        },
        listen,
      )

      attachment.signal.addEventListener(
        'abort',
        () => {
          sizes.disconnect()
          rows.disconnect()
          observed.clear()
          if (detach === attachment) detach = undefined
          if (surface === node) surface = undefined
        },
        { once: true },
      )

      if (following) follow()
      else commit()
    },
  }

  return follower
}

const followMixin = createMixin<HTMLElement, [follower: ScrollFollow]>(
  (handle) => {
    let host: HTMLElement | undefined
    let follower: ScrollFollow | undefined
    let attached: { follower: ScrollFollow; controller: AbortController } | undefined

    function sync() {
      if (attached && (attached.follower !== follower || !host)) {
        attached.controller.abort()
        attached = undefined
      }
      if (!attached && host && follower) {
        attached = { follower, controller: new AbortController() }
        follower.attach(host, attached.controller.signal)
      }
    }

    handle.addEventListener('insert', (event) => {
      host = event.node
      sync()
    })

    handle.addEventListener('remove', () => {
      host = undefined
      sync()
    })

    return (next) => {
      if (next !== follower) {
        follower = next
        if (host) handle.queueTask(sync)
      }
      return handle.element
    }
  },
  { ssr: false },
)

/**
 * Makes its host, a native scroll container, follow its end with `follower`,
 * from its insertion until its removal or this mixin's. Another follower in a
 * later render takes its place. It adds nothing to the server HTML.
 */
export const followScroll: MixinFactory<HTMLElement, [follower: ScrollFollow]> = followMixin
