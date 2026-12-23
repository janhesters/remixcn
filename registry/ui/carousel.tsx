// RemixCN Carousel: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, Fragment, on, ref } from 'remix/component'
import type { Handle, MixInput, RemixElement, RemixNode } from 'remix/component'

import { drag, dragCancelType, dragEndType, dragMoveType, dragStartType } from '#remixcn/lib/gesture.ts'
import type { PointerDragEvent } from '#remixcn/lib/gesture.ts'
import { createRegistry, defineChangeEvent, readContext, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, ContextReader, Registry } from '#remixcn/lib/state.ts'
import { mergeStyles, mirrorInRtl } from '#remixcn/lib/styles.ts'

// A carousel is a native scroll container with CSS scroll snapping, so it
// scrolls by touch, trackpad and keyboard before any script runs. In the
// browser, carousel.Context measures the snap positions, tracks the selected
// one, and adds the buttons, keys, mouse drag, autoplay and announcements to
// the elements you render with its role mixins. It replaces Embla, which
// moves slides with transforms.

export type CarouselOrientation = 'horizontal' | 'vertical'
export type CarouselAlign = 'start' | 'center' | 'end'
export type CarouselDirection = 'ltr' | 'rtl'

/**
 * Why the selected snap or the number of snaps changed: `'init'` once the
 * carousel runs in the browser, `'user'` for its buttons, keys, mouse drags,
 * touch, wheel and focus, `'api'` for CarouselApi calls, `'autoplay'` for
 * automatic rotation, and `'layout'` when a resize or added and removed
 * slides change the snaps.
 */
export type CarouselSelectReason = 'init' | 'user' | 'api' | 'autoplay' | 'layout'

/**
 * Autoplay's state: `'running'` while it rotates, `'paused'` while hover,
 * focus, a hidden page or reduced motion holds it, and `'stopped'` once a
 * pointer left the carousel, a touch pressed it, or pause() or the toggle
 * stopped it.
 */
export type CarouselAutoplayState = 'running' | 'paused' | 'stopped'

/**
 * Tells, from the element with carousel.root(), that the selected snap or
 * the number of snaps changed, and once that the carousel runs in the
 * browser. It bubbles, so check `event.target` when you listen above a nested
 * carousel. The scroll moved already, so `preventDefault()` changes nothing.
 * It takes the place of Embla's `select`, `init` and `reInit` events.
 */
export const CarouselSelectEvent = defineChangeEvent(
  'remixcn:carousel-select',
  (index: number, previousIndex: number, snapCount: number, reason: CarouselSelectReason) => ({
    index,
    previousIndex,
    snapCount,
    reason,
  }),
)
export type CarouselSelectEvent = ChangeEventOf<typeof CarouselSelectEvent>

/** Listens for CarouselSelectEvent on the element it's mixed into and inside it. */
export const onCarouselSelect = CarouselSelectEvent.on

/** The texts the carousel writes itself. Pass your own to translate them. */
export interface CarouselMessages {
  /** A slide's name when you give it no aria-label, such as "2 of 5". */
  slide(position: number, count: number): string
  /** What the carousel announces after a change that isn't automatic, such as "Slide 2 of 5". */
  selected(first: number, last: number, count: number): string
  /** The previous button's name when you give it no aria-label. */
  previous: string
  /** The next button's name when you give it no aria-label. */
  next: string
  /** The autoplay toggle's name while autoplay rotates. */
  stopRotation: string
  /** The autoplay toggle's name while autoplay is stopped. */
  startRotation: string
}

export const defaultCarouselMessages: CarouselMessages = {
  slide: (position, count) => `${position} of ${count}`,
  selected: (first, last, count) =>
    first === last ? `Slide ${first} of ${count}` : `Slides ${first} to ${last} of ${count}`,
  previous: 'Previous slide',
  next: 'Next slide',
  stopRotation: 'Stop slide rotation',
  startRotation: 'Start slide rotation',
}

export interface CarouselContentOptions {
  /**
   * The number of slides in the content, for their names on the server, such
   * as "2 of 5". carousel.Context counts the slides you pass it itself; give
   * the count where your own component renders the content, since a mixin
   * never sees its element's children.
   */
  count?: number
}

export interface CarouselAutoplayOptions {
  /** How long each snap shows before the next, in milliseconds. 4000 by default, as Embla's Autoplay. */
  delay?: number
}

export interface CarouselScrollOptions {
  /** Jumps instead of scrolling smoothly. With reduced motion the carousel always jumps. */
  instant?: boolean
}

/**
 * The carousel's imperative API. setApi hands it over once the carousel runs
 * in the browser. After the carousel is removed, `connected` is false, the
 * methods do nothing, and no more events fire.
 */
export interface CarouselApi {
  /** The element with carousel.root(), which dispatches CarouselSelectEvent. */
  readonly root: HTMLElement
  readonly connected: boolean
  /** The selected snap, from 0. */
  readonly selectedIndex: number
  /** The snap selected before the last change. */
  readonly previousIndex: number
  /** How many snap positions there are. With several slides in view, fewer than the slides. */
  readonly snapCount: number
  /** The slide elements, in order. */
  readonly slides: HTMLElement[]
  /** The indexes of the slides a snap shows from its start. */
  slidesInSnap(index: number): number[]
  readonly canScrollPrevious: boolean
  readonly canScrollNext: boolean
  scrollTo(index: number, options?: CarouselScrollOptions): void
  scrollPrevious(options?: CarouselScrollOptions): void
  scrollNext(options?: CarouselScrollOptions): void
  /** Whether autoplay should rotate: true until a pointer that leaves, a touch, pause() or the toggle stops it. */
  readonly playing: boolean
  /** undefined without autoplay. */
  readonly autoplayState: CarouselAutoplayState | undefined
  /** Starts autoplay, at once, also while the pointer or focus is on the carousel. */
  play(): void
  /** Stops autoplay until play() or the toggle starts it again. */
  pause(): void
}

export interface CarouselContextProps {
  /** Scrolls sideways, or up and down. Up and Down then work beside Left and Right. */
  orientation?: CarouselOrientation
  /** Where a snap lines a slide up in the view: its start, its center or its end (defaults to `'center'`, as Embla). */
  align?: CarouselAlign
  /** Lets the buttons, keys, API and autoplay go from the last snap to the first, and back. */
  loop?: boolean
  /** The snap to show once the carousel runs in the browser. The server shows the first. */
  startIndex?: number
  /** Rotates the snaps on its own. Off by default. */
  autoplay?: boolean | CarouselAutoplayOptions
  /** Lets a mouse drag the slides. On by default; touch always scrolls natively. */
  mouseDrag?: boolean
  /** Receives the API once the carousel runs in the browser. */
  setApi?: (api: CarouselApi) => void
  /** Translates the slide names, the button names and the announcements. */
  messages?: Partial<CarouselMessages>
  children?: RemixNode
}

/**
 * What carousel.Context shares with its parts, and with parts you build on
 * it, in place of shadcn's useCarousel(). Read it with getCarouselState()
 * while a part renders: the parts render again on every change.
 */
export interface CarouselState {
  readonly orientation: CarouselOrientation
  readonly align: CarouselAlign
  readonly loop: boolean
  /** Whether the carousel runs in the browser yet. Until then, its controls are disabled. */
  readonly ready: boolean
  readonly selectedIndex: number
  readonly snapCount: number
  /** The slides of the selected snap, by index. */
  readonly selectedSlides: readonly number[]
  readonly canScrollPrevious: boolean
  readonly canScrollNext: boolean
  /** Whether the carousel has autoplay. */
  readonly autoplay: boolean
  readonly playing: boolean
  readonly autoplayState: CarouselAutoplayState | undefined
  /** Whether a mouse drags the slides now. */
  readonly dragging: boolean
  readonly messages: CarouselMessages
  /** The API, once the carousel runs in the browser. */
  readonly api: CarouselApi | undefined
  scrollTo(index: number): void
  scrollPrevious(): void
  scrollNext(): void
  play(): void
  pause(): void
}

interface SlidePosition {
  position: number
  count: number
}

interface CarouselInternals extends CarouselState {
  readonly slides: Registry<true>
  attachRoot(element: HTMLElement, signal: AbortSignal): void
  attachContent(element: HTMLElement, signal: AbortSignal): void
  /** Starts counting the slides of the content's render, for their names before they're in the document. */
  countSlides(count: number | undefined): void
  /** The position of a slide: its place among the registered slides, its place in this render, or undefined while unknown. */
  slidePosition(node: Element | undefined): SlidePosition | undefined
  /** The drag events of carousel.content(). */
  dragStart(event: PointerDragEvent): void
  dragMove(event: PointerDragEvent): void
  dragEnd(cancelled: boolean): void
  canDrag(press: PointerEvent): boolean
  /** Whether a mouse press that may drag is down, so a link's or an image's native drag stays out. */
  readonly pressed: boolean
  keyDown(event: KeyboardEvent): void
  hover(hovered: boolean): void
  /** A touch pressed the carousel. */
  touched(): void
  focusEntered(): void
  focusLeft(): void
}

const internals = new WeakMap<CarouselState, CarouselInternals>()

/** The state of the nearest carousel.Context. Throws when `part` sits outside one. */
export function getCarouselState(handle: ContextReader, part: string): CarouselState {
  let state = readContext<CarouselState>(handle, CarouselContext)
  if (!state) throw new Error(`${part} must sit inside carousel.Context`)
  return state
}

function inside(handle: ContextReader, part: string) {
  return internals.get(getCarouselState(handle, part))!
}

/** A slide's place, measured along the scroll axis from the start of the scrolled content. */
export interface CarouselSlideBox {
  start: number
  size: number
}

/** A scroll position the carousel stops at, and the slides it shows from its start. */
export interface CarouselSnap {
  position: number
  slides: number[]
}

// Positions closer than this count as one, as scroll positions round to pixels.
const tolerance = 1

/**
 * The snap positions of slides in a view, as CSS scroll snapping finds them:
 * each slide lines up by `align` and stops at the ends of the scroll range,
 * and slides that land on one position share a snap. Embla calls this
 * `containScroll: 'trimSnaps'`.
 */
export function carouselSnaps(
  slides: CarouselSlideBox[],
  viewSize: number,
  maxScroll: number,
  align: CarouselAlign,
): CarouselSnap[] {
  let snaps: CarouselSnap[] = []

  slides.forEach((slide, index) => {
    let offset = align === 'start' ? 0 : align === 'center' ? (viewSize - slide.size) / 2 : viewSize - slide.size
    let position = Math.min(Math.max(slide.start - offset, 0), maxScroll)
    let last = snaps[snaps.length - 1]
    if (last && Math.abs(last.position - position) < tolerance) last.slides.push(index)
    else snaps.push({ position, slides: [index] })
  })

  return snaps
}

/** The snap closest to a scroll position, the earlier one on a tie. */
export function nearestSnap(snaps: CarouselSnap[], position: number): number {
  let nearest = 0
  snaps.forEach((snap, index) => {
    let best = snaps[nearest] as CarouselSnap
    if (Math.abs(snap.position - position) < Math.abs(best.position - position)) nearest = index
  })
  return nearest
}

function sameSnaps(a: CarouselSnap[], b: CarouselSnap[]) {
  return (
    a.length === b.length &&
    a.every((snap, index) => {
      let other = b[index] as CarouselSnap
      return Math.abs(snap.position - other.position) < tolerance && snap.slides.join() === other.slides.join()
    })
  )
}

/** The snap one step away, stopping at the ends, or wrapping around them in a loop. */
export function stepSnap(index: number, step: -1 | 1, count: number, loop: boolean): number {
  if (count <= 0) return 0
  let next = index + step
  if (loop) return (next + count) % count
  return Math.min(Math.max(next, 0), count - 1)
}

/** The step an arrow key takes: Left and Right, swapped in right-to-left text, and in a column Up and Down too. */
export function carouselKeyStep(
  key: string,
  orientation: CarouselOrientation,
  direction: CarouselDirection,
): -1 | 1 | undefined {
  if (orientation === 'vertical' && key === 'ArrowUp') return -1
  if (orientation === 'vertical' && key === 'ArrowDown') return 1
  let back = direction === 'rtl' ? 'ArrowRight' : 'ArrowLeft'
  let onward = direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
  return key === back ? -1 : key === onward ? 1 : undefined
}

export interface AutoplayConditions {
  enabled: boolean
  playing: boolean
  ready: boolean
  snapCount: number
  hovered: boolean
  focused: boolean
  hidden: boolean
  reducedMotion: boolean
}

/** Whether autoplay rotates now: it's on and playing, and no hover, focus, hidden page or reduced motion holds it. */
export function autoplayRuns(conditions: AutoplayConditions): boolean {
  let { enabled, playing, ready, snapCount, hovered, focused, hidden, reducedMotion } = conditions
  return enabled && playing && ready && snapCount > 1 && !hovered && !focused && !hidden && !reducedMotion
}

const defaultDelay = 4000
// A mouse moves this far before a press becomes a drag, so clicks stay clicks.
const dragThreshold = 8
// A drag this long moves on one snap, even when it ends nearer the snap it started from.
const flickDistance = 24
// Without a scrollend event, a scroll counts as done this long after its last
// scroll event. The carousel's own scrolls get longer to start moving. Its
// smooth ones wait for their scrollend where the engine sends one: the
// timer runs on the page's clock, which can get ahead of the engine's smooth
// scroll, such as on a page busy for a second or under a test's fake clock.
const settleDelay = 150
const ownScrollDelay = 1000

// Keys inside these controls belong to them, so the carousel leaves the arrows alone.
const arrowKeyRoles = ['combobox', 'grid', 'listbox', 'menu', 'menubar', 'radiogroup', 'scrollbar', 'slider']
const arrowKeyOwners = [
  'input',
  'textarea',
  'select',
  '[contenteditable]:not([contenteditable="false"])',
  ...[...arrowKeyRoles, 'spinbutton', 'tablist', 'textbox', 'tree', 'treegrid'].map((role) => `[role="${role}"]`),
].join(', ')

// A mouse press on these never starts a drag, so fields keep their own pointer behavior.
const dragExcluded = 'input, textarea, select, option, [contenteditable]:not([contenteditable="false"])'

// The status region the root adds once it runs, hidden but read aloud.
const statusStyle =
  'position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0'

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function delayOf(autoplay: CarouselContextProps['autoplay']) {
  let delay = typeof autoplay === 'object' ? autoplay.delay : undefined
  return delay !== undefined && Number.isFinite(delay) && delay > 0 ? delay : defaultDelay
}

function isElement(node: unknown): node is RemixElement {
  return typeof node === 'object' && node !== null && '$rmx' in node
}

// How many elements the content holds, with arrays and fragments flattened: one slide each.
function countElements(children: unknown): number {
  if (Array.isArray(children)) return children.reduce((sum: number, child) => sum + countElements(child), 0)
  if (!isElement(children)) return 0
  return children.type === Fragment ? countElements(children.props.children) : 1
}

// The descriptors carousel.content() made, so the Context finds its content among the elements you pass it.
const contentDescriptors = new WeakSet<object>()

function hasContent(mix: unknown): boolean {
  if (Array.isArray(mix)) return mix.some(hasContent)
  return typeof mix === 'object' && mix !== null && contentDescriptors.has(mix)
}

// The slides of the content in the elements you pass carousel.Context, so the
// server names them with their count before they're in any document. A
// content another component renders, or a nested carousel's, isn't in them.
function slideCount(children: unknown): number | undefined {
  if (Array.isArray(children)) {
    for (let child of children) {
      let count = slideCount(child)
      if (count !== undefined) return count
    }
    return undefined
  }
  if (!isElement(children) || children.type === CarouselContext) return undefined
  if (typeof children.type === 'string' && hasContent(children.props.mix)) return countElements(children.props.children)
  return slideCount(children.props.children)
}

/**
 * Holds the state the parts of one carousel share: the snaps, the selected
 * one, autoplay and the API. It renders no element. Its parts run in the
 * browser inside your client entry. Before that, the slides scroll with the
 * system's scrollbar, touch and keys, and the buttons are disabled.
 */
function CarouselContext(handle: Handle<CarouselContextProps, CarouselState>) {
  let root: HTMLElement | undefined
  let viewport: HTMLElement | undefined
  let status: HTMLElement | undefined
  let ready = false
  let snaps: CarouselSnap[] = []
  let slideList: HTMLElement[] = []
  let selected = 0
  let previous = 0
  // A scroll the carousel started, until it settles. Scroll events don't change the selection meanwhile.
  let pending: number | undefined
  let pendingReason: CarouselSelectReason = 'user'
  let pendingSmooth = false
  // Where the carousel's own smooth scroll started, and how far toward its target it got.
  let pendingFrom = 0
  let pendingProgress = 0
  // Whether the engine sends scrollend events.
  let scrollEnds = false
  let announce = false
  // The slides the live region named last, so it can name them again in new messages.
  let announced: [first: number, last: number, count: number] | undefined
  let settleTimer: ReturnType<typeof setTimeout> | undefined
  let measured:
    | {
        orientation: CarouselOrientation
        align: CarouselAlign
        direction: CarouselDirection
        size: string
        slides: number
      }
    | undefined

  // The slides of one render, counted before they're in the document, so the server names them.
  let renderCount: number | undefined
  let renderPosition = 0

  let dragFrom: { scroll: number; index: number } | undefined
  let dragging = false
  let pressed = false
  let restoreSnapping = false
  // Where a finger touched down, until its first moves show which way it scrolls.
  let touchStart: { x: number; y: number } | undefined

  let autoplayEnabled = Boolean(handle.props.autoplay)
  let playing = autoplayEnabled
  let hovered = false
  let focused = false
  let hidden = false
  // Asked anew each time: a preference can change just before a press, and
  // WebKit updates an existing query's matches, and sends its change event,
  // only at its next rendering step.
  let reducedMotionQuery = '(prefers-reduced-motion: reduce)'
  let reducedMotion = () => Boolean(root?.ownerDocument.defaultView?.matchMedia(reducedMotionQuery).matches)
  let timer: ReturnType<typeof setTimeout> | undefined
  let renderedAutoplay: CarouselAutoplayState | undefined

  let api: CarouselApi | undefined
  let slides = createRegistry<true>({ signal: handle.signal })

  let update = () => {
    if (!handle.signal.aborted) void handle.update()
  }

  let orientation = () => handle.props.orientation ?? 'horizontal'
  let align = () => handle.props.align ?? 'center'
  let horizontal = () => orientation() === 'horizontal'
  let direction = (): CarouselDirection => (viewport && getComputedStyle(viewport).direction === 'rtl' ? 'rtl' : 'ltr')
  let live = () => ready && !handle.signal.aborted && viewport !== undefined
  let messages = (): CarouselMessages => ({ ...defaultCarouselMessages, ...handle.props.messages })

  // Scroll positions are logical: they grow from the start edge, also in right-to-left text.
  function scrollPosition() {
    if (!viewport) return 0
    if (!horizontal()) return viewport.scrollTop
    return direction() === 'rtl' ? -viewport.scrollLeft : viewport.scrollLeft
  }

  function scrollViewport(position: number, behavior: ScrollBehavior) {
    if (!viewport) return
    if (horizontal()) viewport.scrollTo({ left: direction() === 'rtl' ? -position : position, behavior })
    else viewport.scrollTo({ top: position, behavior })
  }

  function slideElements() {
    return slides
      .entries()
      .map((entry) => entry.node)
      .filter((node): node is HTMLElement => node instanceof HTMLElement && node.isConnected)
  }

  function measure() {
    if (!viewport) return []
    let box = viewport.getBoundingClientRect()
    let position = scrollPosition()
    let rtl = direction() === 'rtl'
    slideList = slideElements()
    let boxes = slideList.map((slide) => {
      let rect = slide.getBoundingClientRect()
      if (!horizontal()) return { start: rect.top - box.top + position, size: rect.height }
      return { start: (rtl ? box.right - rect.right : rect.left - box.left) + position, size: rect.width }
    })
    let view = horizontal() ? viewport.clientWidth : viewport.clientHeight
    let range = horizontal()
      ? viewport.scrollWidth - viewport.clientWidth
      : viewport.scrollHeight - viewport.clientHeight
    // The snaps end where the last slide ends, as in Embla. Content that
    // overflows a slide, such as a long word, still scrolls into view, but
    // makes no snap of its own.
    let end = Math.max(0, ...boxes.map((slide) => slide.start + slide.size))
    let max = Math.max(0, Math.min(range, end - view))
    measured = {
      orientation: orientation(),
      align: align(),
      direction: direction(),
      size: viewportSize(),
      slides: slideList.length,
    }
    return carouselSnaps(boxes, view, max, align())
  }

  function viewportSize() {
    if (!viewport) return ''
    return [viewport.clientWidth, viewport.clientHeight, viewport.scrollWidth, viewport.scrollHeight].join(' ')
  }

  // Whether the snaps describe the layout as it is: a window resize re-snaps,
  // and sends its scroll event before any ResizeObserver callback.
  function measuredLayout() {
    return (
      measured?.size === viewportSize() &&
      measured.slides === slideElements().length &&
      measured.direction === direction()
    )
  }

  function dispatch(reason: CarouselSelectReason) {
    root?.dispatchEvent(new CarouselSelectEvent(selected, previous, snaps.length, reason))
  }

  function select(index: number, reason: CarouselSelectReason) {
    if (index === selected) return
    previous = selected
    selected = index
    if (reason === 'user' || reason === 'api') {
      announce = true
      syncAutoplay(true)
    }
    dispatch(reason)
    update()
  }

  function canScroll(step: -1 | 1) {
    if (!ready || snaps.length < 2) return false
    if (handle.props.loop) return true
    return step < 0 ? selected > 0 : selected < snaps.length - 1
  }

  function scrollToSnap(index: number, reason: CarouselSelectReason, instant = false) {
    if (!live() || snaps.length === 0 || !Number.isFinite(index)) return
    let target = clamp(Math.trunc(index), 0, snaps.length - 1)
    let position = (snaps[target] as CarouselSnap).position
    select(target, reason)
    if (Math.abs(scrollPosition() - position) < tolerance) {
      pending = undefined
      settle()
      return
    }
    pending = target
    pendingReason = reason
    pendingSmooth = !instant && !reducedMotion()
    pendingFrom = scrollPosition()
    pendingProgress = 0
    scrollViewport(position, pendingSmooth ? 'smooth' : 'instant')
    waitForSettle()
  }

  function step(delta: -1 | 1, reason: CarouselSelectReason, instant = false) {
    if (!canScroll(delta)) return
    scrollToSnap(stepSnap(selected, delta, snaps.length, Boolean(handle.props.loop)), reason, instant)
  }

  function waitForSettle() {
    clearTimeout(settleTimer)
    settleTimer = undefined
    if (pending !== undefined && pendingSmooth && scrollEnds) return
    settleTimer = setTimeout(settle, pending === undefined ? settleDelay : ownScrollDelay)
  }

  // A scroll ended: the carousel's own, a touch or wheel scroll, or a drag's last snap.
  function settle() {
    clearTimeout(settleTimer)
    settleTimer = undefined
    if (dragging || !viewport) return
    // Where a scroll of the carousel's own ended counts as its change, so autoplay stays unannounced.
    let reason = pending === undefined ? 'user' : pendingReason
    pending = undefined
    if (restoreSnapping) {
      restoreSnapping = false
      viewport.style.removeProperty('scroll-snap-type')
    }
    // Someone may have scrolled on while the carousel's own scroll ran.
    select(nearestSnap(snaps, scrollPosition()), reason)
    if (announce) {
      announce = false
      let shown = snaps[selected]?.slides ?? []
      let first = (shown[0] ?? 0) + 1
      let last = (shown[shown.length - 1] ?? 0) + 1
      announced = [first, last, slideList.length]
      if (status) status.textContent = messages().selected(...announced)
    }
  }

  // New messages, such as another language's, also reword what the live region said last.
  function rewordStatus() {
    if (!status || !announced) return
    let text = messages().selected(...announced)
    if (status.textContent && status.textContent !== text) status.textContent = text
  }

  function onScroll() {
    if (ready && !measuredLayout()) remeasure('layout')
    else if (!dragging) {
      if (strayed()) handOver()
      if (pending === undefined) select(nearestSnap(snaps, scrollPosition()), 'user')
    }
    if (!dragging) waitForSettle()
  }

  // The carousel's own smooth scroll only moves from where it started toward
  // its target. Past the target, or back the way it came, something else
  // moved it, such as a wheel the browser passed on past a box that contains
  // it, or handed to the running scroll. Firefox carries the speed of a scroll
  // still running into the next for a moment, so turning back counts only
  // once the scroll made headway.
  function strayed() {
    let target = pending === undefined ? undefined : snaps[pending]
    if (!target || !pendingSmooth) return false
    let distance = target.position - pendingFrom
    let progress = (scrollPosition() - pendingFrom) * Math.sign(distance)
    if (progress > Math.abs(distance) + tolerance) return true
    if (pendingProgress >= tolerance && progress < pendingProgress - tolerance) return true
    pendingProgress = Math.max(pendingProgress, progress)
    return false
  }

  // The first slide of the selected snap stays selected and in view when slides come and go or the size changes.
  function remeasure(reason: 'init' | 'layout') {
    if (!ready || !viewport) return
    let count = snaps.length
    let before = selected
    let anchor = slideList[snaps[pending ?? selected]?.slides[0] ?? -1]
    let old = snaps
    snaps = measure()

    let index: number
    if (reason === 'init')
      index = clamp(Math.trunc(handle.props.startIndex ?? 0) || 0, 0, Math.max(0, snaps.length - 1))
    else if (anchor && slideList.includes(anchor)) {
      let slide = slideList.indexOf(anchor)
      index = Math.max(
        0,
        snaps.findIndex((snap) => snap.slides.includes(slide)),
      )
    } else {
      // The slide is gone: as in Embla, the snap keeps its index, so the next slide takes its place.
      index = clamp(pending ?? selected, 0, Math.max(0, snaps.length - 1))
    }

    if (index !== before) {
      previous = before
      selected = index
    }
    // A scroll still on its way aims at an old position, so the carousel jumps to the new one.
    if (!dragging) {
      pending = undefined
      alignTo(index)
    }
    if (reason === 'init' || count !== snaps.length || index !== before) {
      dispatch(reason)
      syncAutoplay()
      update()
    } else if (!sameSnaps(old, snaps)) {
      // Snaps that moved or regrouped their slides, such as after a new
      // alignment, change what the parts show, though no event fires.
      update()
    }
  }

  function alignTo(index: number) {
    let snap = snaps[index]
    if (!snap || Math.abs(scrollPosition() - snap.position) < tolerance) return
    pending = index
    pendingReason = 'layout'
    pendingSmooth = false
    scrollViewport(snap.position, 'instant')
    waitForSettle()
  }

  // A scrollend can belong to an earlier scroll, such as a drag's last move,
  // while the carousel's own scroll still runs. That one settles at its snap,
  // or once the scroll events stop. A scroll that stopped short, such as
  // where focus moved, sends no more of them.
  function onScrollEnd() {
    let target = pending === undefined ? undefined : snaps[pending]
    if (!target || Math.abs(scrollPosition() - target.position) < tolerance) return settle()
    clearTimeout(settleTimer)
    settleTimer = setTimeout(settle, ownScrollDelay)
  }

  // The user takes the carousel's own scroll over: where it ends is their
  // change, announced also when it's the snap the carousel was going to.
  function handOver() {
    pending = undefined
    announce = true
    syncAutoplay(true)
    waitForSettle()
  }

  // A wheel or a finger that scrolls the carousel while its own scroll runs
  // takes the scroll over. One that moves more across the axis than along it
  // scrolls the page instead, one a slide cancelled scrolls nothing, and one
  // a scroll container in a slide can take scrolls that container, so the
  // scroll stays the carousel's. `delta` is the scroll the gesture asks for:
  // positive scrolls right or down.
  function takeOver(target: EventTarget | null, delta: number) {
    if (pending === undefined || dragging || scrollsInside(target, delta)) return
    handOver()
  }

  // The browser gives a wheel or a swipe to the innermost scroll container
  // that can move its way, such as a code block or a nested carousel in a
  // slide. One with overscroll-behavior keeps it at its end too, also when
  // its content fits or it hides its overflow, which no wheel scrolls.
  function scrollsInside(target: EventTarget | null, delta: number) {
    for (let node = target instanceof Element ? target : null; node && node !== viewport; node = node.parentElement) {
      let style = getComputedStyle(node)
      let overflow = horizontal() ? style.overflowX : style.overflowY
      if (overflow !== 'auto' && overflow !== 'scroll' && overflow !== 'hidden') continue
      if ((horizontal() ? style.overscrollBehaviorX : style.overscrollBehaviorY) !== 'auto') return true
      let range = horizontal() ? node.scrollWidth - node.clientWidth : node.scrollHeight - node.clientHeight
      if (overflow === 'hidden' || range < tolerance) continue
      let position = horizontal() ? node.scrollLeft : node.scrollTop
      // In right-to-left text, scrollLeft runs from minus the range to 0.
      let start = horizontal() && style.direction === 'rtl' ? -range : 0
      let room = delta > 0 ? start + range - position : position - start
      if (room >= tolerance) return true
    }
    return false
  }

  function onWheel(event: WheelEvent) {
    let along = horizontal() ? event.deltaX : event.deltaY
    let across = horizontal() ? event.deltaY : event.deltaX
    if (!event.defaultPrevented && Math.abs(along) > Math.abs(across)) takeOver(event.target, along)
  }

  function onTouchStart(event: TouchEvent) {
    let touch = event.touches[0]
    touchStart = undefined
    if (touch && event.touches.length === 1 && !event.defaultPrevented)
      touchStart = { x: touch.clientX, y: touch.clientY }
  }

  // The browser picks the way a swipe scrolls from its first moves, and so
  // does the carousel: once the finger moved as far as a mouse must to drag.
  function onTouchMove(event: TouchEvent) {
    let touch = event.touches[0]
    if (!touchStart || !touch) return
    let x = touch.clientX - touchStart.x
    let y = touch.clientY - touchStart.y
    let along = horizontal() ? x : y
    let across = horizontal() ? y : x
    if (event.defaultPrevented || event.touches.length > 1) touchStart = undefined
    else if (Math.max(Math.abs(along), Math.abs(across)) >= dragThreshold) {
      touchStart = undefined
      // A finger that moves right scrolls the content left.
      if (Math.abs(along) > Math.abs(across)) takeOver(event.target, -along)
    }
  }

  // Layout changes arrive in a ResizeObserver callback,
  // before the scroll events that the browser's re-snapping sends. Measuring
  // right away keeps those events from meeting the old snaps.
  let measureLayout = () => remeasure('layout')

  let observeSlides: (() => void) | undefined
  slides.subscribe(() => {
    observeSlides?.()
    if (ready && viewport) measureLayout()
    else update()
  })

  function attachContent(element: HTMLElement, signal: AbortSignal) {
    viewport = element
    scrollEnds = 'onscrollend' in element
    let probe = element.ownerDocument.createElement('div')
    probe.setAttribute('data-slot', 'carousel-gap')
    probe.setAttribute('aria-hidden', 'true')
    probe.setAttribute('style', gapProbeStyle)
    element.append(probe)
    let resizes = new ResizeObserver(measureLayout)
    let watch = () => {
      if (probe.parentNode !== element) element.append(probe)
      resizes.disconnect()
      resizes.observe(element)
      resizes.observe(probe)
      for (let slide of slideElements()) resizes.observe(slide)
    }
    observeSlides = watch
    watch()

    element.addEventListener('scroll', onScroll, { passive: true, signal })
    element.addEventListener('scrollend', onScrollEnd, { signal })
    element.addEventListener('wheel', onWheel, { passive: true, signal })
    element.addEventListener('touchstart', onTouchStart, { passive: true, signal })
    element.addEventListener('touchmove', onTouchMove, { passive: true, signal })

    signal.addEventListener('abort', () => {
      resizes.disconnect()
      probe.remove()
      if (viewport !== element) return
      viewport = undefined
      observeSlides = undefined
      snaps = []
      slideList = []
      pending = undefined
      restoreSnapping = false
      pressed = false
      dragFrom = undefined
      dragging = false
      clearTimeout(settleTimer)
      if (ready) update()
    })
    if (ready) measureLayout()
  }

  function attachRoot(element: HTMLElement, signal: AbortSignal) {
    root = element
    // The live region joins the root once it runs: a mixin adds no child, and the server's page has nothing to say.
    let region = element.ownerDocument.createElement('div')
    region.setAttribute('data-slot', 'carousel-status')
    region.setAttribute('aria-live', 'polite')
    region.setAttribute('aria-atomic', 'true')
    region.setAttribute('style', statusStyle)
    element.append(region)
    status = region
    signal.addEventListener('abort', () => {
      region.remove()
      if (status === region) status = undefined
      if (root === element) root = undefined
    })
  }

  function canDrag(press: PointerEvent) {
    if (!live() || handle.props.mouseDrag === false || press.pointerType !== 'mouse') return false
    // A part in a slide that cancels its press keeps it.
    if (press.defaultPrevented) return false
    if (press.target instanceof Element && press.target.closest(dragExcluded)) return false
    if (snaps.length < 2) return false
    pressed = true
    let view = press.view ?? window
    let release = new AbortController()
    let lift = () => {
      pressed = false
      release.abort()
    }
    view.addEventListener('pointerup', lift, { capture: true, signal: release.signal })
    view.addEventListener('pointercancel', lift, { capture: true, signal: release.signal })
    return true
  }

  function dragStart(event: PointerDragEvent) {
    if (!viewport || !live()) return
    dragFrom = { scroll: scrollPosition(), index: selected }
    dragging = true
    pending = undefined
    clearTimeout(settleTimer)
    // Snapping would pull every scroll position back to a snap while the mouse moves.
    viewport.style.setProperty('scroll-snap-type', 'none')
    restoreSnapping = true
    viewport.ownerDocument.getSelection()?.removeAllRanges()
    // The move that crosses the threshold starts the drag, and it moves the slides too.
    dragMove(event)
    update()
  }

  function dragMove(event: PointerDragEvent) {
    if (!dragFrom || !viewport) return
    event.pointerEvent?.preventDefault()
    let along = horizontal() ? event.deltaX : event.deltaY
    let sign = horizontal() && direction() === 'rtl' ? -1 : 1
    scrollViewport(dragFrom.scroll - along * sign, 'instant')
  }

  function dragEnd(cancelled: boolean) {
    pressed = false
    let from = dragFrom
    dragFrom = undefined
    if (!from) return
    dragging = false
    // Removed in the middle of a drag: there's nothing left to snap.
    if (!live() || !viewport) return

    let position = scrollPosition()
    let moved = position - from.scroll
    let index = nearestSnap(snaps, position)
    if (!cancelled && index === from.index && Math.abs(moved) > flickDistance) {
      index = clamp(from.index + Math.sign(moved), 0, snaps.length - 1)
    }
    scrollToSnap(index, 'user')
    update()
  }

  function keyDown(event: KeyboardEvent) {
    if (!live() || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    let delta = carouselKeyStep(event.key, orientation(), direction())
    if (!delta) return
    let owner = event.target instanceof Element ? event.target.closest(arrowKeyOwners) : null
    if (owner && root?.contains(owner)) return
    event.preventDefault()
    step(delta, 'user')
  }

  function autoplayState(): CarouselAutoplayState | undefined {
    if (!autoplayEnabled || !ready) return undefined
    if (!playing) return 'stopped'
    let runs = autoplayRuns({
      enabled: autoplayEnabled,
      playing,
      ready,
      snapCount: snaps.length,
      hovered,
      focused,
      hidden,
      reducedMotion: reducedMotion(),
    })
    return runs ? 'running' : 'paused'
  }

  // Starts or stops the timer to match the conditions. A change the user or
  // the API makes starts the delay over.
  function syncAutoplay(restart = false) {
    let state = autoplayState()
    if (state !== 'running' || handle.signal.aborted) {
      clearTimeout(timer)
      timer = undefined
    } else if (restart || timer === undefined) {
      clearTimeout(timer)
      timer = setTimeout(advance, delayOf(handle.props.autoplay))
    }
    if (state !== renderedAutoplay && ready) update()
  }

  // Autoplay moves on one snap, and back to the first after the last, as
  // Embla's Autoplay does. It never moves focus.
  function advance() {
    timer = undefined
    if (autoplayState() !== 'running') return
    scrollToSnap(selected + 1 < snaps.length ? selected + 1 : 0, 'autoplay')
    syncAutoplay()
  }

  function play() {
    if (!autoplayEnabled) return
    playing = true
    // Pressing play wins over the hover and focus that pressing it took.
    hovered = false
    focused = false
    syncAutoplay(true)
  }

  function pause() {
    if (!autoplayEnabled) return
    playing = false
    syncAutoplay()
  }

  function createApi(element: HTMLElement): CarouselApi {
    return {
      root: element,
      get connected() {
        return live() && root === element
      },
      get selectedIndex() {
        return selected
      },
      get previousIndex() {
        return previous
      },
      get snapCount() {
        return snaps.length
      },
      get slides() {
        return live() ? slideElements() : []
      },
      slidesInSnap: (index) => [...(snaps[index]?.slides ?? [])],
      get canScrollPrevious() {
        return live() && canScroll(-1)
      },
      get canScrollNext() {
        return live() && canScroll(1)
      },
      scrollTo: (index, options) => scrollToSnap(index, 'api', options?.instant),
      scrollPrevious: (options) => live() && step(-1, 'api', options?.instant),
      scrollNext: (options) => live() && step(1, 'api', options?.instant),
      get playing() {
        return playing
      },
      get autoplayState() {
        return autoplayState()
      },
      play: () => live() && play(),
      pause: () => live() && pause(),
    }
  }

  function init() {
    if (ready || !root || handle.signal.aborted) return
    ready = true
    let element = root
    let document = element.ownerDocument
    let view = document.defaultView ?? window

    view.matchMedia(reducedMotionQuery).addEventListener('change', () => syncAutoplay(), { signal: handle.signal })
    // Styles for other widths, such as padding in a media query, can move the
    // slides without resizing them. Media queries apply after the resize
    // event, so the carousel looks in the next frame.
    let frame = 0
    view.addEventListener(
      'resize',
      () => {
        view.cancelAnimationFrame(frame)
        frame = view.requestAnimationFrame(() => {
          if (viewport && !measuredLayout()) remeasure('layout')
        })
      },
      { signal: handle.signal },
    )
    handle.signal.addEventListener('abort', () => view.cancelAnimationFrame(frame))
    hidden = document.visibilityState === 'hidden'
    document.addEventListener(
      'visibilitychange',
      () => {
        hidden = document.visibilityState === 'hidden'
        syncAutoplay()
      },
      { signal: handle.signal },
    )
    handle.signal.addEventListener('abort', () => {
      clearTimeout(timer)
      clearTimeout(settleTimer)
    })

    remeasure('init')
    api = createApi(element)
    handle.props.setApi?.(api)
    syncAutoplay()
    update()
  }

  let state: CarouselInternals = {
    get orientation() {
      return orientation()
    },
    get align() {
      return align()
    },
    get loop() {
      return Boolean(handle.props.loop)
    },
    get ready() {
      return ready
    },
    get selectedIndex() {
      return selected
    },
    get snapCount() {
      return snaps.length
    },
    get selectedSlides() {
      return snaps[selected]?.slides ?? []
    },
    get canScrollPrevious() {
      return canScroll(-1)
    },
    get canScrollNext() {
      return canScroll(1)
    },
    get autoplay() {
      return autoplayEnabled
    },
    get playing() {
      return playing
    },
    get autoplayState() {
      return autoplayState()
    },
    get dragging() {
      return dragging
    },
    get messages() {
      return messages()
    },
    get api() {
      return api
    },
    get pressed() {
      return pressed
    },
    slides,
    scrollTo: (index) => scrollToSnap(index, 'user'),
    scrollPrevious: () => step(-1, 'user'),
    scrollNext: () => step(1, 'user'),
    play,
    pause,
    attachRoot,
    attachContent,
    countSlides(count) {
      renderPosition = 0
      if (count !== undefined) renderCount = count
    },
    slidePosition(node) {
      renderPosition++
      let entries = slides.entries()
      let index = node ? entries.findIndex((entry) => entry.node === node) : -1
      if (index >= 0) return { position: index + 1, count: entries.length }
      if (renderCount === undefined || renderPosition > renderCount) return undefined
      return { position: renderPosition, count: renderCount }
    },
    canDrag,
    dragStart,
    dragMove,
    dragEnd,
    keyDown,
    hover(next) {
      // Autoplay waits while the pointer is inside, so the toggle still says
      // Stop to a reader on the way to it. Once the pointer leaves, it stays
      // stopped, as in shadcn's demo. play() cleared the hover it won over.
      if (hovered && !next) playing = false
      hovered = next
      syncAutoplay()
    },
    touched: pause,
    focusEntered() {
      focused = true
      syncAutoplay()
    },
    focusLeft() {
      // Focus may move inside the carousel, or the focused element may be removed. Decide once it settles.
      queueMicrotask(() => {
        let element = root
        focused = Boolean(element && element.contains(element.ownerDocument.activeElement))
        syncAutoplay()
      })
    },
  }
  internals.set(state, state)
  handle.context.set(state)

  return () => {
    // Turning autoplay on later starts it, as it starts on the first render.
    if (Boolean(handle.props.autoplay) !== autoplayEnabled) {
      autoplayEnabled = Boolean(handle.props.autoplay)
      playing = autoplayEnabled
      handle.queueTask(() => syncAutoplay(true))
    }
    // Snap positions follow the orientation and alignment, which no observer sees change.
    if (ready && measured && (measured.orientation !== orientation() || measured.align !== align())) {
      handle.queueTask(() => remeasure('layout'))
    } else if (ready) {
      // Text that turns around moves every snap to the other side, where Firefox leaves the scroll at the first slide.
      handle.queueTask(() => {
        if (measured && measured.direction !== direction()) remeasure('layout')
      })
    }
    if (!ready) handle.queueTask(init)
    if (announced) handle.queueTask(rewordStatus)
    renderedAutoplay = autoplayState()
    renderCount = slideCount(handle.props.children)
    return handle.props.children
  }
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
// Custom properties a caller sets on the carousel, the content, or anywhere above the slides.
const gap = `var(--carousel-gap, ${space(4)})`

// The gap probe the content adds once it runs: as wide as the gap the slides
// get, wherever it's set, so its ResizeObserver sees a new gap that moves the
// slides without resizing any of them. It takes no room and adds no gap.
const gapProbeStyle = `position:absolute;inset-block-start:0;inset-inline-start:0;inline-size:${gap};block-size:0;visibility:hidden;pointer-events:none`
const perView = 'var(--carousel-slides, 1)'

const rootRule = css({
  position: 'relative',
  '&[data-dragging]': { userSelect: 'none', cursor: 'grabbing' },
})

const rootRole = createMixin<HTMLElement>((handle) => () => {
  let state = inside(handle, 'carousel.root()')
  return (
    <handle.element
      role="region"
      aria-roledescription="carousel"
      data-orientation={state.orientation}
      data-ready={state.ready ? 'true' : undefined}
      data-autoplay={state.autoplayState}
      data-dragging={state.dragging ? 'true' : undefined}
      mix={[
        attrs({ 'data-slot': 'carousel' }),
        on('keydown', (event) => inside(handle, 'carousel.root()').keyDown(event)),
        on('pointerenter', (event) => {
          if (event.pointerType !== 'touch') inside(handle, 'carousel.root()').hover(true)
        }),
        on('pointerleave', () => inside(handle, 'carousel.root()').hover(false)),
        // A finger doesn't hover. Its press stops autoplay for good, as Embla's Autoplay does.
        on('pointerdown', (event) => {
          if (event.pointerType === 'touch') inside(handle, 'carousel.root()').touched()
        }),
        on('focusin', () => inside(handle, 'carousel.root()').focusEntered()),
        on('focusout', () => inside(handle, 'carousel.root()').focusLeft()),
        ref((node, signal) => inside(handle, 'carousel.root()').attachRoot(node, signal)),
      ]}
    />
  )
})

/**
 * Makes your element the carousel: a region with
 * `aria-roledescription="carousel"`, which takes the arrow keys and holds
 * the buttons beside the slides. Name it with aria-label or aria-labelledby.
 * Once it runs, it adds a live region that announces the slides a change
 * you made shows.
 */
function root(): MixInput<HTMLElement> {
  return [rootRule, rootRole()]
}

const contentRule = css({
  display: 'flex',
  gap,
  overflow: 'hidden',
  '&:where([data-orientation="horizontal"])': {
    overflowX: 'auto',
    scrollSnapType: 'x mandatory',
    // A swipe past the ends doesn't go back in history or scroll the page sideways.
    overscrollBehaviorX: 'contain',
  },
  '&:where([data-orientation="vertical"])': {
    flexDirection: 'column',
    overflowY: 'auto',
    scrollSnapType: 'y mandatory',
  },
  // Until the controls run, the scrollbar shows, so a mouse can still scroll.
  '&[data-ready]': { scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } },
})

const contentRole = createMixin<HTMLElement, [options: CarouselContentOptions]>((handle) => (options) => {
  let state = inside(handle, 'carousel.content()')
  state.countSlides(options.count)
  return (
    <handle.element
      tabIndex={0}
      data-orientation={state.orientation}
      data-ready={state.ready ? 'true' : undefined}
      mix={[
        attrs({ 'data-slot': 'carousel-content' }),
        ref((node, signal) => inside(handle, 'carousel.content()').attachContent(node, signal)),
        drag({
          axis: state.orientation === 'horizontal' ? 'x' : 'y',
          threshold: dragThreshold,
          canStart: (press) => inside(handle, 'carousel.content()').canDrag(press),
        }),
        on(dragStartType, (event) => inside(handle, 'carousel.content()').dragStart(event)),
        on(dragMoveType, (event) => inside(handle, 'carousel.content()').dragMove(event)),
        on(dragEndType, () => inside(handle, 'carousel.content()').dragEnd(false)),
        on(dragCancelType, () => inside(handle, 'carousel.content()').dragEnd(true)),
        // A link or an image a mouse press waits on doesn't start the browser's own drag.
        on('dragstart', (event) => {
          if (inside(handle, 'carousel.content()').pressed) event.preventDefault()
        }),
      ]}
    />
  )
})

/**
 * Makes your element, such as a `<div>`, the scroll container and the row or
 * column of slides: give a vertical carousel's content a height. It takes
 * keyboard focus, so the arrows and the browser's own scroll keys reach it.
 * Where your own component renders it, give it the slides' `count`.
 */
function content(options: CarouselContentOptions = {}): MixInput<HTMLElement> {
  let role = contentRole(options)
  contentDescriptors.add(role)
  return [contentRule, role]
}

const itemRule = css({
  minWidth: 0,
  minHeight: 0,
  flexGrow: 0,
  flexShrink: 0,
  // One slide fills the view by default; --carousel-slides fits more, with --carousel-gap between them.
  flexBasis: `var(--carousel-item-size, calc((100% - (${perView} - 1) * ${gap}) / ${perView}))`,
  scrollSnapStop: 'always',
  '&:where([data-align="start"])': { scrollSnapAlign: 'start' },
  '&:where([data-align="center"])': { scrollSnapAlign: 'center' },
  '&:where([data-align="end"])': { scrollSnapAlign: 'end' },
})

const itemRole = createMixin<HTMLElement>((handle) => {
  let node: HTMLElement | undefined
  handle.addEventListener('insert', (event) => (node = event.node))
  handle.addEventListener('remove', () => (node = undefined))

  return () => {
    let state = inside(handle, 'carousel.item()')
    let place = state.slidePosition(node)
    let selected = place !== undefined && state.ready && state.selectedSlides.includes(place.position - 1)

    return (
      <handle.element
        role="group"
        aria-roledescription="slide"
        data-orientation={state.orientation}
        data-align={state.align}
        data-selected={selected ? 'true' : undefined}
        mix={[
          attrs({
            'data-slot': 'carousel-item',
            'aria-label': place ? state.messages.slide(place.position, place.count) : undefined,
          }),
          registerPart(state.slides, true),
        ]}
      />
    )
  }
})

/**
 * Makes your element, such as a `<div>`, one slide: a group named by its
 * position, such as "2 of 5", unless you give it an aria-label. Put each one
 * straight in the content. `data-selected` marks the slides of the selected
 * snap.
 */
function item(): MixInput<HTMLElement> {
  return [itemRule, itemRole()]
}

// The buttons sit outside the slides, before and after them, as in shadcn.
// They use translate, so Button's pressed transform still works.
function navigationRule(side: 'previous' | 'next') {
  let inline = side === 'previous' ? 'insetInlineStart' : 'insetInlineEnd'
  let block = side === 'previous' ? 'top' : 'bottom'
  return css({
    position: 'absolute',
    touchAction: 'manipulation',
    // Round, as shadcn's cn-carousel-previous and cn-carousel-next.
    borderRadius: '9999px',
    '&:where([data-orientation="horizontal"])': { [inline]: space(-12), insetBlockStart: '50%', translate: '0 -50%' },
    '&:where([data-orientation="vertical"])': {
      [block]: space(-12),
      left: '50%',
      translate: '-50% 0',
    },
    // The chevrons point the way the slides move. In a column the icon turns and
    // the button doesn't, so Button's pressed transform still moves it down.
    '&[data-orientation="horizontal"] svg': mirrorInRtl,
    '&[data-orientation="vertical"] svg': { rotate: '90deg' },
  })
}

function navigationRole(side: 'previous' | 'next') {
  let part = side === 'previous' ? 'carousel.previous()' : 'carousel.next()'
  return createMixin<HTMLButtonElement>((handle) => (props) => {
    let state = inside(handle, part)
    let enabled = state.ready && (side === 'previous' ? state.canScrollPrevious : state.canScrollNext)
    // At an end the button stays focusable, so focus doesn't drop to the page.
    let atEnd = state.ready && !enabled

    return (
      <handle.element
        disabled={Boolean(props.disabled) || !state.ready}
        aria-disabled={atEnd ? 'true' : props['aria-disabled']}
        data-orientation={state.orientation}
        mix={[
          attrs({
            type: 'button',
            'data-slot': `carousel-${side}`,
            'aria-label': side === 'previous' ? state.messages.previous : state.messages.next,
          }),
          on('click', (event) => {
            if (event.defaultPrevented || event.currentTarget.getAttribute('aria-disabled') === 'true') return
            let current = inside(handle, part)
            if (side === 'previous') current.scrollPrevious()
            else current.scrollNext()
          }),
        ]}
      />
    )
  })
}

const previousRule = navigationRule('previous')
const nextRule = navigationRule('next')
const previousRole = navigationRole('previous')
const nextRole = navigationRole('next')

/**
 * Makes your native button scroll to the previous snap. It sits before the
 * slides, outside them, and is aria-disabled at the first snap unless the
 * carousel loops. It's named "Previous slide" unless you give it an
 * aria-label: put the chevron in it.
 */
function previous(): MixInput<HTMLButtonElement> {
  return [previousRule, previousRole()]
}

/**
 * Makes your native button scroll to the next snap. It sits after the
 * slides, outside them, and is aria-disabled at the last snap unless the
 * carousel loops. It's named "Next slide" unless you give it an aria-label:
 * put the chevron in it.
 */
function next(): MixInput<HTMLButtonElement> {
  return [nextRule, nextRole()]
}

// The pause and play marks, Lucide-style strokes as a CSS mask, so the toggle needs no icon child.
function strokeMask(path: string): string {
  let svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='${path}'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") center / contain no-repeat`
}

const pauseMark = strokeMask('M8.5 5.5v13M15.5 5.5v13')
const playMark = strokeMask('M7.5 5v14l11-7Z')

const toggleRule = css(
  mergeStyles({
    '&::before': {
      content: '""',
      display: 'block',
      flexShrink: 0,
      boxSizing: 'border-box',
      width: '1rem',
      height: '1rem',
      backgroundColor: 'currentColor',
      mask: playMark,
    },
    '&[data-state="playing"]::before': { mask: pauseMark },
    // Forced colors paint backgrounds with the canvas, so the marks draw with borders in the text color there:
    // pause as two bars, and play as a chevron toward the right.
    '@media (forced-colors: active)': {
      '&::before': {
        mask: 'none',
        backgroundColor: 'transparent',
        width: '0.5rem',
        height: '0.5rem',
        borderStyle: 'solid',
        borderColor: 'CanvasText',
        borderWidth: '2px 2px 0 0',
        rotate: '45deg',
        translate: '-0.125rem 0',
      },
      '&[data-state="playing"]::before': {
        width: '0.625rem',
        height: '0.875rem',
        borderWidth: '0 2px',
        rotate: '0deg',
        translate: 'none',
      },
    },
  }),
)

const toggleRole = createMixin<HTMLButtonElement>((handle) => {
  // Whether the toggle said Stop as the press began. A touch, and a pen that
  // lifts, stop autoplay before their click comes, which mustn't start it again.
  let pressedPlaying: boolean | undefined

  return (props) => {
    let state = inside(handle, 'carousel.autoplayToggle()')
    let playing = state.playing

    return (
      <handle.element
        aria-label={playing ? state.messages.stopRotation : state.messages.startRotation}
        data-state={playing ? 'playing' : 'stopped'}
        disabled={Boolean(props.disabled) || !state.ready || !state.autoplay}
        mix={[
          attrs({ type: 'button', 'data-slot': 'carousel-autoplay-toggle' }),
          on('pointerdown', () => {
            pressedPlaying = inside(handle, 'carousel.autoplayToggle()').playing
          }),
          on('click', (event) => {
            let current = inside(handle, 'carousel.autoplayToggle()')
            // A click from the keyboard or a script has no press, and a detail of 0.
            let stops = event.detail > 0 ? (pressedPlaying ?? current.playing) : current.playing
            pressedPlaying = undefined
            if (event.defaultPrevented || event.currentTarget.getAttribute('aria-disabled') === 'true') return
            if (stops) current.pause()
            else current.play()
          }),
        ]}
      />
    )
  }
})

/**
 * Makes your native button stop and start autoplay: the rotation control
 * that WCAG's Pause, Stop, Hide asks for. It draws its own pause or play
 * mark and names itself, so leave it empty. Place it anywhere inside the
 * carousel. It's disabled without autoplay, and until the carousel runs in
 * the browser.
 */
function autoplayToggle(): MixInput<HTMLButtonElement> {
  return [toggleRule, toggleRole()]
}

/** Carousel's Context and role mixins. */
export const carousel = {
  Context: CarouselContext,
  root,
  content,
  item,
  previous,
  next,
  autoplayToggle,
}
