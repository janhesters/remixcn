// RemixCN Message Scroller mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, on, ref } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { createAnnouncer } from '#remixcn/lib/announce.tsx'
import { createScrollFollow, ScrollFollowChangeEvent } from '#remixcn/lib/scroll-follow.ts'
import type { ScrollFollow, ScrollFollowState } from '#remixcn/lib/scroll-follow.ts'
import { createRegistry, registerPart } from '#remixcn/lib/state.ts'
import type { Registry } from '#remixcn/lib/state.ts'
import { mergeStyles, transition, visuallyHidden } from '#remixcn/lib/styles.ts'

// Message Scroller's Context, roles and helpers, which
// registry/ui/message-scroller.tsx exposes. A chat transcript in a native scroll container you render. The server
// renders every row, so the transcript reads, scrolls and searches without
// JavaScript. In the browser, inside a client entry of the app,
// messageScroller.Context keeps the reader's place: it opens at the end or at
// the last turn, follows new content only while the reader follows the end,
// starts a new turn near the top, holds the visible row when rows arrive
// above it or change size, and jumps to any row. It never moves focus while
// it scrolls.
//
// Following the end is the shared scroll follower of scroll-follow.ts, which
// announces each change with a cancelable ScrollFollowChangeEvent from the
// viewport. New rows are read aloud by the shared announcer of announce.tsx,
// each row once, so the log's own live region is off while it runs. Scrolling and streaming change the scroll state on every frame,
// so the Context writes it to the DOM as data attributes instead of rendering
// again. Only the jump buttons and the components that watch the state
// render when it changes.

export type MessageScrollerDefaultScrollPosition = 'start' | 'end' | 'last-anchor'
export type MessageScrollerScrollAlign = 'start' | 'center' | 'end' | 'nearest'

/** Options for scrollToMessage, scrollToEnd and scrollToStart. */
export interface MessageScrollerScrollOptions {
  /** Where the message lands in the viewport. Defaults to start. */
  align?: MessageScrollerScrollAlign
  /** The native scroll behavior. Defaults to auto. Smooth turns instant for reduced motion. */
  behavior?: ScrollBehavior
  /** Pixels between the message and the aligned edge. Defaults to the Context's scrollMargin. */
  scrollMargin?: number
}

/** Which edges the viewport can still scroll toward. */
export interface MessageScrollerScrollable {
  /** Content is hidden above. */
  start: boolean
  /** Content is hidden below. Stays false while the scroller follows the end. */
  end: boolean
}

/** Where the reader is in the transcript. */
export interface MessageScrollerVisibility {
  /** The last anchored row at or above the reading line. It stays set after the row scrolls out above. */
  currentAnchorId: string | null
  /** The messageId of every row in view, top to bottom. */
  visibleMessageIds: string[]
}

/** The commands and the state of the nearest messageScroller.Context. */
export interface MessageScrollerApi {
  /**
   * Scrolls a row with this messageId into view. Before any row has mounted,
   * it waits for that row. Returns false when no row has the id.
   */
  scrollToMessage(messageId: string, options?: MessageScrollerScrollOptions): boolean
  /** Scrolls to the latest row and follows the end again when autoScroll is on. Returns false before the viewport mounts. */
  scrollToEnd(options?: MessageScrollerScrollOptions): boolean
  /** Scrolls to the first row. Returns false before the viewport mounts. */
  scrollToStart(options?: MessageScrollerScrollOptions): boolean
  /** Which edges the viewport can scroll toward now. */
  readonly scrollable: MessageScrollerScrollable
  /** Where the reader is, while something tracks it with onVisibilityChange or watchMessageScrollerVisibility. */
  readonly visibility: MessageScrollerVisibility
  /** Calls the listener whenever scrollable changes, until the signal aborts. */
  onScrollableChange(listener: (scrollable: MessageScrollerScrollable) => void, signal: AbortSignal): void
  /** Tracks which rows are in view and calls the listener when that changes, until the signal aborts. */
  onVisibilityChange(listener: (visibility: MessageScrollerVisibility) => void, signal: AbortSignal): void
}

export interface MessageScrollerContextProps {
  children?: RemixNode
  /** Follows new content while the reader is at the end. Scrolling toward the start pauses it, and scrollToEnd resumes it. */
  autoScroll?: boolean
  /** Where a transcript opens once it has rows: the end (default), the start, or the last anchored turn. */
  defaultScrollPosition?: MessageScrollerDefaultScrollPosition
  /** Pixels from an edge that still count as being at it. Defaults to 8. */
  scrollEdgeThreshold?: number
  /** Pixels of the previous row kept in view above a new anchored turn. Defaults to 64. */
  scrollPreviousItemPeek?: number
  /** Pixels between a jump target and the aligned edge. Defaults to 0. */
  scrollMargin?: number
}

export interface MessageScrollerViewportOptions {
  /** Keeps the first visible row in place when older rows are added above it. Defaults to true. */
  preserveScrollOnPrepend?: boolean
}

export interface MessageScrollerItemOptions {
  /** A stable id for jumps, visibility and keeping the place when rows arrive above. */
  messageId?: string
  /** Marks the row that starts a turn: a new one lands near the top, and last-anchor opens there. */
  scrollAnchor?: boolean
}

export interface MessageScrollerJumpOptions {
  /** The scroll behavior. Defaults to smooth, which turns instant for reduced motion. */
  behavior?: ScrollBehavior
}

type Mode =
  // autoScroll is on and the shared follower follows the end.
  | 'following-bottom'
  // The reader scrolled away. The position stays, and rows added above it keep their place.
  | 'free-scrolling'
  // A new turn is held near the top while its reply streams in below.
  | 'anchored-to-message'
  // A jump to a message moved the view. Following waits for the reader's next gesture.
  | 'settling-jump'

interface Options {
  autoScroll: boolean
  defaultScrollPosition: MessageScrollerDefaultScrollPosition
  scrollEdgeThreshold: number
  scrollPreviousItemPeek: number
  scrollMargin: number
}

/** What a row registers with the Context, so a changed id or anchor reaches it. */
interface Row {
  messageId: string | undefined
  scrollAnchor: boolean
}

interface Anchor {
  element: HTMLElement
  top: number
  height: number
}

// Two scroll positions this close are the same, for zoom and HiDPI rounding.
const epsilon = 0.5
// How long data-autoscrolling stays after a scroll to the end starts.
const autoscrollingFor = 180
// Keys that scroll the viewport, and so release a held turn or a jump.
const scrollKeys = new Set(['ArrowDown', 'ArrowUp', 'End', 'Home', 'PageDown', 'PageUp', ' '])
const emptyScrollable: MessageScrollerScrollable = { start: false, end: false }
const emptyVisibility: MessageScrollerVisibility = { currentAnchorId: null, visibleMessageIds: [] }
// Parts of a row that a screen reader reads on their own, such as a typing row's status.
const ownLiveRegions = '[role="status"], [role="alert"], [role="log"], [aria-live="polite"], [aria-live="assertive"]'
const spacerProperty = '--message-scroller-spacer'
const spacerGapProperty = '--message-scroller-spacer-gap'

function readOptions(props: MessageScrollerContextProps): Options {
  return {
    autoScroll: props.autoScroll ?? false,
    defaultScrollPosition: props.defaultScrollPosition ?? 'end',
    scrollEdgeThreshold: props.scrollEdgeThreshold ?? 8,
    scrollPreviousItemPeek: props.scrollPreviousItemPeek ?? 64,
    scrollMargin: props.scrollMargin ?? 0,
  }
}

function pixels(value: string | undefined) {
  let number = Number.parseFloat(value ?? '')
  return Number.isFinite(number) ? number : 0
}

function blockPadding(element: Element) {
  let style = getComputedStyle(element)
  return { start: pixels(style.paddingBlockStart), end: pixels(style.paddingBlockEnd) }
}

function rowGap(element: Element) {
  let style = getComputedStyle(element)
  return pixels(style.rowGap === 'normal' ? '0' : style.rowGap)
}

function isAnchor(item: HTMLElement) {
  return item.dataset.scrollAnchor === 'true'
}

// An element's top in the viewport's scrolled content, and relative to its visible top edge.
function contentTop(element: Element, viewport: HTMLElement) {
  return element.getBoundingClientRect().top - viewport.getBoundingClientRect().top + viewport.scrollTop
}

function viewportTop(element: Element, viewport: HTMLElement) {
  return element.getBoundingClientRect().top - viewport.getBoundingClientRect().top
}

function maxScrollTop(viewport: HTMLElement) {
  return Math.max(0, viewport.scrollHeight - viewport.clientHeight)
}

function sameScrollable(a: MessageScrollerScrollable, b: MessageScrollerScrollable) {
  return a.start === b.start && a.end === b.end
}

function sameVisibility(a: MessageScrollerVisibility, b: MessageScrollerVisibility) {
  return (
    a.currentAnchorId === b.currentAnchorId &&
    a.visibleMessageIds.length === b.visibleMessageIds.length &&
    a.visibleMessageIds.every((id, index) => id === b.visibleMessageIds[index])
  )
}

function prefersReducedMotion() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * The words a new row adds: its shown text, with a space between blocks, so a
 * name above a message doesn't run into it, and the text alternatives of its
 * images. Parts hidden from screen readers stay out, and so does a live
 * region inside the row, which announces itself.
 */
function rowText(row: HTMLElement) {
  let text = ''
  let read = (node: Node) => {
    if (node instanceof Text) text += node.data
    if (!(node instanceof Element) || node.matches(`[aria-hidden="true"], ${ownLiveRegions}`)) return
    let { display, visibility } = getComputedStyle(node)
    // Also the inside of a closed <details>. An element with display: contents has no box to check.
    if (visibility === 'hidden' || (display !== 'contents' && !node.checkVisibility())) return
    let apart = display !== 'inline' && display !== 'contents'
    if (apart) text += ' '
    if (node.matches('img, [role="img"]'))
      text += ` ${node.getAttribute('aria-label') ?? node.getAttribute('alt') ?? ''} `
    else for (let child of node.childNodes) read(child)
    if (apart) text += ' '
  }
  read(row)
  return text
}

/** Whether a button shows words of its own, which then name it. An arrow, as an icon or a character, is none. */
function showsWords(button: HTMLElement) {
  return /[\p{L}\p{N}]/u.test(rowText(button))
}

/**
 * One transcript's scroll behavior. The Context makes one per instance, its
 * rows join it through its registry, and the other parts attach their
 * elements. Everything it starts, observers, listeners, frames and timers,
 * stops when its parts or the Context leave.
 */
function createScroller(initial: Options, signal: AbortSignal) {
  let options = initial
  let rows = createRegistry<Row>({ signal })
  let root: HTMLElement | undefined
  let viewport: HTMLElement | undefined
  let region: HTMLElement | undefined
  let content: HTMLElement | undefined
  let preserveScrollOnPrepend = true

  let mode: Mode = 'free-scrolling'
  // The server can't scroll, so the viewport stays hidden until the browser applies the opening position.
  let pending = options.defaultScrollPosition !== 'start'
  let openingApplied = false
  let reconciled = false
  let reconcileQueued = false
  // The rows of the last reconcile, in order, and the rows the registry holds now.
  let known: HTMLElement[] = []
  let current: HTMLElement[] | undefined
  // The first row with a messageId. Message rows that arrive before it are older history.
  let firstMessage: HTMLElement | null = null
  let autoscrolling = false
  let autoscrollingTimer: ReturnType<typeof setTimeout> | undefined
  // The turn held near the top while its reply streams in below it.
  let heldTurn: HTMLElement | null = null
  let pendingTarget: { messageId: string; options?: MessageScrollerScrollOptions } | null = null
  // The first visible row, so rows added or resized above it can't move it.
  let anchor: Anchor | null = null
  // The message the last jump aimed for, and whether a smooth scroll is still on its way there.
  let jump: { element: HTMLElement; options: MessageScrollerScrollOptions; top: number; smooth: boolean } | null = null
  let spacerHeight = 0
  // Anchored rows the scroller has already seen. Only a row it hasn't seen starts a new turn.
  let seenAnchors = new WeakSet<HTMLElement>()

  // New rows to read aloud, held while the content is busy with a reply.
  let announcer = createAnnouncer({ signal })
  let unread = new Set<HTMLElement>()
  // Kept rows whose words changed while the content was busy, such as a reply a retry writes again.
  let edited = new Set<HTMLElement>()
  let heldEdits = false
  let edits: MutationObserver | undefined
  // Off when the caller's own role or aria-live on the content decides how it's read.
  let announces = true

  // The shared follower that keeps the viewport at its end while autoScroll follows it.
  let follower: ScrollFollow
  let followerLife: AbortController | undefined
  let followerAttachment: AbortController | undefined
  // While the scroller itself starts or stops following, it doesn't veto the change.
  let steering = false

  let scrollable = emptyScrollable
  let visibility = emptyVisibility
  let scrollableListeners = new Set<(scrollable: MessageScrollerScrollable) => void>()
  let visibilityListeners = new Set<(visibility: MessageScrollerVisibility) => void>()
  let visibilityObserver: IntersectionObserver | undefined
  let observed = new Set<HTMLElement>()
  let inView = new Set<Element>()
  let frames = new Map<string, number>()
  let ended = false

  function schedule(name: string, task: () => void) {
    if (frames.has(name)) return
    frames.set(
      name,
      requestAnimationFrame(() => {
        frames.delete(name)
        task()
      }),
    )
  }

  // After rows joined, left or changed, and after the content's own children
  // moved: a keyed render that reorders rows keeps every registration.
  function queueReconcile() {
    current = undefined
    if (reconcileQueued) return
    reconcileQueued = true
    // Once the render that changed the rows has committed, as a MutationObserver would see it.
    queueMicrotask(() => {
      reconcileQueued = false
      if (!ended) scroller.reconcile()
    })
  }

  rows.subscribe(queueReconcile)

  function items() {
    if (!content) return []
    let parent = content
    current ??= rows
      .entries()
      .map((entry) => entry.node)
      .filter((node): node is HTMLElement => node instanceof HTMLElement && node.parentElement === parent)
    return current
  }

  function findItem(messageId: string) {
    return items().find((item) => item.dataset.messageId === messageId)
  }

  // The bottom of the rows, without the spacer, in the viewport's scrolled content.
  function contentBottom() {
    if (!content || !viewport) return 0
    let padding = blockPadding(content)
    let top = viewport.getBoundingClientRect().top
    let bottom = padding.start + padding.end
    for (let item of items()) {
      bottom = Math.max(bottom, item.getBoundingClientRect().bottom - top + viewport.scrollTop + padding.end)
    }
    return bottom
  }

  function measureScrollable(): MessageScrollerScrollable {
    if (!viewport || !content) return emptyScrollable
    return {
      start: viewport.scrollTop > options.scrollEdgeThreshold,
      end: contentBottom() - viewport.scrollTop - viewport.clientHeight > options.scrollEdgeThreshold,
    }
  }

  // The state last written to the frame and the viewport, so a scroll that changes nothing writes nothing.
  let written = ''

  function writeAttributes({ force = false } = {}) {
    let edges = [scrollable.start && 'start', scrollable.end && 'end'].filter(Boolean).join(' ')
    let state = `${edges}|${autoscrolling}`
    if (state === written && !force) return
    written = state
    for (let element of [root, viewport]) {
      if (!element) continue
      if (edges) element.setAttribute('data-scrollable', edges)
      else element.removeAttribute('data-scrollable')
      element.toggleAttribute('data-autoscrolling', autoscrolling)
    }
  }

  function commitScrollState() {
    let next = measureScrollable()
    // While following, the follower closes each gap a streamed chunk opens, so the end button doesn't flicker.
    let published = mode === 'following-bottom' ? { ...next, end: false } : next
    let changed = !sameScrollable(scrollable, published)
    if (changed) scrollable = published
    writeAttributes()
    if (changed) for (let listener of scrollableListeners) listener(scrollable)
  }

  function scheduleStateCommit() {
    schedule('state', commitScrollState)
  }

  // Following

  function steer(change: () => void) {
    steering = true
    try {
      change()
    } finally {
      steering = false
    }
  }

  // Leaves following for another mode. A caller that cancels the follower's change keeps it following.
  function setMode(next: Exclude<Mode, 'following-bottom'>) {
    mode = next
    if (!follower.following) return
    steer(() => follower.release())
    if (follower.following) mode = 'following-bottom'
  }

  // The follower changed on its own: the reader scrolled toward the start, or back to the end.
  function followerChanged(state: ScrollFollowState) {
    if (steering) return
    if (state.following && mode !== 'following-bottom') {
      mode = 'following-bottom'
      heldTurn = null
      setSpacerHeight(0)
    } else if (!state.following && mode === 'following-bottom') {
      mode = 'free-scrolling'
    }
    scheduleStateCommit()
  }

  // The follower proposes following again once the reader reaches the end. A
  // held turn or a jump reads as at the end because of the spacer, and
  // without autoScroll nothing follows, so those proposals are cancelled.
  function vetoFollowing(event: Event) {
    if (steering || event.target !== viewport || !(event instanceof ScrollFollowChangeEvent)) return
    if (!event.following) return
    if (!options.autoScroll || mode === 'settling-jump' || mode === 'anchored-to-message') event.preventDefault()
  }

  function attachFollower() {
    followerAttachment?.abort()
    followerAttachment = undefined
    if (!viewport) return
    followerAttachment = new AbortController()
    follower.attach(viewport, followerAttachment.signal)
  }

  function makeFollower(following: boolean) {
    followerLife?.abort()
    let life = new AbortController()
    followerLife = life
    follower = createScrollFollow({ following, threshold: options.scrollEdgeThreshold, signal: life.signal })
    follower.subscribe(followerChanged, life.signal)
    attachFollower()
  }

  makeFollower(false)

  // Visibility

  function measureVisibility(): MessageScrollerVisibility {
    if (!content || !viewport) return emptyVisibility
    let box = viewport.getBoundingClientRect()
    // Rows only peeking in above the reading line haven't been read down to yet.
    let line = box.top + options.scrollMargin + options.scrollPreviousItemPeek
    let byLayout = !visibilityObserver
    let visible: string[] = []
    let currentAnchorId: string | null = null

    for (let item of items()) {
      let id = item.dataset.messageId
      if (!id) continue
      let rect = isAnchor(item) || byLayout ? item.getBoundingClientRect() : undefined
      let isVisible = byLayout && rect ? rect.bottom > line && rect.top < box.bottom : inView.has(item)
      if (isVisible) visible.push(id)
      if (isAnchor(item) && rect && rect.top <= line + epsilon) currentAnchorId = id
    }

    return visible.length === 0 && currentAnchorId === null
      ? emptyVisibility
      : { currentAnchorId, visibleMessageIds: visible }
  }

  function scheduleVisibilitySync() {
    if (visibilityListeners.size === 0) return
    schedule('visibility', () => {
      // The last listener may have left since.
      if (visibilityListeners.size === 0) return
      let next = measureVisibility()
      if (sameVisibility(visibility, next)) return
      visibility = next
      for (let listener of visibilityListeners) listener(visibility)
    })
  }

  function startVisibility() {
    if (visibilityListeners.size === 0 || !viewport || visibilityObserver) return
    if (typeof IntersectionObserver !== 'function') return scheduleVisibilitySync()
    visibilityObserver = new IntersectionObserver(
      (entries) => {
        for (let entry of entries) {
          if (entry.isIntersecting) inView.add(entry.target)
          else inView.delete(entry.target)
        }
        scheduleVisibilitySync()
      },
      {
        root: viewport,
        // The top edge sits on the reading line, as in measureVisibility.
        rootMargin: `${-(options.scrollMargin + options.scrollPreviousItemPeek)}px 0px 0px 0px`,
        threshold: [0, 0.01, 0.5, 1],
      },
    )
    observed.clear()
    observeItems()
    scheduleVisibilitySync()
  }

  function stopVisibility() {
    visibilityObserver?.disconnect()
    visibilityObserver = undefined
    observed.clear()
    inView.clear()
    let frame = frames.get('visibility')
    if (frame !== undefined) cancelAnimationFrame(frame)
    frames.delete('visibility')
    visibility = emptyVisibility
  }

  function observeItems() {
    if (!visibilityObserver) return
    let present = new Set(items().filter((item) => item.dataset.messageId))
    for (let item of observed) {
      if (present.has(item)) continue
      visibilityObserver.unobserve(item)
      observed.delete(item)
      inView.delete(item)
    }
    for (let item of present) {
      if (observed.has(item)) continue
      visibilityObserver.observe(item)
      observed.add(item)
    }
  }

  // Announcements

  // The announcer reads new rows, so the log itself, which the server renders as a live region, stays quiet.
  function quietLog() {
    if (announces && content?.getAttribute('aria-live') !== 'off') content?.setAttribute('aria-live', 'off')
  }

  // New rows after the history the reader had. Rows that only moved, and older ones above it, aren't news.
  function noteNewRows(list: HTMLElement[], previous: Set<HTMLElement>) {
    let kept = list.filter((item) => previous.has(item))
    let first = kept.find((item) => item.dataset.messageId) ?? kept[0]
    for (let item of list.slice(first ? list.indexOf(first) : 0)) if (!previous.has(item)) unread.add(item)
  }

  function isBusy() {
    return content?.getAttribute('aria-busy') === 'true'
  }

  // The row a change inside the content belongs to. Rows added or removed are the reconcile's.
  function rowOf(node: Node) {
    let element = node instanceof HTMLElement ? node : node.parentElement
    while (element && element.parentElement !== content) element = element.parentElement
    return element && known.includes(element) ? element : undefined
  }

  // Rows the content's children list moved, such as keyed rows a render put in another order, and the edits inside rows.
  function noteMutations(records: MutationRecord[]) {
    if (records.some((record) => record.type === 'childList' && record.target === content)) queueReconcile()
    noteEdits(records)
  }

  // Only a busy content's edits are news: a render that changes a row while nothing streams isn't read.
  function noteEdits(records: MutationRecord[]) {
    if (isBusy()) heldEdits = true
    if (!heldEdits) return
    for (let record of records) {
      let row = rowOf(record.target)
      if (row) edited.add(row)
    }
  }

  // Reads the rows that arrived or were written again together as one change, once the reply they belong to is whole.
  function announceRows() {
    if (!content) return
    noteMutations(edits?.takeRecords() ?? [])
    if (isBusy()) return
    if (heldEdits) for (let row of edited) if (known.includes(row)) unread.add(row)
    heldEdits = false
    edited.clear()
    if (unread.size === 0) return
    let news = items().filter((item) => unread.has(item))
    unread.clear()
    if (announces) announcer.announce(news.map(rowText))
  }

  // Scrolling

  function setAutoscrolling(on: boolean) {
    clearTimeout(autoscrollingTimer)
    autoscrollingTimer = undefined
    if (autoscrolling !== on) {
      autoscrolling = on
      commitScrollState()
    }
    if (on) {
      autoscrollingTimer = setTimeout(() => {
        autoscrollingTimer = undefined
        autoscrolling = false
        commitScrollState()
      }, autoscrollingFor)
    }
  }

  // The spacer is the content's ::after, sized by a custom property, so it
  // adds no element to the log. It adds no gap of its own after the last row.
  function writeSpacer() {
    if (!content) return
    if (spacerHeight === 0) {
      content.removeAttribute('data-spacer')
      content.style.removeProperty(spacerProperty)
      content.style.removeProperty(spacerGapProperty)
      return
    }
    content.style.setProperty(spacerProperty, `${spacerHeight}px`)
    content.style.setProperty(spacerGapProperty, `${-rowGap(content)}px`)
    content.setAttribute('data-spacer', '')
  }

  function setSpacerHeight(height: number) {
    if (!content) return
    let next = Math.max(0, Math.ceil(height))
    if (next === spacerHeight) return
    spacerHeight = next
    writeSpacer()
  }

  function scrollToPosition(
    top: number,
    { behavior = 'auto', autoscroll = false }: { behavior?: ScrollBehavior; autoscroll?: boolean },
  ) {
    if (!viewport) return
    let next = Math.max(0, top)
    if (Math.abs(viewport.scrollTop - next) <= epsilon) {
      viewport.scrollTop = next
      commitScrollState()
      return
    }
    if (autoscroll) setAutoscrolling(true)
    viewport.scrollTo({ top: next, behavior: behavior === 'smooth' && prefersReducedMotion() ? 'auto' : behavior })
    scheduleStateCommit()
  }

  function scrollToStart({ behavior = 'auto' }: MessageScrollerScrollOptions = {}) {
    if (!viewport) return false
    setSpacerHeight(0)
    heldTurn = null
    setMode('free-scrolling')
    // In a transcript that fits, the start is the live edge too.
    if (followIfFits()) return true
    scrollToPosition(0, { behavior })
    scheduleVisibilitySync()
    return true
  }

  // Only a command, the end button or the opening position marks the scroll as
  // automatic. Following a streamed reply doesn't, so its scrollbar stays visible to grab.
  function scrollToEnd({ behavior = 'auto' }: MessageScrollerScrollOptions = {}, { mark = true } = {}) {
    if (!viewport) return false
    setSpacerHeight(0)
    heldTurn = null
    if (!options.autoScroll) {
      setMode('free-scrolling')
      scrollToPosition(maxScrollTop(viewport), { behavior, autoscroll: mark })
    } else {
      let atEnd = Math.abs(viewport.scrollTop - maxScrollTop(viewport)) <= epsilon
      mode = 'following-bottom'
      if (mark && !atEnd) setAutoscrolling(true)
      steer(() => follower.scrollToEnd({ behavior }))
      if (!follower.following) mode = 'free-scrolling'
      if (atEnd) commitScrollState()
      else scheduleStateCommit()
    }
    scheduleVisibilitySync()
    return true
  }

  function follow() {
    return scrollToEnd({}, { mark: false })
  }

  // Follows from the live edge of a transcript that fits its viewport. It has
  // nowhere to scroll, so no scroll event tells the follower the reader is there.
  function followIfFits() {
    if (!options.autoScroll || mode !== 'free-scrolling' || spacerHeight > 0 || !viewport?.clientHeight) return false
    return maxScrollTop(viewport) <= options.scrollEdgeThreshold && follow()
  }

  // The scrollTop that puts the element at the aligned edge, inside the content's padding.
  function targetScrollTop(element: HTMLElement, align: MessageScrollerScrollAlign, margin: number) {
    if (!viewport || !content) return 0
    let top = contentTop(element, viewport)
    let height = element.getBoundingClientRect().height
    let padding = blockPadding(content)
    let visibleHeight = viewport.clientHeight

    if (align === 'center') {
      let inset = Math.max(0, visibleHeight - padding.start - padding.end)
      return top - padding.start - (inset - height) / 2 - margin
    }
    if (align === 'end') return top - visibleHeight + height + padding.end + margin
    if (align === 'nearest') {
      let bottom = top + height
      let viewTop = viewport.scrollTop + padding.start
      let viewBottom = viewport.scrollTop + visibleHeight - padding.end
      if (top >= viewTop && bottom <= viewBottom) return viewport.scrollTop
      if (top < viewTop) return top - padding.start - margin
      return bottom - visibleHeight + padding.end + margin
    }
    return top - padding.start - margin
  }

  function scrollToElement(
    element: HTMLElement,
    { align = 'start', behavior = 'auto', scrollMargin = options.scrollMargin }: MessageScrollerScrollOptions = {},
    { keepPreviousPeek = false } = {},
  ) {
    if (!content || !viewport || !content.contains(element)) return false
    let top = targetScrollTop(
      element,
      align,
      keepPreviousPeek ? scrollMargin + options.scrollPreviousItemPeek : scrollMargin,
    )
    // A turn near the top of a short transcript needs room below it to scroll there.
    setSpacerHeight(top + viewport.clientHeight - contentBottom())
    setMode(keepPreviousPeek ? 'anchored-to-message' : 'settling-jump')
    heldTurn = keepPreviousPeek ? element : null
    let smooth = behavior === 'smooth' && !prefersReducedMotion()
    jump = keepPreviousPeek
      ? null
      : {
          element,
          options: { align, behavior, scrollMargin },
          top: Math.min(Math.max(0, top), maxScrollTop(viewport)),
          smooth,
        }
    scrollToPosition(top, { behavior })
    // Rows that arrive above before the scroll event keep the target in place.
    anchor = capture(element)
    scheduleVisibilitySync()
    return true
  }

  // Whether a smooth jump is still on its way to its message. One that content
  // stopped short counts as on its way, so the next change aims it again.
  function jumpInFlight() {
    if (mode !== 'settling-jump' || !jump?.smooth || !viewport) return false
    if (Math.abs(viewport.scrollTop - jump.top) <= 1) jump.smooth = false
    return jump.smooth
  }

  // Aims a smooth jump again at its message, which rows above it moved.
  function rejump() {
    if (!jump || !jump.element.isConnected) return false
    return scrollToElement(jump.element, jump.options)
  }

  // Free scrolling, or a jump that has arrived: the first visible row stays where it is.
  function keepsPlace() {
    return mode === 'free-scrolling' || (mode === 'settling-jump' && !jumpInFlight())
  }

  // Places the held turn again, with a spacer for the reply's new height.
  function reanchor() {
    if (!heldTurn || !heldTurn.isConnected || mode !== 'anchored-to-message') return false
    return scrollToElement(heldTurn, { align: 'start' }, { keepPreviousPeek: true })
  }

  function markOpeningApplied() {
    openingApplied = true
    clearPending()
  }

  function clearPending() {
    if (!pending) return
    pending = false
    root?.removeAttribute('data-pending-scroll')
    viewport?.removeAttribute('data-pending-scroll')
  }

  function scrollToMessage(messageId: string, scrollOptions?: MessageScrollerScrollOptions) {
    let element = findItem(messageId)
    if (!element) {
      // Rows that haven't mounted yet, such as a transcript that loads in the browser.
      if (known.length > 0) return false
      pendingTarget = { messageId, options: scrollOptions }
      markOpeningApplied()
      return true
    }
    // An explicit jump wins over the opening position.
    markOpeningApplied()
    if (scrollToElement(element, scrollOptions)) pendingTarget = null
    else pendingTarget = { messageId, options: scrollOptions }
    return true
  }

  function flushPendingTarget() {
    if (!pendingTarget) return false
    let element = findItem(pendingTarget.messageId)
    if (!element || !scrollToElement(element, pendingTarget.options)) return false
    pendingTarget = null
    markOpeningApplied()
    return true
  }

  function applyOpening() {
    if (openingApplied || known.length === 0 || !viewport || !content) return false
    let position = options.defaultScrollPosition
    let handled = false

    if (position === 'last-anchor') {
      let last = items().findLast(isAnchor)
      // A last turn that fits shows whole at the end, without a gap below it.
      let fits = last ? contentBottom() - contentTop(last, viewport) <= viewport.clientHeight : true
      handled = last && !fits ? scrollToElement(last, { align: 'start' }, { keepPreviousPeek: true }) : scrollToEnd()
    } else {
      handled = position === 'end' ? scrollToEnd() : scrollToStart()
    }

    if (handled) markOpeningApplied()
    return handled
  }

  function capture(element: HTMLElement): Anchor | null {
    if (!viewport) return null
    return { element, top: viewportTop(element, viewport), height: element.getBoundingClientRect().height }
  }

  function captureAnchor() {
    if (!viewport || !content) {
      anchor = null
      return
    }
    let box = viewport.getBoundingClientRect()
    let first = items().find((item) => {
      if (!item.dataset.messageId) return false
      let rect = item.getBoundingClientRect()
      return rect.bottom > box.top && rect.top < box.bottom
    })
    anchor = first ? capture(first) : null
  }

  // Moves the anchored row back to where it was. Where the browser's own
  // scroll anchoring already kept it, nothing moves, so this only corrects
  // engines without it. With `ifUnchanged`, a row that changed its own size
  // stays as the browser left it, since its inside may be what the browser
  // kept in place.
  function restoreAnchor({ ifUnchanged = false } = {}) {
    if (!anchor || !viewport || !anchor.element.isConnected) return false
    let now = capture(anchor.element)
    if (!now) return false
    let resized = Math.abs(now.height - anchor.height) > epsilon
    let delta = now.top - anchor.top
    if ((ifUnchanged && resized) || Math.abs(delta) <= epsilon) {
      anchor = now
      return false
    }
    viewport.scrollTop += delta
    anchor = capture(anchor.element)
    scheduleStateCommit()
    scheduleVisibilitySync()
    return true
  }

  // Decides what the view does after rows were added, removed or replaced.
  // The order matters: a queued jump, the first rows, rows added above, a
  // new turn, then everything else.
  function reconcileRows(list: HTMLElement[], previousCount: number, previousFirst: HTMLElement | null) {
    if (flushPendingTarget()) return

    if (previousCount === 0) {
      if (applyOpening()) return
      if (list.length === 0) clearPending()
      else if (options.autoScroll && follow()) return
      commitScrollState()
      scheduleVisibilitySync()
      return
    }

    // Rows without a messageId, such as a "load earlier" row, may stay above the history.
    let previousFirstIndex = previousFirst ? list.indexOf(previousFirst) : -1
    let prepended = list.slice(0, Math.max(0, previousFirstIndex)).some((item) => item.dataset.messageId)
    if (preserveScrollOnPrepend && prepended) {
      // Older rows above aren't new turns. Where the browser anchored the scroll, this does nothing.
      if (jumpInFlight()) rejump()
      else restoreAnchor()
      scheduleStateCommit()
      scheduleVisibilitySync()
      return
    }

    let newTurns = list.filter((item) => isAnchor(item) && !seenAnchors.has(item))
    if (newTurns.length > 1 && options.autoScroll && mode === 'following-bottom') {
      // Several turns at once, such as a reconnect, keep following instead of jumping back to the first.
      follow()
      return
    }
    let [newTurn] = newTurns
    if (newTurn) {
      scrollToElement(newTurn, { align: 'start' }, { keepPreviousPeek: true })
      return
    }

    if (mode === 'following-bottom' && options.autoScroll) follow()
    else if (jumpInFlight()) rejump()
    else {
      // A row added or removed above the reader moves nothing either.
      if (keepsPlace()) restoreAnchor({ ifUnchanged: true })
      if (followIfFits()) return
      commitScrollState()
      scheduleVisibilitySync()
    }
  }

  // The same rows changed their messageId or scrollAnchor in place.
  function rowsChanged(list: HTMLElement[]) {
    // A row that becomes an anchor in place isn't a new turn, so nothing moves.
    for (let item of list) if (isAnchor(item)) seenAnchors.add(item)
    if (pendingTarget && findItem(pendingTarget.messageId)) schedule('target', flushPendingTarget)
    observeItems()
    scheduleVisibilitySync()
  }

  // The same rows in another order. Nothing is new and no turn starts: the
  // view follows, aims a jump or holds a turn as after a resize, and the
  // first visible row is read again from the new layout.
  function rowsMoved(list: HTMLElement[]) {
    known = list
    firstMessage = list.find((item) => item.dataset.messageId) ?? null
    rowsChanged(list)
    handleResize()
    captureAnchor()
  }

  function handleResize() {
    if (mode === 'following-bottom' && options.autoScroll) {
      follow()
      return
    }
    if (jumpInFlight()) {
      rejump()
      return
    }

    let previousSpacer = spacerHeight
    if (reanchor()) {
      // Once the reply under a held turn has used up the spacer, it fills the
      // viewport and the reader is at the end, so following takes over. A turn
      // taller than the viewport never had a spacer, and stays held.
      if (options.autoScroll && previousSpacer > 0 && spacerHeight === 0) follow()
      return
    }
    if (followIfFits()) return

    scheduleStateCommit()
    scheduleVisibilitySync()
  }

  function onResize() {
    // Before the frame paints, so engines without scroll anchoring don't show a jump.
    if (keepsPlace()) restoreAnchor({ ifUnchanged: true })
    // In a frame, since the spacer is part of the observed content.
    schedule('resize', handleResize)
  }

  // A gesture releases a held turn and a jump in flight, so nothing fights the
  // reader. Following is the follower's: a gesture toward the start stops it.
  function userScrollIntent() {
    if (mode !== 'anchored-to-message' && mode !== 'settling-jump') return
    heldTurn = null
    mode = 'free-scrolling'
  }

  let scroller = {
    rows: rows as Registry<Row>,

    get scrollable() {
      return scrollable
    },
    get visibility() {
      return visibility
    },
    get pending() {
      return pending
    },
    set preserveScrollOnPrepend(value: boolean) {
      preserveScrollOnPrepend = value
    },
    set announces(value: boolean) {
      announces = value
    },

    scrollToMessage,
    scrollToEnd,
    scrollToStart,

    onScrollableChange(listener: (scrollable: MessageScrollerScrollable) => void, listenerSignal: AbortSignal) {
      if (listenerSignal.aborted) return
      scrollableListeners.add(listener)
      listenerSignal.addEventListener('abort', () => scrollableListeners.delete(listener), { once: true })
    },

    onVisibilityChange(listener: (visibility: MessageScrollerVisibility) => void, listenerSignal: AbortSignal) {
      if (listenerSignal.aborted) return
      visibilityListeners.add(listener)
      startVisibility()
      listenerSignal.addEventListener(
        'abort',
        () => {
          visibilityListeners.delete(listener)
          if (visibilityListeners.size === 0) stopVisibility()
        },
        { once: true },
      )
    },

    /** Takes the Context's latest props. Returns true when the browser must act on them after the commit. */
    configure(next: Options) {
      let previous = options
      options = next
      if (
        previous.scrollMargin !== next.scrollMargin ||
        previous.scrollPreviousItemPeek !== next.scrollPreviousItemPeek
      ) {
        // The observer's reading line moved.
        if (visibilityObserver) {
          stopVisibility()
          startVisibility()
        }
      }
      if (previous.scrollEdgeThreshold !== next.scrollEdgeThreshold) makeFollower(follower.following)
      if (previous.defaultScrollPosition !== next.defaultScrollPosition) openingApplied = false
      if (previous.autoScroll && !next.autoScroll && mode === 'following-bottom') setMode('free-scrolling')
      return previous.defaultScrollPosition !== next.defaultScrollPosition || previous.autoScroll !== next.autoScroll
    },

    /** Applies changed props once the browser committed them. */
    optionsChanged() {
      if (applyOpening()) return
      let free = mode === 'free-scrolling' || mode === 'following-bottom'
      // autoScroll that turns on while the reader is at the end follows from there.
      if (options.autoScroll && free && known.length > 0 && !measureScrollable().end) follow()
      else commitScrollState()
    },

    attachRoot(node: HTMLElement, partSignal: AbortSignal) {
      root = node
      if (!pending) node.removeAttribute('data-pending-scroll')
      writeAttributes({ force: true })
      partSignal.addEventListener('abort', () => {
        if (root === node) root = undefined
      })
    },

    attachViewport(node: HTMLElement, partSignal: AbortSignal) {
      viewport = node
      if (!pending) node.removeAttribute('data-pending-scroll')
      writeAttributes({ force: true })
      let resize = new ResizeObserver(onResize)
      resize.observe(node)
      // Passive, so they never hold up scrolling.
      let listen = { passive: true, signal: partSignal }
      node.addEventListener('wheel', userScrollIntent, listen)
      node.addEventListener('touchmove', userScrollIntent, listen)
      node.addEventListener(ScrollFollowChangeEvent.type, vetoFollowing, { signal: partSignal })
      attachFollower()
      startVisibility()
      // It sits in the viewport, so a modal dialog around the transcript
      // leaves it audible, and beside the log, which holds only rows.
      let status = node.ownerDocument.createElement('div')
      region = status
      region.dataset.slot = 'message-scroller-status'
      region.setAttribute('aria-live', 'polite')
      region.setAttribute('aria-atomic', 'true')
      Object.assign(region.style, visuallyHidden, { top: '0px' })
      node.append(region)
      announcer.attach(region, partSignal)
      partSignal.addEventListener('abort', () => {
        resize.disconnect()
        status.remove()
        if (viewport !== node) return
        viewport = undefined
        region = undefined
        followerAttachment?.abort()
        followerAttachment = undefined
        stopVisibility()
      })
    },

    attachContent(node: HTMLElement, partSignal: AbortSignal) {
      content = node
      current = undefined
      spacerHeight = 0
      // A keyed content that replaces another, such as a new thread, can clear the whole viewport, the region too.
      if (viewport && region && region.parentNode !== viewport) viewport.append(region)
      writeSpacer()
      quietLog()
      let resize = new ResizeObserver(onResize)
      resize.observe(node)
      let watch = new MutationObserver(noteMutations)
      watch.observe(node, { childList: true, characterData: true, subtree: true })
      edits = watch
      partSignal.addEventListener('abort', () => {
        resize.disconnect()
        watch.disconnect()
        if (content !== node) return
        content = undefined
        current = undefined
        edits = undefined
        unread.clear()
        edited.clear()
        heldEdits = false
      })
    },

    /** Writes what a render of the content may have dropped, and reads the rows that waited for a busy reply. */
    contentCommitted() {
      quietLog()
      // Once the rows of the same render are in.
      queueMicrotask(announceRows)
      if (spacerHeight > 0 && content && !content.style.getPropertyValue(spacerProperty)) writeSpacer()
    },

    /** Runs after rows were added, removed, replaced or changed. */
    reconcile() {
      if (!content) return
      let list = items()
      let previous = new Set(known)
      if (reconciled && list.length === known.length && list.every((item) => previous.has(item))) {
        if (list.every((item, index) => item === known[index])) rowsChanged(list)
        else rowsMoved(list)
        return
      }
      // The rows the transcript opens with are there to read, not news.
      if (reconciled) noteNewRows(list, previous)
      reconciled = true
      let previousCount = known.length
      let previousFirst = firstMessage
      known = list
      firstMessage = list.find((item) => item.dataset.messageId) ?? null
      // A row that stayed and became an anchor in the same render isn't a new turn either.
      for (let item of list) if (previous.has(item) && isAnchor(item)) seenAnchors.add(item)
      observeItems()
      reconcileRows(list, previousCount, previousFirst)
      for (let item of list) if (isAnchor(item)) seenAnchors.add(item)
      captureAnchor()
      announceRows()
    },

    scrolled() {
      // Notes when a smooth jump arrives.
      jumpInFlight()
      commitScrollState()
      scheduleVisibilitySync()
      captureAnchor()
    },

    keyDown(event: KeyboardEvent) {
      if (scrollKeys.has(event.key)) userScrollIntent()
    },

    focusViewport() {
      viewport?.focus({ preventScroll: true })
    },
  }

  signal.addEventListener(
    'abort',
    () => {
      ended = true
      for (let frame of frames.values()) cancelAnimationFrame(frame)
      frames.clear()
      clearTimeout(autoscrollingTimer)
      followerLife?.abort()
      stopVisibility()
      scrollableListeners.clear()
      visibilityListeners.clear()
    },
    { once: true },
  )

  return scroller
}

type Scroller = ReturnType<typeof createScroller>

interface ContextReader {
  readonly context: { get(component: any): unknown }
}

function inside(handle: ContextReader, part: string): Scroller {
  let scroller = handle.context.get(MessageScrollerContext) as Scroller | undefined
  if (!scroller) throw new Error(`${part} must sit inside messageScroller.Context`)
  return scroller
}

/**
 * The commands and the state of the nearest messageScroller.Context, for any
 * component inside it, also outside the frame. It replaces shadcn's
 * useMessageScroller().
 */
export function getMessageScroller(handle: Handle<any, any>): MessageScrollerApi {
  return inside(handle, 'getMessageScroller')
}

const scrollableWatchers = new WeakSet<object>()
const visibilityWatchers = new WeakSet<object>()

/**
 * Returns which edges the nearest messageScroller.Context's viewport can
 * scroll toward, and renders the component again whenever that changes, until
 * it's removed. Call it while rendering. It replaces shadcn's
 * useMessageScrollerScrollable().
 */
export function watchMessageScrollerScrollable(handle: Handle<any, any>): MessageScrollerScrollable {
  let scroller = inside(handle, 'watchMessageScrollerScrollable')
  if (!scrollableWatchers.has(handle)) {
    scrollableWatchers.add(handle)
    scroller.onScrollableChange(() => void handle.update(), handle.signal)
  }
  return scroller.scrollable
}

/**
 * Returns where the reader is in the nearest messageScroller.Context's
 * transcript, and renders the component again whenever that changes. Tracking
 * runs only while a component or listener watches it. Call it while
 * rendering. It replaces shadcn's useMessageScrollerVisibility().
 */
export function watchMessageScrollerVisibility(handle: Handle<any, any>): MessageScrollerVisibility {
  let scroller = inside(handle, 'watchMessageScrollerVisibility')
  if (!visibilityWatchers.has(handle)) {
    visibilityWatchers.add(handle)
    scroller.onVisibilityChange(() => void handle.update(), handle.signal)
  }
  return scroller.visibility
}

/**
 * Holds one transcript's scroll behavior, which its parts share, and renders
 * no element. Put the parts and anything that calls getMessageScroller inside
 * it. It runs in the browser inside a client entry of your app.
 */
function MessageScrollerContext(handle: Handle<MessageScrollerContextProps, Scroller>) {
  let scroller = createScroller(readOptions(handle.props), handle.signal)

  return () => {
    if (scroller.configure(readOptions(handle.props))) handle.queueTask(() => scroller.optionsChanged())
    handle.context.set(scroller)
    return handle.props.children
  }
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const rootSlot = '[data-slot="message-scroller"]'
const viewportSlot = '[data-slot="message-scroller-viewport"]'
const pendingProps = (scroller: Scroller) => (scroller.pending ? { 'data-pending-scroll': '' } : {})

const rootRule = css({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  height: '100%',
  minHeight: 0,
  overflow: 'hidden',
  // The viewport's fade would clip its own ring, so the frame draws it inside its edge.
  [`&:has(> ${viewportSlot}:focus-visible)`]: { outline: '2px solid var(--ring)', outlineOffset: '-2px' },
})

const rootRole = createMixin<HTMLElement>((handle) => () => {
  let scroller = inside(handle, 'messageScroller.root()')
  return (
    <handle.element
      {...pendingProps(scroller)}
      mix={[
        attrs({ 'data-slot': 'message-scroller' }),
        ref<HTMLElement>((node, signal) => inside(handle, 'messageScroller.root()').attachRoot(node, signal)),
      ]}
    />
  )
})

/**
 * Makes your element, such as a `<div>`, the frame around the viewport and
 * the jump buttons. It fills its parent, so give the parent a height. It
 * carries data-scrollable, data-autoscrolling and data-pending-scroll, as the
 * viewport does, and draws the viewport's focus ring inside its edge.
 */
function root(): MixInput<HTMLElement> {
  return [rootRule, rootRole()]
}

const fade = `linear-gradient(to bottom, #000 calc(100% - min(12%, ${space(10)})), transparent)`

const viewportRule = css({
  // Shows a transcript the browser never got to place, such as when its script failed to load.
  '@keyframes remixcn-message-scroller-reveal': { to: { visibility: 'visible' } },
  width: '100%',
  height: '100%',
  minHeight: 0,
  minWidth: 0,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  scrollbarWidth: 'thin',
  scrollbarGutter: 'stable',
  contain: 'content',
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '-2px' },
  // A frame around it draws the ring, since the viewport's fade would clip its own.
  [`${rootSlot} > &:focus-visible`]: { outline: 'none' },
  // Hidden until the browser applies the opening position, so the transcript doesn't jump.
  '&[data-pending-scroll]': {
    visibility: 'hidden',
    animation: 'remixcn-message-scroller-reveal 0s 2s forwards',
  },
  '@media (scripting: none)': { '&[data-pending-scroll]': { visibility: 'visible', animation: 'none' } },
  '@media not (forced-colors: active)': {
    '&[data-scrollable~="end"]': { maskImage: fade },
    // Without a frame, the whole ring shows in place of the fade.
    [`:not(${rootSlot}) > &:focus-visible`]: { maskImage: 'none' },
    '&[data-autoscrolling]': { scrollbarColor: 'transparent transparent' },
  },
})

const viewportRole = createMixin<HTMLElement, [options: MessageScrollerViewportOptions]>(
  (handle) =>
    ({ preserveScrollOnPrepend = true }, props) => {
      let scroller = inside(handle, 'messageScroller.viewport()')
      scroller.preserveScrollOnPrepend = preserveScrollOnPrepend
      let labelled = props['aria-label'] !== undefined || props['aria-labelledby'] !== undefined

      return (
        <handle.element
          {...pendingProps(scroller)}
          mix={[
            attrs({
              'data-slot': 'message-scroller-viewport',
              role: 'region',
              tabIndex: 0,
              ...(labelled ? {} : { 'aria-label': 'Messages' }),
            }),
            ref<HTMLElement>((node, signal) =>
              inside(handle, 'messageScroller.viewport()').attachViewport(node, signal),
            ),
            on('scroll', () => inside(handle, 'messageScroller.viewport()').scrolled()),
            on('keydown', (event) => inside(handle, 'messageScroller.viewport()').keyDown(event)),
          ]}
        />
      )
    },
)

/**
 * Makes your element, such as a `<div>`, the native scroll container: a
 * region named "Messages" unless you name it, in the tab order with a focus
 * ring inside its edge, so the keyboard scrolls it. The wheel, touch, the scroll keys and the scrollbar
 * all scroll it as usual. Put the content straight in it.
 */
function viewport(options: MessageScrollerViewportOptions = {}): MixInput<HTMLElement> {
  return [viewportRule, viewportRole(options)]
}

const contentRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(6),
  height: 'max-content',
  minHeight: '100%',
  // The room below the last row that lets a new turn start near the top.
  '&::after': {
    content: '""',
    display: 'none',
    flexShrink: 0,
    height: `var(${spacerProperty}, 0px)`,
    marginBlockStart: `var(${spacerGapProperty}, 0px)`,
  },
  '&[data-spacer]::after': { display: 'block' },
})

const contentRole = createMixin<HTMLElement>((handle) => {
  let started = false
  handle.addEventListener('commit', () => inside(handle, 'messageScroller.content()').contentCommitted())

  return (props) => {
    let scroller = inside(handle, 'messageScroller.content()')
    scroller.announces = props['aria-live'] === undefined && (props.role === undefined || props.role === 'log')
    if (!started) {
      started = true
      // Tasks run only in the browser. Later changes to the rows reach the Context through its registry.
      handle.queueTask(() => scroller.reconcile())
    }

    return (
      <handle.element
        mix={[
          attrs({ 'data-slot': 'message-scroller-content', role: 'log', 'aria-relevant': 'additions' }),
          ref<HTMLElement>((node, signal) => inside(handle, 'messageScroller.content()').attachContent(node, signal)),
        ]}
      />
    )
  }
})

/**
 * Makes your element, such as a `<div>`, the rows of the transcript, a `log`.
 * Put each row straight in it, with messageScroller.item(). In the browser,
 * one live region of the Context reads each new row once, not every streamed
 * word. Set `aria-busy="true"` on the element while a reply streams, so the
 * reply is read once it's whole, also a reply a retry writes into its own row
 * again. Your own `aria-live` or role turns that off.
 */
function content(): MixInput<HTMLElement> {
  return [contentRule, contentRole()]
}

// Every row renders, unlike shadcn's rows with content-visibility: auto. A row
// the browser skips has a guessed height, so a jump, the opening position or a
// new turn would land beside the row it aims for.
const itemRule = css({ minWidth: 0, flexShrink: 0 })

const itemRole = createMixin<HTMLElement, [options: MessageScrollerItemOptions]>(
  (handle) =>
    ({ messageId, scrollAnchor = false }) => {
      let scroller = inside(handle, 'messageScroller.item()')
      return (
        <handle.element
          data-message-id={messageId}
          data-scroll-anchor={scrollAnchor ? 'true' : 'false'}
          mix={[
            attrs({ 'data-slot': 'message-scroller-item' }),
            registerPart(scroller.rows, { messageId, scrollAnchor }),
          ]}
        />
      )
    },
)

/**
 * Makes your element one row of the transcript: a message, a marker, a
 * typing indicator or a "load earlier" row. Key rows by their message, so
 * rows added above are new elements, and give message rows a stable
 * `messageId`. `scrollAnchor` marks the row that starts a turn.
 */
function item(options: MessageScrollerItemOptions = {}): MixInput<HTMLElement> {
  return [itemRule, itemRole(options)]
}

const jumpRule = css(
  mergeStyles(
    {
      '--message-scroller-button-x': '-50%',
      position: 'absolute',
      insetInlineStart: '50%',
      translate: 'var(--message-scroller-button-x) 0',
      '&:dir(rtl)': { '--message-scroller-button-x': '50%' },
      '&:where([data-direction="end"])': { bottom: space(4) },
      '&:where([data-direction="start"])': { top: space(4) },
      '&[data-variant="secondary"]': {
        borderColor: 'var(--border)',
        backgroundColor: 'var(--background)',
        color: 'var(--foreground)',
      },
      '@media (hover: hover)': { '&[data-variant="secondary"]:hover': { backgroundColor: 'var(--muted)' } },
      // Out of the way while there's nothing to scroll to. It's inert then too.
      '&[data-active="false"]': { pointerEvents: 'none', scale: '0.95', opacity: 0 },
      '&[data-active="false"][data-direction="end"]': { translate: 'var(--message-scroller-button-x) 100%' },
      '&[data-active="false"][data-direction="start"]': { translate: 'var(--message-scroller-button-x) -100%' },
    },
    transition('translate', 'scale', 'opacity', 'background-color'),
    { transitionDuration: 'var(--duration-normal)' },
  ),
)

function jumpRole(direction: 'start' | 'end') {
  let part = direction === 'end' ? 'messageScroller.toBottom()' : 'messageScroller.toTop()'
  return createMixin<HTMLButtonElement, [options: MessageScrollerJumpOptions]>((handle) => {
    // The server can't read the button, and keeps it inert. Once it's in the page, its own words name it.
    let named = false
    let readWords = (button: HTMLElement) => {
      let next = showsWords(button)
      if (next === named) return
      named = next
      void handle.update()
    }
    handle.addEventListener('insert', (event) => {
      inside(handle, part).onScrollableChange(() => void handle.update(), handle.signal)
      readWords(event.node)
    })
    handle.addEventListener('commit', (event) => readWords(event.node))

    return ({ behavior = 'smooth' }) => {
      let active = inside(handle, part).scrollable[direction]

      return (
        <handle.element
          data-slot="message-scroller-button"
          data-direction={direction}
          data-active={active ? 'true' : 'false'}
          {...(active ? {} : { inert: true, tabIndex: -1 })}
          mix={[
            attrs({
              type: 'button',
              'aria-label': named ? undefined : direction === 'end' ? 'Scroll to end' : 'Scroll to start',
            }),
            on('click', (event) => {
              let scroller = inside(handle, part)
              if (event.defaultPrevented || !scroller.scrollable[direction]) return
              let focused = event.currentTarget.ownerDocument.activeElement === event.currentTarget
              if (direction === 'start') scroller.scrollToStart({ behavior })
              else scroller.scrollToEnd({ behavior })
              if (focused) scroller.focusViewport()
            }),
          ]}
        />
      )
    }
  })
}

const toBottomRole = jumpRole('end')
const toTopRole = jumpRole('start')

/**
 * Makes your native button scroll to the end, and resume following with
 * autoScroll. It sits centered at the frame's bottom edge. While there's
 * nothing below it's hidden, inert and out of the tab order, also before the
 * browser runs it. Pressing it moves focus to the viewport, since the button
 * goes away once it arrives. Words you put in it name it. With only an arrow,
 * it's named "Scroll to end", unless you give it an aria-label. Put its look,
 * such as Button's secondary icon-sm, in front of it.
 */
function toBottom(options: MessageScrollerJumpOptions = {}): MixInput<HTMLButtonElement> {
  return [jumpRule, toBottomRole(options)]
}

/**
 * Makes your native button scroll to the start, centered at the frame's top
 * edge. It hides, moves focus and takes its name as messageScroller.toBottom()
 * does. With only an arrow, it's named "Scroll to start".
 */
function toTop(options: MessageScrollerJumpOptions = {}): MixInput<HTMLButtonElement> {
  return [jumpRule, toTopRole(options)]
}

/** Message Scroller's Context and role mixins. */
export const messageScroller = {
  Context: MessageScrollerContext,
  root,
  viewport,
  content,
  item,
  toBottom,
  toTop,
}
