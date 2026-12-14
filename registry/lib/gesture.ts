// RemixCN Pointer drag: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin } from 'remix/component'
import type { MixinFactory } from 'remix/component'

// One pointer drag on a host element, from its press to its end. The helper
// tracks the pointer and reports it; what a drag means stays the widget's:
// snapping, reordering, resizing, its keyboard and its touch-action.
//
// A press of the primary pointer's main button waits until the pointer moved
// `threshold` pixels, 3 unless the owner sets it, then the drag starts and
// the host captures the pointer.
// With an axis, a drag that first moves farther across it never starts, so
// the browser's own pan or a widget around it takes the pointer. A release
// ends it. The browser's pointercancel, a lost capture, a mouse whose button
// was let go where its pointerup never arrived, `disabled` and `cancel()` end
// it as canceled. A press that never passed the threshold reports nothing, so
// its click, focus and text selection stay the browser's, and a click right
// after a drag that moved doesn't press what the drag started on. A drag
// that starts at its press, with a threshold of 0, and never moves keeps its
// click, so a stationary press still activates a native control.
//
// Drags nest: a press inside several hosts goes to the innermost one that
// takes it, and a host around it gets the press only once each inner host
// let it go, such as a vertical drawer around a horizontal carousel.

export type DragAxisOption = 'x' | 'y' | 'auto' | 'both'
export type DragAxis = 'x' | 'y'

export type DragCancelReason = 'pointercancel' | 'lostpointercapture' | 'buttons-released' | 'disabled' | 'owner'

export const dragStartType = 'remixcn:drag-start' as const
export const dragMoveType = 'remixcn:drag-move' as const
export const dragEndType = 'remixcn:drag-end' as const
export const dragCancelType = 'remixcn:drag-cancel' as const

/** A position along the drag at a time, in client pixels and milliseconds. */
export interface DragSample {
  x: number
  y: number
  time: number
}

export interface DragDetail {
  pointerId: number
  pointerType: string
  /** The axis the drag is locked to, or `null` for a free drag. */
  axis: DragAxis | null
  /** Where the press was, in client pixels. */
  startX: number
  startY: number
  /** Where the pointer is, in client pixels, on both axes whatever the lock. */
  clientX: number
  clientY: number
  /** How far the pointer moved since the press, `0` across a locked axis. */
  deltaX: number
  deltaY: number
  /** How far it moved since the drag's previous event, `0` across a locked axis. */
  movementX: number
  movementY: number
  /** Its recent speed in pixels per millisecond, `0` across a locked axis and once it rests. */
  velocityX: number
  velocityY: number
  /** The pointer event behind it, or `null` when `disabled` or `cancel()` ended it. */
  pointerEvent: PointerEvent | null
}

/** The fields every drag event carries. Its events don't bubble, so a drag around it never hears them. */
export class PointerDragEvent extends Event implements DragDetail {
  readonly pointerId: number
  readonly pointerType: string
  readonly axis: DragAxis | null
  readonly startX: number
  readonly startY: number
  readonly clientX: number
  readonly clientY: number
  readonly deltaX: number
  readonly deltaY: number
  readonly movementX: number
  readonly movementY: number
  readonly velocityX: number
  readonly velocityY: number
  readonly pointerEvent: PointerEvent | null

  constructor(type: string, detail: DragDetail) {
    super(type)
    this.pointerId = detail.pointerId
    this.pointerType = detail.pointerType
    this.axis = detail.axis
    this.startX = detail.startX
    this.startY = detail.startY
    this.clientX = detail.clientX
    this.clientY = detail.clientY
    this.deltaX = detail.deltaX
    this.deltaY = detail.deltaY
    this.movementX = detail.movementX
    this.movementY = detail.movementY
    this.velocityX = detail.velocityX
    this.velocityY = detail.velocityY
    this.pointerEvent = detail.pointerEvent
  }
}

/** The pointer passed the threshold and the host captured it. */
export class DragStartEvent extends PointerDragEvent {
  constructor(detail: DragDetail) {
    super(dragStartType, detail)
  }
}

/** The pointer moved during the drag. */
export class DragMoveEvent extends PointerDragEvent {
  constructor(detail: DragDetail) {
    super(dragMoveType, detail)
  }
}

/** The pointer was released. Its velocity is the release's, `0` after the pointer rested. */
export class DragEndEvent extends PointerDragEvent {
  constructor(detail: DragDetail) {
    super(dragEndType, detail)
  }
}

/** The drag ended without a release, for `reason`. A widget puts back what the drag changed. */
export class DragCancelEvent extends PointerDragEvent {
  readonly reason: DragCancelReason

  constructor(detail: DragDetail, reason: DragCancelReason) {
    super(dragCancelType, detail)
    this.reason = reason
  }
}

declare global {
  interface HTMLElementEventMap {
    [dragStartType]: DragStartEvent
    [dragMoveType]: DragMoveEvent
    [dragEndType]: DragEndEvent
    [dragCancelType]: DragCancelEvent
  }
}

/** How long a sample counts toward the velocity, in milliseconds. */
export const VELOCITY_WINDOW = 100

/**
 * The velocity over the samples of the last `VELOCITY_WINDOW` milliseconds
 * before `time`, in pixels per millisecond. Fewer than two such samples, such
 * as after the pointer rested, give `0`.
 */
export function dragVelocity(samples: readonly DragSample[], time: number): { x: number; y: number } {
  let recent = samples.filter((sample) => sample.time <= time && time - sample.time <= VELOCITY_WINDOW)
  let first = recent[0]
  let last = recent.at(-1)
  if (!first || !last || last.time <= first.time) return { x: 0, y: 0 }
  let elapsed = last.time - first.time
  return { x: (last.x - first.x) / elapsed, y: (last.y - first.y) / elapsed }
}

/**
 * Whether a pointer that moved `dx` and `dy` since its press starts a drag,
 * and on which axis: `null` for a free drag, `false` while it hasn't moved
 * `threshold` pixels, or for good once it moved farther across a fixed axis.
 * `'auto'` locks to the axis it moved farther along, `x` on a tie, so it
 * starts only once it moved.
 */
export function resolveDragStart(
  axis: DragAxisOption,
  threshold: number,
  dx: number,
  dy: number,
): { start: boolean; axis: DragAxis | null; yield: boolean } {
  let distance = Math.hypot(dx, dy)
  let wait = { start: false, axis: null, yield: false }
  if (distance < threshold || (axis === 'auto' && distance === 0)) return wait
  if (axis === 'both') return { start: true, axis: null, yield: false }
  let horizontal = Math.abs(dx) >= Math.abs(dy)
  if (axis === 'auto') return { start: true, axis: horizontal ? 'x' : 'y', yield: false }
  // A drag that starts at its press hasn't moved, so it keeps its axis.
  let along = axis === 'x' ? Math.abs(dx) : Math.abs(dy)
  let across = axis === 'x' ? Math.abs(dy) : Math.abs(dx)
  if (across > along) return { start: false, axis: null, yield: true }
  return { start: true, axis, yield: false }
}

const defaultThreshold = 3

export interface DragOptions {
  /**
   * The axis the drag follows (defaults to `'both'`, a free drag). `'x'` or
   * `'y'` lets go of a pointer that first moves farther across it; `'auto'`
   * locks to the axis the pointer first moves farther along. Read at each press.
   */
  axis?: DragAxisOption
  /**
   * How far, in pixels, the pointer moves from its press before the drag
   * starts (defaults to `3`, so a click that wobbles stays a click). `0`
   * starts it at the press, for a control that acts on press, such as a
   * slider's thumb. A number, or a function of the press, such as a wider
   * slop for touch. Read at each press.
   */
  threshold?: number | ((press: PointerEvent) => number)
  /** Whether a press may start a drag, such as not on a text field. It sees only presses the helper takes. */
  canStart?: (press: PointerEvent) => boolean
  /** Whether presses are ignored (defaults to `false`). Turning it on cancels a drag, with reason `'disabled'`. */
  disabled?: boolean
  /**
   * Receives the helper once it runs, and a signal that aborts once it's
   * released, so the owner can `cancel()` a drag, such as on Escape. Read once,
   * when the helper starts.
   */
  connect?: (drag: Drag, signal: AbortSignal) => void
}

export interface Drag {
  /** Replaces the options. Turning `disabled` on cancels a drag. */
  update(options: DragOptions): void
  /** Cancels the drag, with reason `'owner'`, and lets go of a pending press. Whether there was one. */
  cancel(): boolean
  /** Lets go of the pointer and removes every listener, without an event. Safe to call twice. */
  release(): void
}

interface Session {
  tracker: Tracker
  pointerId: number
  pointerType: string
  startX: number
  startY: number
  axisOption: DragAxisOption
  threshold: number
  active: boolean
  /** Whether the pointer left the press's position, so the drag's click doesn't count. */
  moved: boolean
  axis: DragAxis | null
  samples: DragSample[]
  last: { x: number; y: number }
  controller: AbortController
}

interface Tracker {
  host: HTMLElement
  session: Session | null
  /** Ends the session for a press that isn't its own: an inner drag took it, or a new press came. */
  stop(session: Session, press: PointerEvent): void
}

// The hosts that took the current press of each pointer, innermost first.
const claims = new WeakMap<Document, Map<number, { press: PointerEvent; sessions: Session[] }>>()

function claimsOf(document: Document) {
  let map = claims.get(document)
  if (!map) claims.set(document, (map = new Map()))
  return map
}

function leave(session: Session) {
  let map = claimsOf(session.tracker.host.ownerDocument)
  let claim = map.get(session.pointerId)
  if (!claim) return
  claim.sessions = claim.sessions.filter((other) => other !== session)
  if (claim.sessions.length === 0) map.delete(session.pointerId)
}

/** Whether a host inside this one still holds the press. */
function blocked(session: Session) {
  let claim = claimsOf(session.tracker.host.ownerDocument).get(session.pointerId)
  let index = claim?.sessions.indexOf(session) ?? -1
  return index > 0
}

/** Tracks pointer drags on `host` until `release()`, and reports them as drag events on it. */
export function createDrag(host: HTMLElement, initial: DragOptions): Drag {
  let options = initial
  let document = host.ownerDocument
  let view = document.defaultView!
  let controller = new AbortController()
  let suppress: AbortController | null = null

  let tracker: Tracker = {
    host,
    session: null,
    stop(session, press) {
      // Only a drag whose pointer came back without its release was active: its pointerup never arrived.
      cancelSession(session, 'buttons-released', press)
    },
  }

  function end(session: Session) {
    if (tracker.session !== session) return
    let captured = session.active
    // An event that still reaches an ended session, after the browser released the pointer, reports nothing.
    session.active = false
    tracker.session = null
    session.controller.abort()
    leave(session)
    if (captured && host.hasPointerCapture?.(session.pointerId)) {
      try {
        host.releasePointerCapture(session.pointerId)
      } catch {
        // The pointer is gone already.
      }
    }
  }

  function detail(session: Session, x: number, y: number, time: number, pointerEvent: PointerEvent | null) {
    let lock = (dx: number, dy: number) => ({
      x: session.axis === 'y' ? 0 : dx,
      y: session.axis === 'x' ? 0 : dy,
    })
    let delta = lock(x - session.startX, y - session.startY)
    let movement = lock(x - session.last.x, y - session.last.y)
    let speed = dragVelocity(session.samples, time)
    let velocity = lock(speed.x, speed.y)
    session.last = { x, y }
    return {
      pointerId: session.pointerId,
      pointerType: session.pointerType,
      axis: session.axis,
      startX: session.startX,
      startY: session.startY,
      clientX: x,
      clientY: y,
      deltaX: delta.x,
      deltaY: delta.y,
      movementX: movement.x,
      movementY: movement.y,
      velocityX: velocity.x,
      velocityY: velocity.y,
      pointerEvent,
    } satisfies DragDetail
  }

  function sample(session: Session, x: number, y: number, time: number) {
    session.samples.push({ x, y, time })
    if (x !== session.startX || y !== session.startY) session.moved = true
    session.samples = session.samples.filter((each) => time - each.time <= VELOCITY_WINDOW)
  }

  function cancelSession(session: Session, reason: DragCancelReason, event: PointerEvent | null) {
    let wasActive = session.active
    end(session)
    if (!wasActive) return
    // A cancel isn't a move: it reports where the drag last was, as engines fill a cancel's own position differently.
    let { x, y } = session.last
    host.dispatchEvent(
      new DragCancelEvent(detail(session, x, y, event?.timeStamp ?? view.performance.now(), event), reason),
    )
  }

  function start(session: Session, event: PointerEvent, axis: DragAxis | null) {
    session.active = true
    session.axis = axis
    // Hosts around this one let go of the press.
    let claim = claimsOf(document).get(session.pointerId)
    for (let other of claim?.sessions.slice(1) ?? []) other.tracker.stop(other, event)
    try {
      host.setPointerCapture(session.pointerId)
    } catch {
      // A pointer that is gone or synthetic can't be captured; its events still reach the document.
    }
    host.dispatchEvent(new DragStartEvent(detail(session, event.clientX, event.clientY, event.timeStamp, event)))
  }

  function evaluate(session: Session, event: PointerEvent) {
    if (blocked(session)) return
    let decision = resolveDragStart(
      session.axisOption,
      session.threshold,
      event.clientX - session.startX,
      event.clientY - session.startY,
    )
    if (decision.yield) return end(session)
    if (decision.start) start(session, event, decision.axis)
  }

  function insideView(event: PointerEvent) {
    return (
      event.clientX >= 0 && event.clientY >= 0 && event.clientX < view.innerWidth && event.clientY < view.innerHeight
    )
  }

  function onMove(session: Session, event: PointerEvent) {
    if (tracker.session !== session || event.pointerId !== session.pointerId) return
    if (!host.isConnected) return cancelSession(session, 'lostpointercapture', event)
    // A mouse or pen let go where its pointerup didn't reach. Firefox reports a
    // pointer that leaves the window as a move outside it without buttons,
    // while the button is still down, so only a move inside the window counts.
    if (session.pointerType !== 'touch' && (event.buttons & 1) === 0) {
      if (!insideView(event)) return
      return cancelSession(session, 'buttons-released', event)
    }
    sample(session, event.clientX, event.clientY, event.timeStamp)
    if (!session.active) return evaluate(session, event)
    host.dispatchEvent(new DragMoveEvent(detail(session, event.clientX, event.clientY, event.timeStamp, event)))
  }

  function onUp(session: Session, event: PointerEvent) {
    if (tracker.session !== session || event.pointerId !== session.pointerId) return
    let wasActive = session.active
    end(session)
    if (!wasActive) return
    if (event.clientX !== session.last.x || event.clientY !== session.last.y) {
      sample(session, event.clientX, event.clientY, event.timeStamp)
    }
    if (session.moved) suppressClick()
    host.dispatchEvent(new DragEndEvent(detail(session, event.clientX, event.clientY, event.timeStamp, event)))
  }

  // The click that follows a drag's release doesn't press the control the drag started on. The next press, key or
  // task after a frame lets clicks through again, so a later click, also from the keyboard, always counts.
  function suppressClick() {
    suppress?.abort()
    let current = new AbortController()
    suppress = current
    // release() aborts it too. Each listener takes one plain signal, which every engine keeps alive.
    let signal = current.signal
    let lift = () => current.abort()
    host.addEventListener(
      'click',
      (event) => {
        lift()
        event.preventDefault()
        event.stopImmediatePropagation()
      },
      { capture: true, signal },
    )
    document.addEventListener('pointerdown', lift, { capture: true, signal })
    document.addEventListener('keydown', lift, { capture: true, signal })
    let frame = view.requestAnimationFrame(() => view.setTimeout(lift))
    let timer = view.setTimeout(lift, 500)
    signal.addEventListener('abort', () => {
      view.cancelAnimationFrame(frame)
      view.clearTimeout(timer)
    })
  }

  function onPress(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) return
    let map = claimsOf(document)
    let claim = map.get(event.pointerId)
    if (claim && claim.press !== event) {
      // A new press of a pointer whose last one never ended here, such as a mouse let go outside the window.
      for (let session of claim.sessions) session.tracker.stop(session, event)
      claim = undefined
    }
    if (options.disabled || tracker.session) return
    // An inner host took the press for its drag already.
    if (claim?.sessions.some((session) => session.active)) return
    if (options.canStart && !options.canStart(event)) return
    let threshold =
      typeof options.threshold === 'function' ? options.threshold(event) : (options.threshold ?? defaultThreshold)

    let session: Session = {
      tracker,
      pointerId: event.pointerId,
      pointerType: event.pointerType,
      startX: event.clientX,
      startY: event.clientY,
      axisOption: options.axis ?? 'both',
      threshold: Math.max(0, threshold),
      active: false,
      moved: false,
      axis: null,
      samples: [{ x: event.clientX, y: event.clientY, time: event.timeStamp }],
      last: { x: event.clientX, y: event.clientY },
      controller: new AbortController(),
    }
    if (!claim) map.set(event.pointerId, (claim = { press: event, sessions: [] }))
    claim.sessions.push(session)
    tracker.session = session

    // end() aborts it, also from release().
    let signal = session.controller.signal
    let listen = { capture: true, signal }
    document.addEventListener('pointermove', (move) => onMove(session, move), listen)
    document.addEventListener('pointerup', (up) => onUp(session, up), listen)
    document.addEventListener(
      'pointercancel',
      (cancel) => cancel.pointerId === session.pointerId && cancelSession(session, 'pointercancel', cancel),
      listen,
    )
    host.addEventListener(
      'lostpointercapture',
      (lost) => {
        // A touched element inside loses its implicit capture when the host takes the pointer; that one bubbles here.
        if (lost.target === host && lost.pointerId === session.pointerId && session.active) {
          cancelSession(session, 'lostpointercapture', lost)
        }
      },
      { signal },
    )
    evaluate(session, event)
  }

  host.addEventListener('pointerdown', onPress, { signal: controller.signal })

  let drag: Drag = {
    update(next) {
      options = next
      if (next.disabled && tracker.session) cancelSession(tracker.session, 'disabled', null)
    },
    cancel() {
      let session = tracker.session
      if (!session) return false
      cancelSession(session, 'owner', null)
      return true
    },
    release() {
      if (controller.signal.aborted) return
      if (tracker.session) end(tracker.session)
      controller.abort()
      suppress?.abort()
    },
  }
  initial.connect?.(drag, controller.signal)
  return drag
}

/**
 * Tracks pointer drags on the host with `createDrag` while it's mounted, and
 * dispatches `DragStartEvent`, `DragMoveEvent`, `DragEndEvent` and
 * `DragCancelEvent` on it: `mix={[drag({ axis: 'x' }), on(dragMoveType, …)]}`.
 * Removing the host, or the mixin, lets go of the pointer without an event.
 * It renders nothing on the server: the host's CSS sets its `touch-action`,
 * such as `pan-y` for a horizontal drag, so touch drags reach it.
 */
export const drag: MixinFactory<HTMLElement, [options?: DragOptions]> = createMixin<
  HTMLElement,
  [options?: DragOptions]
>(
  (handle) => {
    let options: DragOptions = {}
    let tracker: Drag | null = null

    handle.addEventListener('insert', (event) => {
      tracker = createDrag(event.node, options)
    })

    handle.addEventListener('remove', () => {
      tracker?.release()
      tracker = null
    })

    return (nextOptions = {}) => {
      options = nextOptions
      if (tracker) handle.queueTask(() => tracker?.update(options))
      return handle.element
    }
  },
  { ssr: false },
)
