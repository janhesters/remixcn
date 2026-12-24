// RemixCN Chart mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css } from 'remix/component'
import type { Handle, MixInput, RemixElement, RemixNode } from 'remix/component'

import { computePosition } from '#remixcn/lib/anchor-position.ts'
import { popupTransition } from '#remixcn/lib/styles.ts'

// The parts of Chart that go on the elements you render: chart.Context, which
// holds the config, and the chart.container() and chart.tooltip() mixins.
// registry/ui/chart.tsx passes them on beside the charts, which read the
// config, its checks and the tooltip's options from here.

export type ChartTheme = { light: string; dark: string }

/** An icon for a config entry: a component that renders an SVG, such as one drawn with Icon. */
export type ChartIcon = (handle: Handle<any>) => () => RemixNode

export type ChartConfigItem = {
  /** The name people read for the series or category, in the tooltip, the legend and the text alternatives. */
  label?: string
  /** Shows in place of the color swatch in the tooltip and legend. */
  icon?: ChartIcon
} & ({ color?: string; theme?: never } | { color?: never; theme: ChartTheme })

/**
 * The labels, icons and colors of a chart's series and categories, by key.
 * Each color becomes the CSS variable `--color-<key>` on the container. A
 * theme color has a light and a dark value, which `light-dark()` picks by the
 * color scheme, so `data-theme` on any ancestor switches it.
 */
export type ChartConfig = Record<string, ChartConfigItem>

/** Thrown while rendering a chart whose data or config it can't draw, with what to fix. */
export class ChartError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ChartError'
  }
}

/** A value as an error message names it. */
export function describeValue(value: unknown) {
  if (typeof value === 'number') return String(value)
  if (typeof value === 'string') return JSON.stringify(value.length > 40 ? `${value.slice(0, 40)}…` : value)
  if (value === null || value === undefined) return String(value)
  return Array.isArray(value) ? 'an array' : `a ${typeof value}`
}

const keyPattern = /^[\w-]+$/

/** Whether a key may name a series or config entry: letters, digits, `-` and `_`, as a CSS variable name allows. */
export function isChartKey(key: string): boolean {
  return keyPattern.test(key)
}

/** Returns a key a chart may write into CSS, or throws a ChartError that names what holds it. */
export function checkChartKey(key: unknown, what: string): string {
  if (typeof key !== 'string' || !isChartKey(key)) {
    throw new ChartError(`${what} ${describeValue(key)} may hold only letters, digits, "-" and "_".`)
  }
  return key
}

const colorFunctions = new Set([
  'rgb',
  'rgba',
  'hsl',
  'hsla',
  'hwb',
  'lab',
  'lch',
  'oklab',
  'oklch',
  'color',
  'color-mix',
  'light-dark',
  'var',
  'calc',
])

/**
 * Whether a value is a CSS color the chart may write into a style or an SVG
 * attribute: a hex color, a named color, or a color function, `var()`,
 * `color-mix()` or `light-dark()`. Quotes, semicolons, braces, colons and any
 * other function, such as `url()`, are refused, so a value can't end its
 * declaration or load anything.
 */
export function isChartColor(value: string): boolean {
  let color = value.trim()
  if (color === '' || !/^[\w\s#%(),./+*-]+$/.test(color)) return false
  let depth = 0
  for (let [token, name] of color.matchAll(/([\w-]*)\(|\)/g)) {
    if (token === ')') {
      depth--
      if (depth < 0) return false
    } else if (name !== undefined && colorFunctions.has(name.toLowerCase())) depth++
    else return false
  }
  return depth === 0
}

/** Returns a color a chart may write into CSS or SVG, or throws a ChartError that names what holds it. */
export function checkChartColor(value: unknown, what: string): string {
  if (typeof value !== 'string' || !isChartColor(value)) {
    throw new ChartError(
      `${what} must be a CSS color, such as #2563eb, oklch(0.6 0.2 250) or var(--chart-1), not ${describeValue(value)}.`,
    )
  }
  return value.trim()
}

/**
 * The CSS variables of a config's colors, `--color-<key>`, for a `style`
 * prop. chart.container() sets them; use it for an element of your own. It takes the
 * place of shadcn's ChartStyle, which wrote a style element, and checks every
 * key and color first.
 */
export function chartStyle(config: ChartConfig): Record<string, string> {
  let style: Record<string, string> = {}
  for (let [key, item] of Object.entries(config)) {
    checkChartKey(key, 'The chart config key')
    if (item.theme) {
      let light = checkChartColor(item.theme.light, `The light color of "${key}"`)
      let dark = checkChartColor(item.theme.dark, `The dark color of "${key}"`)
      style[`--color-${key}`] = `light-dark(${light}, ${dark})`
    } else if (item.color !== undefined) {
      style[`--color-${key}`] = checkChartColor(item.color, `The color of "${key}"`)
    }
  }
  return style
}

// ---------------------------------------------------------------------------
// Context and container.

export interface ChartContextProps {
  config: ChartConfig
  /** The size the chart draws at on the server and until it measures its box (defaults to 320 by 200). */
  initialDimension?: { width: number; height: number }
  /** The locale of the default number format, in the tooltip, the axes and the text alternatives (defaults to `en-US`). */
  locale?: string
  children?: RemixNode
}

/** What a Context shares with the chart and the elements inside it. */
export interface ChartContextState {
  config: ChartConfig
  /** The CSS variables of the config's colors, checked before anything renders. */
  style: Record<string, string>
  /** The Context's id, which names the chart for its styles when its element has no id. */
  id: string
  initialDimension: { width: number; height: number }
  format: (value: number) => string
  /** Joins the values of a row in the locale's way, such as "Desktop 305, Mobile 200". */
  list: (items: string[]) => string
}

/**
 * Holds a chart's config, its initial dimension and its locale, which the
 * element with `chart.container()`, the chart, its text alternatives, its
 * tooltip and its legend read. It renders no element of its own.
 */
function ChartContext(handle: Handle<ChartContextProps, ChartContextState>) {
  let state: ChartContextState = {
    config: {},
    style: {},
    id: handle.id,
    initialDimension: { width: 320, height: 200 },
    format: String,
    list: (items) => items.join(', '),
  }
  let formats = new Map<string, [Intl.NumberFormat, Intl.ListFormat]>()
  handle.context.set(state)

  return () => {
    let { config, initialDimension, locale = 'en-US', children } = handle.props
    let [numbers, lists] = formats.get(locale) ?? [
      new Intl.NumberFormat(locale),
      new Intl.ListFormat(locale, { type: 'unit', style: 'short' }),
    ]
    formats.set(locale, [numbers, lists])
    // Checked here, so a color that could inject CSS fails the render before anything is written.
    state.style = chartStyle(config)
    state.config = config
    state.initialDimension = initialDimension ?? { width: 320, height: 200 }
    state.format = (value) => numbers.format(Object.is(value, -0) ? 0 : value)
    state.list = (items) => lists.format(items)
    return children
  }
}

/** Reads the nearest chart.Context, or undefined outside one. */
export function readChartContext(handle: { context: { get(component: any): unknown } }): ChartContextState | undefined {
  return handle.context.get(ChartContext) as ChartContextState | undefined
}

// A block, not shadcn's flex box: its aspect ratio then grows to fit a plot
// and legend taller than the ratio, which a flex box doesn't.
const containerRule = css({
  aspectRatio: '16 / 9',
  minWidth: 0,
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
})

function withStyle(own: Record<string, string>, style: unknown) {
  if (typeof style === 'string') {
    let declarations = Object.entries(own).map(([name, value]) => `${name}: ${value};`)
    return [...declarations, style].join(' ')
  }
  return { ...own, ...(typeof style === 'object' && style !== null ? style : {}) }
}

const containerMixin = createMixin<HTMLElement>((handle) => (props) => {
  let state = readChartContext(handle)
  if (!state) throw new ChartError('chart.container() must sit inside chart.Context.')
  return <handle.element data-chart={`chart-${props.id ?? state.id}`} style={withStyle(state.style, props.style)} />
})

/**
 * Makes the element you render, such as a `<div>`, hold a chart: the CSS
 * variables of the config's colors, `--color-<key>`, beside your own `style`,
 * and a box that keeps a 16 by 9 aspect ratio unless your styles give it
 * another size. Give it a height, a minimum height or an aspect ratio, as
 * shadcn asks, so the chart has room to measure, with a `css()` after
 * `chart.container()` in its `mix`. It sits inside `chart.Context`, whose
 * config it reads.
 */
function container(): MixInput<HTMLElement> {
  // Rules rank in the order the page first renders them, so this one goes beside the mixin, not in its
  // result: there it would follow the styles after chart.container() in your mix, and beat their size.
  return [containerRule, containerMixin(), attrs({ 'data-slot': 'chart' })]
}

// ---------------------------------------------------------------------------
// Tooltip.

export interface ChartTooltipOptions {
  /** Whether to mark the row inspected with the pointer: a band behind bars, or a line (defaults to `true`). The keyboard always marks it. */
  cursor?: boolean
  /** A row to inspect from the start, until the pointer or keyboard inspects another. Keyboard focus starts at the first row. */
  defaultIndex?: number
}

/** What a chart shares with its tooltip: the row it inspects and where that row is, in the chart's own units. */
export interface ChartInspectionState {
  /** Whether the chart runs in the browser and measured its box. */
  running: boolean
  dir: 'ltr' | 'rtl'
  size: { width: number; height: number }
  /** The point the tooltip opens beside, or null while no row is inspected. */
  anchor: { x: number; y: number } | null
  tooltip: { active: boolean }
}

/**
 * Gives a chart's tooltip the row the chart inspects. The chart renders it
 * around the tooltip's element, with the one state it keeps and writes on
 * each render, so it renders no element of its own.
 */
export function ChartInspection(
  handle: Handle<{ state: ChartInspectionState; children?: RemixNode }, ChartInspectionState>,
) {
  handle.context.set(handle.props.state)
  return () => handle.props.children
}

const tooltipBoxRule = css({
  position: 'absolute',
  top: 0,
  left: 0,
  zIndex: 1,
  maxWidth: '100%',
  ...popupTransition('opacity', 'translate', 'visibility'),
  // Open, the pointer can rest on it; closed, it lets presses through.
  '&[data-closed]': { opacity: 0, visibility: 'hidden', pointerEvents: 'none' },
  '&[data-open]': { '@starting-style': { opacity: 0 } },
})

const tooltipMixin = createMixin<HTMLElement, [options?: ChartTooltipOptions]>((handle) => {
  let box: HTMLElement | null = null
  let placed = false

  handle.addEventListener('insert', ({ node }) => (box = node))
  handle.addEventListener('remove', () => (box = null))

  function place(frame: ChartInspectionState) {
    if (!box || !frame.anchor) return
    let surface = box.offsetParent
    if (!(surface instanceof HTMLElement)) return
    let scale = frame.size.width > 0 ? surface.clientWidth / frame.size.width : 1
    let [width, height] = [box.offsetWidth, box.offsetHeight]
    let position = computePosition(
      { x: frame.anchor.x * scale, y: frame.anchor.y * scale, width: 0, height: 0 },
      { width, height },
      { x: 0, y: 0, width: surface.clientWidth, height: surface.clientHeight },
      { side: 'inline-end', align: 'start', sideOffset: 10, alignOffset: 10, collisionPadding: 0, dir: frame.dir },
    )
    // Too wide for either side of the row, it still stays inside the chart, over the row.
    let x = Math.max(0, Math.min(position.x, surface.clientWidth - width))
    let y = Math.max(0, Math.min(position.y, surface.clientHeight - height))
    let translate = `${Math.round(x)}px ${Math.round(y)}px`
    if (placed) {
      box.style.setProperty('translate', translate)
      return
    }
    // It opens where it points, rather than gliding there from where it closed.
    box.style.setProperty('transition', 'none')
    box.style.setProperty('translate', translate)
    void box.offsetWidth
    box.style.removeProperty('transition')
    placed = true
  }

  return () => {
    let frame = handle.context.get(ChartInspection)
    if (!frame) throw new ChartError('chart.tooltip() must sit among the parts of a chart, such as a BarChart.')
    let open = frame.running && frame.tooltip.active
    if (open) handle.queueTask(() => place(frame))
    else placed = false
    return <handle.element aria-hidden="true" data-open={open ? '' : undefined} data-closed={open ? undefined : ''} />
  }
})

/**
 * Makes the element you render, such as a `<div>`, the chart's tooltip. Put
 * it among the chart's parts, with what it shows as its children, usually
 * `<ChartTooltipContent />`: the chart draws it over its SVG, next to the row
 * the pointer or keyboard inspects, and hides it from assistive technology,
 * since the chart's status says the same. Your own content reads the row
 * with `getChartTooltip(handle)`.
 */
function tooltip(options?: ChartTooltipOptions): MixInput<HTMLElement> {
  return [tooltipBoxRule, tooltipMixin(options), attrs({ 'data-slot': 'chart-tooltip' })]
}

const tooltipType = tooltipMixin().type

/** The options of the chart.tooltip() mixin on a part, when the part is an element that carries it. */
export function chartTooltipOptions(part: RemixElement): ChartTooltipOptions | undefined {
  if (typeof part.type !== 'string') return undefined
  let found: ChartTooltipOptions | undefined
  let search = (mix: unknown): boolean => {
    if (Array.isArray(mix)) return mix.some(search)
    if (typeof mix !== 'object' || mix === null || (mix as { type?: unknown }).type !== tooltipType) return false
    found = ((mix as { args?: unknown[] }).args?.[0] as ChartTooltipOptions | undefined) ?? {}
    return true
  }
  return search((part.props as { mix?: unknown }).mix) ? found : undefined
}

/**
 * Chart's Context and the mixins for the elements you render around a chart,
 * such as
 * `<chart.Context config={config}><div mix={chart.container()}><BarChart data={rows}>…</BarChart></div></chart.Context>`.
 * The chart roots and their parts stay components, since they draw their
 * SVG from your data.
 */
export const chart = {
  Context: ChartContext,
  container,
  tooltip,
}
