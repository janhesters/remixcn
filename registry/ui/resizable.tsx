// RemixCN Resizable: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, on, ref } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { drag, dragCancelType, dragEndType, dragMoveType, dragStartType } from '#remixcn/lib/gesture.ts'
import type { Drag, DragCancelEvent, DragMoveEvent, DragStartEvent } from '#remixcn/lib/gesture.ts'
import { controllable, createRegistry, defineChangeEvent, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Registry } from '#remixcn/lib/state.ts'
import { mergeStyles, moreContrast } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'

// ---------------------------------------------------------------------------
// Sizes and layouts
//
// A layout maps each panel's id to its share of the group, in percent. The
// shares add up to 100. Sizes on panels may also use pixels and font or
// viewport units: the group turns them into percentages once the browser has
// measured it. Until then, on the server, only percentages count.
// ---------------------------------------------------------------------------

/**
 * A panel size. A number counts pixels, a string without a unit counts
 * percent, and a string may name `%`, `px`, `rem`, `em`, `vh` or `vw`, as in
 * react-resizable-panels.
 */
export type ResizableSize = number | `${number}` | `${number}${SizeUnit}`

type SizeUnit = '%' | 'px' | 'rem' | 'em' | 'vh' | 'vw'

/** Each panel's id and its share of the group in percent. The shares add up to 100. */
export type ResizableLayout = Record<string, number>

/** The size props of one panel, as checkPanels and resolveBounds read them. */
export interface PanelConstraints {
  id: string
  defaultSize?: ResizableSize
  minSize?: ResizableSize
  maxSize?: ResizableSize
  collapsible?: boolean
  collapsedSize?: ResizableSize
}

/** A panel's bounds in percent of the group, ready for fitLayout and adjustLayout. */
export interface PanelBounds {
  id: string
  defaultSize: number | undefined
  min: number
  max: number
  collapsible: boolean
  collapsedSize: number
}

/** What the browser measured, so pixels and font or viewport units become percentages. */
export interface ResizableMeasure {
  /** The pixels the panels share along the group's axis, without the handles. */
  panelSpace: number
  rootFontSize: number
  /** The group's own font size, for em. */
  fontSize: number
  viewportWidth: number
  viewportHeight: number
}

interface Length {
  value: number
  unit: SizeUnit
}

type SizeProp = 'defaultSize' | 'minSize' | 'maxSize' | 'collapsedSize'

const epsilon = 1e-6
const sizePattern = /^(-?(?:\d+(?:\.\d*)?|\.\d+))(%|px|rem|em|vh|vw)?$/

function nearly(a: number, b: number) {
  return Math.abs(a - b) < epsilon
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function sum(values: number[]) {
  return values.reduce((total, value) => total + value, 0)
}

function describeSize(size: ResizableSize) {
  return typeof size === 'number' ? String(size) : JSON.stringify(size)
}

function formatLength({ value, unit }: Length) {
  return `${value}${unit}`
}

function parseLength(size: ResizableSize, panel: string, prop: SizeProp): Length {
  let match = typeof size === 'number' ? undefined : sizePattern.exec(size.trim())
  let value = typeof size === 'number' ? size : match ? Number(match[1]) : Number.NaN
  let unit: SizeUnit = typeof size === 'number' ? 'px' : ((match?.[2] as SizeUnit | undefined) ?? '%')

  if (!Number.isFinite(value)) {
    throw new RangeError(
      `Resizable panel "${panel}": ${prop} ${describeSize(size)} is not a size. Use a number of pixels or a string such as "25%", "240px" or "16rem".`,
    )
  }
  if (value < 0) throw new RangeError(`Resizable panel "${panel}": ${prop} ${describeSize(size)} is negative.`)
  if (unit === '%' && value > 100) {
    throw new RangeError(`Resizable panel "${panel}": ${prop} ${describeSize(size)} is more than 100% of the group.`)
  }

  return { value, unit }
}

// Two lengths compare without a measurement when they share a unit, or when one is 0.
function compareLengths(a: Length, b: Length): number | undefined {
  if (a.unit === b.unit) return a.value - b.value
  if (a.value === 0 || b.value === 0) return a.value - b.value
  return undefined
}

function lengthsOf(panel: PanelConstraints) {
  let read = (prop: SizeProp) => (panel[prop] === undefined ? undefined : parseLength(panel[prop], panel.id, prop))

  return {
    defaultSize: read('defaultSize'),
    minSize: read('minSize') ?? { value: 0, unit: '%' as const },
    maxSize: read('maxSize') ?? { value: 100, unit: '%' as const },
    collapsedSize: read('collapsedSize') ?? { value: 0, unit: '%' as const },
  }
}

// Rejects one panel's sizes that can never work, whatever the other panels are, and returns its lengths.
function checkPanel(panel: PanelConstraints) {
  let lengths = lengthsOf(panel)
  let { defaultSize, minSize, maxSize, collapsedSize } = lengths
  let fail = (message: string) => {
    throw new RangeError(`Resizable panel "${panel.id}": ${message}`)
  }
  let larger = (a: Length, b: Length) => (compareLengths(a, b) ?? 0) > epsilon

  if (larger(minSize, maxSize))
    fail(`minSize ${formatLength(minSize)} is larger than maxSize ${formatLength(maxSize)}.`)
  if (panel.collapsible && larger(collapsedSize, minSize)) {
    fail(`collapsedSize ${formatLength(collapsedSize)} is larger than minSize ${formatLength(minSize)}.`)
  }
  if (defaultSize) {
    let collapsed = panel.collapsible && compareLengths(defaultSize, collapsedSize) === 0
    if (!collapsed && larger(minSize, defaultSize)) {
      fail(`defaultSize ${formatLength(defaultSize)} is smaller than minSize ${formatLength(minSize)}.`)
    }
    if (larger(defaultSize, maxSize)) {
      fail(`defaultSize ${formatLength(defaultSize)} is larger than maxSize ${formatLength(maxSize)}.`)
    }
  }
  return lengths
}

/**
 * Rejects sizes that can never work: sizes it can't read, bounds that
 * contradict each other, and minimums or maximums that can't fill the group.
 * It throws a RangeError that names the panel and the prop. Mixed units, such
 * as a pixel minimum and a percentage maximum, only compare once the browser
 * has measured the group, so resolveBounds settles them.
 */
export function checkPanels(panels: PanelConstraints[]): void {
  let ids = new Set<string>()
  let mins: Length[] = []
  let maxes: Length[] = []

  for (let panel of panels) {
    if (ids.has(panel.id)) throw new RangeError(`Resizable group: two panels with the id "${panel.id}".`)
    ids.add(panel.id)

    let { minSize, maxSize } = checkPanel(panel)
    mins.push(minSize)
    maxes.push(maxSize)
  }

  let percentages = (lengths: Length[]) =>
    lengths.every((length) => length.unit === '%' || length.value === 0)
      ? sum(lengths.map((length) => length.value))
      : undefined

  let minTotal = percentages(mins)
  if (minTotal !== undefined && minTotal > 100 + epsilon) {
    throw new RangeError(`Resizable group: the minimum sizes add up to ${minTotal}%, more than the group.`)
  }
  let maxTotal = percentages(maxes)
  if (panels.length > 0 && maxTotal !== undefined && maxTotal < 100 - epsilon) {
    throw new RangeError(`Resizable group: the maximum sizes add up to ${maxTotal}%, less than the group.`)
  }
}

function toPercent({ value, unit }: Length, measure: ResizableMeasure | undefined): number | undefined {
  if (unit === '%') return value
  if (!measure || measure.panelSpace <= 0) return undefined

  let pixels = {
    px: value,
    rem: value * measure.rootFontSize,
    em: value * measure.fontSize,
    vh: (value * measure.viewportHeight) / 100,
    vw: (value * measure.viewportWidth) / 100,
  }[unit]

  return (pixels / measure.panelSpace) * 100
}

/**
 * Turns each panel's sizes into percentages of the group. Without a
 * measurement, as on the server, it counts only percentages. Bounds that only
 * conflict at the measured size give way: a minimum wins over a smaller
 * maximum, minimums that overfill the group shrink in proportion, and
 * maximums that can't fill it grow in proportion.
 */
export function resolveBounds(panels: PanelConstraints[], measure?: ResizableMeasure): PanelBounds[] {
  let bounds = panels.map((panel): PanelBounds => {
    let lengths = lengthsOf(panel)
    let percent = (length: Length | undefined) => (length ? toPercent(length, measure) : undefined)
    let min = clamp(percent(lengths.minSize) ?? 0, 0, 100)
    let max = Math.max(min, clamp(percent(lengths.maxSize) ?? 100, 0, 100))
    let defaultSize = percent(lengths.defaultSize)

    return {
      id: panel.id,
      defaultSize: defaultSize === undefined ? undefined : clamp(defaultSize, 0, 100),
      min,
      max,
      collapsible: panel.collapsible ?? false,
      collapsedSize: Math.min(min, clamp(percent(lengths.collapsedSize) ?? 0, 0, 100)),
    }
  })

  let minTotal = sum(bounds.map((panel) => panel.min))
  if (minTotal > 100) {
    let scale = 100 / minTotal
    bounds = bounds.map((panel) => ({ ...panel, min: panel.min * scale, collapsedSize: panel.collapsedSize * scale }))
  }
  let maxTotal = sum(bounds.map((panel) => panel.max))
  if (bounds.length > 0 && maxTotal < 100) {
    let scale = 100 / maxTotal
    bounds = bounds.map((panel) => ({ ...panel, max: Math.min(100, panel.max * scale) }))
  }

  return bounds
}

function isCollapsed(panel: PanelBounds, size: number) {
  return panel.collapsible && nearly(size, panel.collapsedSize) && panel.collapsedSize < panel.min
}

// Halfway between the collapsed size and the minimum: below it a collapsible panel collapses.
function collapseThreshold(panel: PanelBounds) {
  return (panel.collapsedSize + panel.min) / 2
}

// Puts one size within a panel's bounds. A collapsible panel below its
// minimum snaps to whichever is nearer: collapsed or its minimum.
function clampSize(panel: PanelBounds, size: number) {
  if (size < panel.min - epsilon) {
    size = panel.collapsible && size < collapseThreshold(panel) ? panel.collapsedSize : panel.min
  }
  return Math.min(panel.max, size)
}

function toLayout(bounds: PanelBounds[], sizes: number[]): ResizableLayout {
  return Object.fromEntries(bounds.map((panel, index) => [panel.id, sizes[index] ?? 0]))
}

// Spreads the difference to 100 over the panels that can still move, in
// proportion to their sizes, so no single neighbor takes it all. `skip`
// keeps panels out, such as those that just met a bound.
function distribute(bounds: PanelBounds[], sizes: number[], skip: (index: number) => boolean) {
  for (let round = 0; round <= bounds.length; round++) {
    let remainder = 100 - sum(sizes)
    if (Math.abs(remainder) < epsilon) return

    let movable = bounds
      .map((panel, index) => ({ panel, index, size: sizes[index] ?? 0 }))
      .filter(({ index }) => !skip(index))
      .filter(({ panel, size }) => (remainder > 0 ? size < panel.max - epsilon : size > panel.min + epsilon))
    if (movable.length === 0) return

    let weight = sum(movable.map(({ size }) => size))
    for (let { panel, index, size } of movable) {
      let share = weight > 0 ? (remainder * size) / weight : remainder / movable.length
      sizes[index] = clamp(size + share, panel.min, panel.max)
    }
  }
}

function validate(bounds: PanelBounds[], sizes: number[]): ResizableLayout {
  let total = sum(sizes)
  let scaled = total > epsilon ? sizes.map((size) => (size * 100) / total) : sizes.map(() => 100 / bounds.length)
  let clamped = bounds.map((panel, index) => clampSize(panel, scaled[index] ?? 0))
  let pinned = new Set(clamped.flatMap((size, index) => (nearly(size, scaled[index] ?? 0) ? [] : [index])))
  let collapsed = (index: number) => isCollapsed(bounds[index] as PanelBounds, clamped[index] ?? 0)

  // First the panels that kept their size, then any that aren't collapsed, then all.
  distribute(bounds, clamped, (index) => pinned.has(index) || collapsed(index))
  distribute(bounds, clamped, collapsed)
  distribute(bounds, clamped, () => false)
  return toLayout(bounds, clamped)
}

/**
 * Fits a layout to the panels. Panels keep their stored share by id, a panel
 * without one takes its default size or an equal share, the others scale in
 * proportion, and every panel ends within its bounds. With no stored share at
 * all, the default sizes apply and the panels without one share the rest.
 */
export function fitLayout(bounds: PanelBounds[], source: Partial<ResizableLayout>): ResizableLayout {
  let stored = (panel: PanelBounds) => {
    let size = source[panel.id]
    return typeof size === 'number' && Number.isFinite(size) && size >= 0 ? size : undefined
  }

  if (bounds.length === 0) return {}

  let known = bounds.filter((panel) => stored(panel) !== undefined)
  let sizes: number[]

  if (known.length === 0) {
    let defaults = sum(bounds.map((panel) => panel.defaultSize ?? 0))
    let withoutDefault = bounds.filter((panel) => panel.defaultSize === undefined).length
    let share = withoutDefault > 0 ? Math.max(0, 100 - defaults) / withoutDefault : 0
    sizes = bounds.map((panel) => panel.defaultSize ?? share)
  } else {
    let added = bounds.map((panel) => (stored(panel) === undefined ? (panel.defaultSize ?? 100 / bounds.length) : 0))
    let room = Math.max(0, 100 - sum(added))
    let storedTotal = sum(known.map((panel) => stored(panel) ?? 0))
    sizes = bounds.map((panel, index) => {
      let size = stored(panel)
      if (size === undefined) return added[index] ?? 0
      return storedTotal > epsilon ? (size * room) / storedTotal : room / known.length
    })
  }

  return validate(bounds, sizes)
}

export type ResizeTrigger = 'pointer' | 'keyboard'

/**
 * Moves the separator after panel `index` by `delta` percent: positive grows
 * the panel before it. The panels on the shrinking side give way nearest
 * first, each down to its minimum, and the growing side takes the space
 * nearest first, each up to its maximum. A collapsible panel next to the
 * separator collapses once it goes past halfway from its minimum to its
 * collapsed size, and expands once it goes past the same point. From the
 * keyboard, one step at the minimum collapses it and one step expands it.
 * It returns the same layout when nothing can move.
 */
export function adjustLayout(
  bounds: PanelBounds[],
  layout: ResizableLayout,
  index: number,
  delta: number,
  trigger: ResizeTrigger,
): ResizableLayout {
  if (Math.abs(delta) < epsilon || index < 0 || index >= bounds.length - 1) return layout

  let sizes = bounds.map((panel) => layout[panel.id] ?? 0)
  let growing = delta > 0
  let shrinkOrder = growing ? range(index + 1, bounds.length) : range(index, -1)
  let growOrder = growing ? range(index, -1) : range(index + 1, bounds.length)
  let [shrinkPivot = -1] = shrinkOrder
  let [growPivot = -1] = growOrder
  let size = (at: number) => sizes[at] ?? 0
  let panel = (at: number) => bounds[at] as PanelBounds

  let distance = Math.abs(delta)
  let expands = isCollapsed(panel(growPivot), size(growPivot))
  if (expands) {
    let target = panel(growPivot)
    let passes = trigger === 'keyboard' || size(growPivot) + distance >= collapseThreshold(target) - epsilon
    if (!passes) return layout
    distance = Math.max(distance, target.min - target.collapsedSize)
  }

  let shrinking = panel(shrinkPivot)
  let collapses =
    shrinking.collapsible &&
    !isCollapsed(shrinking, size(shrinkPivot)) &&
    (trigger === 'keyboard'
      ? nearly(size(shrinkPivot), shrinking.min)
      : size(shrinkPivot) - distance < collapseThreshold(shrinking) - epsilon)
  let wanted = collapses ? Math.max(distance, size(shrinkPivot) - shrinking.collapsedSize) : distance

  // How far each side can move. Panels beyond the pivots never collapse or expand.
  let shrinkRoom = (at: number, collapse: boolean) =>
    at === shrinkPivot && collapse
      ? size(at) - panel(at).collapsedSize
      : isCollapsed(panel(at), size(at))
        ? 0
        : Math.max(0, size(at) - panel(at).min)
  let growRoom = (at: number) =>
    at !== growPivot && isCollapsed(panel(at), size(at)) ? 0 : Math.max(0, panel(at).max - size(at))

  let growCapacity = sum(growOrder.map(growRoom))
  let applied = Math.min(wanted, growCapacity, sum(shrinkOrder.map((at) => shrinkRoom(at, collapses))))
  if (collapses && applied < size(shrinkPivot) - shrinking.collapsedSize - epsilon) {
    collapses = false
    applied = Math.min(distance, growCapacity, sum(shrinkOrder.map((at) => shrinkRoom(at, false))))
  }
  if (expands && applied < panel(growPivot).min - panel(growPivot).collapsedSize - epsilon) return layout
  if (applied < epsilon) return layout

  let next = [...sizes]
  let give = applied
  for (let at of shrinkOrder) {
    let take = Math.min(shrinkRoom(at, collapses), give)
    next[at] = size(at) - take
    give -= take
  }
  let receive = applied
  for (let at of growOrder) {
    let take = Math.min(growRoom(at), receive)
    next[at] = size(at) + take
    receive -= take
  }

  return toLayout(bounds, next)
}

function range(from: number, to: number) {
  let step = to > from ? 1 : -1
  let values: number[] = []
  for (let at = from; at !== to; at += step) values.push(at)
  return values
}

/**
 * The separator's ARIA values: the size of the panel before it, and how
 * small and how large that panel can get by moving this separator.
 */
export function separatorValues(bounds: PanelBounds[], layout: ResizableLayout, index: number) {
  let before = bounds[index]
  if (!before) return { now: 0, min: 0, max: 0 }

  let now = layout[before.id] ?? 0
  let smallest = before.collapsible ? before.collapsedSize : before.min
  let min = adjustLayout(bounds, layout, index, smallest - now, 'pointer')[before.id] ?? now
  let max = adjustLayout(bounds, layout, index, before.max - now, 'pointer')[before.id] ?? now

  return { now, min, max }
}

// ---------------------------------------------------------------------------
// Context and role mixins
// ---------------------------------------------------------------------------

/** Side by side (horizontal) or stacked (vertical). */
export type ResizableDirection = 'horizontal' | 'vertical'

/**
 * Proposes a new layout while a pointer, a key or a double click resizes the
 * panels, from the group element. It bubbles, and `preventDefault()` keeps
 * the current layout. It takes the place of react-resizable-panels'
 * `onLayoutChange`.
 */
export const ResizableLayoutChangeEvent = defineChangeEvent(
  'remixcn:resizable-layout-change',
  (layout: ResizableLayout) => ({ layout }),
)
export type ResizableLayoutChangeEvent = ChangeEventOf<typeof ResizableLayoutChangeEvent>

/** Listens for ResizableLayoutChangeEvent on the element it's mixed into and inside it. */
export const onResizableLayoutChange = ResizableLayoutChangeEvent.on

/**
 * Tells that a change is done, from the group element: the pointer was
 * released, or a key or a double click changed the layout, and the group
 * rendered it. It bubbles, and takes the place of `onLayoutChanged`. Store
 * `layout` here to restore it with `defaultLayout`. The change is done by
 * then, so `preventDefault()` changes nothing.
 */
export const ResizableLayoutChangedEvent = defineChangeEvent(
  'remixcn:resizable-layout-changed',
  (layout: ResizableLayout) => ({ layout }),
)
export type ResizableLayoutChangedEvent = ChangeEventOf<typeof ResizableLayoutChangedEvent>

/** Listens for ResizableLayoutChangedEvent on the element it's mixed into and inside it. */
export const onResizableLayoutChanged = ResizableLayoutChangedEvent.on

export interface ResizableContextProps {
  /** Side by side (horizontal, the default) or stacked (vertical). */
  direction?: ResizableDirection
  /** The layout its owner controls. The group renders it within the panels' bounds. Render the new one from ResizableLayoutChangeEvent. */
  layout?: ResizableLayout
  /** The layout to start from, such as one the caller stored. It wins over the panels' default sizes. */
  defaultLayout?: ResizableLayout
  /** Keeps every handle from resizing. */
  disabled?: boolean
  children?: RemixNode
}

/** A panel's sizes: percentages of the group, or pixels and font or viewport units the browser converts. */
export interface ResizablePanelOptions extends Omit<PanelConstraints, 'id'> {}

export interface ResizableHandleOptions {
  /** Draws a grip on the line (defaults to `false`). */
  withHandle?: boolean
  /** Keeps this handle from resizing its panels (defaults to `false`). */
  disabled?: boolean
}

// What a panel or a handle registers with its Context. Flat, so the registry compares it shallowly.
type PartItem = ({ kind: 'panel'; id: string } & ResizablePanelOptions) | { kind: 'handle'; disabled: boolean }

interface HandleInfo {
  index: number
  interactive: boolean
  disabled: boolean
  controls: string | undefined
  values: { now: number; min: number; max: number } | undefined
  /** The end of the group the line sits at, while every panel on that side is closed. */
  edge: 'start' | 'end' | undefined
}

/** Which bound of its group a dragged line is pulled past: toward the left or top (`min`), or the right or bottom. */
type PulledPast = 'min' | 'max' | undefined

/** A handle under the pointer, with its group. */
interface Line {
  readonly group: ResizableInternals
  readonly node: HTMLElement
}

/** One drag and the lines it moves: the pressed one first, then the lines that cross it there. */
interface SharedDrag {
  readonly lines: Line[]
  cursor: string
}

/**
 * The cursor over the lines a pointer moves, as react-resizable-panels shows
 * it: both ways along one line's axis, `move` where two lines cross, and only
 * the way back once the pointer is past a bound.
 */
function resizeCursor(lines: { direction: ResizableDirection; pulledPast?: PulledPast }[]): string {
  let column = lines.find((line) => line.direction === 'horizontal')
  let row = lines.find((line) => line.direction === 'vertical')
  let vertical = row?.pulledPast ? { min: 's', max: 'n' }[row.pulledPast] : ''
  let horizontal = column?.pulledPast ? { min: 'e', max: 'w' }[column.pulledPast] : ''
  if (vertical || horizontal) return `${vertical}${horizontal}-resize`
  if (column && row) return 'move'
  return column ? 'ew-resize' : 'ns-resize'
}

interface ResizableInternals {
  readonly direction: ResizableDirection
  readonly disabled: boolean
  readonly registry: Registry<PartItem>
  /** The handle that is dragged now. */
  readonly dragging: HTMLElement | null
  /** The cursor of that drag. */
  readonly cursor: string | undefined
  readonly pulledPast: PulledPast
  /** The Context this one is nested in, and the ones nested in this one. */
  readonly parent: ResizableInternals | undefined
  readonly nested: Set<ResizableInternals>
  /** The size of panel `id` in percent, once the group runs and the panel joined it. */
  size(id: string): number | undefined
  /** Whether panel `id` is collapsed, once the group runs. */
  collapsed(id: string): boolean
  /** What the server and the first render give panel `id`: its stored share or its default size, in its own unit. */
  initialBasis(id: string, options: ResizablePanelOptions): Length | undefined
  handleInfo(node: Element | null): HandleInfo | undefined
  canResize(node: Element | null): boolean
  attachGroup(node: HTMLElement, signal: AbortSignal): void
  /** The handle `node` and the ones of nested or surrounding groups that cross it at a point of the window. */
  linesAt(node: HTMLElement, x: number, y: number): Line[]
  dragStart(node: HTMLElement, event: DragStartEvent): void
  dragMove(node: HTMLElement, event: DragMoveEvent): void
  dragEnd(node: HTMLElement): void
  dragCancel(node: HTMLElement, event: DragCancelEvent): void
  /** This group's part of a drag that a handle of any group leads. */
  startLine(node: HTMLElement, shared: SharedDrag): void
  moveLine(shared: SharedDrag, event: DragMoveEvent): void
  endLine(shared: SharedDrag, undo?: boolean): void
  resetLine(node: HTMLElement): boolean
  update(): void
  keyDown(node: HTMLElement, event: KeyboardEvent): void
  doubleClick(node: HTMLElement, event: MouseEvent): void
}

interface ContextReader {
  readonly context: { get(component: any): unknown }
}

function inside(handle: ContextReader, part: string): ResizableInternals {
  let state = handle.context.get(ResizableContext) as ResizableInternals | undefined
  if (!state) throw new Error(`${part} must sit inside resizable.Context.`)
  return state
}

function sameLayout(a: ResizableLayout, b: ResizableLayout) {
  let keys = Object.keys(a)
  return (
    keys.length === Object.keys(b).length && keys.every((key) => nearly(a[key] ?? Number.NaN, b[key] ?? Number.NaN))
  )
}

function constraintsOf(id: string, options: ResizablePanelOptions): PanelConstraints {
  let { defaultSize, minSize, maxSize, collapsible, collapsedSize } = options
  return { id, defaultSize, minSize, maxSize, collapsible, collapsedSize }
}

// Whether a size only resolves once the browser measured the group: pixels, font or viewport units.
function measuredSize(size: ResizableSize | undefined) {
  return size !== undefined && (typeof size === 'number' || !/^[\d.]+%?$/.test(size.trim()))
}

const keyboardStep = 5

/**
 * Holds the layout a group's panels and handles share. It renders no
 * element: mix `resizable.group()` into the element that holds the panels,
 * `resizable.panel()` into each panel and `resizable.handle()` into each
 * line between two panels. The server renders each panel's default size.
 * Once the browser runs it, inside a client entry of the app, the handles
 * take the pointer and the keyboard.
 */
function ResizableContext(handle: Handle<ResizableContextProps, ResizableInternals>) {
  let registry = createRegistry<PartItem>({ signal: handle.signal })
  let group: HTMLElement | null = null
  let measure: ResizableMeasure | undefined
  let measured = false
  // Whether any size uses pixels or font or viewport units, so a new group size changes the bounds.
  let needsMeasure = false
  let bounds: PanelBounds[] = []
  let panelIds: string[] = []
  let handles = new Map<Element, HandleInfo>()
  // The layout of the last render, which each drag or key starts from.
  let current: ResizableLayout | undefined
  // Whether the group has its first layout with every size known. Until the
  // browser has measured the group, each render starts from the defaults, so
  // pixel and rem defaults still apply. From then on, each render starts from
  // the last one, so panels that come and go keep the others' proportions.
  let settled = false
  // The layout of the last render, to notice a panel that just collapsed.
  let lastRendered: ResizableLayout | undefined
  // The size each collapsible panel had before it last collapsed, for Enter.
  let expandedSizes = new Map<string, number>()
  let drag:
    { node: HTMLElement; index: number; start: ResizableLayout; shared: SharedDrag; pulledPast: PulledPast } | undefined

  let update = () => {
    if (!handle.signal.aborted) void handle.update()
  }

  let value = controllable<ResizableLayout | undefined>({
    value: () => handle.props.layout,
    defaultValue: undefined,
    change: (next) => new ResizableLayoutChangeEvent(next ?? {}),
    update,
    // The group compares a proposal with the layout it rendered, before it proposes it.
    equal: () => false,
  })

  registry.subscribe(() => {
    // The handle under a drag left the group, such as with its panel. The
    // drag helper lets go of it without an event, so the group ends the drag
    // here and keeps what it did, once the removal is done.
    if (drag && registry.get(drag.node) === undefined) {
      let { start } = drag
      letGo()
      drag = undefined
      queueMicrotask(() => {
        if (!handle.signal.aborted) commit(start)
      })
      return
    }
    update()
  })

  // Once the pressed handle is gone, nothing reports the drag to the lines that cross it.
  function letGo() {
    if (drag?.shared.lines[0]?.node !== drag?.node) return
    let shared = drag?.shared
    if (shared) queueMicrotask(() => shared.lines.slice(1).forEach(({ group }) => group.endLine(shared)))
  }

  function horizontal() {
    return (handle.props.direction ?? 'horizontal') === 'horizontal'
  }

  function rtl() {
    return group ? getComputedStyle(group).direction === 'rtl' : false
  }

  function panelNodes() {
    return registry
      .entries()
      .filter((entry) => entry.item.kind === 'panel')
      .map((entry) => entry.node)
  }

  function measureGroup(): ResizableMeasure | undefined {
    if (!group) return undefined

    let panelSpace = sum(
      panelNodes().map((panel) => {
        let box = panel.getBoundingClientRect()
        return horizontal() ? box.width : box.height
      }),
    )

    return {
      panelSpace,
      rootFontSize: Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
      fontSize: Number.parseFloat(getComputedStyle(group).fontSize) || 16,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    }
  }

  function remeasure() {
    let next = measureGroup()
    if (next && next.panelSpace !== measure?.panelSpace) {
      measure = next
      update()
    }
  }

  function layout() {
    return current ?? {}
  }

  // Offers a layout to the caller and, unless it's canceled or controlled, renders it.
  function propose(next: ResizableLayout) {
    if (!group || sameLayout(next, layout())) return
    if (!value.set(next, group)) return
    if (!value.controlled) {
      settled = true
      current = next
    }
    update()
  }

  // Reports a finished change after the next render, so a controlled owner
  // has rendered the layout it accepted, or kept the old one.
  function commit(start: ResizableLayout) {
    handle.queueTask(() => {
      if (group && !sameLayout(start, layout())) group.dispatchEvent(new ResizableLayoutChangedEvent(layout()))
    })
    update()
  }

  // The groups nested in each other around this one, from the outermost in.
  function related(): ResizableInternals[] {
    let outermost: ResizableInternals = state
    while (outermost.parent) outermost = outermost.parent
    let inside = (each: ResizableInternals): ResizableInternals[] => [each, ...[...each.nested].flatMap(inside)]
    return inside(outermost)
  }

  function separators() {
    return registry
      .entries()
      .filter((entry) => entry.item.kind === 'handle')
      .map((entry) => entry.node as HTMLElement)
  }

  let state: ResizableInternals = {
    get direction() {
      return handle.props.direction ?? 'horizontal'
    },
    get disabled() {
      return handle.props.disabled ?? false
    },
    registry,
    get dragging() {
      return drag?.node ?? null
    },
    get cursor() {
      return drag?.shared.cursor
    },
    get pulledPast() {
      return drag?.pulledPast
    },
    parent: handle.context.get(ResizableContext) as ResizableInternals | undefined,
    nested: new Set(),
    update,
    size(id) {
      return panelIds.includes(id) ? current?.[id] : undefined
    },
    collapsed(id) {
      let panel = bounds.find((each) => each.id === id)
      let size = state.size(id)
      return panel !== undefined && size !== undefined && isCollapsed(panel, size)
    },
    initialBasis(id, options) {
      let stored = (handle.props.layout ?? handle.props.defaultLayout)?.[id]
      if (typeof stored === 'number' && Number.isFinite(stored) && stored >= 0) {
        return { value: clamp(stored, 0, 100), unit: '%' }
      }
      if (options.defaultSize === undefined) return undefined
      return parseLength(options.defaultSize, id, 'defaultSize')
    },
    handleInfo(node) {
      return node ? handles.get(node) : undefined
    },
    canResize(node) {
      let info = state.handleInfo(node)
      return info !== undefined && info.interactive && node?.getAttribute('aria-disabled') !== 'true'
    },
    attachGroup(node, signal) {
      group = node
      let observer = new ResizeObserver(() => {
        if (!needsMeasure && measured) return
        measured = true
        remeasure()
      })
      observer.observe(node)
      signal.addEventListener('abort', () => {
        observer.disconnect()
        if (group === node) group = null
      })
      update()
    },

    linesAt(node, x, y) {
      let under = (node.getRootNode() as Document | ShadowRoot).elementsFromPoint(x, y)
      let crossing = related().flatMap((other) => {
        if (other.direction === state.direction) return []
        let found = under.find((element) => other.canResize(element))
        return found ? [{ group: other, node: found as HTMLElement }] : []
      })
      return [{ group: state, node }, ...crossing]
    },

    dragStart(node, event) {
      if (!state.handleInfo(node) || drag) return
      // Keep text from being selected, and focus the handle so Escape cancels.
      event.pointerEvent?.preventDefault()
      node.focus({ preventScroll: true })
      let lines = state.linesAt(node, event.startX, event.startY)
      let shared = { lines, cursor: resizeCursor(lines.map(({ group }) => ({ direction: group.direction }))) }
      for (let line of lines) line.group.startLine(line.node, shared)
    },

    dragMove(node, event) {
      if (drag?.node !== node) return
      let { shared } = drag
      for (let { group } of shared.lines) group.moveLine(shared, event)
      let cursor = resizeCursor(shared.lines.map(({ group }) => group))
      if (cursor === shared.cursor) return
      shared.cursor = cursor
      for (let { group } of shared.lines) group.update()
    },

    dragEnd(node) {
      if (drag?.node !== node) return
      let { shared } = drag
      for (let { group } of shared.lines) group.endLine(shared)
    },

    dragCancel(node, event) {
      if (drag?.node !== node) return
      let { shared } = drag
      // The browser or the owner canceled it: put the layout back. Another
      // element took the pointer, or the button came up unseen: keep it.
      let undo = event.reason === 'pointercancel' || event.reason === 'owner' || event.reason === 'disabled'
      for (let { group } of shared.lines) group.endLine(shared, undo)
    },

    startLine(node, shared) {
      let info = state.handleInfo(node)
      if (!info || drag) return
      measure = measureGroup()
      drag = { node, index: info.index, start: layout(), shared, pulledPast: undefined }
      update()
    },

    moveLine(shared, event) {
      let space = measure?.panelSpace ?? 0
      if (drag?.shared !== shared || space <= 0) return
      let pixels = horizontal() ? event.deltaX : event.deltaY
      let delta = ((horizontal() && rtl() ? -pixels : pixels) / space) * 100
      let next = adjustLayout(bounds, drag.start, drag.index, delta, 'pointer')
      let before = panelIds.slice(0, drag.index + 1)
      let lineAt = (each: ResizableLayout) => sum(before.map((id) => each[id] ?? 0))
      let follows = nearly(lineAt(next) - lineAt(drag.start), delta)
      drag.pulledPast = follows ? undefined : pixels < 0 ? 'min' : 'max'
      propose(next)
    },

    endLine(shared, undo = false) {
      if (drag?.shared !== shared) return
      let { start } = drag
      drag = undefined
      if (undo) {
        propose(start)
        update()
      } else {
        commit(start)
      }
    },

    keyDown(node, event) {
      if (event.defaultPrevented || !state.canResize(node)) return
      let { index } = state.handleInfo(node) as HandleInfo

      if (event.key === 'F6') {
        event.preventDefault()
        let all = separators()
        let at = all.indexOf(node)
        let next = event.shiftKey ? (at - 1 + all.length) % all.length : (at + 1) % all.length
        all[next]?.focus()
        return
      }

      let start = layout()
      let before = bounds[index] as PanelBounds
      let after = bounds[index + 1] as PanelBounds
      let next: ResizableLayout | undefined
      let step = (sign: number) => adjustLayout(bounds, start, index, sign * keyboardStep, 'keyboard')

      if (horizontal() && event.key === 'ArrowLeft') next = step(rtl() ? 1 : -1)
      else if (horizontal() && event.key === 'ArrowRight') next = step(rtl() ? -1 : 1)
      else if (!horizontal() && event.key === 'ArrowUp') next = step(-1)
      else if (!horizontal() && event.key === 'ArrowDown') next = step(1)
      else if (event.key === 'Home') next = adjustLayout(bounds, start, index, -100, 'keyboard')
      else if (event.key === 'End') next = adjustLayout(bounds, start, index, 100, 'keyboard')
      else if (event.key === 'Enter') {
        // Collapse or expand the panel before the handle, or else the one after it.
        let panel = before.collapsible ? before : after.collapsible ? after : undefined
        if (!panel) return
        let size = start[panel.id] ?? 0
        let target = isCollapsed(panel, size) ? (expandedSizes.get(panel.id) ?? panel.min) : panel.collapsedSize
        let delta = panel === before ? target - size : size - target
        next = adjustLayout(bounds, start, index, delta, 'pointer')
      } else return

      event.preventDefault()
      propose(next)
      commit(start)
    },

    doubleClick(node, event) {
      if (event.defaultPrevented || !state.canResize(node)) return
      let lines = state.linesAt(node, event.clientX, event.clientY)
      if (lines.map((line) => line.group.resetLine(line.node)).some(Boolean)) event.preventDefault()
    },

    resetLine(node) {
      let { index } = state.handleInfo(node) as HandleInfo

      // Puts the first neighbor with a default size back to it.
      let start = layout()
      let before = bounds[index] as PanelBounds
      let after = bounds[index + 1] as PanelBounds
      let delta =
        before.defaultSize !== undefined
          ? before.defaultSize - (start[before.id] ?? 0)
          : after.defaultSize !== undefined
            ? (start[after.id] ?? 0) - after.defaultSize
            : undefined
      if (delta === undefined) return false

      propose(adjustLayout(bounds, start, index, delta, 'pointer'))
      commit(start)
      return true
    },
  }

  state.parent?.nested.add(state)
  handle.signal.addEventListener('abort', () => {
    state.parent?.nested.delete(state)
    letGo()
    drag = undefined
  })
  handle.context.set(state)

  return () => {
    let { layout: controlled, defaultLayout, disabled = false, children } = handle.props
    let entries = registry.entries()
    let panels = entries.flatMap(({ item }) => (item.kind === 'panel' ? [constraintsOf(item.id, item)] : []))
    checkPanels(panels)

    bounds = resolveBounds(panels, measure)
    needsMeasure = panels.some((panel) =>
      [panel.defaultSize, panel.minSize, panel.maxSize, panel.collapsedSize].some(measuredSize),
    )
    panelIds = panels.map((panel) => panel.id)
    handles = new Map()
    if (!group || panels.length === 0) return children

    current = fitLayout(bounds, controlled ?? (settled ? current : undefined) ?? defaultLayout ?? {})
    let rendered = current
    if (measure === undefined) handle.queueTask(remeasure)
    if (!needsMeasure || (measure?.panelSpace ?? 0) > 0) settled = true
    // Remember a panel's size when it collapses, whoever collapsed it, so Enter restores it.
    for (let panel of bounds) {
      let before = lastRendered?.[panel.id]
      if (before !== undefined && isCollapsed(panel, rendered[panel.id] ?? 0) && !isCollapsed(panel, before)) {
        expandedSizes.set(panel.id, before)
      }
    }
    lastRendered = rendered

    let panelCount = 0
    for (let { node, item } of entries) {
      if (item.kind === 'panel') {
        panelCount++
        continue
      }
      let index = panelCount - 1
      let valid = index >= 0 && index < bounds.length - 1
      let interactive = valid && !disabled && !item.disabled
      let closed = (part: PanelBounds[]) => sum(part.map((panel) => rendered[panel.id] ?? 0)) < epsilon
      handles.set(node, {
        index,
        interactive,
        disabled: disabled || item.disabled,
        controls: interactive ? panelIds[index] : undefined,
        values: interactive ? separatorValues(bounds, rendered, index) : undefined,
        edge: !interactive
          ? undefined
          : closed(bounds.slice(0, index + 1))
            ? 'start'
            : closed(bounds.slice(index + 1))
              ? 'end'
              : undefined,
      })
    }

    return children
  }
}

// A mixin gets its arguments, then the host's props, so a call without options gets only the props.
function optionsAndProps<Options, Props>(args: readonly unknown[]): [Options, Props] {
  return (args.length > 1 ? [args[0] ?? {}, args[1]] : [{}, args[0]]) as [Options, Props]
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const groupRule = css({
  display: 'flex',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  '&:where([data-direction="vertical"])': { flexDirection: 'column' },
  '&[data-dragging]': { userSelect: 'none', WebkitUserSelect: 'none' },
})

const groupRole = createMixin<HTMLElement>((handle) => (props: { style?: unknown }) => {
  let state = inside(handle, 'resizable.group()')

  return (
    <handle.element
      data-direction={state.direction}
      data-disabled={state.disabled ? '' : undefined}
      data-dragging={state.dragging ? '' : undefined}
      style={state.cursor ? withStyle(props.style, { cursor: state.cursor }) : props.style}
      mix={[attrs({ 'data-slot': 'resizable-panel-group' }), ref((node, signal) => state.attachGroup(node, signal))]}
    />
  )
})

/** Makes your element the row or column that holds the panels and handles of its Context. */
function resizableGroup(): MixInput<HTMLElement> {
  return [groupRule, groupRole()]
}

const panelRule = css({
  minWidth: 0,
  minHeight: 0,
  overflow: 'auto',
})

function withStyle(style: unknown, extra: Record<string, string>) {
  if (typeof style === 'string') {
    return `${style}; ${Object.entries(extra)
      .map(([name, value]) => `${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}: ${value}`)
      .join('; ')}`
  }
  return { ...(style as object), ...extra }
}

// A length as a share of the group, when it reads without a measurement: a percentage, or 0 in any unit.
function shareOf(length: Length) {
  return length.unit === '%' || length.value === 0 ? length.value : undefined
}

// The flex-grow of a panel without a size before the group runs: so large
// that it takes what the sized panels leave, while they keep theirs. Once it
// meets its maximum, flexbox gives the rest to the sized panels, by their grow.
const restGrow = 1_000_000

// Before the group runs, as on the server, each panel lays itself out with
// CSS: its stored share or default size is its flex basis, in its own unit,
// and a share is also its flex-grow, so sizes that leave room grow in
// proportion and sizes that overfill shrink in proportion. A panel without a
// size takes what the others leave. Every panel's minimum and maximum are CSS
// bounds on the group's axis, which flexbox keeps by moving the difference to
// the other panels. A collapsible panel below halfway to its minimum renders
// collapsed.
function initialPanelStyle(
  lengths: ReturnType<typeof checkPanel>,
  basis: Length | undefined,
  options: ResizablePanelOptions,
  direction: ResizableDirection,
) {
  let { minSize, maxSize, collapsedSize } = lengths
  let share = basis ? shareOf(basis) : undefined
  let min = shareOf(minSize)
  let collapsedShare = shareOf(collapsedSize)
  let collapsed =
    (options.collapsible ?? false) &&
    share !== undefined &&
    min !== undefined &&
    collapsedShare !== undefined &&
    collapsedShare < min &&
    share < (collapsedShare + min) / 2

  if (collapsed) {
    return { style: { flex: `0 0 ${formatLength(collapsedSize)}` }, collapsed: true, empty: collapsedSize.value === 0 }
  }

  let axis = direction === 'horizontal' ? { min: 'minWidth', max: 'maxWidth' } : { min: 'minHeight', max: 'maxHeight' }
  let style: Record<string, string> = {
    flex: basis ? `${share ?? 1} 1 ${formatLength(basis)}` : `${restGrow} 1 0%`,
  }
  if (minSize.value > 0) style[axis.min] = formatLength(minSize)
  if (!(maxSize.unit === '%' && maxSize.value >= 100)) style[axis.max] = formatLength(maxSize)
  return { style, collapsed: false, empty: basis !== undefined && basis.value === 0 && minSize.value === 0 }
}

const panelRole = createMixin<HTMLElement, [options?: ResizablePanelOptions]>((handle) => (...args) => {
  let [options, props] = optionsAndProps<ResizablePanelOptions, { id?: string; style?: unknown }>(args)
  let state = inside(handle, 'resizable.panel()')
  let id = props.id ?? `resizable-panel-${handle.id}`
  let lengths = checkPanel(constraintsOf(id, options))

  let size = state.size(id)
  let { style, collapsed, empty } =
    size === undefined
      ? initialPanelStyle(lengths, state.initialBasis(id, options), options, state.direction)
      : { style: { flex: `${size} 1 0px` }, collapsed: state.collapsed(id), empty: size < epsilon }

  return (
    <handle.element
      id={id}
      data-collapsed={collapsed ? '' : undefined}
      inert={empty ? true : undefined}
      style={withStyle(props.style, style)}
      mix={[
        attrs({ 'data-slot': 'resizable-panel' }),
        registerPart(state.registry, { kind: 'panel', ...constraintsOf(id, options) }),
      ]}
    />
  )
})

/**
 * Makes your element a panel of its Context's group. Its `id`, generated
 * when you give none, names it in the layout. Sizes are percentages of the
 * group, or pixels and font or viewport units the browser converts.
 */
function resizablePanel(options?: ResizablePanelOptions): MixInput<HTMLElement> {
  return [panelRule, panelRole(options ?? {})]
}

// Where a press reaches the 1px line, in the handle's `::after`: `size` steps
// across, half on each side. react-resizable-panels takes a press within 5px,
// or 10px on touch. At the end of the group, whose clip hides the outer half,
// `edge` steps reach inward instead. A handle drawn wider needs less or none.
function pressArea(size: number, edge: number): Styles {
  let rest = (steps: number) => `(100% - ${space(steps)})`
  let styles: Styles = {}
  let reach = (at: string, start: string, end: string) => {
    styles[`&${at}[aria-orientation="vertical"]::after`] = { insetInline: `${start} ${end}` }
    styles[`&${at}[aria-orientation="horizontal"]::after`] = { insetBlock: `${start} ${end}` }
  }
  // The line is the handle's start border, so the start side reaches 1px further.
  reach('', `min(0px, ${rest(size)} / 2 - 1px)`, `min(0px, ${rest(size)} / 2)`)
  reach('[data-edge="start"]', '-1px', `min(0px, ${rest(edge)})`)
  reach('[data-edge="end"]', `min(0px, ${rest(edge)} - 1px)`, '0px')
  return styles
}

const handleRule = css(
  mergeStyles(
    {
      position: 'relative',
      zIndex: 1,
      flex: '0 0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxSizing: 'content-box',
      borderColor: 'var(--border)',
      borderStyle: 'solid',
      borderWidth: 0,
      ...moreContrast({ borderColor: 'var(--input)' }),
      touchAction: 'none',
      '&::after': { content: '""', position: 'absolute', inset: 0 },
      '&[aria-orientation="vertical"]': { width: 0, borderInlineStartWidth: '1px' },
      '&[aria-orientation="horizontal"]': { height: 0, borderBlockStartWidth: '1px' },
      '&[tabindex][aria-orientation="vertical"]': { cursor: 'ew-resize' },
      '&[tabindex][aria-orientation="horizontal"]': { cursor: 'ns-resize' },
      // The grip: a pill drawn with borders in the line's color, so it stays in
      // forced colors. Its margin centers it on the line, the handle's border.
      '&[data-with-handle]::before': {
        content: '""',
        flexShrink: 0,
        borderRadius: 'var(--radius-lg)',
        border: '0.125rem solid',
        borderColor: 'inherit',
      },
      '&[data-with-handle][aria-orientation="vertical"]::before': {
        width: space(1),
        height: space(6),
        marginInlineStart: '-1px',
      },
      '&[data-with-handle][aria-orientation="horizontal"]::before': {
        width: space(6),
        height: space(1),
        marginBlockStart: '-1px',
      },
    },
    pressArea(2.5, 2.5),
    { '@media (pointer: coarse)': pressArea(6, 5) },
  ),
)

const handleRole = createMixin<HTMLElement, [options?: ResizableHandleOptions]>((handle) => {
  let node: HTMLElement | null = null
  let tracker: Drag | null = null
  let state: ResizableInternals
  // Whether the pointer rests where another line crosses this one, so a drag moves both.
  let crossing = false
  let setCrossing = (next: boolean) => {
    if (crossing === next) return
    crossing = next
    void handle.update()
  }

  return (...args) => {
    let [options, props] = optionsAndProps<ResizableHandleOptions, { style?: unknown }>(args)
    state = inside(handle, 'resizable.handle()')
    let info = state.handleInfo(node)
    let values = info?.values
    let dragged = node !== null && state.dragging === node
    let cursor = dragged ? state.cursor : crossing && info?.interactive ? 'move' : undefined

    return (
      <handle.element
        role="separator"
        aria-orientation={state.direction === 'horizontal' ? 'vertical' : 'horizontal'}
        tabIndex={info?.interactive ? 0 : undefined}
        aria-controls={info?.controls}
        aria-valuenow={values ? Math.round(values.now) : undefined}
        aria-valuemin={values ? Math.round(values.min) : undefined}
        aria-valuemax={values ? Math.round(values.max) : undefined}
        aria-disabled={info?.disabled ? 'true' : undefined}
        data-dragging={dragged ? '' : undefined}
        data-edge={info?.edge}
        data-with-handle={options.withHandle ? '' : undefined}
        style={cursor ? withStyle(props.style, { cursor }) : props.style}
        mix={[
          attrs({ 'data-slot': 'resizable-handle' }),
          ref((inserted, signal) => {
            node = inserted
            signal.addEventListener('abort', () => {
              if (node === inserted) node = null
            })
          }),
          registerPart(state.registry, { kind: 'handle', disabled: options.disabled ?? false }),
          drag({
            threshold: 0,
            disabled: !info?.interactive,
            canStart: (press) => !press.defaultPrevented && state.canResize(node),
            connect: (helper, signal) => {
              tracker = helper
              signal.addEventListener('abort', () => {
                if (tracker === helper) tracker = null
              })
            },
          }),
          on(dragStartType, (event) => state.dragStart(event.currentTarget, event)),
          on(dragMoveType, (event) => state.dragMove(event.currentTarget, event)),
          on(dragEndType, (event) => state.dragEnd(event.currentTarget)),
          on(dragCancelType, (event) => state.dragCancel(event.currentTarget, event)),
          on('pointermove', (event) => {
            if (state.dragging) return
            setCrossing(
              state.canResize(event.currentTarget) &&
                state.linesAt(event.currentTarget, event.clientX, event.clientY).length > 1,
            )
          }),
          on('pointerleave', () => setCrossing(false)),
          on('keydown', (event) => {
            if (event.key === 'Escape' && state.dragging === event.currentTarget) {
              event.preventDefault()
              tracker?.cancel()
              return
            }
            state.keyDown(event.currentTarget, event)
          }),
          on('dblclick', (event) => state.doubleClick(event.currentTarget, event)),
        ]}
      />
    )
  }
})

/**
 * Makes your element the line between two panels of its Context's group.
 * Once the browser runs the group, it is a focusable separator: drag it, or
 * use the arrow keys, Home, End, Enter to collapse, F6 to move to the next
 * handle, and a double click to reset. Name it with `aria-label`.
 */
function resizableHandle(options?: ResizableHandleOptions): MixInput<HTMLElement> {
  return [handleRule, handleRole(options ?? {})]
}

/** Resizable's Context and role mixins. */
export const resizable = {
  Context: ResizableContext,
  group: resizableGroup,
  panel: resizablePanel,
  handle: resizableHandle,
}
