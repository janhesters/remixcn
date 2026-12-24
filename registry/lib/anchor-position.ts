// RemixCN Anchor positioning: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin } from 'remix/component'
import type { MixinFactory } from 'remix/component'

// Places a floating element, such as a popover, menu or tooltip, next to an
// anchor element, a pointer position or a virtual anchor that measures itself,
// inside the visible part of the page minus the collision padding. Where the
// browser supports CSS anchor positioning, the browser places, flips and
// shifts the element and keeps it attached while the page scrolls. A
// measurement fallback computes the same placement for pointer positions and
// virtual anchors, for browsers without CSS anchor positioning, and whenever
// the browser's placement leaves those bounds: the browser knows neither a
// boundary element nor a pinch-zoomed viewport.
//
// The floating element is fixed. In the top layer, or where no ancestor
// contains it, the measurement places it in viewport coordinates. Inline in a
// transformed, filtered or contained ancestor, which becomes its containing
// block, scrolls it with its content and may scale it, the measurement
// converts that placement into the block's own insets, after Remix UI's
// anchor.
//
// The floating element gets the resolved `data-side` and `data-align`,
// `data-anchor-hidden` while its anchor is detached or scrolled out of view,
// and the CSS variables `--anchor-width`, `--anchor-height`,
// `--available-width`, `--available-height`, `--transform-origin`, and
// `--anchor-center-x` and `--anchor-center-y`: where the anchor's center lies
// inside the floating element's box, for an arrow that points at it.
//
// The floating element may scale and move while it opens and closes, with the
// `scale` and `translate` properties: the placement measures its box without
// them, so the motion never moves it, and measures again once a popup its
// anchor sits in has landed.

export type Side = 'top' | 'bottom' | 'left' | 'right' | 'inline-start' | 'inline-end'
export type PhysicalSide = 'top' | 'bottom' | 'left' | 'right'
export type Align = 'start' | 'center' | 'end'
export type Direction = 'ltr' | 'rtl'
export type FallbackAxisSide = 'start' | 'end' | 'none'

export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

/** Viewport coordinates to anchor to instead of an element, such as a pointer's `clientX` and `clientY`. */
export interface AnchorPoint {
  x: number
  y: number
  width?: number
  height?: number
}

/**
 * An anchor whose box is measured anew each time the placement runs, such as
 * a pointer's position on one axis of a trigger.
 */
export interface VirtualAnchor {
  /** Its box now, in viewport coordinates. */
  getBoundingClientRect(): Rect
  /** The element it belongs to: it hides with that element, and a change of that element's size places it again. */
  contextElement?: Element | null
  /** Starts telling `update` when the box moves for another reason than scrolling or resizing, until `signal` aborts. */
  watch?(update: () => void, signal: AbortSignal): void
}

function isVirtualAnchor(anchor: unknown): anchor is VirtualAnchor {
  return (
    typeof anchor === 'object' &&
    anchor !== null &&
    typeof (anchor as VirtualAnchor).getBoundingClientRect === 'function' &&
    !('nodeType' in anchor)
  )
}

export interface PlacementOptions {
  /** The side of the anchor to place on (defaults to `'bottom'`). */
  side?: Side
  /** How to align along that side (defaults to `'center'`). */
  align?: Align
  /** Gap between anchor and floating element, in pixels (defaults to `0`). */
  sideOffset?: number
  /** Shift along the aligned edge, in pixels (defaults to `0`). */
  alignOffset?: number
  /** Space to keep from the boundary edges, in pixels (defaults to `5`). */
  collisionPadding?: number
  /** Whether to flip to the opposite side when the preferred one overflows (defaults to `true`). */
  flip?: boolean
  /**
   * Where to go once neither the preferred side nor its opposite has room, such as below a trigger
   * whose card opens beside it on a phone: `'end'` tries below then above, or the end then the start
   * side, and `'start'` the other order. `'none'` stays on the preferred axis (the default), and so
   * does `flip: false`.
   */
  fallbackAxisSide?: FallbackAxisSide
  /** Whether to shift along the edge to stay inside the boundary (defaults to `true`). */
  shift?: boolean
  /**
   * Whether to keep the side and slide over the anchor when that side has no room, as a context menu
   * does at the pointer, instead of flipping to the opposite side (defaults to `false`). The alignment
   * still flips. It needs `shift`, and always uses the measurement.
   */
  shiftOver?: boolean
  /** Text direction for start, end and inline sides (defaults to the floating element's computed direction). */
  dir?: Direction
}

export interface Position {
  x: number
  y: number
  side: PhysicalSide
  align: Align
  availableWidth: number
  availableHeight: number
}

const opposite: Record<PhysicalSide, PhysicalSide> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }

function resolveSide(side: Side, dir: Direction): PhysicalSide {
  if (side === 'inline-start') return dir === 'rtl' ? 'right' : 'left'
  if (side === 'inline-end') return dir === 'rtl' ? 'left' : 'right'
  return side
}

function isVertical(side: PhysicalSide) {
  return side === 'top' || side === 'bottom'
}

/** The sides across from `side`'s axis, in the order to try them. */
function getAcrossSides(side: PhysicalSide, fallback: FallbackAxisSide, dir: Direction): PhysicalSide[] {
  if (fallback === 'none') return []
  if (!isVertical(side)) return fallback === 'end' ? ['bottom', 'top'] : ['top', 'bottom']
  return (fallback === 'end') === (dir === 'ltr') ? ['right', 'left'] : ['left', 'right']
}

function alignOn(start: number, size: number, floatingSize: number, align: Align, reverse: boolean) {
  if (align === 'center') return start + (size - floatingSize) / 2
  let atStart = (align === 'start') !== reverse
  return atStart ? start : start + size - floatingSize
}

function coordinates(
  anchor: Rect,
  floating: Pick<Rect, 'width' | 'height'>,
  side: PhysicalSide,
  options: Required<PlacementOptions>,
) {
  let { align, sideOffset, alignOffset, dir } = options
  let rtl = dir === 'rtl'
  // A positive align offset moves away from the aligned edge, mirrored in right-to-left text.
  let crossOffset = (align === 'end' ? -alignOffset : alignOffset) * (rtl && isVertical(side) ? -1 : 1)

  if (isVertical(side)) {
    return {
      x: alignOn(anchor.x, anchor.width, floating.width, align, rtl) + crossOffset,
      y: side === 'bottom' ? anchor.y + anchor.height + sideOffset : anchor.y - sideOffset - floating.height,
    }
  }
  return {
    x: side === 'right' ? anchor.x + anchor.width + sideOffset : anchor.x - sideOffset - floating.width,
    y: alignOn(anchor.y, anchor.height, floating.height, align, false) + crossOffset,
  }
}

function mainOverflow(
  position: { x: number; y: number },
  floating: Pick<Rect, 'width' | 'height'>,
  side: PhysicalSide,
  bounds: Rect,
) {
  if (side === 'bottom') return position.y + floating.height - (bounds.y + bounds.height)
  if (side === 'top') return bounds.y - position.y
  if (side === 'right') return position.x + floating.width - (bounds.x + bounds.width)
  return bounds.x - position.x
}

function crossOverflow(
  position: { x: number; y: number },
  floating: Pick<Rect, 'width' | 'height'>,
  side: PhysicalSide,
  bounds: Rect,
) {
  if (isVertical(side)) return Math.max(bounds.x - position.x, position.x + floating.width - (bounds.x + bounds.width))
  return Math.max(bounds.y - position.y, position.y + floating.height - (bounds.y + bounds.height))
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(value, max))
}

/**
 * Computes where a floating element of the given size goes next to an anchor
 * rectangle inside a boundary, in viewport coordinates. It flips to the opposite
 * side when that overflows less, or with `fallbackAxisSide` to the other axis
 * once neither side has room, and shifts along the edge to stay inside the
 * boundary minus `collisionPadding`. With `shiftOver` it keeps its side and
 * shifts on both axes instead.
 */
export function computePosition(
  anchor: Rect,
  floating: Pick<Rect, 'width' | 'height'>,
  boundary: Rect,
  options: PlacementOptions = {},
): Position {
  let resolved: Required<PlacementOptions> = {
    side: 'bottom',
    align: 'center',
    sideOffset: 0,
    alignOffset: 0,
    collisionPadding: 5,
    flip: true,
    fallbackAxisSide: 'none',
    shift: true,
    shiftOver: false,
    dir: 'ltr',
    ...options,
  }
  let padding = resolved.collisionPadding
  let bounds = {
    x: boundary.x + padding,
    y: boundary.y + padding,
    width: Math.max(boundary.width - 2 * padding, 0),
    height: Math.max(boundary.height - 2 * padding, 0),
  }

  let side = resolveSide(resolved.side, resolved.dir)
  let align = resolved.align
  let shiftOver = resolved.shift && resolved.shiftOver
  let place = (candidate: [PhysicalSide, Align]) =>
    coordinates(anchor, floating, candidate[0], { ...resolved, align: candidate[1] })

  // None with room to spare, so a popup that must only shift along its edge keeps its preferred side.
  let overflow = (candidate: [PhysicalSide, Align]) =>
    shiftOver ? 0 : Math.max(mainOverflow(place(candidate), floating, candidate[0], bounds), 0)
  let fits = (candidate: [PhysicalSide, Align]) =>
    overflow(candidate) === 0 && crossOverflow(place(candidate), floating, candidate[0], bounds) <= 0
  let alignments: Align[] =
    !resolved.flip || align === 'center' ? [align] : [align, align === 'start' ? 'end' : 'start']

  // Like CSS position-try-fallbacks: the preferred placement, the opposite
  // side, then the other alignment on each side. The first that fits wins.
  let sides = resolved.flip && !shiftOver ? [side, opposite[side]] : [side]
  let candidates = alignments.flatMap((each) => sides.map((next): [PhysicalSide, Align] => [next, each]))
  let chosen = candidates.find(fits)

  if (!chosen && sides.every((next) => overflow([next, align]) > 0)) {
    // Neither side has room. Across the axis, one with room wins, also when it must shift along the edge.
    let across = resolved.flip ? getAcrossSides(side, resolved.fallbackAxisSide, resolved.dir) : []
    let others = alignments.flatMap((each) => across.map((next): [PhysicalSide, Align] => [next, each]))
    chosen = others.find(fits) ?? others.find((candidate) => overflow(candidate) === 0)
    // Without room anywhere, a popup beside its anchor may still go below or above it, where the page scrolls.
    if (!chosen && !isVertical(side)) sides.push(...across)
  }
  if (!chosen) {
    let least = sides.reduce((best, next) => (overflow([next, align]) < overflow([best, align]) ? next : best))
    chosen = [least, align]
  }
  ;[side, align] = chosen

  let position = place([side, align])
  if (resolved.shift) {
    let vertical = isVertical(side)
    if (vertical || shiftOver) position.x = clamp(position.x, bounds.x, bounds.x + bounds.width - floating.width)
    if (!vertical || shiftOver) position.y = clamp(position.y, bounds.y, bounds.y + bounds.height - floating.height)
  }

  let { sideOffset } = resolved
  let availableHeight = bounds.height
  let availableWidth = bounds.width
  // A popup that slides over its anchor has the whole boundary to itself.
  if (shiftOver) return { ...position, side, align, availableWidth, availableHeight }
  if (side === 'bottom') availableHeight = bounds.y + bounds.height - (anchor.y + anchor.height + sideOffset)
  if (side === 'top') availableHeight = anchor.y - sideOffset - bounds.y
  if (side === 'right') availableWidth = bounds.x + bounds.width - (anchor.x + anchor.width + sideOffset)
  if (side === 'left') availableWidth = anchor.x - sideOffset - bounds.x

  return {
    ...position,
    side,
    align,
    availableWidth: Math.max(availableWidth, 0),
    availableHeight: Math.max(availableHeight, 0),
  }
}

export interface FloatingOptions extends PlacementOptions {
  /** An element whose box also limits where the floating element may go, besides the viewport. */
  boundary?: Element | null
  /** `'auto'` uses CSS anchor positioning where supported, while its placement fits; `'measure'` always uses the measurement fallback (defaults to `'auto'`). */
  strategy?: 'auto' | 'measure'
}

/** Whether the browser supports the CSS anchor positioning features this helper uses. */
export function supportsCssAnchorPositioning(): boolean {
  return (
    typeof CSS !== 'undefined' &&
    CSS.supports('anchor-name', '--remixcn') &&
    CSS.supports('position-area', 'bottom span-right') &&
    CSS.supports('position-try-fallbacks', 'flip-block')
  )
}

/** Records the inline styles and attributes it changes so they can be put back. */
function createRestorer(element: HTMLElement) {
  let styles = new Map<string, [value: string, priority: string]>()
  // The value this helper wants for each style it set, as the element serializes it: a browser may
  // reorder a value, such as `bottom span-right` read back as `span-right bottom`.
  let wanted = new Map<string, string>()
  let requested = new Map<string, string>()
  let attributes = new Map<string, string | null>()

  return {
    style(property: string, value: string) {
      if (!styles.has(property)) {
        styles.set(property, [element.style.getPropertyValue(property), element.style.getPropertyPriority(property)])
      }
      let current = element.style.getPropertyValue(property)
      if (requested.get(property) === value && current === wanted.get(property)) return
      if (current !== value) element.style.setProperty(property, value)
      requested.set(property, value)
      wanted.set(property, element.style.getPropertyValue(property))
    },
    /** Puts one style back as it was before. */
    reset(property: string) {
      let saved = styles.get(property)
      if (!saved) return
      styles.delete(property)
      wanted.delete(property)
      requested.delete(property)
      if (saved[0]) element.style.setProperty(property, saved[0], saved[1])
      else element.style.removeProperty(property)
    },
    /**
     * Writes again the styles an owner's rewrite of the style attribute dropped or changed, and
     * remembers the owner's values for the restore. Says whether it wrote any.
     */
    reapply() {
      let changed = false
      for (let [property, value] of wanted) {
        let current = element.style.getPropertyValue(property)
        if (current === value) continue
        styles.set(property, [current, element.style.getPropertyPriority(property)])
        element.style.setProperty(property, value)
        changed = true
      }
      return changed
    },
    attribute(name: string, value: string | null) {
      if (!attributes.has(name)) attributes.set(name, element.getAttribute(name))
      if (value === null) element.removeAttribute(name)
      else if (element.getAttribute(name) !== value) element.setAttribute(name, value)
    },
    restore() {
      for (let [property, [value, priority]] of styles) {
        if (value) element.style.setProperty(property, value, priority)
        else element.style.removeProperty(property)
      }
      for (let [name, value] of attributes) {
        if (value === null) element.removeAttribute(name)
        else element.setAttribute(name, value)
      }
      styles.clear()
      wanted.clear()
      requested.clear()
      attributes.clear()
    },
  }
}

function intersect(a: Rect, b: Rect): Rect {
  let x = Math.max(a.x, b.x)
  let y = Math.max(a.y, b.y)
  let right = Math.min(a.x + a.width, b.x + b.width)
  let bottom = Math.min(a.y + a.height, b.y + b.height)
  return { x, y, width: Math.max(right - x, 0), height: Math.max(bottom - y, 0) }
}

const tolerance = 1

/**
 * The floating element's box as it lands, in viewport coordinates: where it shows now without its own `scale` and
 * `translate`, which its opening and closing motion runs through. `frame` scales its own pixels.
 */
function getRestingRect(floating: HTMLElement, frame: FixedFrame): DOMRect {
  let rect = floating.getBoundingClientRect()
  let style = getComputedStyle(floating)
  if (style.scale === 'none' && style.translate === 'none') return rect
  let lengths = (value: string) => value.split(' ').map(parseFloat)
  let [scaleX = 1, scaleY = scaleX] = style.scale === 'none' ? [] : lengths(style.scale)
  if (!(scaleX > 0) || !(scaleY > 0)) return rect
  let [moveX = 0, moveY = 0] = style.translate === 'none' ? [] : lengths(style.translate)
  if (style.translate.includes('%')) moveX = moveY = 0
  let [originX = 0, originY = 0] = lengths(style.transformOrigin)
  return new DOMRect(
    rect.x - frame.scaleX * (moveX + originX * (1 - scaleX)),
    rect.y - frame.scaleY * (moveY + originY * (1 - scaleY)),
    rect.width / scaleX,
    rect.height / scaleY,
  )
}

/** The visible part of the page, in the layout viewport's coordinates: smaller and offset while pinch-zoomed. */
function getViewport(document: Document): Rect {
  let visual = document.defaultView?.visualViewport
  if (visual) return { x: visual.offsetLeft, y: visual.offsetTop, width: visual.width, height: visual.height }
  let root = document.documentElement
  return { x: 0, y: 0, width: root.clientWidth, height: root.clientHeight }
}

function contains(outer: Rect, inner: DOMRect) {
  return (
    inner.left >= outer.x - tolerance &&
    inner.top >= outer.y - tolerance &&
    inner.right <= outer.x + outer.width + tolerance &&
    inner.bottom <= outer.y + outer.height + tolerance
  )
}

function clipsOverflow(element: Element) {
  let { overflowX, overflowY } = getComputedStyle(element)
  return overflowX !== 'visible' || overflowY !== 'visible'
}

function matchesSelector(element: Element, selector: string) {
  try {
    return element.matches(selector)
  } catch {
    return false
  }
}

/** Whether the browser shows the element in its top layer now: a modal dialog, an open popover or a fullscreen element. */
function isInTopLayer(element: Element) {
  return [':modal', ':popover-open', ':fullscreen'].some((selector) => matchesSelector(element, selector))
}

const fixedContainingBlockReports = new WeakMap<Document, boolean>()

/**
 * Whether the document's engine names a fixed element's containing block as its `offsetParent`, such as a transformed
 * ancestor, and `null` once the viewport contains it. Older engines report `null` in both cases.
 */
function reportsFixedContainingBlock(document: Document) {
  let known = fixedContainingBlockReports.get(document)
  if (known !== undefined) return known
  let container = document.createElement('div')
  container.style.cssText =
    'all: initial !important; position: absolute !important; left: -10000px !important; top: 0 !important; width: 0 !important; height: 0 !important; transform: translateZ(0) !important; visibility: hidden !important;'
  let fixed = document.createElement('div')
  fixed.style.cssText =
    'all: initial !important; position: fixed !important; left: 0 !important; top: 0 !important; width: 0 !important; height: 0 !important;'
  container.append(fixed)
  document.documentElement.append(container)
  let containingBlock = fixed.offsetParent
  container.style.setProperty('transform', 'none', 'important')
  let reports = containingBlock === container && fixed.offsetParent === null
  container.remove()
  fixedContainingBlockReports.set(document, reports)
  return reports
}

/** How a fixed element's insets map to viewport coordinates: where `left: 0; top: 0` lands, and the scale of a pixel. */
interface FixedFrame {
  x: number
  y: number
  scaleX: number
  scaleY: number
}

const viewportFrame: FixedFrame = { x: 0, y: 0, scaleX: 1, scaleY: 1 }
const probeStyle =
  'all: initial !important; position: fixed !important; left: 0 !important; top: 0 !important; width: 0 !important; height: 0 !important; margin: 0 !important; visibility: hidden !important; pointer-events: none !important;'

/**
 * The frame the floating element's insets place it in. The viewport is its containing block while the browser shows
 * it in the top layer or no ancestor contains it. A transformed, filtered or contained ancestor contains it instead:
 * the element then scrolls with that ancestor's content and takes its transform, such as a scale. A zero-size fixed
 * probe beside the element measures that frame at two insets, so the element's own transform doesn't count.
 */
function getFixedFrame(floating: HTMLElement): FixedFrame {
  let parent = floating.parentNode
  if (!parent || isInTopLayer(floating)) return viewportFrame
  let document = floating.ownerDocument
  if (reportsFixedContainingBlock(document) && floating.offsetParent === null) return viewportFrame

  let probe = document.createElement('div')
  probe.style.cssText = probeStyle
  parent.insertBefore(probe, floating)
  let start = probe.getBoundingClientRect()
  probe.style.setProperty('left', '100px', 'important')
  probe.style.setProperty('top', '100px', 'important')
  let end = probe.getBoundingClientRect()
  probe.remove()
  let scaleX = (end.left - start.left) / 100
  let scaleY = (end.top - start.top) / 100
  if (!(scaleX > 0) || !(scaleY > 0)) return viewportFrame
  if (start.left === 0 && start.top === 0 && scaleX === 1 && scaleY === 1) return viewportFrame
  return { x: start.left, y: start.top, scaleX, scaleY }
}

/**
 * Whether any part of the anchor shows inside the viewport and every scroll
 * container around it. The browser lifts a top-layer element out of its
 * ancestors' boxes, so the search for clipping ends at the nearest one that
 * holds the anchor, after its own clipping.
 */
function isAnchorVisible(anchor: Element, rect: Rect) {
  if (!anchor.isConnected || (rect.width === 0 && rect.height === 0 && !anchor.getClientRects().length)) return false

  let visible = getViewport(anchor.ownerDocument)
  if (!isInTopLayer(anchor)) {
    for (
      let parent = anchor.parentElement;
      parent && parent !== anchor.ownerDocument.documentElement;
      parent = parent.parentElement
    ) {
      if (clipsOverflow(parent)) visible = intersect(visible, parent.getBoundingClientRect())
      if (isInTopLayer(parent)) break
    }
  }

  let shown = intersect(visible, rect)
  return rect.width === 0 || rect.height === 0
    ? rect.x >= visible.x &&
        rect.x <= visible.x + visible.width &&
        rect.y >= visible.y &&
        rect.y <= visible.y + visible.height
    : shown.width > 0 && shown.height > 0
}

/** Reads which side of the anchor the browser placed the element on. */
function readSide(floating: DOMRect, anchor: Rect, fallback: PhysicalSide): PhysicalSide {
  if (floating.top >= anchor.y + anchor.height - tolerance) return 'bottom'
  if (floating.bottom <= anchor.y + tolerance) return 'top'
  if (floating.left >= anchor.x + anchor.width - tolerance) return 'right'
  if (floating.right <= anchor.x + tolerance) return 'left'
  return fallback
}

/** Reads which anchor edge the browser aligned the element with; a shifted element keeps the requested alignment. */
function readAlign(floating: DOMRect, anchor: Rect, side: PhysicalSide, dir: Direction, fallback: Align): Align {
  let [start, end, size, anchorStart, anchorSize] = isVertical(side)
    ? [floating.left, floating.right, floating.width, anchor.x, anchor.width]
    : [floating.top, floating.bottom, floating.height, anchor.y, anchor.height]
  let atStart = Math.abs(start - anchorStart) <= tolerance
  let atEnd = Math.abs(end - (anchorStart + anchorSize)) <= tolerance
  if (atStart === atEnd) {
    return Math.abs(start + size / 2 - (anchorStart + anchorSize / 2)) <= tolerance ? 'center' : fallback
  }
  let reverse = isVertical(side) && dir === 'rtl'
  return atStart !== reverse ? 'start' : 'end'
}

function getPositionArea(side: PhysicalSide, align: Align, dir: Direction) {
  if (align === 'center') return side
  if (isVertical(side)) {
    let towardRight = (align === 'start') !== (dir === 'rtl')
    return `${side} span-${towardRight ? 'right' : 'left'}`
  }
  return `${side} span-${align === 'start' ? 'bottom' : 'top'}`
}

/** The same order computePosition tries: the opposite side, then the other alignment on each side. */
function getTryFallbacks(side: PhysicalSide, align: Align) {
  let [sideFlip, alignFlip] = isVertical(side) ? ['flip-block', 'flip-inline'] : ['flip-inline', 'flip-block']
  return align === 'center' ? sideFlip : `${sideFlip}, ${alignFlip}, ${sideFlip} ${alignFlip}`
}

const edges = ['top', 'right', 'bottom', 'left'] as const

/**
 * Margins for the browser's placement: the side offset toward the anchor, the
 * align offset on the aligned edge, and the collision padding on the outer
 * edges. The browser keeps the margin box inside the viewport when it flips
 * and shifts, and mirrors the margins with the placement.
 */
function getCssMargins(side: PhysicalSide, options: Required<PlacementOptions>): Record<PhysicalSide, number> {
  let { align, sideOffset, alignOffset, collisionPadding: padding, dir } = options
  let margins = { top: 0, right: 0, bottom: 0, left: 0 }
  margins[opposite[side]] = sideOffset
  margins[side] = padding

  let [startEdge, endEdge]: [PhysicalSide, PhysicalSide] = isVertical(side)
    ? dir === 'rtl'
      ? ['right', 'left']
      : ['left', 'right']
    : ['top', 'bottom']
  if (align === 'start') {
    margins[startEdge] = alignOffset
    margins[endEdge] = padding
  } else if (align === 'end') {
    margins[startEdge] = padding
    margins[endEdge] = alignOffset
  } else {
    // Unequal margins move a centered box by half their difference.
    margins[startEdge] = padding + alignOffset
    margins[endEdge] = padding - alignOffset
  }
  return margins
}

let anchorCount = 0
const helperName = '--remixcn-anchor-'
// The names live positioners give each anchor, so several popups can share one, such as a popover
// and a tooltip on the same trigger.
interface AnchorState {
  /** The names of the live positioners. */
  names: Set<string>
  /** The owner's own declaration, kept apart from those names, such as `none !important`. */
  owner: { value: string; priority: string }
  /** What this helper wrote last, as the attribute reads it, or `null` before its first write. */
  written: string | null
}

const anchorStates = new WeakMap<HTMLElement, AnchorState>()

function splitNames(value: string) {
  return value
    .split(',')
    .map((name) => name.trim())
    .filter(Boolean)
}

function readAnchorName(anchor: HTMLElement) {
  let value = anchor.style.getPropertyValue('anchor-name')
  let priority = anchor.style.getPropertyPriority('anchor-name')
  return { value, priority, key: `${splitNames(value).join(',')}|${priority}` }
}

/**
 * Writes the anchor's `anchor-name`: the owner's own names, then every live positioner's, with the
 * priority the owner gave it, such as `!important` against a stylesheet. Once no positioner is
 * left, the owner's declaration comes back as it was, also an explicit `none`. Each positioner
 * computes the same value, so none undoes another, and whatever differs from this helper's last
 * write is the owner's, such as a style attribute it rewrote. Says whether it wrote anything.
 */
function writeAnchorNames(anchor: HTMLElement, state: AnchorState) {
  let current = readAnchorName(anchor)
  if (current.key !== state.written) {
    let own = splitNames(current.value).filter((name) => !name.startsWith(helperName))
    state.owner = { value: own.join(', '), priority: current.priority }
  }
  let live = [...state.names]
  let own = splitNames(state.owner.value).filter((name) => name !== 'none')
  let value = live.length > 0 ? [...own, ...live].join(', ') : state.owner.value
  let { priority } = state.owner
  let wanted = `${splitNames(value).join(',')}|${priority}`
  let changed = wanted !== current.key
  if (changed) {
    if (value) anchor.style.setProperty('anchor-name', value, priority)
    else anchor.style.removeProperty('anchor-name')
  }
  state.written = readAnchorName(anchor).key
  return changed
}

/**
 * Positions `floating` against an anchor element, point or virtual anchor and
 * keeps it there through scrolling, resizing and zooming until the returned
 * cleanup runs. The cleanup disconnects every observer and listener, stops a
 * virtual anchor's `watch`, and restores the inline styles and attributes this
 * helper changed on both elements.
 */
export function positionFloating(
  floating: HTMLElement,
  anchor: Element | AnchorPoint | VirtualAnchor,
  options: FloatingOptions = {},
): () => void {
  return startPositioning(floating, anchor, options).stop
}

interface Positioning {
  stop(): void
  /** Keeps the floating element where it shows now, in the viewport, until `resume()`: nothing moves or hides it. */
  hold(): void
  resume(): void
}

function startPositioning(
  floating: HTMLElement,
  anchor: Element | AnchorPoint | VirtualAnchor,
  options: FloatingOptions,
): Positioning {
  let document = floating.ownerDocument
  let view = document.defaultView!
  let anchorElement = anchor instanceof view.Element ? anchor : null
  let virtualAnchor = !anchorElement && isVirtualAnchor(anchor) ? anchor : null
  let contextElement = anchorElement ?? virtualAnchor?.contextElement ?? null
  let dir = options.dir ?? (getComputedStyle(floating).direction === 'rtl' ? 'rtl' : 'ltr')
  let placement: Required<PlacementOptions> = {
    side: 'bottom',
    align: 'center',
    sideOffset: 0,
    alignOffset: 0,
    collisionPadding: 5,
    flip: true,
    fallbackAxisSide: 'none',
    shift: true,
    shiftOver: false,
    ...options,
    dir,
  }
  let requestedSide = resolveSide(placement.side, dir)
  let floatingStyles = createRestorer(floating)
  let namedAnchor = anchorElement instanceof view.HTMLElement ? anchorElement : null
  let canUseCss =
    namedAnchor !== null && options.strategy !== 'measure' && !placement.shiftOver && supportsCssAnchorPositioning()
  let anchorName = canUseCss ? `${helperName}${++anchorCount}` : null
  let controller = new AbortController()
  let frame = 0
  let held = false

  floatingStyles.style('position', 'fixed')
  if (anchorName) {
    let state = anchorStates.get(namedAnchor!) ?? {
      names: new Set(),
      owner: { value: '', priority: '' },
      written: null,
    }
    state.names.add(anchorName)
    anchorStates.set(namedAnchor!, state)
    writeAnchorNames(namedAnchor!, state)
    floatingStyles.style('position-anchor', anchorName)
  }

  // Longhands only, so restoring them can't disturb a shorthand set before.
  function setBox(insets: Record<PhysicalSide, string>, margins: Record<PhysicalSide, number>) {
    for (let edge of edges) {
      floatingStyles.style(edge, insets[edge])
      floatingStyles.style(`margin-${edge}`, `${margins[edge]}px`)
    }
  }

  let auto = { top: 'auto', right: 'auto', bottom: 'auto', left: 'auto' }

  /** Lets the browser place it on `side`, and flip it to the opposite one. */
  function useBrowserPlacement(side: PhysicalSide) {
    floatingStyles.style('position-area', getPositionArea(side, placement.align, dir))
    floatingStyles.style('position-try-fallbacks', placement.flip ? getTryFallbacks(side, placement.align) : 'none')
    setBox(auto, getCssMargins(side, placement))
  }

  function useMeasuredPlacement(position: { x: number; y: number }, frame: FixedFrame) {
    if (canUseCss) {
      floatingStyles.style('position-area', 'none')
      floatingStyles.style('position-try-fallbacks', 'none')
    }
    // Viewport coordinates, converted into the insets of the frame an ancestor may give it.
    let top = (position.y - frame.y) / frame.scaleY
    let left = (position.x - frame.x) / frame.scaleX
    setBox({ ...auto, top: `${top}px`, left: `${left}px` }, { top: 0, right: 0, bottom: 0, left: 0 })
  }

  function readAnchor(): Rect {
    if (anchorElement) return anchorElement.getBoundingClientRect()
    if (virtualAnchor) return virtualAnchor.getBoundingClientRect()
    let point = anchor as AnchorPoint
    return { x: point.x, y: point.y, width: point.width ?? 0, height: point.height ?? 0 }
  }

  function update() {
    if (held) return
    // A popup that isn't shown yet, such as one that mounts open before its popover shows, has no size
    // to place: the room found then would cap its size. It's placed once it shows.
    if (floating.getClientRects().length === 0) return
    let anchorRect = readAnchor()
    let hidden = contextElement
      ? !isAnchorVisible(contextElement, anchorElement ? anchorRect : contextElement.getBoundingClientRect())
      : false
    floatingStyles.attribute('data-anchor-hidden', hidden ? '' : null)
    if (hidden) {
      floatingStyles.style('visibility', 'hidden')
      return
    }
    floatingStyles.reset('visibility')

    let boundary = getViewport(document)
    if (options.boundary) boundary = intersect(boundary, options.boundary.getBoundingClientRect())
    // Lengths it reads in viewport pixels go into its styles in its own, which a scaled ancestor shrinks or grows.
    let frame = getFixedFrame(floating)
    let localX = (length: number) => length / frame.scaleX
    let localY = (length: number) => length / frame.scaleY
    // The floating element's size may depend on its anchor's, such as a menu as wide as its button.
    floatingStyles.style('--anchor-width', `${localX(anchorRect.width)}px`)
    floatingStyles.style('--anchor-height', `${localY(anchorRect.height)}px`)
    let size = { width: floating.offsetWidth * frame.scaleX, height: floating.offsetHeight * frame.scaleY }
    // Its offsets are its own pixels too, as the browser's margins for them are.
    let vertical = isVertical(requestedSide)
    let measured = {
      ...placement,
      sideOffset: placement.sideOffset * (vertical ? frame.scaleY : frame.scaleX),
      alignOffset: placement.alignOffset * (vertical ? frame.scaleX : frame.scaleY),
    }
    let position = computePosition(anchorRect, size, boundary, measured)
    let padding = placement.collisionPadding
    let bounds = {
      x: boundary.x + padding,
      y: boundary.y + padding,
      width: boundary.width - 2 * padding,
      height: boundary.height - 2 * padding,
    }

    // The browser knows only the layout viewport, and it always shifts. Keep
    // its placement while it stays inside the bounds and, without shift, while
    // it needed no shift; otherwise, as with a boundary element or a
    // pinch-zoomed viewport, measure instead.
    function readBrowserPlacement(): Position | undefined {
      // The browser flips on one axis only, so across from the preferred one it starts on the side found here.
      useBrowserPlacement(isVertical(position.side) === vertical ? requestedSide : position.side)
      let rect = getRestingRect(floating, frame)
      if (!contains(bounds, rect)) return undefined

      let side = readSide(rect, anchorRect, position.side)
      let placed = (align: Align) =>
        computePosition(anchorRect, size, boundary, { ...measured, side, align, flip: false })
      // The browser flips start and end alignment only when it may flip.
      let alignments: Align[] = placement.flip && placement.align !== 'center' ? ['start', 'end'] : [placement.align]
      let align = placement.shift
        ? alignments.length === 1
          ? alignments[0]
          : readAlign(rect, anchorRect, side, dir, position.align)
        : alignments.find((candidate) => {
            let unshifted = placed(candidate)
            return Math.abs(unshifted.x - rect.x) <= tolerance && Math.abs(unshifted.y - rect.y) <= tolerance
          })
      if (!align) return undefined
      // The browser must put it where this helper would for that side and alignment.
      // Firefox misplaces right-to-left placements, often still inside the bounds.
      let expected = placed(align)
      if (Math.abs(expected.x - rect.x) > tolerance || Math.abs(expected.y - rect.y) > tolerance) return undefined
      return { ...expected, x: rect.x, y: rect.y }
    }

    let browserPosition = canUseCss ? readBrowserPlacement() : undefined
    if (browserPosition) position = browserPosition
    else useMeasuredPlacement(position, frame)

    let { side, x, y } = position
    let { sideOffset } = placement
    let originX = localX(clamp(anchorRect.x + anchorRect.width / 2 - x, 0, size.width))
    let originY = localY(clamp(anchorRect.y + anchorRect.height / 2 - y, 0, size.height))
    // Shifted over its anchor from above or below, it grows from there.
    let over = placement.shiftOver && originY > 0 && originY < localY(size.height)
    let origin = {
      bottom: `${originX}px ${over ? originY : -sideOffset}px`,
      top: `${originX}px ${over ? originY : localY(size.height) + sideOffset}px`,
      right: `${-sideOffset}px ${originY}px`,
      left: `${localX(size.width) + sideOffset}px ${originY}px`,
    }[side]

    floatingStyles.attribute('data-side', side)
    floatingStyles.attribute('data-align', position.align)
    floatingStyles.style('--available-width', `${localX(position.availableWidth)}px`)
    floatingStyles.style('--available-height', `${localY(position.availableHeight)}px`)
    floatingStyles.style('--transform-origin', origin)
    floatingStyles.style('--anchor-center-x', `${originX}px`)
    floatingStyles.style('--anchor-center-y', `${originY}px`)
  }

  function schedule() {
    if (frame || held || controller.signal.aborted) return
    frame = view.requestAnimationFrame(() => {
      frame = 0
      update()
    })
  }

  let listen = { passive: true, signal: controller.signal }
  document.addEventListener('scroll', schedule, { ...listen, capture: true })
  view.addEventListener('resize', schedule, listen)
  view.visualViewport?.addEventListener('resize', schedule, listen)
  view.visualViewport?.addEventListener('scroll', schedule, listen)
  // The anchor moves without scrolling or resizing while a popup it sits in opens: placed again once that lands.
  for (let end of ['animationend', 'transitionend']) {
    document.addEventListener(
      end,
      (event) => {
        let { target } = event
        if (contextElement && target instanceof view.Element && target !== contextElement) {
          if (target.contains(contextElement)) schedule()
        }
      },
      listen,
    )
  }
  let observer = new view.ResizeObserver(schedule)
  // A popover that shows is placed right after showPopover() returns, before its first frame.
  floating.addEventListener(
    'beforetoggle',
    (event) => {
      if ((event as ToggleEvent).newState !== 'open') return
      queueMicrotask(() => {
        if (!controller.signal.aborted) update()
      })
    },
    { signal: controller.signal },
  )
  observer.observe(floating)
  if (contextElement) observer.observe(contextElement)
  if (options.boundary) observer.observe(options.boundary)
  // An owner may write either style attribute anew, such as when a string style prop changes, which
  // drops the anchor name and the placement. They come back before the next paint.
  let styleObserver = new view.MutationObserver(() => {
    let changed = floatingStyles.reapply()
    let state = anchorName ? anchorStates.get(namedAnchor!) : undefined
    if (state && writeAnchorNames(namedAnchor!, state)) changed = true
    if (changed) schedule()
  })
  let styleOnly = { attributes: true, attributeFilter: ['style'] }
  styleObserver.observe(floating, styleOnly)
  if (anchorName) styleObserver.observe(namedAnchor!, styleOnly)

  update()
  virtualAnchor?.watch?.(schedule, controller.signal)

  function hold() {
    if (held || controller.signal.aborted) return
    held = true
    view.cancelAnimationFrame(frame)
    frame = 0
    // The browser's placement follows the anchor as it scrolls: pin the box where it shows instead.
    if (floating.getClientRects().length === 0 || floating.hasAttribute('data-anchor-hidden')) return
    // Its motion goes on from there.
    let fixedFrame = getFixedFrame(floating)
    useMeasuredPlacement(getRestingRect(floating, fixedFrame), fixedFrame)
  }

  function resume() {
    if (!held || controller.signal.aborted) return
    held = false
    update()
  }

  function stop() {
    if (controller.signal.aborted) return
    controller.abort()
    view.cancelAnimationFrame(frame)
    observer.disconnect()
    styleObserver.disconnect()
    floatingStyles.restore()
    if (anchorName) {
      let state = anchorStates.get(namedAnchor!)
      if (state) {
        state.names.delete(anchorName)
        writeAnchorNames(namedAnchor!, state)
        if (state.names.size === 0) anchorStates.delete(namedAnchor!)
      }
    }
  }

  return { stop, hold, resume }
}

export type AnchorTarget = Element | AnchorPoint | VirtualAnchor | null

export interface AnchorPositionOptions extends FloatingOptions {
  /** The anchor element, point or virtual anchor, or a function that returns it when positioning starts. */
  anchor: AnchorTarget | (() => AnchorTarget)
  /** Whether to position now (defaults to `true`). Set it to the popup's open state. */
  open?: boolean
}

function sameAnchor(a: AnchorTarget, b: AnchorTarget) {
  if (a === b) return true
  if (!a || !b || a instanceof Element || b instanceof Element || isVirtualAnchor(a) || isVirtualAnchor(b)) return false
  return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height
}

function samePlacement(a: FloatingOptions, b: FloatingOptions) {
  let keys = new Set([...Object.keys(a), ...Object.keys(b)]) as Set<keyof FloatingOptions & keyof AnchorPositionOptions>
  keys.delete('anchor' as never)
  keys.delete('open' as never)
  return [...keys].every((key) => a[key] === b[key])
}

/**
 * Positions the host against `anchor` while `open` isn't false, with
 * `positionFloating`. It restarts when an option changes and cleans up when
 * the popup closes or unmounts.
 */
export const anchorPosition: MixinFactory<HTMLElement, [options: AnchorPositionOptions]> = createMixin<
  HTMLElement,
  [options: AnchorPositionOptions]
>(
  (handle) => {
    let host: HTMLElement | null = null
    let options: AnchorPositionOptions
    let started: { anchor: AnchorTarget; options: FloatingOptions } | null = null
    let running: Positioning | null = null

    function sync() {
      // A popover that closed but still shows, while its exit plays, stays where it shows in the viewport,
      // also when its anchor scrolls away, goes away or another popup takes it. It lets go once the
      // popover hides, and follows its anchor again when it reopens.
      if (running && host && options.open === false && host.matches(':popover-open')) {
        running.hold()
        return
      }
      running?.resume()
      // A popup that left asks for no anchor: its owner's Context may be gone before it hears so.
      let anchor = host && (typeof options.anchor === 'function' ? options.anchor() : options.anchor)
      let active = anchor !== null && options.open !== false
      if (running && (!active || !sameAnchor(started!.anchor, anchor) || !samePlacement(started!.options, options))) {
        running.stop()
        running = null
      }
      if (active && !running) {
        started = { anchor, options }
        running = startPositioning(host!, anchor!, options)
      }
    }

    handle.addEventListener('insert', (event) => {
      host = event.node
      host.addEventListener('toggle', sync, { signal: handle.signal })
      sync()
    })

    handle.addEventListener('remove', () => {
      host?.removeEventListener('toggle', sync)
      host = null
      sync()
    })

    return (nextOptions) => {
      options = nextOptions
      if (host) handle.queueTask(sync)
      return handle.element
    }
  },
  { ssr: false },
)
