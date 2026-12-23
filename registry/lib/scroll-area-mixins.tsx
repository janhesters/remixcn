// RemixCN Scroll Area mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin, css, on } from 'remix/component'
import type { Handle, MixinDescriptor, RemixNode } from 'remix/component'

import { dragCancelType, dragEndType, dragMoveType, dragStartType, drag } from '#remixcn/lib/gesture.ts'
import type { PointerDragEvent } from '#remixcn/lib/gesture.ts'
import { createRegistry, registerPart } from '#remixcn/lib/state.ts'
import type { Registry } from '#remixcn/lib/state.ts'
import { mergeStyles, moreContrast, transition } from '#remixcn/lib/styles.ts'

// The roles of a scroll area, on elements the caller renders, inside the
// Context that holds what they share:
//
//   <ScrollAreaContext>
//     <div mix={scrollAreaMixin()}>                        the root
//       <div mix={scrollAreaViewportMixin()}>              a native scroll container
//         <div mix={scrollAreaContentMixin()}>…</div>      its content
//       </div>
//       <div mix={scrollAreaScrollbarMixin('vertical')}>   a thin scrollbar beside it
//         <div mix={scrollAreaThumbMixin()} />
//       </div>
//       <div mix={scrollAreaCornerMixin()} />              where two scrollbars meet
//     </div>
//   </ScrollAreaContext>
//
// Each part registers with the Context's registry, which tells the area its
// root, viewport, contents, scrollbars and their thumbs. The root alone,
// outside a Context, is a native scroll container with thin system
// scrollbars.
//
// The viewport is a native scroll container, so the keyboard, the wheel,
// touch, focus and scroll chaining work as on any page. Until the browser
// runs the roles, and whenever the thin scrollbars couldn't reach all the
// content, the native scrollbars stay. Once they run, the root shows the thin
// scrollbars of the axes that overflow and hides the native ones, except in
// forced colors, where the system's scrollbars return.
//
// Scrolling changes the thumbs on every frame, so the roles write their
// sizes, the state attributes and the CSS variables straight to the DOM
// instead of rendering again.

export type ScrollAreaOrientation = 'vertical' | 'horizontal'

const minThumbSize = 16
const scrollingFor = 500

type Part =
  | { role: 'root' }
  | { role: 'viewport' }
  | { role: 'content' }
  | { role: 'scrollbar'; orientation: ScrollAreaOrientation }
  | { role: 'thumb' }

interface Bar {
  element: HTMLElement
  orientation: ScrollAreaOrientation
  thumb: HTMLElement | null
}

interface Drag {
  bar: Bar
  start: number
  snap: string
}

/** What a scroll area's parts share: the registry they join, and the area it describes. */
interface Area {
  registry: Registry<Part>
  root: HTMLElement | null
  viewport: HTMLElement | null
  bars: Map<ScrollAreaOrientation, Bar>
  /** The viewport, its element children and the contents, whose size changes measure the area again. */
  measured: Set<Element>
  resizes: ResizeObserver | null
  children: MutationObserver | null
  scheduled: boolean
  scrollingTimer: ReturnType<typeof setTimeout> | undefined
  drag: Drag | null
}

function schedule(area: Area) {
  if (area.scheduled) return
  area.scheduled = true
  queueMicrotask(() => {
    area.scheduled = false
    sync(area)
  })
}

/** Watches the viewport, its element children and the contents, so content that grows, or a child that joins, shows. */
function measure(area: Area) {
  let next = new Set<Element>()
  if (area.viewport) {
    next.add(area.viewport)
    for (let child of area.viewport.children) next.add(child)
  }
  for (let { node, item } of area.registry.entries()) if (item.role === 'content') next.add(node)

  area.resizes ??= new ResizeObserver(() => sync(area))
  for (let element of area.measured) if (!next.has(element)) area.resizes.unobserve(element)
  for (let element of next) if (!area.measured.has(element)) area.resizes.observe(element)
  area.measured = next
}

/**
 * Whether a change is the viewport's own: a child that joined or left, or its
 * text, which no ResizeObserver sees, changing in place. A change deeper down
 * resizes a child the area measures already.
 */
function changesViewport(area: Area, record: MutationRecord) {
  if (record.type === 'childList') return record.target === area.viewport
  return record.target.parentNode === area.viewport
}

/** Reads the area from its registered parts, after a part joined, left or changed. */
function rebuild(area: Area) {
  let entries = area.registry.entries()
  let first = (role: Part['role']) => entries.find((entry) => entry.item.role === role)?.node as HTMLElement | undefined

  area.root = first('root') ?? null
  let viewport = first('viewport') ?? null
  if (viewport !== area.viewport) {
    area.children?.disconnect()
    area.viewport = viewport
    if (viewport) {
      area.children ??= new MutationObserver((records) => {
        if (!records.some((record) => changesViewport(area, record))) return
        measure(area)
        sync(area)
      })
      area.children.observe(viewport, { childList: true, characterData: true, subtree: true })
    }
  }

  let thumbs = entries.filter((entry) => entry.item.role === 'thumb').map((entry) => entry.node as HTMLElement)
  let previous = new Map([...area.bars.values()].map((bar) => [bar.element, bar]))
  let bars = new Map<ScrollAreaOrientation, Bar>()
  for (let { node, item } of entries) {
    if (item.role !== 'scrollbar') continue
    let element = node as HTMLElement
    let bar = previous.get(element) ?? { element, orientation: item.orientation, thumb: null }
    bar.orientation = item.orientation
    bar.thumb = thumbs.find((thumb) => element.contains(thumb)) ?? null
    bars.set(item.orientation, bar)
  }
  // A scrollbar that left, or turned, in the middle of a drag takes the drag with it.
  if (area.drag && bars.get(area.drag.bar.orientation) !== area.drag.bar) endDrag(area)
  area.bars = bars

  measure(area)
  schedule(area)
}

function useArea(handle: { context: { get(type: unknown): unknown } }, part: string) {
  let area = handle.context.get(ScrollAreaContext) as Area | undefined
  if (!area) throw new Error(`${part} must be inside a scrollArea.Context`)
  return area
}

/**
 * Holds what a scroll area's parts share: its viewport, scrollbars and their
 * thumbs, the drag in progress and the scroll state. It renders no element.
 * Put it inside your client entry, around the root.
 */
export function ScrollAreaContext(handle: Handle<{ children?: RemixNode }, Area>) {
  let area: Area = {
    registry: createRegistry<Part>({ signal: handle.signal }),
    root: null,
    viewport: null,
    bars: new Map(),
    measured: new Set(),
    resizes: null,
    children: null,
    scheduled: false,
    scrollingTimer: undefined,
    drag: null,
  }
  area.registry.subscribe(() => rebuild(area), handle.signal)
  handle.signal.addEventListener('abort', () => {
    endDrag(area)
    clearTimeout(area.scrollingTimer)
    area.resizes?.disconnect()
    area.children?.disconnect()
  })
  handle.context.set(area)

  return () => handle.props.children
}

function setFlag(element: Element | null, name: string, on: boolean) {
  if (!element) return
  if (on) element.setAttribute(name, '')
  else element.removeAttribute(name)
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function paddingAlong(element: HTMLElement, vertical: boolean) {
  let style = getComputedStyle(element)
  let [start, end] = vertical ? [style.paddingTop, style.paddingBottom] : [style.paddingLeft, style.paddingRight]
  return (Number.parseFloat(start) || 0) + (Number.parseFloat(end) || 0)
}

function rtl(area: Area) {
  return area.viewport ? getComputedStyle(area.viewport).direction === 'rtl' : false
}

function trackLength(bar: Bar) {
  let vertical = bar.orientation === 'vertical'
  return (vertical ? bar.element.clientHeight : bar.element.clientWidth) - paddingAlong(bar.element, vertical)
}

function sync(area: Area) {
  let { root, viewport } = area
  if (!root || !viewport || !root.isConnected) return

  let { scrollWidth, scrollHeight, clientWidth, clientHeight, scrollLeft, scrollTop } = viewport
  let overflowX = scrollWidth > clientWidth
  let overflowY = scrollHeight > clientHeight
  let maxX = Math.max(0, scrollWidth - clientWidth)
  let maxY = Math.max(0, scrollHeight - clientHeight)
  let mirrored = rtl(area)
  let fromStartX = clamp(mirrored ? -scrollLeft : scrollLeft, 0, maxX)
  let fromStartY = clamp(scrollTop, 0, maxY)
  let custom = (!overflowX || area.bars.has('horizontal')) && (!overflowY || area.bars.has('vertical'))

  root.setAttribute('data-scrollbars', custom ? 'custom' : 'native')
  setFlag(root, 'data-has-overflow-x', overflowX)
  setFlag(root, 'data-has-overflow-y', overflowY)
  setFlag(root, 'data-overflow-x-start', fromStartX > 0)
  setFlag(root, 'data-overflow-x-end', maxX - fromStartX > 0)
  setFlag(root, 'data-overflow-y-start', fromStartY > 0)
  setFlag(root, 'data-overflow-y-end', maxY - fromStartY > 0)

  viewport.style.setProperty('--scroll-area-overflow-x-start', `${fromStartX}px`)
  viewport.style.setProperty('--scroll-area-overflow-x-end', `${maxX - fromStartX}px`)
  viewport.style.setProperty('--scroll-area-overflow-y-start', `${fromStartY}px`)
  viewport.style.setProperty('--scroll-area-overflow-y-end', `${maxY - fromStartY}px`)
  // Keep a viewport with nothing to scroll out of the tab order.
  viewport.tabIndex = overflowX || overflowY ? 0 : -1

  let vertical = area.bars.get('vertical')
  let horizontal = area.bars.get('horizontal')
  let corner = custom && overflowX && overflowY
  root.style.setProperty('--scroll-area-corner-width', corner && vertical ? `${vertical.element.offsetWidth}px` : '0px')
  root.style.setProperty(
    '--scroll-area-corner-height',
    corner && horizontal ? `${horizontal.element.offsetHeight}px` : '0px',
  )

  for (let bar of area.bars.values()) {
    if (!bar.thumb) continue
    let isVertical = bar.orientation === 'vertical'
    let track = trackLength(bar)
    let visible = isVertical ? clientHeight : clientWidth
    let total = isVertical ? scrollHeight : scrollWidth
    let max = isVertical ? maxY : maxX
    let fromStart = isVertical ? fromStartY : fromStartX
    let size = total > 0 ? Math.min(track, Math.max(minThumbSize, (track * visible) / total)) : track
    let offset = max > 0 ? ((track - size) * fromStart) / max : 0

    bar.thumb.style.setProperty(
      isVertical ? '--scroll-area-thumb-height' : '--scroll-area-thumb-width',
      `${Math.max(0, size)}px`,
    )
    bar.thumb.style.setProperty('--scroll-area-thumb-offset', `${!isVertical && mirrored ? -offset : offset}px`)
  }
}

function markScrolling(area: Area) {
  setFlag(area.root, 'data-scrolling', true)
  for (let bar of area.bars.values()) setFlag(bar.element, 'data-scrolling', true)
  clearTimeout(area.scrollingTimer)
  area.scrollingTimer = setTimeout(() => {
    setFlag(area.root, 'data-scrolling', false)
    for (let bar of area.bars.values()) setFlag(bar.element, 'data-scrolling', false)
  }, scrollingFor)
}

function setHovering(area: Area, hovering: boolean) {
  setFlag(area.root, 'data-hovering', hovering)
  for (let bar of area.bars.values()) setFlag(bar.element, 'data-hovering', hovering)
}

function endDrag(area: Area) {
  let current = area.drag
  if (!current) return
  area.drag = null
  current.bar.element.removeAttribute('data-dragging')
  // Snapping returns, and the viewport settles on the nearest snap point.
  if (area.viewport) area.viewport.style.scrollSnapType = current.snap
}

/** The scroll one pixel of thumb travel stands for along `bar`, with the track and thumb lengths. */
function travel(bar: Bar, viewport: HTMLElement, thumb: HTMLElement) {
  let vertical = bar.orientation === 'vertical'
  let track = trackLength(bar)
  let length = vertical ? thumb.offsetHeight : thumb.offsetWidth
  let scrollable = vertical
    ? viewport.scrollHeight - viewport.clientHeight
    : viewport.scrollWidth - viewport.clientWidth
  let room = track - length
  return { track, thumb: length, ratio: room > 0 ? scrollable / room : 0, scrollable }
}

function startDrag(area: Area, bar: Bar, event: PointerDragEvent) {
  let { viewport } = area
  let thumb = bar.thumb
  if (!viewport || !thumb || area.drag) return
  let { track, thumb: length, scrollable } = travel(bar, viewport, thumb)
  let vertical = bar.orientation === 'vertical'
  // Scroll snapping would make the thumb jump between snap points, as native scrollbars don't.
  let snap = viewport.style.scrollSnapType
  viewport.style.scrollSnapType = 'none'
  // A press on the track first jumps so the thumb's middle sits under the pointer.
  let target = event.pointerEvent?.target
  if (!(target instanceof Node && thumb.contains(target)) && track - length > 0) {
    let box = bar.element.getBoundingClientRect()
    let padding = paddingAlong(bar.element, vertical) / 2
    let point = vertical ? event.startY : event.startX
    let position = point - (vertical ? box.top : box.left) - padding - length / 2
    let fraction = clamp(position / (track - length), 0, 1)
    if (vertical) viewport.scrollTop = fraction * scrollable
    else viewport.scrollLeft = rtl(area) ? -(1 - fraction) * scrollable : fraction * scrollable
    sync(area)
  }
  area.drag = { bar, start: vertical ? viewport.scrollTop : viewport.scrollLeft, snap }
  bar.element.setAttribute('data-dragging', '')
}

function moveDrag(area: Area, bar: Bar, event: PointerDragEvent) {
  let { viewport, drag: current } = area
  if (!viewport || !bar.thumb || current?.bar !== bar) return
  let vertical = bar.orientation === 'vertical'
  let { ratio } = travel(bar, viewport, bar.thumb)
  let delta = (vertical ? event.deltaY : event.deltaX) * ratio
  if (vertical) viewport.scrollTop = current.start + delta
  else viewport.scrollLeft = current.start + delta
  markScrolling(area)
}

// The scrollbar sits beside the viewport, so a wheel over it scrolls the
// viewport here. At an edge the event goes on, and the page scrolls.
function wheel(area: Area, bar: Bar, event: WheelEvent) {
  let { viewport } = area
  if (!viewport || event.ctrlKey) return
  let vertical = bar.orientation === 'vertical'
  let delta = vertical ? event.deltaY : event.deltaX || event.deltaY
  if (delta === 0) return

  let max = vertical ? viewport.scrollHeight - viewport.clientHeight : viewport.scrollWidth - viewport.clientWidth
  let mirrored = !vertical && rtl(area)
  let min = mirrored ? -max : 0
  let top = mirrored ? 0 : max
  let value = vertical ? viewport.scrollTop : viewport.scrollLeft
  if ((value <= min && delta < 0) || (value >= top && delta > 0)) return

  event.preventDefault()
  let next = clamp(value + delta, min, top)
  if (vertical) viewport.scrollTop = next
  else viewport.scrollLeft = next
}

// Alone, the root scrolls itself with thin system scrollbars. With a viewport
// inside, the viewport scrolls and the root only places the scrollbars.
const rootRule = css({
  position: 'relative',
  overflow: 'auto',
  scrollbarWidth: 'thin',
  scrollbarColor: 'var(--border) transparent',
  ...moreContrast({ scrollbarColor: 'var(--input) transparent' }),
  '@media (forced-colors: active)': { scrollbarColor: 'auto' },
  '&:has(> [data-slot="scroll-area-viewport"])': {
    overflow: 'visible',
    scrollbarWidth: 'auto',
    scrollbarColor: 'auto',
  },
})

// Hide the native scrollbars only while the thin ones cover every axis that
// overflows, and never in forced colors.
const viewportRule = css(
  mergeStyles(
    {
      width: '100%',
      height: '100%',
      overflow: 'auto',
      borderRadius: 'inherit',
      '@media not (forced-colors: active)': {
        ':where([data-scrollbars="custom"]) > &': { scrollbarWidth: 'none' },
        ':where([data-scrollbars="custom"]) > &::-webkit-scrollbar': { display: 'none' },
      },
    },
    transition('outline-color'),
  ),
)

// fit-content lets the content grow wider than the viewport, so the browser
// reports a new size when it overflows sideways.
const contentRule = css({ minWidth: 'fit-content' })

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const scrollbarRule = css(
  mergeStyles(
    {
      position: 'absolute',
      display: 'none',
      // A thumb sized for a wider area keeps its length until the area measures
      // again in the next frame. Clipping keeps it from widening the page meanwhile.
      overflow: 'clip',
      padding: '1px',
      touchAction: 'none',
      userSelect: 'none',
      WebkitUserSelect: 'none',
      borderColor: 'transparent',
      borderStyle: 'solid',
      borderWidth: 0,
      '&[data-orientation="vertical"]': {
        top: 0,
        bottom: 'var(--scroll-area-corner-height, 0px)',
        insetInlineEnd: 0,
        width: space(2.5),
        borderInlineStartWidth: '1px',
      },
      '&[data-orientation="horizontal"]': {
        bottom: 0,
        insetInlineStart: 0,
        insetInlineEnd: 'var(--scroll-area-corner-width, 0px)',
        height: space(2.5),
        flexDirection: 'column',
        borderBlockStartWidth: '1px',
      },
      ':where([data-scrollbars="custom"][data-has-overflow-y]) > &[data-orientation="vertical"]': { display: 'flex' },
      ':where([data-scrollbars="custom"][data-has-overflow-x]) > &[data-orientation="horizontal"]': { display: 'flex' },
      '@media (forced-colors: active)': {
        ':where([data-scrollbars]) > &[data-orientation]': { display: 'none' },
      },
    },
    transition('background-color'),
  ),
)

// The thumb reads its axis from its scrollbar's data-orientation.
const thumbRule = css(
  mergeStyles(
    {
      position: 'relative',
      // Fills the track's thickness; its length comes from the variable below.
      flex: '1 1 0',
      borderRadius: '9999px',
      backgroundColor: 'var(--border)',
      ...moreContrast({ backgroundColor: 'var(--input)' }),
      ':where([data-orientation="vertical"]) > &': {
        height: 'var(--scroll-area-thumb-height, 0px)',
        transform: 'translateY(var(--scroll-area-thumb-offset, 0px))',
      },
      ':where([data-orientation="horizontal"]) > &': {
        width: 'var(--scroll-area-thumb-width, 0px)',
        transform: 'translateX(var(--scroll-area-thumb-offset, 0px))',
      },
      ':where([data-dragging]) > &, :where(:hover) > &': { backgroundColor: 'var(--muted-foreground)' },
    },
    transition('background-color'),
  ),
)

const cornerRule = css({
  position: 'absolute',
  bottom: 0,
  insetInlineEnd: 0,
  display: 'none',
  width: 'var(--scroll-area-corner-width, 0px)',
  height: 'var(--scroll-area-corner-height, 0px)',
  ':where([data-scrollbars="custom"][data-has-overflow-x][data-has-overflow-y]) > &': { display: 'block' },
  '@media (forced-colors: active)': { ':where([data-scrollbars]) > &': { display: 'none' } },
})

/**
 * The root: data-slot="scroll-area" and `position: relative`, and inside a
 * Context the state attributes once the browser runs it. Alone, it scrolls
 * itself with thin system scrollbars.
 */
export const scrollAreaMixin: () => MixinDescriptor<HTMLElement, []> = createMixin<HTMLElement, []>((handle) => () => {
  let area = handle.context.get(ScrollAreaContext) as Area | undefined
  return (
    <handle.element
      data-slot="scroll-area"
      mix={[
        rootRule,
        area ? registerPart(area.registry, { role: 'root' }) : undefined,
        on<HTMLElement, 'pointerenter'>('pointerenter', (event) => {
          if (area?.root === event.currentTarget && event.pointerType !== 'touch') setHovering(area, true)
        }),
        on<HTMLElement, 'pointerleave'>('pointerleave', (event) => {
          if (area?.root === event.currentTarget) setHovering(area, false)
        }),
      ]}
    />
  )
})

/**
 * The viewport: a native scroll container that fills the root. It's in the
 * tab order while it scrolls, and a region when you name it.
 */
export const scrollAreaViewportMixin: () => MixinDescriptor<HTMLElement, []> = createMixin<HTMLElement, []>(
  (handle) => (props) => {
    let area = useArea(handle, 'scrollArea.viewport()')
    let named = props['aria-label'] !== undefined || props['aria-labelledby'] !== undefined
    return (
      <handle.element
        data-slot="scroll-area-viewport"
        tabIndex={props.tabIndex ?? 0}
        role={props.role ?? (named ? 'region' : undefined)}
        mix={[
          viewportRule,
          registerPart(area.registry, { role: 'viewport' }),
          on<HTMLElement, 'scroll'>('scroll', (event) => {
            if (area.viewport !== event.currentTarget) return
            sync(area)
            markScrolling(area)
          }),
        ]}
      />
    )
  },
)

/** The content inside the viewport, which may grow wider than it, and which the area measures again when its size changes. */
export const scrollAreaContentMixin: () => MixinDescriptor<HTMLElement, []> = createMixin<HTMLElement, []>(
  (handle) => () => {
    let area = useArea(handle, 'scrollArea.content()')
    return (
      <handle.element
        data-slot="scroll-area-content"
        mix={[contentRule, registerPart(area.registry, { role: 'content' })]}
      />
    )
  },
)

function barOf(area: Area, element: EventTarget | null) {
  for (let bar of area.bars.values()) if (bar.element === element) return bar
  return undefined
}

/**
 * A thin scrollbar of `orientation` beside the viewport, as the root's child.
 * Assistive technology scrolls the viewport itself, so it's hidden from it.
 * Drag its thumb, press its track to jump there, or turn the wheel over it.
 */
export const scrollAreaScrollbarMixin: (
  orientation?: ScrollAreaOrientation,
) => MixinDescriptor<HTMLElement, [orientation?: ScrollAreaOrientation]> = createMixin<
  HTMLElement,
  [orientation?: ScrollAreaOrientation]
>((handle) => (orientation = 'vertical') => {
  let area = useArea(handle, 'scrollArea.scrollbar()')
  return (
    <handle.element
      data-slot="scroll-area-scrollbar"
      data-orientation={orientation}
      aria-hidden="true"
      mix={[
        scrollbarRule,
        registerPart(area.registry, { role: 'scrollbar', orientation }),
        drag({ threshold: 0, canStart: (press) => !press.defaultPrevented }),
        on<HTMLElement, typeof dragStartType>(dragStartType, (event) => {
          let bar = barOf(area, event.currentTarget)
          if (bar) startDrag(area, bar, event)
        }),
        on<HTMLElement, typeof dragMoveType>(dragMoveType, (event) => {
          let bar = barOf(area, event.currentTarget)
          if (bar) moveDrag(area, bar, event)
        }),
        on<HTMLElement, typeof dragEndType>(dragEndType, () => endDrag(area)),
        on<HTMLElement, typeof dragCancelType>(dragCancelType, () => endDrag(area)),
        // Like native scrollbars, pressing one never moves focus.
        on<HTMLElement, 'mousedown'>('mousedown', (event) => event.preventDefault()),
        on<HTMLElement, 'wheel'>('wheel', (event) => {
          let bar = barOf(area, event.currentTarget)
          if (bar) wheel(area, bar, event)
        }),
      ]}
    />
  )
})

/** The thumb of a scrollbar, inside it. Its length and place follow the viewport's scroll. */
export const scrollAreaThumbMixin: () => MixinDescriptor<HTMLElement, []> = createMixin<HTMLElement, []>(
  (handle) => () => {
    let area = useArea(handle, 'scrollArea.thumb()')
    return (
      <handle.element data-slot="scroll-area-thumb" mix={[thumbRule, registerPart(area.registry, { role: 'thumb' })]} />
    )
  },
)

/** The corner where a vertical and a horizontal scrollbar meet, as the root's child. It shows only while both do. */
export const scrollAreaCornerMixin: () => MixinDescriptor<HTMLElement, []> = createMixin<HTMLElement, []>(
  (handle) => () => <handle.element data-slot="scroll-area-corner" aria-hidden="true" mix={cornerRule} />,
)
