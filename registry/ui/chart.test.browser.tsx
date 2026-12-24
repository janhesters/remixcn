import { css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'
import { render } from 'remix/component/test'
import { renderToString } from 'remix/component/server'
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { mountMixins } from '../../test/mixin-mount.tsx'

import {
  Bar,
  BarChart,
  CartesianGrid,
  ChartCenterLabel,
  ChartLegend,
  chart,
  ChartTooltipContent,
  getChartTooltip,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  Rectangle,
  Sector,
  XAxis,
  YAxis,
} from './chart.tsx'
import type { ChartConfig } from './chart.tsx'

const visits = [
  { month: 'January', desktop: 186, mobile: 80 },
  { month: 'February', desktop: 305, mobile: 200 },
  { month: 'March', desktop: 237, mobile: 120 },
  { month: 'April', desktop: 73, mobile: 190 },
]

const config = {
  month: { label: 'Month' },
  desktop: { label: 'Desktop', color: 'rgb(10, 20, 30)' },
  mobile: { label: 'Mobile', theme: { light: 'rgb(200, 0, 0)', dark: 'rgb(0, 0, 200)' } },
} satisfies ChartConfig

// Browser tests run without theme.css, so the box sets the tokens the chart reads.
const boxStyles = (width: number) =>
  css({
    width: `${width}px`,
    '--chart-1': 'rgb(1, 1, 1)',
    '--chart-2': 'rgb(2, 2, 2)',
    '--muted': 'rgb(240, 240, 240)',
    '--foreground': 'rgb(0, 0, 0)',
    '--background': 'rgb(255, 255, 255)',
    fontSize: '16px',
  })

function Box(handle: Handle<{ width?: number; children?: RemixNode }>) {
  return () => <div mix={boxStyles(handle.props.width ?? 400)}>{handle.props.children}</div>
}

function mount(t: TestContext, node: RemixNode, width = 400) {
  let result = render(<Box width={width}>{node}</Box>)
  t.after(result.cleanup)
  return result
}

/** Waits for the chart's first browser render, its measurement, and the frame after. */
async function settle() {
  for (let index = 0; index < 3; index++) {
    await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)))
  }
}

function surfaceOf(container: HTMLElement, index = 0) {
  let surface = container.querySelectorAll<HTMLElement>('[data-slot="chart-surface"]')[index]
  assert.ok(surface, 'no chart surface')
  return surface
}

/** Moves a pointer to a fraction of the surface's width and height. */
function pointAt(surface: HTMLElement, x: number, y: number, type = 'pointermove', pointerType = 'mouse') {
  let rect = surface.getBoundingClientRect()
  surface.dispatchEvent(
    new PointerEvent(type, {
      bubbles: type !== 'pointerleave',
      cancelable: true,
      pointerId: pointerType === 'touch' ? 2 : 1,
      isPrimary: true,
      pointerType,
      clientX: rect.left + rect.width * x,
      clientY: rect.top + rect.height * y,
    }),
  )
}

/** Moves a pointer to a point of the page, as the events of a real move land on the element under it. */
function moveTo(target: Element, x: number, y: number, pointerType = 'mouse') {
  target.dispatchEvent(
    new PointerEvent('pointermove', {
      bubbles: true,
      cancelable: true,
      pointerId: pointerType === 'touch' ? 2 : 1,
      isPrimary: true,
      pointerType,
      clientX: x,
      clientY: y,
    }),
  )
}

/** Moves a pointer in steps along a straight line, as a person's hand does. */
async function glide(
  surface: HTMLElement,
  from: { x: number; y: number },
  to: { x: number; y: number },
  pointerType = 'mouse',
) {
  for (let step = 1; step <= 10; step++) {
    let x = from.x + ((to.x - from.x) * step) / 10
    let y = from.y + ((to.y - from.y) * step) / 10
    let target = document.elementFromPoint(x, y)
    moveTo(target && surface.contains(target) ? target : surface, x, y, pointerType)
    await settle()
  }
}

function center(element: Element) {
  let rect = element.getBoundingClientRect()
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
}

function press(surface: HTMLElement, key: string, init: KeyboardEventInit = {}) {
  let event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...init })
  surface.dispatchEvent(event)
  return event
}

function tooltipText(container: HTMLElement, index = 0) {
  let tooltip = container.querySelectorAll<HTMLElement>('[data-slot="chart-tooltip"]')[index]
  return tooltip?.hasAttribute('data-open') ? tooltip.textContent : null
}

function statusText(container: HTMLElement) {
  return container.querySelector('[data-slot="chart-status"]')?.textContent ?? ''
}

function barRects(container: HTMLElement, key: string) {
  return [...container.querySelectorAll<SVGPathElement>(`[data-key="${key}"] path`)].map((path) => path.getBBox())
}

const barChart = (
  <chart.Context config={config}>
    <div mix={chart.container()}>
      <BarChart data={visits}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickFormatter={(value) => String(value).slice(0, 3)} />
        <div mix={chart.tooltip()}>
          <ChartTooltipContent indicator="dashed" />
        </div>
        <Bar dataKey="desktop" radius={4} />
        <Bar dataKey="mobile" radius={4} />
      </BarChart>
    </div>
  </chart.Context>
)

/** Your own tooltip content, which reads the row from the chart. */
function RowName(handle: Handle) {
  return () => {
    let { active, label } = getChartTooltip(handle)
    return active ? <strong data-row-name="">{String(label)}</strong> : null
  }
}

const inBarChart = (element: RemixNode, chartConfig: ChartConfig = config) => (
  <Box>
    <chart.Context config={chartConfig}>
      <div mix={chart.container()}>
        <BarChart data={visits}>
          <XAxis dataKey="month" />
          {element}
          <Bar dataKey="desktop" />
        </BarChart>
      </div>
    </chart.Context>
  </Box>
)

describe('chart.container() on a plain element', () => {
  let ownRule = css({ outlineWidth: '3px' })

  it('hydrates the server’s colors, slot and name on the caller’s element, with its own id, style and mixins', async (t) => {
    let mounted = await mountMixins(
      t,
      <section id="sales" style={{ maxHeight: '250px' }} mix={[chart.container(), ownRule]}>
        <span>Sales</span>
      </section>,
      { within: (element) => <chart.Context config={config}>{element}</chart.Context>, server: true },
    )
    let { element } = mounted
    assert.equal(element.tagName, 'SECTION')
    assert.equal(element.dataset.slot, 'chart')
    assert.equal(element.dataset.chart, 'chart-sales')
    assert.equal(element.id, 'sales')
    assert.equal(element.style.getPropertyValue('--color-desktop'), 'rgb(10, 20, 30)')
    assert.equal(element.style.maxHeight, '250px')
    assert.equal(getComputedStyle(element).aspectRatio, '16 / 9')
    assert.equal(getComputedStyle(element).outlineWidth, '3px')
    assert.equal(element.textContent, 'Sales')
  })

  it('takes a new config from its Context, and keeps a slot the caller gave', async (t) => {
    let mounted = await mountMixins(t, <div data-slot="sales-chart" mix={chart.container()} />, {
      within: (element) => <chart.Context config={config}>{element}</chart.Context>,
    })
    assert.equal(mounted.element.dataset.slot, 'sales-chart')
    await mounted.update({
      within: (element) => <chart.Context config={{ desktop: { color: 'rgb(1, 2, 3)' } }}>{element}</chart.Context>,
    })
    assert.equal(mounted.element.style.getPropertyValue('--color-desktop'), 'rgb(1, 2, 3)')
    assert.equal(mounted.element.style.getPropertyValue('--color-mobile'), '')
  })
})

describe('chart.tooltip() on a plain element', () => {
  it('opens over the chart with the caller’s own content, attributes and options, and closes as the pointer leaves', async (t) => {
    let mounted = await mountMixins(
      t,
      <aside id="sales-tooltip" class="sales" mix={chart.tooltip({ cursor: false })}>
        <RowName />
      </aside>,
      { within: (element) => inBarChart(element), server: true },
    )
    let { element, container } = mounted
    await settle()
    assert.equal(element.tagName, 'ASIDE')
    assert.equal(element.dataset.slot, 'chart-tooltip')
    assert.equal(element.getAttribute('aria-hidden'), 'true')
    assert.ok(element.hasAttribute('data-closed'))
    assert.equal(element.parentElement, surfaceOf(container))
    assert.equal(element.closest('svg'), null)

    pointAt(surfaceOf(container), 0.6, 0.5)
    await settle()
    assert.ok(element.hasAttribute('data-open'))
    assert.equal(element.id, 'sales-tooltip')
    assert.equal(element.className.split(' ').includes('sales'), true)
    assert.equal(element.textContent, 'March')
    assert.notEqual(element.style.translate, '')
    // cursor: false leaves the pointer's row unmarked.
    assert.equal(container.querySelector('[data-slot="chart-cursor"]'), null)

    pointAt(surfaceOf(container), 0.6, 0.5, 'pointerleave')
    await settle()
    assert.ok(element.hasAttribute('data-closed'))
    assert.equal(element.textContent, '')
  })

  it('reads new options without a new setup, and leaves the chart working once it is gone', async (t) => {
    let mounted = await mountMixins(
      t,
      <div mix={chart.tooltip({ cursor: false })}>
        <ChartTooltipContent />
      </div>,
      { within: (element) => inBarChart(element) },
    )
    let { container } = mounted
    await settle()
    let host = mounted.element
    pointAt(surfaceOf(container), 0.1, 0.5)
    await settle()
    assert.equal(tooltipText(container), 'JanuaryDesktop186')
    assert.equal(container.querySelector('[data-slot="chart-cursor"]'), null)

    await mounted.update({ element: <div mix={chart.tooltip()}>{<ChartTooltipContent />}</div> })
    await settle()
    assert.equal(mounted.element, host)
    assert.ok(container.querySelector('[data-slot="chart-cursor"]'))

    await mounted.unmount()
    await settle()
    assert.equal(container.querySelector('[data-slot="chart-tooltip"]'), null)
    pointAt(surfaceOf(container), 0.9, 0.5)
    await settle()
    surfaceOf(container).focus()
    press(surfaceOf(container), 'End')
    await settle()
    assert.match(statusText(container), /April/)
  })
})

describe('Chart in the browser', () => {
  it('measures its box and draws at that size, then again when the box resizes', async (t) => {
    let { container } = mount(t, barChart, 400)
    await settle()
    let svg = container.querySelector('svg')!
    assert.equal(svg.getAttribute('viewBox'), '0 0 400 225')
    let wide = barRects(container, 'desktop')
    assert.equal(wide.length, 4)

    container.querySelector<HTMLElement>('div')!.style.width = '200px'
    await settle()
    assert.equal(svg.getAttribute('viewBox'), '0 0 200 113')
    assert.equal(container.querySelector('svg'), svg, 'drawn again in place')
    let narrow = barRects(container, 'desktop')
    assert.ok(narrow[0].width < wide[0].width / 1.5, 'narrower bars')
    for (let path of container.querySelectorAll('path')) assert.ok(!/NaN|Infinity/.test(path.getAttribute('d') ?? ''))
  })

  it('keeps its last drawing while hidden, without a size of zero', async (t) => {
    let { container } = mount(t, barChart)
    await settle()
    let outer = container.querySelector<HTMLElement>('div')!
    outer.style.display = 'none'
    await settle()
    assert.equal(container.querySelector('svg')!.getAttribute('viewBox'), '0 0 400 225')
    outer.style.display = ''
    await settle()
    assert.equal(barRects(container, 'desktop').length, 4)
  })

  it('shows the row under the pointer, follows it, and closes as it leaves', async (t) => {
    let { container } = mount(t, barChart)
    await settle()
    let surface = surfaceOf(container)
    assert.equal(tooltipText(container), null)

    pointAt(surface, 0.4, 0.5)
    await settle()
    assert.equal(tooltipText(container), 'FebruaryDesktop305Mobile200')
    let cursor = container.querySelector('[data-slot="chart-cursor"]')
    assert.ok(cursor, 'a band behind the row')

    pointAt(surface, 0.9, 0.5)
    await settle()
    assert.equal(tooltipText(container), 'AprilDesktop73Mobile190')
    assert.equal(statusText(container), '', 'the pointer stays quiet')

    pointAt(surface, 0.9, 0.5, 'pointerleave')
    await settle()
    assert.equal(tooltipText(container), null)
    assert.equal(container.querySelector('[data-slot="chart-cursor"]'), null)
  })

  it('keeps a finger’s row after it lifts, until a press elsewhere or focus moves away', async (t) => {
    let { container } = mount(t, barChart)
    await settle()
    let surface = surfaceOf(container)
    let tap = (x: number) => {
      pointAt(surface, x, 0.5, 'pointerdown', 'touch')
      pointAt(surface, x, 0.5, 'pointerleave', 'touch')
    }
    tap(0.1)
    await settle()
    assert.match(tooltipText(container) ?? '', /^January/)
    surface.dispatchEvent(new FocusEvent('blur'))
    await settle()
    assert.equal(tooltipText(container), null)

    tap(0.9)
    await settle()
    assert.match(tooltipText(container) ?? '', /^April/)
    tap(0.9)
    await settle()
    assert.match(tooltipText(container) ?? '', /^April/, 'a press on the row keeps it')
    // A tap elsewhere: the whole press, as the layer counts it.
    for (let type of ['pointerdown', 'pointerup']) {
      document.body.dispatchEvent(
        new PointerEvent(type, { bubbles: true, pointerType: 'touch', clientX: 1, clientY: 1 }),
      )
    }
    document.body.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1, clientX: 1, clientY: 1 }))
    await settle()
    assert.equal(tooltipText(container), null)
  })

  it('lets Escape close the pointer’s tooltip while focus is elsewhere, until the pointer moves to another row', async (t) => {
    let { container } = mount(t, barChart)
    await settle()
    let surface = surfaceOf(container)
    assert.equal(document.activeElement, document.body)

    pointAt(surface, 0.4, 0.5)
    await settle()
    assert.match(tooltipText(container) ?? '', /^February/)
    let escape = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
    document.body.dispatchEvent(escape)
    await settle()
    assert.ok(escape.defaultPrevented, 'the tooltip took the Escape')
    assert.equal(tooltipText(container), null)
    assert.equal(document.activeElement, document.body, 'focus stays')

    pointAt(surface, 0.42, 0.6)
    await settle()
    assert.equal(tooltipText(container), null, 'a move within February keeps it closed')
    pointAt(surface, 0.6, 0.5)
    await settle()
    assert.match(tooltipText(container) ?? '', /^March/, 'another row opens again')

    pointAt(surface, 0.6, 0.5, 'pointerleave')
    await settle()
    let later = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
    document.body.dispatchEvent(later)
    assert.ok(!later.defaultPrevented, 'with nothing shown, Escape is the page’s')
  })

  it('changes the row once the pointer passes the tooltip along the line of its edge', async (t) => {
    let { container } = mount(t, barChart, 600)
    await settle()
    let surface = surfaceOf(container)
    let bounds = surface.getBoundingClientRect()
    pointAt(surface, 0.375, 0.6)
    await settle()
    assert.match(tooltipText(container) ?? '', /^February/)
    let edge = container.querySelector('[data-slot="chart-tooltip"]')!.getBoundingClientRect()
    let february = bounds.left + bounds.width * 0.375
    assert.ok(edge.left > february, 'the tooltip starts right of the pointer')

    // Still on February, level with the tooltip's top edge, then straight across to April, past the tooltip.
    for (let y of [edge.top, edge.bottom]) {
      moveTo(surface, february, y)
      await settle()
      assert.match(tooltipText(container) ?? '', /^February/)
      let april = bounds.left + bounds.width * 0.875
      assert.ok(april > edge.right, 'April lies past the tooltip')
      moveTo(surface, april, y)
      await settle()
      assert.match(tooltipText(container) ?? '', /^April/, `level with y ${y}`)
      pointAt(surface, 0.375, 0.6)
      await settle()
      edge = container.querySelector('[data-slot="chart-tooltip"]')!.getBoundingClientRect()
    }
  })

  it('keeps the row while the pointer moves onto its tooltip, and changes it once the pointer leaves that way', async (t) => {
    let { container } = mount(t, barChart, 600)
    await settle()
    let surface = surfaceOf(container)
    let bounds = surface.getBoundingClientRect()
    pointAt(surface, 0.375, 0.8)
    await settle()
    assert.match(tooltipText(container) ?? '', /^February/)
    let tooltip = container.querySelector<HTMLElement>('[data-slot="chart-tooltip"]')!
    let start = { x: bounds.left + bounds.width * 0.375, y: bounds.top + bounds.height * 0.8 }

    await glide(surface, start, center(tooltip))
    assert.match(tooltipText(container) ?? '', /^February/, 'over the tooltip')
    assert.equal(getComputedStyle(tooltip).pointerEvents, 'auto')

    // Down from the tooltip, below it, into April's band.
    let below = { x: bounds.left + bounds.width * 0.875, y: bounds.top + bounds.height * 0.85 }
    await glide(surface, center(tooltip), below)
    assert.match(tooltipText(container) ?? '', /^April/)
  })

  it('reads the row under a finger that slides toward the tooltip, where a mouse keeps its row', async (t) => {
    for (let pointerType of ['mouse', 'touch']) {
      let { container } = mount(t, barChart, 240)
      await settle()
      let surface = surfaceOf(container)
      let bounds = surface.getBoundingClientRect()
      let start = { x: bounds.left + bounds.width * 0.375, y: bounds.top + bounds.height * 0.5 }
      moveTo(surface, start.x, start.y, pointerType)
      await settle()
      assert.match(tooltipText(container) ?? '', /^February/)
      let tooltip = center(container.querySelector('[data-slot="chart-tooltip"]')!)
      let under = visits[Math.floor(((tooltip.x - bounds.left) / bounds.width) * visits.length)]!.month
      assert.notEqual(under, 'February', 'the tooltip opens over another row')

      await glide(surface, start, tooltip, pointerType)
      assert.match(
        tooltipText(container) ?? '',
        new RegExp(`^${pointerType === 'mouse' ? 'February' : under}`),
        pointerType,
      )
    }
  })

  it('keeps a slice while the pointer crosses the donut’s hole to its tooltip', async (t) => {
    let { container } = mount(
      t,
      <chart.Context config={{}}>
        <div mix={chart.container()}>
          <PieChart>
            <div mix={chart.tooltip()}>
              <ChartTooltipContent />
            </div>
            <Pie
              data={[
                { name: 'a', value: 1 },
                { name: 'b', value: 1 },
                { name: 'c', value: 2 },
              ]}
              dataKey="value"
              innerRadius="60%"
            />
          </PieChart>
        </div>
      </chart.Context>,
      500,
    )
    await settle()
    let surface = surfaceOf(container)
    let slice = container.querySelector('path[data-index="0"]')!
    let rect = slice.getBoundingClientRect()
    // Slice a runs from three o'clock to twelve: its outer edge at 45°.
    let { x: cx, y: cy } = center(surface)
    let radius = Math.hypot(rect.right - cx, rect.top - cy) * 0.6
    let start = { x: cx + radius * Math.cos(Math.PI / 4), y: cy - radius * Math.sin(Math.PI / 4) }
    moveTo(surface, start.x, start.y)
    await settle()
    assert.equal(tooltipText(container), 'a1')
    await glide(surface, start, center(container.querySelector('[data-slot="chart-tooltip"]')!))
    assert.equal(tooltipText(container), 'a1')
  })

  it('keeps the tooltip inside the chart next to the row', async (t) => {
    let { container } = mount(t, barChart)
    await settle()
    let surface = surfaceOf(container)
    for (let [x, y] of [
      [0.05, 0.75],
      [0.95, 0.75],
      [0.95, 0.05],
    ]) {
      pointAt(surface, x, y)
      await settle()
      let box = container.querySelector<HTMLElement>('[data-slot="chart-tooltip"]')!.getBoundingClientRect()
      let bounds = surface.getBoundingClientRect()
      assert.ok(box.width > 0)
      assert.ok(box.left >= bounds.left - 0.5 && box.right <= bounds.right + 0.5, `inside at ${x}`)
      assert.ok(box.top >= bounds.top - 0.5 && box.bottom <= bounds.bottom + 0.5, `inside at ${x}`)
    }
  })

  it('reads each row with the arrow keys, Home and End, and says it in the status', async (t) => {
    let { container } = mount(t, barChart)
    await settle()
    let surface = surfaceOf(container)
    assert.equal(surface.getAttribute('role'), 'application')
    assert.equal(surface.tabIndex, 0)
    let [summary, hint] = (surface.getAttribute('aria-describedby') ?? '')
      .split(' ')
      .map((id) => document.getElementById(id))
    assert.match(summary?.textContent ?? '', /^Bar chart of Desktop and Mobile/)
    assert.match(hint?.textContent ?? '', /arrow keys/)

    assert.ok(press(surface, 'ArrowRight').defaultPrevented)
    await settle()
    assert.equal(statusText(container), 'January: Desktop 186, Mobile 80')
    assert.equal(tooltipText(container), 'JanuaryDesktop186Mobile80')
    assert.ok(container.querySelector('[data-slot="chart-surface"][data-keyboard]'))
    assert.equal(container.querySelectorAll('path[data-active]').length, 2, 'both bars of the row are marked')

    press(surface, 'ArrowDown')
    await settle()
    assert.equal(statusText(container), 'February: Desktop 305, Mobile 200')
    press(surface, 'End')
    await settle()
    assert.equal(statusText(container), 'April: Desktop 73, Mobile 190')
    press(surface, 'ArrowRight')
    await settle()
    assert.match(statusText(container), /^April/, 'stays at the end')
    press(surface, 'Home')
    await settle()
    assert.match(statusText(container), /^January/)
    press(surface, 'ArrowLeft')
    await settle()
    assert.match(statusText(container), /^January/, 'stays at the start')

    assert.ok(!press(surface, 'ArrowRight', { ctrlKey: true }).defaultPrevented, 'leaves shortcuts alone')
    assert.ok(!press(surface, 'a').defaultPrevented)

    assert.ok(press(surface, 'Escape').defaultPrevented)
    await settle()
    assert.equal(tooltipText(container), null)
    assert.equal(statusText(container), '')
    assert.ok(!press(surface, 'Escape').defaultPrevented, 'a second Escape is the page’s')
  })

  it('marks the keyboard’s row even when the pointer’s cursor is off', async (t) => {
    let { container } = mount(
      t,
      <chart.Context config={config}>
        <div mix={chart.container()}>
          <LineChart data={visits}>
            <div mix={chart.tooltip({ cursor: false })}>
              <ChartTooltipContent />
            </div>
            <Line dataKey="desktop" dot={false} />
          </LineChart>
        </div>
      </chart.Context>,
    )
    await settle()
    let surface = surfaceOf(container)
    pointAt(surface, 0.5, 0.5)
    await settle()
    assert.equal(container.querySelector('[data-slot="chart-cursor"]'), null, 'no cursor for the pointer')
    assert.ok(container.querySelector('[data-slot="chart-active-dot"]'))
    press(surface, 'ArrowRight')
    await settle()
    assert.ok(container.querySelector('[data-slot="chart-cursor"]'), 'a line for the keyboard')
  })

  it('swaps the arrows along a reversed axis, so each moves to the row on its side', async (t) => {
    let { container } = mount(
      t,
      <chart.Context config={config}>
        <div mix={chart.container()}>
          <BarChart data={visits}>
            <XAxis dataKey="month" reversed />
            <Bar dataKey="desktop" />
          </BarChart>
        </div>
      </chart.Context>,
    )
    await settle()
    let surface = surfaceOf(container)
    press(surface, 'ArrowLeft')
    await settle()
    assert.match(statusText(container), /^January/, 'January sits on the right')
    press(surface, 'ArrowLeft')
    await settle()
    assert.match(statusText(container), /^February/)
  })

  it('takes new data in place, and forgets a row that no longer exists', async (t) => {
    function Changing(handle: Handle) {
      let rows = visits
      return () => (
        <div>
          <button
            type="button"
            mix={on('click', () => {
              rows = rows.length > 1 ? rows.slice(0, 1) : []
              void handle.update()
            })}
          >
            Change
          </button>
          <chart.Context config={config}>
            <div mix={chart.container()}>
              <BarChart data={rows} emptyLabel="Nothing yet">
                <XAxis dataKey="month" />
                <div mix={chart.tooltip()}>
                  <ChartTooltipContent />
                </div>
                <Bar dataKey="desktop" />
              </BarChart>
            </div>
          </chart.Context>
        </div>
      )
    }
    let { container, act } = mount(t, <Changing />)
    await settle()
    let surface = surfaceOf(container)
    let table = () => container.querySelectorAll('[data-slot="chart-table"] tbody tr').length
    assert.equal(table(), 4)
    press(surface, 'End')
    await settle()
    assert.match(statusText(container), /^April/)

    await act(() => container.querySelector('button')!.click())
    await settle()
    assert.equal(surfaceOf(container), surface, 'the same chart')
    assert.equal(barRects(container, 'desktop').length, 1)
    assert.equal(table(), 1)
    assert.equal(tooltipText(container), null, 'April is gone')
    assert.equal(statusText(container), '')

    await act(() => container.querySelector('button')!.click())
    await settle()
    assert.equal(container.querySelector('[data-slot="chart-empty"]')?.textContent, 'Nothing yet')
    assert.equal(surface.getAttribute('tabindex'), null, 'nothing to inspect')
    assert.equal(surface.getAttribute('role'), 'img')
    assert.equal(table(), 0)
  })

  it('switches theme colors with data-theme on an ancestor, without drawing again', async (t) => {
    let { container } = mount(
      t,
      <div data-theme-box style={{ colorScheme: 'light' }}>
        {barChart}
      </div>,
    )
    await settle()
    let mobile = container.querySelector<SVGPathElement>('[data-key="mobile"] path')!
    assert.equal(getComputedStyle(mobile).fill, 'rgb(200, 0, 0)')
    container.querySelector<HTMLElement>('[data-theme-box]')!.style.colorScheme = 'dark'
    assert.equal(getComputedStyle(mobile).fill, 'rgb(0, 0, 200)')
    assert.equal(getComputedStyle(container.querySelector('[data-key="desktop"] path')!).fill, 'rgb(10, 20, 30)')
  })

  it('hydrates the server’s HTML in place and keeps its descriptions paired', async (t) => {
    let container = document.createElement('div')
    container.innerHTML = (await renderToString(<Box>{barChart}</Box>)).replace(/<head>[\s\S]*?<\/head>/, '')
    document.body.append(container)
    let svg = container.querySelector('svg')!
    assert.equal(svg.getAttribute('viewBox'), '0 0 320 200')
    assert.equal(surfaceOf(container).getAttribute('role'), 'img')

    let { act, cleanup } = render(<Box>{barChart}</Box>, { container })
    t.after(cleanup)
    await act(() => settle())
    await settle()
    assert.equal(container.querySelector('svg'), svg, 'hydrated in place')
    assert.equal(svg.getAttribute('viewBox'), '0 0 400 225')
    let surface = surfaceOf(container)
    assert.equal(surface.getAttribute('role'), 'application')
    for (let id of (surface.getAttribute('aria-describedby') ?? '').split(' ')) {
      assert.ok(document.getElementById(id), `#${id} exists`)
    }
    assert.equal(container.querySelectorAll('[data-slot="chart-summary"]').length, 1)
  })

  it('keeps several charts apart: their ids, rows and tooltips', async (t) => {
    let { container } = mount(
      t,
      <>
        {barChart}
        {barChart}
      </>,
    )
    await settle()
    let ids = [...container.querySelectorAll('[data-slot="chart-summary"]')].map((node) => node.id)
    assert.equal(new Set(ids).size, 2)
    pointAt(surfaceOf(container, 1), 0.1, 0.5)
    await settle()
    assert.equal(tooltipText(container, 0), null)
    assert.match(tooltipText(container, 1) ?? '', /^January/)
  })

  it('shows a row from the start with defaultIndex', async (t) => {
    let { container } = mount(
      t,
      <chart.Context config={config}>
        <div mix={chart.container()}>
          <BarChart data={visits}>
            <XAxis dataKey="month" />
            <div mix={chart.tooltip({ defaultIndex: 2 })}>
              <ChartTooltipContent />
            </div>
            <Bar dataKey="desktop" />
          </BarChart>
        </div>
      </chart.Context>,
    )
    await settle()
    assert.equal(tooltipText(container), 'MarchDesktop237')
  })

  it('starts keyboard reading at the first row, not at the one defaultIndex opened, and then moves one row a press', async (t) => {
    let { container } = mount(
      t,
      <chart.Context config={config}>
        <div mix={chart.container()}>
          <BarChart data={visits}>
            <XAxis dataKey="month" />
            <div mix={chart.tooltip({ defaultIndex: 1 })}>
              <ChartTooltipContent />
            </div>
            <Bar dataKey="desktop" />
          </BarChart>
        </div>
      </chart.Context>,
    )
    await settle()
    let surface = surfaceOf(container)
    let read = [tooltipText(container)]
    surface.focus()
    await settle()
    read.push(tooltipText(container))
    for (let press = 0; press < 3; press++) {
      surface.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }))
      await settle()
      read.push(tooltipText(container))
    }
    assert.deepEqual(read, [
      'FebruaryDesktop305',
      'JanuaryDesktop186',
      'FebruaryDesktop305',
      'MarchDesktop237',
      'AprilDesktop73',
    ])
  })

  it('goes on from the row the pointer read, also when defaultIndex opened on that same row', async (t) => {
    let { container } = mount(
      t,
      <chart.Context config={config}>
        <div mix={chart.container()}>
          <BarChart data={visits}>
            <XAxis dataKey="month" />
            <div mix={chart.tooltip({ defaultIndex: 1 })}>
              <ChartTooltipContent />
            </div>
            <Bar dataKey="desktop" />
          </BarChart>
        </div>
      </chart.Context>,
    )
    await settle()
    let surface = surfaceOf(container)
    pointAt(surface, 0.375, 0.5)
    await settle()
    surface.focus()
    await settle()
    assert.equal(tooltipText(container), 'FebruaryDesktop305')
  })

  it('stops watching its size once it is gone', async (t) => {
    let disconnected = 0
    let original = ResizeObserver.prototype.disconnect
    ResizeObserver.prototype.disconnect = function () {
      disconnected++
      return original.call(this)
    }
    t.after(() => {
      ResizeObserver.prototype.disconnect = original
    })
    let { cleanup } = render(<Box>{barChart}</Box>)
    await settle()
    cleanup()
    assert.equal(disconnected, 1)
  })

  it('inspects the slice, ring or spoke under the pointer in polar charts', async (t) => {
    let { container } = mount(
      t,
      <>
        <chart.Context config={{}}>
          <div mix={chart.container()}>
            <PieChart>
              <div mix={chart.tooltip()}>
                <ChartTooltipContent />
              </div>
              <Pie
                data={[
                  { name: 'a', value: 1 },
                  { name: 'b', value: 1 },
                ]}
                dataKey="value"
                innerRadius="50%"
              />
            </PieChart>
          </div>
        </chart.Context>
        <chart.Context config={{}}>
          <div mix={chart.container()}>
            <RadialBarChart data={[{ name: 'only', value: 5 }]} startAngle={0} endAngle={180}>
              <div mix={chart.tooltip()}>
                <ChartTooltipContent />
              </div>
              <RadialBar dataKey="value" />
            </RadialBarChart>
          </div>
        </chart.Context>
        <chart.Context config={{}}>
          <div mix={chart.container()}>
            <RadarChart data={visits}>
              <div mix={chart.tooltip()}>
                <ChartTooltipContent />
              </div>
              <PolarAngleAxis dataKey="month" />
              <Radar dataKey="desktop" />
            </RadarChart>
          </div>
        </chart.Context>
      </>,
    )
    await settle()
    // The upper half of the donut is slice a, from 0° to 180° counterclockwise; its middle is above the center.
    let [pie, radial, radar] = [0, 1, 2].map((index) => surfaceOf(container, index))
    let ring = (surface: HTMLElement, angle: number, fraction: number) => {
      let rect = surface.getBoundingClientRect()
      let radius = (Math.min(rect.width, rect.height) - 10) / 2
      let x = 0.5 + (Math.cos((angle * Math.PI) / 180) * radius * fraction) / rect.width
      let y = 0.5 - (Math.sin((angle * Math.PI) / 180) * radius * fraction) / rect.height
      pointAt(surface, x, y)
    }
    ring(pie, 90, 0.65)
    await settle()
    assert.equal(tooltipText(container, 0), 'a1')
    ring(pie, 270, 0.65)
    await settle()
    assert.equal(tooltipText(container, 0), 'b1')
    pointAt(pie, 0.5, 0.5)
    await settle()
    assert.equal(tooltipText(container, 0), null, 'the hole holds no slice')

    ring(radial, 90, 0.65)
    await settle()
    assert.equal(tooltipText(container, 1), 'only5')
    ring(radial, 270, 0.65)
    await settle()
    assert.equal(tooltipText(container, 1), null, 'past the ring’s end')

    ring(radar, 90, 0.5)
    await settle()
    assert.match(tooltipText(container, 2) ?? '', /^January/)
  })

  it('reads the rows of a vertical layout from top to bottom, by pointer and by keyboard', async (t) => {
    let { container } = mount(
      t,
      <chart.Context config={config}>
        <div mix={chart.container()}>
          <BarChart data={visits} layout="vertical">
            <YAxis dataKey="month" />
            <div mix={chart.tooltip()}>
              <ChartTooltipContent hideLabel />
            </div>
            <Bar dataKey="desktop" shape={(props) => <Rectangle {...props} fillOpacity={props.active ? 0.5 : 1} />} />
          </BarChart>
        </div>
      </chart.Context>,
    )
    await settle()
    let surface = surfaceOf(container)
    let rows = barRects(container, 'desktop')
    assert.equal(rows.length, 4)
    rows.slice(1).forEach((row, index) => assert.ok(row.y > rows[index].y, `row ${index + 1} is lower`))

    // Anywhere across the third row, even past its bar's end, reads March.
    let svg = surface.querySelector('svg')!.getBoundingClientRect()
    let viewBox = surface.querySelector('svg')!.viewBox.baseVal
    let rowY = (svg.height * (rows[2].y + rows[2].height / 2)) / viewBox.height / svg.height
    pointAt(surface, 0.98, rowY)
    await settle()
    assert.equal(tooltipText(container), 'Desktop237')
    let shapes = [...container.querySelectorAll('[data-key="desktop"] path')]
    assert.deepEqual(
      shapes.map((path) => path.getAttribute('fill-opacity')),
      ['1', '1', '0.5', '1'],
      'the shape learns its row is active',
    )
    pointAt(surface, 0.5, 0.5, 'pointerleave')
    await settle()

    press(surface, 'ArrowDown')
    await settle()
    assert.equal(statusText(container), 'January: Desktop 186')
    press(surface, 'ArrowDown')
    await settle()
    assert.equal(statusText(container), 'February: Desktop 305')
    press(surface, 'ArrowUp')
    await settle()
    assert.equal(statusText(container), 'January: Desktop 186')
  })

  it('tells two pies apart by their rings, and reads both series of stacked rings', async (t) => {
    let { container } = mount(
      t,
      <>
        <chart.Context config={{}}>
          <div mix={chart.container()}>
            <PieChart>
              <div mix={chart.tooltip()}>
                <ChartTooltipContent hideLabel nameKey="month" />
              </div>
              <Pie
                data={[
                  { month: 'a', desktop: 1 },
                  { month: 'b', desktop: 1 },
                ]}
                dataKey="desktop"
                nameKey="month"
                outerRadius="40%"
              />
              <Pie
                data={[
                  { month: 'a', mobile: 3 },
                  { month: 'b', mobile: 1 },
                ]}
                dataKey="mobile"
                nameKey="month"
                innerRadius="60%"
              />
            </PieChart>
          </div>
        </chart.Context>
        <chart.Context
          config={{
            mobile: { label: 'Mobile', color: 'rgb(1, 1, 1)' },
            desktop: { label: 'Desktop', color: 'rgb(2, 2, 2)' },
          }}
        >
          <div mix={chart.container()}>
            <RadialBarChart data={[{ month: 'january', desktop: 3, mobile: 1 }]} endAngle={180} innerRadius="50%">
              <div mix={chart.tooltip()}>
                <ChartTooltipContent hideLabel />
              </div>
              <RadialBar dataKey="mobile" stackId="a" cornerRadius={4} />
              <RadialBar dataKey="desktop" stackId="a" cornerRadius={4} />
            </RadialBarChart>
          </div>
        </chart.Context>
      </>,
    )
    await settle()
    let [pies, rings] = [0, 1].map((index) => surfaceOf(container, index))
    let ring = (surface: HTMLElement, angle: number, fraction: number) => {
      let rect = surface.getBoundingClientRect()
      let radius = (Math.min(rect.width, rect.height) - 10) / 2
      let x = 0.5 + (Math.cos((angle * Math.PI) / 180) * radius * fraction) / rect.width
      let y = 0.5 - (Math.sin((angle * Math.PI) / 180) * radius * fraction) / rect.height
      pointAt(surface, x, y)
    }
    // The inner pie splits evenly; the outer ring gives a three quarters, from 0° to 270°.
    ring(pies, 225, 0.2)
    await settle()
    assert.equal(tooltipText(container, 0), 'b1')
    ring(pies, 225, 0.7)
    await settle()
    assert.equal(tooltipText(container, 0), 'a3')
    ring(pies, 315, 0.7)
    await settle()
    assert.equal(tooltipText(container, 0), 'b1')
    ring(pies, 315, 0.5)
    await settle()
    assert.equal(tooltipText(container, 0), null, 'the gap between the pies holds no slice')

    // Mobile runs to 45°, desktop on from there: either part reads both.
    ring(rings, 20, 0.75)
    await settle()
    assert.equal(tooltipText(container, 1), 'Mobile1Desktop3')
    ring(rings, 120, 0.75)
    await settle()
    assert.equal(tooltipText(container, 1), 'Mobile1Desktop3')
    press(rings, 'ArrowRight')
    await settle()
    assert.equal(
      statusText(container.querySelectorAll<HTMLElement>('[data-slot="chart"]')[1] ?? container),
      'january: Mobile 1, Desktop 3',
    )
  })

  it('reads a slice where its shape draws it past its radius, and nothing beside the drawing, also while a touch holds another', async (t) => {
    let { container } = mount(
      t,
      <chart.Context config={{}}>
        <div mix={chart.container()}>
          <PieChart>
            <div mix={chart.tooltip()}>
              <ChartTooltipContent hideLabel nameKey="month" />
            </div>
            <Pie
              data={[
                { month: 'a', desktop: 3 },
                { month: 'b', desktop: 1 },
              ]}
              dataKey="desktop"
              nameKey="month"
              outerRadius="60%"
              shape={(props) => (
                <Sector {...props} outerRadius={props.index === 0 ? props.outerRadius + 10 : props.outerRadius} />
              )}
            />
          </PieChart>
        </div>
      </chart.Context>,
    )
    await settle()
    let rect = surfaceOf(container).getBoundingClientRect()
    let radius = ((Math.min(rect.width, rect.height) - 10) / 2) * 0.6
    // As a real move does, the event lands on what's drawn under the point, or, for a touch, on what it pressed.
    let hover = (angle: number, distance: number, pressed?: Element) => {
      let x = rect.left + rect.width / 2 + Math.cos((angle * Math.PI) / 180) * distance
      let y = rect.top + rect.height / 2 - Math.sin((angle * Math.PI) / 180) * distance
      moveTo(pressed ?? document.elementFromPoint(x, y)!, x, y)
    }
    // Slice a runs from 0° to 270°, drawn 10px past its radius; b on to 360°, at its radius.
    hover(135, radius + 5)
    await settle()
    assert.equal(tooltipText(container), 'a3')
    hover(315, radius + 5)
    await settle()
    assert.equal(tooltipText(container), null, 'b draws nothing past its radius')
    hover(135, radius + 15)
    await settle()
    assert.equal(tooltipText(container), null, 'past the drawn slice')
    hover(315, radius - 5)
    await settle()
    assert.equal(tooltipText(container), 'b1')
    // A finger that pressed a and slides onto b without lifting still sends its moves to a.
    let a = surfaceOf(container).querySelector('[data-slot="chart-sector-shape"][data-row="0"] > *')!
    hover(135, radius + 5, a)
    await settle()
    assert.equal(tooltipText(container), 'a3')
    hover(315, radius - 5, a)
    await settle()
    assert.equal(tooltipText(container), 'b1', 'the slice under the finger')
  })

  it('shrinks a center label that would be wider than the chart, and keeps its size where it fits', async (t) => {
    // Component tests run without theme.css, so the container sets the token the label reads.
    let donut = (value: string) => (
      <div style={{ '--text-4xl': '36px' }}>
        <chart.Context config={{}}>
          <div mix={chart.container()}>
            <PieChart>
              <Pie data={[{ name: 'a', value: 1 }]} dataKey="value" nameKey="name" innerRadius="60%" />
              <ChartCenterLabel value={value} caption="Visitors" size="lg" />
            </PieChart>
          </div>
        </chart.Context>
      </div>
    )
    let valueSize = (container: HTMLElement) =>
      Number.parseFloat(getComputedStyle(container.querySelector('[data-slot="chart-center-label"] tspan')!).fontSize)

    let narrow = mount(t, donut('1,234,567'), 120)
    await settle()
    let surface = surfaceOf(narrow.container).getBoundingClientRect()
    let label = narrow.container.querySelector('[data-slot="chart-center-label"]')!.getBoundingClientRect()
    assert.ok(label.left >= surface.left && label.right <= surface.right, `${label.width}px in ${surface.width}px`)
    assert.ok(valueSize(narrow.container) < 36)

    let wide = mount(t, donut('42'), 400)
    await settle()
    assert.equal(valueSize(wide.container), 36)
  })

  it('lets an edge label reach into the room its parent leaves around the chart, and leaves it out without', async (t) => {
    let line = (
      <chart.Context config={config}>
        <div mix={chart.container()}>
          <LineChart data={visits}>
            <XAxis dataKey="month" tickFormatter={(value) => String(value).slice(0, 3)} />
            <Line dataKey="desktop" />
          </LineChart>
        </div>
      </chart.Context>
    )
    let { container } = mount(
      t,
      <>
        <div style={{ paddingInline: '40px' }}>{line}</div>
        <div>{line}</div>
      </>,
    )
    await settle()
    let firstTick = (index: number) => {
      let label = surfaceOf(container, index).querySelector('[data-slot="chart-x-axis"] text')!
      return { text: label.textContent, x: Number(label.getAttribute('x')) }
    }
    // At 16px, the chart reckons "Jan" 28.3px wide: centered on the plot's edge at 5, it reaches 9.2px past the chart.
    assert.deepEqual(firstTick(0), { text: 'Jan', x: 5 })
    // Without that room it would cross the chart's start, so it hides, as Recharts' does.
    assert.equal(firstTick(1).text, 'Feb')
  })

  it('draws the category labels of a narrow chart whole and apart, along a forward or a reversed axis', async (t) => {
    let days = Array.from({ length: 30 }, (_, index) => ({ day: `Apr ${index + 1}`, desktop: index }))
    let line = (interval: 'preserveEnd' | 'preserveStart', reversed: boolean) => (
      <chart.Context config={config}>
        <div mix={chart.container()}>
          <LineChart data={days}>
            <XAxis dataKey="day" interval={interval} reversed={reversed} />
            <Line dataKey="desktop" />
          </LineChart>
        </div>
      </chart.Context>
    )
    let cases = [
      ['preserveEnd', false],
      ['preserveEnd', true],
      ['preserveStart', false],
      ['preserveStart', true],
    ] as const
    let { container } = mount(t, <>{cases.map(([interval, reversed]) => line(interval, reversed))}</>, 200)
    await settle()
    cases.forEach(([interval, reversed], index) => {
      let name = `${interval}${reversed ? ', reversed' : ''}`
      let surface = surfaceOf(container, index)
      let bounds = surface.getBoundingClientRect()
      let labels = [...surface.querySelectorAll('[data-slot="chart-x-axis"] text')].map((label) => ({
        text: label.textContent,
        rect: label.getBoundingClientRect(),
      }))
      let kept = interval === 'preserveEnd' ? 'Apr 30' : 'Apr 1'
      assert.ok(
        labels.some((label) => label.text === kept),
        `${name}: ${kept} shows`,
      )
      assert.ok(labels.length > 1, `${name}: more labels than the one it keeps`)
      for (let { text, rect } of labels) {
        assert.ok(rect.left >= bounds.left - 0.5 && rect.right <= bounds.right + 0.5, `${name}: ${text} on the chart`)
      }
      let byPlace = labels.toSorted((a, b) => a.rect.left - b.rect.left)
      for (let place = 1; place < byPlace.length; place++) {
        let [left, right] = [byPlace[place - 1]!, byPlace[place]!]
        assert.ok(left.rect.right <= right.rect.left, `${name}: ${left.text} and ${right.text} apart`)
      }
    })
  })

  it('wraps long labels inside the chart’s width', async (t) => {
    let long = {
      desktop: { label: 'Arbeitsplatzrechner, Notebooks und andere Geräte mit großem Bildschirm', color: 'red' },
    }
    let { container } = mount(
      t,
      <chart.Context config={long}>
        <div mix={chart.container()}>
          <BarChart data={visits}>
            <XAxis dataKey="month" />
            <div mix={chart.tooltip()}>
              <ChartTooltipContent />
            </div>
            <ChartLegend />
            <Bar dataKey="desktop" />
          </BarChart>
        </div>
      </chart.Context>,
      240,
    )
    await settle()
    let surface = surfaceOf(container)
    pointAt(surface, 0.5, 0.5)
    await settle()
    let tooltip = container.querySelector<HTMLElement>('[data-slot="chart-tooltip"]')!.getBoundingClientRect()
    let bounds = surface.getBoundingClientRect()
    assert.ok(tooltip.width <= bounds.width + 0.5, 'no wider than the chart')
    let legend = container.querySelector<HTMLElement>('[data-slot="chart-legend"]')!
    assert.ok(legend.scrollWidth <= legend.clientWidth + 1, 'the legend wraps')
  })
})
