// RemixCN Slider: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, on, ref } from 'remix/component'
import type { Handle, MixInput, Props, RemixNode } from 'remix/component'

import { drag, dragCancelType, dragEndType, dragMoveType, dragStartType } from '#remixcn/lib/gesture.ts'
import type { Drag as GestureDrag, DragMoveEvent, DragStartEvent } from '#remixcn/lib/gesture.ts'
import { controllable, createRegistry, defineChangeEvent, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Registry } from '#remixcn/lib/state.ts'
import { focusRing, mergeStyles, transition } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'

// Each thumb is a native <input type="range"> you render: it carries the
// slider role, the value, keyboard focus and the form value, and it works
// before hydration and without JavaScript. The thumbs of a range sit on top
// of each other over one track. Once the slider runs, its root takes the
// pointer through drag() and its thumbs take the keys, so thumbs keep their
// order, snap the same way in every browser, and the range between them
// follows. slider.Context holds the values the parts share.

export type SliderOrientation = 'horizontal' | 'vertical'

/** The range every thumb moves in. getSliderRange checks and completes it. */
export interface SliderRange {
  min: number
  max: number
  step: number
  /** How far Page Up, Page Down and Shift with an arrow key move a thumb. */
  largeStep: number
  /** The steps two neighbouring thumbs keep between them. */
  minStepsBetweenValues: number
}

/** A developer error: a range or value the slider can't use. Its message names the prop. */
export class SliderError extends Error {
  constructor(message: string) {
    super(`Slider: ${message}`)
    this.name = 'SliderError'
  }
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

/** Counts the decimal places of a number, also when it prints with an exponent, such as 1e-7. */
function decimalPlaces(value: number) {
  let [digits = '', exponent = '0'] = String(value).toLowerCase().split('e')
  let fraction = digits.split('.')[1]?.length ?? 0
  return Math.max(0, fraction - Number(exponent))
}

// Values are min plus whole steps. Rounding to the decimals of min and step
// keeps 0.1 + 0.2 at 0.3, as a native range input does.
function precise(value: number, range: SliderRange) {
  let decimals = Math.min(20, Math.max(decimalPlaces(range.min), decimalPlaces(range.step)))
  return Number(value.toFixed(decimals))
}

// Steps from min, without the float noise of the division (3.4999999999999996 is 3.5).
function stepsFromMin(value: number, range: SliderRange) {
  return Number(((value - range.min) / range.step).toFixed(9))
}

/** The highest value a thumb reaches: max, or the last step below it. */
function lastStep(range: SliderRange) {
  return precise(range.min + Math.floor(stepsFromMin(range.max, range)) * range.step, range)
}

/**
 * Checks a slider's range and fills in Base UI's defaults: 0 to 100 in steps
 * of 1. The large step defaults to a tenth of the range, at least one step,
 * as Page Up moves a native range input. Throws a SliderError for a range the
 * slider can't use.
 */
export function getSliderRange(options: Partial<SliderRange>): SliderRange {
  let { min = 0, max = 100, step = 1, minStepsBetweenValues = 0 } = options

  if (!isFiniteNumber(min)) throw new SliderError(`min must be a finite number, got ${min}`)
  if (!isFiniteNumber(max)) throw new SliderError(`max must be a finite number, got ${max}`)
  if (min >= max) throw new SliderError(`min (${min}) must be less than max (${max})`)
  if (!isFiniteNumber(step) || step <= 0) throw new SliderError(`step must be a positive finite number, got ${step}`)
  if (!Number.isInteger(minStepsBetweenValues) || minStepsBetweenValues < 0) {
    throw new SliderError(`minStepsBetweenValues must be a whole number of 0 or more, got ${minStepsBetweenValues}`)
  }

  let largeStep = options.largeStep
  if (largeStep === undefined) {
    let range = { min, max, step, largeStep: step, minStepsBetweenValues }
    largeStep = precise(Math.max(1, Math.round(stepsFromMin(min + (max - min) / 10, range))) * step, range)
  } else if (!isFiniteNumber(largeStep) || largeStep <= 0) {
    throw new SliderError(`largeStep must be a positive finite number, got ${largeStep}`)
  }

  return { min, max, step, largeStep, minStepsBetweenValues }
}

/**
 * Snaps a value to the nearest step from min and keeps it in the range, as a
 * native range input does: a value halfway between two steps takes the larger
 * one, and a max that isn't a step stops at the last step below it.
 */
export function snapSliderValue(value: number, range: SliderRange): number {
  let snapped = precise(range.min + Math.round(stepsFromMin(value, range)) * range.step, range)
  return Math.min(Math.max(snapped, range.min), lastStep(range))
}

function gap(range: SliderRange) {
  return precise(range.minStepsBetweenValues * range.step, range)
}

/**
 * Turns a value prop into one value per thumb, in thumb order: snapped,
 * clamped, sorted from lowest to highest, and moved apart to keep the
 * minimum steps between neighbours. Use it on the server too, to read a
 * submitted form with the slider's own rules. Throws a SliderError for a value
 * that isn't a finite number, an empty array, or more thumbs than the range
 * fits.
 */
export function normalizeSliderValues(value: number | readonly number[], range: SliderRange): number[] {
  let values = typeof value === 'number' ? [value] : [...value]
  if (values.length === 0) throw new SliderError('value needs at least one value, one per thumb')

  values.forEach((item, index) => {
    if (!isFiniteNumber(item)) throw new SliderError(`value[${index}] must be a finite number, got ${item}`)
  })

  let spacing = gap(range)
  let needed = precise((values.length - 1) * spacing, range)
  let available = precise(lastStep(range) - range.min, range)
  if (needed > available) {
    throw new SliderError(
      `${values.length} thumbs need ${needed} between min and max with minStepsBetweenValues ${range.minStepsBetweenValues}, but the range has ${available}`,
    )
  }

  let sorted = values.map((item) => snapSliderValue(item, range)).sort((a, b) => a - b)
  let raised: number[] = []
  for (let item of sorted) {
    let below = raised.at(-1)
    raised.push(below === undefined ? item : Math.max(item, precise(below + spacing, range)))
  }
  let upper = lastStep(range)
  return raised.reduceRight<number[]>((result, item) => {
    let lowered = Math.min(item, upper)
    upper = precise(lowered - spacing, range)
    return [lowered, ...result]
  }, [])
}

/**
 * The values one thumb may take: from its lower neighbour plus the minimum
 * steps, or min, to its upper neighbour minus them, or the last step. Thumbs
 * never cross, so a thumb keeps its index, its name and its form value.
 */
export function getThumbBounds(
  values: readonly number[],
  index: number,
  range: SliderRange,
): { lower: number; upper: number } {
  let spacing = gap(range)
  let below = index > 0 ? values[index - 1] : undefined
  let above = values[index + 1]
  return {
    lower: below === undefined ? range.min : precise(below + spacing, range),
    upper: above === undefined ? lastStep(range) : precise(above - spacing, range),
  }
}

/**
 * Moves one thumb towards a value: snapped, and stopped at its bounds. Returns
 * a new array, or the same array when the thumb stays where it is.
 */
export function moveSliderThumb(values: readonly number[], index: number, value: number, range: SliderRange): number[] {
  let { lower, upper } = getThumbBounds(values, index, range)
  let next = Math.min(Math.max(snapSliderValue(value, range), lower), upper)
  if (next === values[index]) return values as number[]
  return values.map((item, current) => (current === index ? next : item))
}

/**
 * Moves one thumb towards a value and pushes its neighbours out of the way,
 * as Base UI's default `push` does: snapped, within the track, each pair still
 * the minimum steps apart. A neighbour moves only as far as it must, and stays
 * where it was pushed when the thumb comes back. Returns a new array, or the
 * same array when nothing moves.
 */
export function pushSliderThumb(values: readonly number[], index: number, value: number, range: SliderRange): number[] {
  let spacing = gap(range)
  let last = values.length - 1
  let lowest = precise(range.min + index * spacing, range)
  let highest = precise(lastStep(range) - (last - index) * spacing, range)
  let next = [...values]
  next[index] = Math.min(Math.max(snapSliderValue(value, range), lowest), highest)
  for (let above = index + 1; above <= last; above++) {
    next[above] = Math.max(next[above]!, precise(next[above - 1]! + spacing, range))
  }
  for (let below = index - 1; below >= 0; below--) {
    next[below] = Math.min(next[below]!, precise(next[below + 1]! - spacing, range))
  }
  return sameValues(next, values) ? (values as number[]) : next
}

/** Where a value sits between min and max, from 0 to 1. */
function fraction(value: number, range: SliderRange) {
  return precise((value - range.min) / (range.max - range.min), { ...range, min: 0, step: 1e-6 })
}

function sameValues(a: readonly number[], b: readonly number[]) {
  return a.length === b.length && a.every((value, index) => value === b[index])
}

/** Which thumb a press at this value moves: the nearest, or, among thumbs on the same value, the one on the pressed side. */
function closestThumb(values: readonly number[], value: number): { index: number; tied: number[] } | undefined {
  let distances = values.map((item) => Math.abs(item - value))
  let nearest = Math.min(...distances)
  let candidates = distances.flatMap((distance, index) => (distance === nearest ? [index] : []))
  let first = candidates[0]
  let last = candidates.at(-1)
  if (first === undefined || last === undefined) return undefined
  let firstValue = values[first]
  if (first === last || firstValue === undefined || values[last] !== firstValue) return { index: first, tied: [] }
  if (value > firstValue) return { index: last, tied: [] }
  if (value < firstValue) return { index: first, tied: [] }
  return { index: first, tied: candidates }
}

// Events

/**
 * What moved the thumbs: a key, a press on the track, a drag, a canceled drag
 * returning to where it started, a native input event (such as assistive
 * technology, or a value set before the script ran), or a form reset.
 */
export type SliderChangeReason = 'keyboard' | 'track-press' | 'drag' | 'cancel' | 'input' | 'reset'

/** What committed a value: a key, the end of a press or drag, or a native change event. */
export type SliderCommitReason = 'keyboard' | 'track-press' | 'drag' | 'input'

/**
 * Proposes new values, from the slider's root, each time they change, also
 * while a thumb is dragged. It bubbles, and `preventDefault()` keeps the
 * current values. A controlled slider shows the new values only once its
 * `value` does. `index` is the thumb that moved, or -1 for a reset.
 */
export const SliderChangeEvent = defineChangeEvent(
  'remixcn:slider-change',
  (values: readonly number[], index: number, reason: SliderChangeReason) => ({ values, index, reason }),
)
export type SliderChangeEvent = ChangeEventOf<typeof SliderChangeEvent>

/** Listens for SliderChangeEvent on the element it's mixed into and inside it: mix={onSliderChange((event) => …)}. */
export const onSliderChange = SliderChangeEvent.on

/**
 * Tells, from the slider's root, that the user settled on values: after each
 * key, and when a press or drag ends. A canceled drag commits nothing. It
 * bubbles. The change is done by then, so `preventDefault()` changes nothing.
 */
export const SliderCommitEvent = defineChangeEvent(
  'remixcn:slider-commit',
  (values: readonly number[], index: number, reason: SliderCommitReason) => ({ values, index, reason }),
)
export type SliderCommitEvent = ChangeEventOf<typeof SliderCommitEvent>

/** Listens for SliderCommitEvent on the element it's mixed into and inside it: mix={onSliderCommit((event) => …)}. */
export const onSliderCommit = SliderCommitEvent.on

// The Context

export interface SliderContextProps {
  /**
   * The controlled value: a number for one thumb, or one number per thumb.
   * The slider then shows only this value, and asks for changes with
   * SliderChangeEvent.
   */
  value?: number | readonly number[]
  /** The starting value when the slider owns it, and the value a form reset returns to. One thumb at min by default. */
  defaultValue?: number | readonly number[]
  min?: number
  max?: number
  step?: number
  /** How far Page Up, Page Down and Shift with an arrow key move a thumb. A tenth of the range by default. */
  largeStep?: number
  /** The steps two neighbouring thumbs keep between them. 0 by default, so thumbs may meet. */
  minStepsBetweenValues?: number
  /**
   * What a thumb the pointer drags or presses does at its neighbour. 'push',
   * the default, moves the neighbours along and leaves them there when the
   * thumb comes back. 'none' stops the thumb at its neighbour. Keys and
   * assistive technology always stop a thumb at its neighbour.
   */
  thumbCollisionBehavior?: 'push' | 'none'
  orientation?: SliderOrientation
  /** Disables every thumb, so the form leaves their values out. A disabled fieldset disables them too. */
  disabled?: boolean
  /** Formats each value for screen readers, such as { style: 'currency', currency: 'EUR' }. */
  format?: Intl.NumberFormatOptions
  /** The locale of format. Set it to render the same text on the server and in the browser. */
  locale?: string
  children?: RemixNode
}

type Drag = {
  /** The thumb that moves, or the first of the thumbs that sit on the same value until the pointer picks a side. */
  index: number
  tied: number[]
  startValues: readonly number[]
  reason: 'track-press' | 'drag'
  /** How far from the thumb's center the pointer took it, in client pixels along the track. */
  offset: number
  /** Whether the press took a thumb or the track itself, so a touch drags at any angle. */
  held: boolean
}

interface SliderState {
  /** The values the thumbs show, one per thumb, from the lowest to the highest. */
  readonly values: readonly number[]
  readonly range: SliderRange
  readonly orientation: SliderOrientation
  readonly disabled: boolean
  /** The thumb the pointer drags, if any. */
  readonly dragging: number | undefined
  /** The thumb a press would take where the mouse or pen rests, if any. */
  readonly hovered: number | undefined
  readonly formatter: Intl.NumberFormat | undefined
  readonly thumbs: Registry<{ index: number }>
  attachRoot(node: HTMLElement, signal: AbortSignal): void
  connectDrag(drag: GestureDrag, signal: AbortSignal): void
  isDisabled(): boolean
  hover(event: PointerEvent): void
  press(event: DragStartEvent): void
  touch(event: TouchEvent): void
  move(event: DragMoveEvent): void
  release(): void
  cancel(): void
  key(event: KeyboardEvent, index: number): void
  nativeInput(event: Event, index: number): void
  nativeChange(event: Event, index: number): void
}

interface ContextReader {
  readonly context: { get(component: any): unknown }
}

function getSliderState(handle: ContextReader, part: string): SliderState {
  let state = handle.context.get(SliderContext) as SliderState | undefined
  if (!state) throw new SliderError(`${part} must sit inside slider.Context`)
  return state
}

const ownEvents = new WeakSet<Event>()

function isRtl(element: Element) {
  return getComputedStyle(element).direction === 'rtl'
}

/**
 * Holds the values, the range and the drag that a slider's root, track, range
 * and thumbs share. It renders no element.
 */
function SliderContext(handle: Handle<SliderContextProps, SliderState>) {
  let range = getSliderRange(handle.props)
  let controlled: number[] | undefined
  // The value a controlled slider first rendered, which a reset returns to without a defaultValue.
  let initialControlled: number[] | undefined
  // The values the thumbs show: the Context's own or the owner's, or the ones the
  // user moved to since the owner last rendered.
  let current: number[] = []
  let root: HTMLElement | null = null
  let gesture: GestureDrag | null = null
  let drag: Drag | undefined
  let hovered: number | undefined
  let hydrated = false
  // What the next SliderChangeEvent says moved the thumbs.
  let pending: { index: number; reason: SliderChangeReason } = { index: -1, reason: 'input' }
  let thumbs = createRegistry<{ index: number }>({ signal: handle.signal })
  // The thumbs whose native input moved the slider since their last change
  // event, which then commits them. A canceled native input leaves nothing to commit.
  let nativeMoved = new Set<number>()

  let update = () => {
    if (!handle.signal.aborted) void handle.update()
  }

  let value = controllable<number[]>({
    value: () => controlled,
    defaultValue: normalizeSliderValues(handle.props.defaultValue ?? range.min, range),
    change: (next) => new SliderChangeEvent(next, pending.index, pending.reason),
    update,
    equal: sameValues,
  })

  function inputs() {
    let found: HTMLInputElement[] = []
    for (let { node, item } of thumbs.entries()) {
      if (node instanceof HTMLInputElement) found[item.index] = node
    }
    return found
  }

  // A disabled fieldset disables the inputs natively, without the disabled prop.
  function isDisabled() {
    return Boolean(handle.props.disabled) || inputs().some((input) => input?.matches(':disabled'))
  }

  /** Writes the shown values into the inputs, which a reset, a native event or a canceled change may have changed. */
  function syncInputs() {
    let found = inputs()
    current.forEach((item, index) => {
      let input = found[index]
      if (input && input.value !== String(item)) input.value = String(item)
    })
  }

  function dispatchNative(input: HTMLInputElement | undefined, type: 'input' | 'change') {
    if (!input) return
    let event = new Event(type, { bubbles: true })
    ownEvents.add(event)
    input.dispatchEvent(event)
  }

  /**
   * Proposes new values with a SliderChangeEvent. Unless a listener cancels
   * it, the inputs and listeners see them at once, and an uncontrolled slider
   * keeps them. A controlled slider returns to its value unless its owner
   * renders the new one.
   */
  function change(next: readonly number[], index: number, reason: SliderChangeReason, native = false) {
    if (sameValues(next, current)) return false
    let values = [...next]
    let found = inputs()
    pending = { index, reason }
    let target: EventTarget = root ?? found[Math.max(index, 0)] ?? new EventTarget()
    if (!value.set(values, target)) {
      syncInputs()
      return false
    }
    let moved = values.flatMap((item, thumb) => (item === current[thumb] ? [] : [thumb]))
    current = values
    values.forEach((item, thumb) => {
      let input = found[thumb]
      if (input && input.value !== String(item)) input.value = String(item)
    })
    // A push moves neighbours too, and each input that moved tells its own listeners.
    if (!native && index >= 0) for (let thumb of moved) dispatchNative(found[thumb], 'input')
    update()
    return true
  }

  function commit(index: number, reason: SliderCommitReason, native = false, moved: readonly number[] = [index]) {
    let found = inputs()
    if (!native) for (let thumb of moved) dispatchNative(found[thumb], 'change')
    let target: EventTarget = root ?? found[index] ?? new EventTarget()
    target.dispatchEvent(new SliderCommitEvent([...current], index, reason))
  }

  function endDrag() {
    if (!drag) return
    drag = undefined
    update()
  }

  // Returns every thumb to where the drag started, also the neighbours it pushed.
  function cancelDrag() {
    if (!drag) return
    let { startValues, index } = drag
    endDrag()
    if (handle.signal.aborted || index >= current.length || startValues.length !== current.length) return
    change(normalizeSliderValues(startValues, range), index, 'cancel')
  }

  /** The root's box, a thumb's size, and whether the track runs down or from the right. */
  function layout(node: HTMLElement) {
    let rect = node.getBoundingClientRect()
    let vertical = state.orientation === 'vertical'
    let thumb = inputs()[0]?.getBoundingClientRect() ?? rect
    return { rect, vertical, size: vertical ? thumb.width : thumb.height, rtl: !vertical && isRtl(node) }
  }

  function valueAt(clientX: number, clientY: number) {
    if (!root) return range.min
    let { rect, vertical, size, rtl } = layout(root)
    let along = vertical
      ? (rect.bottom - clientY - size / 2) / (rect.height - size)
      : (clientX - rect.left - size / 2) / (rect.width - size)
    if (rtl) along = 1 - along
    let clamped = Math.min(Math.max(Number.isFinite(along) ? along : 0, 0), 1)
    return range.min + clamped * (range.max - range.min)
  }

  /** How far along the track a point is from a thumb's center, or undefined outside the square that takes the thumb. */
  function thumbOffset(index: number, clientX: number, clientY: number) {
    let item = current[index]
    if (!root || item === undefined) return undefined
    let { rect, vertical, size, rtl } = layout(root)
    let along = fraction(item, range)
    if (vertical || rtl) along = 1 - along
    let x = clientX - (vertical ? rect.left + rect.width / 2 : rect.left + size / 2 + along * (rect.width - size))
    let y = clientY - (vertical ? rect.top + size / 2 + along * (rect.height - size) : rect.top + rect.height / 2)
    if (Math.max(Math.abs(x), Math.abs(y)) > size / 2 + thumbReach) return undefined
    return vertical ? y : x
  }

  function hoverThumb(index: number | undefined) {
    if (index === hovered) return
    hovered = index
    update()
  }

  function moveTo(target: number, reason: 'track-press' | 'drag') {
    if (!drag) return
    let firstTied = drag.tied[0]
    let lastTied = drag.tied.at(-1)
    if (firstTied !== undefined && lastTied !== undefined) {
      let tiedValue = current[firstTied]
      let snapped = snapSliderValue(target, range)
      if (snapped === tiedValue) return
      drag.index = tiedValue !== undefined && snapped > tiedValue ? lastTied : firstTied
      drag.tied = []
      inputs()[drag.index]?.focus({ preventScroll: true })
    }
    let collision = handle.props.thumbCollisionBehavior ?? 'push'
    let move = collision === 'push' ? pushSliderThumb : moveSliderThumb
    if (change(move(current, drag.index, target, range), drag.index, reason)) drag.reason = reason
  }

  function keyTarget(event: KeyboardEvent, index: number): number | undefined {
    let rtl = state.orientation === 'horizontal' && isRtl(event.currentTarget as Element)
    let size = event.shiftKey ? Math.max(range.largeStep, range.step) : range.step
    let item = current[index]
    if (item === undefined) return undefined
    let { lower, upper } = getThumbBounds(current, index, range)

    switch (event.key) {
      case 'ArrowUp':
        return item + size
      case 'ArrowDown':
        return item - size
      case 'ArrowRight':
        return rtl ? item - size : item + size
      case 'ArrowLeft':
        return rtl ? item + size : item - size
      case 'PageUp':
        return item + Math.max(range.largeStep, range.step)
      case 'PageDown':
        return item - Math.max(range.largeStep, range.step)
      case 'Home':
        return lower
      case 'End':
        return upper
    }
  }

  // A reset returns to defaultValue, or to the value a controlled slider first
  // rendered. A slider whose number of thumbs changed since keeps its values.
  function resetValues() {
    let { defaultValue } = handle.props
    let values =
      defaultValue !== undefined
        ? normalizeSliderValues(defaultValue, range)
        : (initialControlled ?? normalizeSliderValues(range.min, range))
    return values.length === current.length ? values : current
  }

  // Before hydration, the native inputs work on their own. Values the user set
  // then become an uncontrolled slider's own once it hydrates, announced as input.
  function adoptInputs() {
    let dom = inputs()
      .slice(0, current.length)
      .map((input) => Number(input?.value))
    if (!value.controlled && dom.length === current.length && dom.every(Number.isFinite)) {
      let adopted = normalizeSliderValues(dom, range)
      let moved = adopted.flatMap((item, thumb) => (item === current[thumb] ? [] : [thumb]))
      let index = moved[0]
      if (index !== undefined && change(adopted, index, 'input', true)) {
        // Remix replays each edited input's change, which commits it.
        for (let thumb of moved) nativeMoved.add(thumb)
        return
      }
    }
    syncInputs()
  }

  // Proposes a value a thumb's native input took, kept inside its bounds.
  function proposeNative(index: number, raw: number) {
    let next = moveSliderThumb(current, index, raw, range)
    if (sameValues(next, current)) return syncInputs()
    if (change(next, index, 'input', true)) nativeMoved.add(index)
    else nativeMoved.delete(index)
  }

  // A form reset returns each input to its default value. The slider follows
  // once the reset has finished, and tells a controlled owner. A listener may
  // cancel the reset after this one runs, so the slider checks afterwards.
  function onReset(event: Event) {
    let form = inputs().find(Boolean)?.form
    if (!form || event.target !== form) return
    let timer = setTimeout(() => {
      if (handle.signal.aborted || event.defaultPrevented) return
      cancelDrag()
      if (!change(resetValues(), -1, 'reset')) syncInputs()
    })
    handle.signal.addEventListener('abort', () => clearTimeout(timer), { once: true })
  }

  handle.queueTask(() => {
    document.addEventListener('reset', onReset, { capture: true, signal: handle.signal })
  })

  let state: SliderState = {
    get values() {
      return current
    },
    get range() {
      return range
    },
    get orientation() {
      return handle.props.orientation ?? 'horizontal'
    },
    get disabled() {
      return Boolean(handle.props.disabled)
    },
    get dragging() {
      return drag && drag.tied.length === 0 ? drag.index : undefined
    },
    get formatter() {
      let { format, locale } = handle.props
      return format ? new Intl.NumberFormat(locale, format) : undefined
    },
    get hovered() {
      return hovered
    },
    thumbs,
    attachRoot(node, signal) {
      root = node
      signal.addEventListener('abort', () => {
        if (root === node) root = null
      })
    },
    connectDrag(next, signal) {
      gesture = next
      signal.addEventListener('abort', () => {
        if (gesture === next) gesture = null
      })
    },
    isDisabled,
    hover(event) {
      if (drag || event.pointerType === 'touch') return
      let { clientX, clientY } = event
      let index = event.type === 'pointerleave' ? undefined : closestThumb(current, valueAt(clientX, clientY))?.index
      let reached = index !== undefined && !isDisabled() && thumbOffset(index, clientX, clientY) !== undefined
      hoverThumb(reached ? index : undefined)
    },
    press(event) {
      if (drag || isDisabled()) return void gesture?.cancel()
      // Keeps the native input from dragging or taking focus itself, and the page from selecting text.
      event.pointerEvent?.preventDefault()
      let target = valueAt(event.clientX, event.clientY)
      let closest = closestThumb(current, target)
      if (!closest) return void gesture?.cancel()
      let { index, tied } = closest
      // A press on a thumb takes it where it is, and the drag keeps the
      // pointer's distance from its center, as Base UI's does.
      let offset = thumbOffset(index, event.clientX, event.clientY)
      let pressed = event.pointerEvent?.target
      let onTrack = pressed instanceof Element && pressed.closest('[data-slot="slider-track"]') !== null
      let held = offset !== undefined || onTrack
      drag = { index, tied, startValues: current, reason: 'track-press', offset: offset ?? 0, held }
      inputs()[index]?.focus({ preventScroll: true })
      if (offset === undefined) moveTo(target, 'track-press')
      update()
    },
    // The touchstart after a press that took a thumb or the track: the page
    // doesn't scroll and the native input doesn't drag, so the slider follows
    // the finger at any angle. Beside them, the page still scrolls.
    touch(event) {
      if (drag?.held && event.cancelable) event.preventDefault()
    },
    move(event) {
      if (!drag) return
      if (isDisabled()) return void gesture?.cancel()
      moveTo(valueAt(event.clientX - drag.offset, event.clientY - drag.offset), 'drag')
    },
    release() {
      if (!drag) return
      if (isDisabled()) return cancelDrag()
      let { index, startValues, reason } = drag
      endDrag()
      let moved = current.flatMap((item, thumb) => (item === startValues[thumb] ? [] : [thumb]))
      if (moved.length > 0) commit(index, reason, false, moved)
    },
    cancel: cancelDrag,
    key(event, index) {
      if (isDisabled() || event.altKey || event.ctrlKey || event.metaKey) return
      let target = keyTarget(event, index)
      if (target === undefined) return
      event.preventDefault()
      if (change(moveSliderThumb(current, index, target, range), index, 'keyboard')) commit(index, 'keyboard')
    },
    // Assistive technology may set a native range input's value and fire input
    // and change itself. The slider keeps that value inside the thumb's bounds.
    nativeInput(event, index) {
      if (ownEvents.has(event)) return
      proposeNative(index, Number((event.currentTarget as HTMLInputElement).value))
    },
    // A native change commits only what its input moved, so a canceled edit commits nothing.
    nativeChange(event, index) {
      if (ownEvents.has(event)) return
      let raw = Number((event.currentTarget as HTMLInputElement).value)
      if (raw !== current[index]) proposeNative(index, raw)
      if (nativeMoved.delete(index)) commit(index, 'input', true)
    },
  }

  handle.context.set(state)

  return () => {
    let { value: owned, min, max, step, largeStep, minStepsBetweenValues, disabled } = handle.props
    range = getSliderRange({ min, max, step, largeStep, minStepsBetweenValues })
    controlled = owned === undefined ? undefined : normalizeSliderValues(owned, range)
    if (controlled) initialControlled ??= controlled
    current = controlled ?? normalizeSliderValues(value.value, range)
    // A changed range clamps an uncontrolled slider's own value, which keeps
    // the clamp when the range opens again. Nothing hears this change.
    if (!controlled && !sameValues(current, value.value)) {
      let clamped = current
      handle.queueTask(() => {
        if (value.controlled || !sameValues(clamped, current)) return
        pending = { index: -1, reason: 'input' }
        value.set(clamped, new EventTarget())
      })
    }

    // New props may end a drag: disabling cancels it, and a thumb the owner
    // removed ends it where the owner's value is, without restoring old values.
    if (drag && disabled) handle.queueTask(() => gesture?.cancel() || cancelDrag())
    else if (drag && [drag.index, ...drag.tied].some((index) => index >= current.length)) {
      let ended = drag
      handle.queueTask(() => {
        if (drag !== ended) return
        drag = undefined
        // The gesture's cancel finds no drag to restore.
        gesture?.cancel()
        update()
      })
    }
    // The slider writes each input's value itself after a render. A value prop
    // would let the runtime restore the server's value on hydration, over one
    // the user set before.
    handle.queueTask(() => {
      if (hydrated) return syncInputs()
      hydrated = true
      adoptInputs()
    })

    return handle.props.children
  }
}

// Styles

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const vertical = '&[data-orientation="vertical"]'
const thumbSize = 'var(--slider-thumb-size)'
// How far past its edge a thumb takes the pointer, in pixels. shadcn's thumb
// reaches 8px past the inside of its 1px border, so a 12px thumb takes 26px.
const thumbReach = 7
// The root takes presses on a band at least WCAG 2.2's 24px target size
// across, wider than shadcn's 12px thumb, which it centers.
const bandSize = `max(24px, ${thumbSize})`
// Where a thumb's input starts across the band, so the thumb sits in its middle.
const inset = `calc(50% - ${thumbSize} / 2)`
// Where the center of a thumb sits at a fraction of the range. A native thumb
// stays inside its input, so its center moves half a thumb in from each end.
const center = (fraction: string) => `calc(${thumbSize} / 2 + ${fraction} * (100% - ${thumbSize}))`
// How far the root's press area starts outside it, where a thumb's own reaches farther.
const reachAcross = `min(0px, ${inset} - ${thumbReach}px)`
const reachPast = (fraction: string) => `min(0px, ${fraction} * (100% - ${thumbSize}) - ${thumbReach}px)`
const disabledThumbs = ':has(> input[data-slot="slider-thumb"]:disabled)'

const rootRule = css({
  '--slider-thumb-size': '0.75rem',
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  height: bandSize,
  // Beside the track and the thumbs, a horizontal slider lets the page scroll
  // vertically. A touch that scrolls cancels the drag, which then returns the
  // thumb to where it started.
  touchAction: 'pan-y',
  userSelect: 'none',
  '&::before': {
    content: '""',
    position: 'absolute',
    insetBlock: reachAcross,
    insetInlineStart: reachPast('var(--slider-first)'),
    insetInlineEnd: reachPast('(1 - var(--slider-end))'),
  },
  [vertical]: {
    display: 'inline-flex',
    flexDirection: 'column',
    width: bandSize,
    height: '100%',
    minHeight: space(40),
    touchAction: 'pan-x',
  },
  [`${vertical}::before`]: {
    insetInline: reachAcross,
    top: reachPast('(1 - var(--slider-end))'),
    bottom: reachPast('var(--slider-first)'),
  },
  // Matches disabledState in styles.ts, on the root, so the thumbs dim once.
  // A disabled fieldset disables the inputs without the disabled prop.
  [`&[data-disabled], &${disabledThumbs}`]: { cursor: 'default', opacity: 0.5 },
})

const trackRule = css({
  position: 'relative',
  flexGrow: 1,
  width: '100%',
  height: space(1),
  overflow: 'hidden',
  borderRadius: '9999px',
  backgroundColor: 'var(--muted)',
  [vertical]: { width: space(1), height: '100%' },
  // Forced colors drop background colors, so the track draws its edge.
  '@media (forced-colors: active)': { border: '1px solid CanvasText' },
})

const rangeRule = css({
  position: 'absolute',
  insetBlock: 0,
  insetInlineStart: center('var(--slider-start)'),
  insetInlineEnd: `calc(100% - ${center('var(--slider-end)')})`,
  backgroundColor: 'var(--primary)',
  '&[data-from-start]': { insetInlineStart: 0 },
  [vertical]: {
    insetInline: 0,
    insetBlock: 'auto',
    bottom: center('var(--slider-start)'),
    top: `calc(100% - ${center('var(--slider-end)')})`,
  },
  [`${vertical}[data-from-start]`]: { bottom: 0 },
  '@media (forced-colors: active)': {
    backgroundColor: 'Highlight',
    [`&[data-disabled], :where([data-slot="slider"]${disabledThumbs}) &`]: { backgroundColor: 'GrayText' },
  },
})

const thumbLook: Styles = mergeStyles(
  {
    boxSizing: 'border-box',
    width: thumbSize,
    height: thumbSize,
    border: '1px solid var(--ring)',
    borderRadius: '9999px',
    backgroundColor: 'white',
    // The inputs of a range overlap, so only their thumbs take the pointer.
    pointerEvents: 'auto',
  },
  transition('box-shadow'),
)
const thumbHalo = { boxShadow: '0 0 0 3px color-mix(in oklab, var(--ring) 50%, transparent)' }

// Firefox and Chromium-based browsers and Safari name the thumb differently,
// and a browser drops a whole rule with a selector it doesn't know, so each
// name gets its own rule.
function thumbPart(part: '::-webkit-slider-thumb' | '::-moz-range-thumb'): Styles {
  let look: Styles = part === '::-webkit-slider-thumb' ? mergeStyles({ appearance: 'none' }, thumbLook) : thumbLook
  let forcedColors: Styles = {}
  forcedColors[`&${part}`] = { borderColor: 'CanvasText' }
  let styles: Styles = { '@media (forced-colors: active)': forcedColors }
  styles[`&${part}`] = look
  styles[`&:hover${part}, &[data-hover]${part}, &[data-dragging]${part}`] = thumbHalo
  styles[`&:disabled${part}`] = { pointerEvents: 'none' }
  return mergeStyles(styles, focusRing(`&:focus-visible${part}`))
}

const thumbRule = css(
  mergeStyles(
    {
      // Each input spans the whole track and is as tall as its thumb, so the
      // browser places the thumb by its value. The inputs of a range overlap.
      position: 'absolute',
      insetInlineStart: 0,
      top: inset,
      width: '100%',
      height: thumbSize,
      margin: 0,
      padding: 0,
      appearance: 'none',
      backgroundColor: 'transparent',
      pointerEvents: 'none',
      // The ring moves to the thumb, which is all you see of the input.
      '&:focus-visible': { outline: 'none' },
      '&::-moz-range-track': { backgroundColor: 'transparent' },
      [vertical]: {
        insetInlineStart: 'auto',
        top: 0,
        left: inset,
        width: thumbSize,
        height: '100%',
        writingMode: 'vertical-lr',
        direction: 'rtl',
      },
    },
    thumbPart('::-webkit-slider-thumb'),
    thumbPart('::-moz-range-thumb'),
  ),
)

// The role mixins

function stateAttributes(state: SliderState) {
  let wiring: Record<string, string> = { 'data-orientation': state.orientation }
  if (state.disabled) wiring['data-disabled'] = ''
  return wiring
}

type StyleProp = Props<'div'>['style']

// The custom properties the range reads, after the caller's own style.
function withFill(style: StyleProp, fill: Record<string, string>): StyleProp {
  if (typeof style === 'string') {
    let text = Object.entries(fill)
      .map(([property, amount]) => `${property}: ${amount}`)
      .join('; ')
    return style.trim() ? `${style.trim().replace(/;$/, '')}; ${text}` : text
  }
  return { ...(style as object), ...fill } as StyleProp
}

const rootRole = createMixin<HTMLElement>((handle) => (props) => {
  let state = getSliderState(handle, 'slider.root()')
  let { values, range } = state
  let multiple = values.length > 1
  let first = values[0]
  let last = values.at(-1)
  let wiring: Record<string, string> = stateAttributes(state)
  if (state.dragging !== undefined) wiring['data-dragging'] = ''
  // Several thumbs that the root names form a group, which screen readers announce.
  let named = props['aria-label'] !== undefined || props['aria-labelledby'] !== undefined
  if (multiple && named && props.role === undefined) wiring.role = 'group'
  let fill = {
    '--slider-first': String(first === undefined ? 0 : fraction(first, range)),
    '--slider-start': String(multiple && first !== undefined ? fraction(first, range) : 0),
    '--slider-end': String(last === undefined ? 0 : fraction(last, range)),
  }

  return (
    <handle.element
      {...wiring}
      style={withFill(props.style, fill)}
      mix={[
        attrs({ 'data-slot': 'slider' }),
        ref((node, signal) => getSliderState(handle, 'slider.root()').attachRoot(node, signal)),
        drag({
          // A press moves the nearest thumb at once, as Base UI's does.
          threshold: 0,
          disabled: state.disabled,
          canStart: () => !getSliderState(handle, 'slider.root()').isDisabled(),
          connect: (tracker, signal) => getSliderState(handle, 'slider.root()').connectDrag(tracker, signal),
        }),
        on('pointermove', (event) => getSliderState(handle, 'slider.root()').hover(event)),
        on('pointerleave', (event) => getSliderState(handle, 'slider.root()').hover(event)),
        on('touchstart', (event) => getSliderState(handle, 'slider.root()').touch(event)),
        on(dragStartType, (event) => getSliderState(handle, 'slider.root()').press(event)),
        on(dragMoveType, (event) => getSliderState(handle, 'slider.root()').move(event)),
        on(dragEndType, () => getSliderState(handle, 'slider.root()').release()),
        on(dragCancelType, () => getSliderState(handle, 'slider.root()').cancel()),
      ]}
    />
  )
})

/**
 * Makes your element the slider: it lays out the track and the thumbs inside
 * it, takes every press and drag of the pointer, moves the nearest thumb, and
 * announces SliderChangeEvent and SliderCommitEvent. Put the track and the
 * thumbs directly inside it.
 */
function root(): MixInput<HTMLElement> {
  return [rootRule, rootRole()]
}

const trackRole = createMixin<HTMLElement>((handle) => () => {
  let state = getSliderState(handle, 'slider.track()')
  return <handle.element {...stateAttributes(state)} mix={attrs({ 'data-slot': 'slider-track' })} />
})

/** Makes your element the track the thumbs move along. Put the range inside it. */
function track(): MixInput<HTMLElement> {
  return [trackRule, trackRole()]
}

const rangeRole = createMixin<HTMLElement>((handle) => () => {
  let state = getSliderState(handle, 'slider.range()')
  let wiring = stateAttributes(state)
  // One thumb fills the track from its start; several fill it between the first and the last.
  if (state.values.length <= 1) wiring['data-from-start'] = ''
  return <handle.element {...wiring} mix={attrs({ 'data-slot': 'slider-range' })} />
})

/** Makes your element the filled part of the track: from its start to one thumb, or between the first and last of several. */
function range(): MixInput<HTMLElement> {
  return [rangeRule, rangeRole()]
}

const thumbRole = createMixin<HTMLInputElement, [index?: number]>((handle) => (...args) => {
  let index = (args.length > 1 ? args[0] : undefined) ?? 0
  let part = `slider.thumb(${index})`
  let state = getSliderState(handle, part)
  let { values, range } = state
  let item = values[index]
  if (item === undefined) {
    throw new SliderError(
      `${part} has no value: the slider holds ${values.length}, so its thumbs are 0 to ${values.length - 1}`,
    )
  }
  // The native min and max keep the shared track's geometry. A thumb whose
  // neighbours narrow its bounds tells assistive technology.
  let { lower, upper } = getThumbBounds(values, index, range)
  let wiring: Record<string, string | number | boolean> = stateAttributes(state)
  wiring['data-index'] = index
  if (state.dragging === index) wiring['data-dragging'] = ''
  if (state.hovered === index && !state.disabled) wiring['data-hover'] = ''
  if (state.disabled) wiring.disabled = true
  if (lower !== range.min) wiring['aria-valuemin'] = lower
  if (upper !== range.max) wiring['aria-valuemax'] = upper
  if (state.orientation === 'vertical') wiring['aria-orientation'] = 'vertical'
  let text = state.formatter?.format(item)
  if (text !== undefined) wiring['aria-valuetext'] = text

  return (
    <handle.element
      type="range"
      min={range.min}
      max={range.max}
      step={range.step}
      // A value prop would let the runtime put the server's value back on
      // hydration, over one the user set before. The Context writes it.
      defaultValue={String(item)}
      {...wiring}
      mix={[
        attrs({ 'data-slot': 'slider-thumb' }),
        registerPart(state.thumbs, { index }),
        on('keydown', (event) => getSliderState(handle, part).key(event, index)),
        on('input', (event) => getSliderState(handle, part).nativeInput(event, index)),
        on('change', (event) => getSliderState(handle, part).nativeChange(event, index)),
      ]}
    />
  )
})

/**
 * Makes your native `<input type="range">` the thumb at `index`, 0 by
 * default, one per value. It keeps the slider role, the keyboard, the form
 * value and its work before any script runs. Write its name, and its own
 * `aria-label` where several thumbs need telling apart.
 */
function thumb(index?: number): MixInput<HTMLInputElement> {
  return [thumbRule, thumbRole(index)]
}

/** Slider's Context and role mixins. */
export const slider = {
  Context: SliderContext,
  root,
  track,
  range,
  thumb,
}
