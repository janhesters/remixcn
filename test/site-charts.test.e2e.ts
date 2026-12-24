// The charts gallery on the static build, as GitHub Pages serves it: the
// header's way in, each category page with exactly its charts, representative
// interactive, stacked, polar and tooltip charts by pointer and keyboard, a
// chart's source and the category's add command, a phone's width, and the
// pages without JavaScript. test/site.ts holds the build and the helpers.
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { allCharts, chartCategories } from '../apps/docs/app/charts.ts'
import { copiedChart } from '../apps/docs/app/content/charts.tsx'
import { href } from '../apps/docs/app/site.ts'
import { heading, home, open, useSiteBuild } from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

const galleryPage = (category: string) => href(`charts/${category}/`)

function chart(page: Page, name: string) {
  return page.locator(`[data-docs-chart="${name}"]`)
}

function surface(page: Page, name: string) {
  return chart(page, name).locator('[data-slot="chart-surface"]')
}

function tooltip(page: Page, name: string) {
  return chart(page, name).locator('[data-slot="chart-tooltip"][data-open]')
}

/** The names of the charts a page shows, in its order. */
function shownCharts(page: Page) {
  return page.locator('[data-docs-chart]').evaluateAll((all) => all.map((node) => node.getAttribute('data-docs-chart')))
}

/** Focuses a chart, which reads its first row, as the status says it. */
async function readFirstRow(page: Page, name: string) {
  // The mouse stays where an earlier step left it, which may be over this chart.
  await page.mouse.move(0, 0)
  await surface(page, name).focus()
  let status = chart(page, name).locator('[data-slot="chart-status"]')
  await status.filter({ hasText: /\S/ }).waitFor()
  return status.textContent()
}

/** Moves the mouse to a fraction of a chart's box. */
async function pointAt(page: Page, name: string, x: number, y: number) {
  let target = surface(page, name)
  await target.scrollIntoViewIfNeeded()
  let box = (await target.boundingBox())!
  await page.mouse.move(box.x + box.width * x, box.y + box.height * y)
}

/**
 * A point of a pie's first slice 5px past the radius its second slice ends
 * at, which the first one's shape draws: walks out from the center along each
 * slice's middle, by what the page draws there.
 */
function beyondRadius(page: Page, name: string) {
  return surface(page, name).evaluate((element) => {
    let rect = element.getBoundingClientRect()
    let [cx, cy] = [rect.left + rect.width / 2, rect.top + rect.height / 2]
    let slices = [...element.querySelectorAll('[data-slot="chart-sector-shape"]')]
    let along = (slice: Element) => {
      let box = slice.querySelector('path')!.getBoundingClientRect()
      let angle = Math.atan2(box.top + box.height / 2 - cy, box.left + box.width / 2 - cx)
      let at = (distance: number) => ({ x: cx + Math.cos(angle) * distance, y: cy + Math.sin(angle) * distance })
      let reach = 0
      for (let distance = 1; distance < rect.width / 2; distance++) {
        let { x, y } = at(distance)
        if (slice.contains(document.elementFromPoint(x, y))) reach = distance
      }
      return { at, reach }
    }
    let radius = along(slices[1]!).reach
    let first = along(slices[0]!)
    if (first.reach < radius + 5) throw new Error(`${radius} ${first.reach}`)
    return first.at(radius + 5)
  })
}

const isChromium = (page: Page) => page.context().browser()?.browserType().name() === 'chromium'

/**
 * Two points 5° apart across the edge a pie's first and second slices share,
 * at a radius both draw: the first in the first slice, the second in the next.
 */
function acrossEdge(page: Page, name: string) {
  return surface(page, name).evaluate((element) => {
    let rect = element.getBoundingClientRect()
    let [cx, cy] = [rect.left + rect.width / 2, rect.top + rect.height / 2]
    let slices = [...element.querySelectorAll('[data-slot="chart-sector-shape"]')]
    for (let fraction = 0.3; fraction < 0.5; fraction += 0.02) {
      let radius = Math.min(rect.width, rect.height) * fraction
      let at = (degrees: number) => ({
        x: cx + Math.cos((degrees * Math.PI) / 180) * radius,
        y: cy + Math.sin((degrees * Math.PI) / 180) * radius,
      })
      let sliceAt = (degrees: number) => {
        let { x, y } = at(degrees)
        return slices.findIndex((slice) => slice.contains(document.elementFromPoint(x, y)))
      }
      for (let degrees = 0; degrees < 360; degrees++) {
        if (sliceAt(degrees) === 0 && sliceAt(degrees + 1) === 1 && sliceAt(degrees + 4) === 1) {
          return { from: at(degrees - 1), to: at(degrees + 4) }
        }
        if (sliceAt(degrees) === 1 && sliceAt(degrees + 1) === 0 && sliceAt(degrees - 3) === 1) {
          return { from: at(degrees + 2), to: at(degrees - 3) }
        }
      }
    }
    throw new Error('The first two slices share no edge the page draws')
  })
}

/**
 * Each chart wider than its card, and each chart label that leaves its card,
 * or covers another label of its chart, in the page: an axis tick, a label
 * list or a center label. Text along a ring or turned with its spoke has a box
 * wider than its letters, so it counts only for leaving the card.
 */
function crowdedLabels() {
  let problems: string[] = []
  for (let chart of document.querySelectorAll<HTMLElement>('[data-docs-chart]')) {
    let card = chart.querySelector('[data-docs-chart-preview] > *')!.getBoundingClientRect()
    for (let surface of chart.querySelectorAll('[data-slot="chart-surface"]')) {
      let box = surface.getBoundingClientRect()
      if (box.left < card.left - 0.5 || box.right > card.right + 0.5) {
        problems.push(`${chart.dataset.docsChart}: the chart is wider than its card`)
      }
    }
    let labels = [...chart.querySelectorAll('[data-slot="chart-surface"] text')]
      .filter((label) => label.textContent?.trim() && label.getClientRects().length > 0)
      .map((label) => ({
        text: label.textContent!.trim(),
        box: label.getBoundingClientRect(),
        bent: label.querySelector('textPath') !== null || label.hasAttribute('transform'),
      }))
    for (let [index, label] of labels.entries()) {
      let { box } = label
      if (
        box.left < card.left - 0.5 ||
        box.right > card.right + 0.5 ||
        box.top < card.top - 0.5 ||
        box.bottom > card.bottom + 0.5
      ) {
        problems.push(`${chart.dataset.docsChart}: ${label.text} leaves its card`)
      }
      for (let other of labels.slice(index + 1)) {
        if (label.bent || other.bent) continue
        let across = Math.min(box.right, other.box.right) - Math.max(box.left, other.box.left)
        let down = Math.min(box.bottom, other.box.bottom) - Math.max(box.top, other.box.top)
        if (across > 0.5 && down > 0.5) problems.push(`${chart.dataset.docsChart}: ${label.text} covers ${other.text}`)
      }
    }
  }
  return problems
}

/**
 * Each chart whose axis labels sit closer to the plot than `room`, or run past
 * the chart's end or into its legend, in the page, and how many charts have
 * such labels. Recharts keeps 6px for a hidden tick line on top of the 8px or
 * 10px gap, so shadcn's labels start more than 10px below the plot.
 */
function closeLabels(room: number) {
  let problems: string[] = []
  let labeled = 0
  for (let chart of document.querySelectorAll<HTMLElement>('[data-docs-chart]')) {
    let boxes = (selector: string) => [...chart.querySelectorAll(selector)].map((part) => part.getBoundingClientRect())
    let labels = boxes('[data-slot="chart-x-axis"] text')
    if (labels.length === 0) continue
    labeled++
    // Firefox counts a bar's outline in its box, so a bar tells the plot's end only without a grid.
    let grid = boxes('[data-slot="chart-grid"] line')
    let marks = grid.length > 0 ? grid : boxes('[data-slot="chart-bar"] path')
    let plot = Math.max(...marks.map(({ bottom }) => bottom))
    let legend = boxes('[data-slot="chart-legend-item"]').filter(({ top }) => top > plot)
    let end = Math.min(boxes('[data-slot="chart-surface"]')[0]!.bottom, ...legend.map(({ top }) => top))
    let above = Math.min(...labels.map(({ top }) => top)) - plot
    let below = end - Math.max(...labels.map(({ bottom }) => bottom))
    if (above <= room) problems.push(`${chart.dataset.docsChart}: the labels sit ${above}px below the plot`)
    if (below < -1) problems.push(`${chart.dataset.docsChart}: the labels end ${-below}px too low`)
  }
  return { problems, labeled }
}

/** Runs in the page: a month label's contrast with its card, and whether it has its bar's color. */
function readLabelColor(node: Element, { month, bar }: { month: string; bar: number }) {
  let context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3)
  }
  let luminance = (color: number[]) => {
    let [r, g, b] = color.map((part) => {
      let value = part / 255
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
  }
  let label = [...node.querySelectorAll('[data-slot="chart-label-list"] text')].find(
    (text) => text.textContent === month,
  )!
  let words = rgb(getComputedStyle(label).fill)
  let mark = rgb(getComputedStyle(node.querySelectorAll('[data-slot="chart-bar"] path')[bar]!).fill)
  let card = rgb(getComputedStyle(node.querySelector('[data-docs-chart-preview] > *')!).backgroundColor)
  let [light, dark] = [luminance(words), luminance(card)].toSorted((a, b) => b - a)
  return { contrast: (light! + 0.05) / (dark! + 0.05), same: words.join() === mark.join() }
}

describe('charts gallery', () => {
  it('leads from the header to the Area charts, and shows each category’s charts in the catalog’s order', async (t) => {
    let { page, problems } = await open(t, home)
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Charts' }).click()
    await page.waitForURL(`**${href('charts/')}`)
    let categories = page.getByRole('navigation', { name: 'Chart categories' })
    await categories.waitFor()
    assert.equal(await heading(page).innerText(), 'Beautiful Charts & Graphs')
    assert.equal(await categories.getByRole('link', { name: 'Area Charts' }).getAttribute('aria-current'), 'true')
    assert.deepEqual(
      await shownCharts(page),
      chartCategories[0]!.charts.map((entry) => entry.name),
    )

    let counts: Record<string, number> = {}
    for (let category of chartCategories) {
      await categories.getByRole('link', { name: category.title }).click()
      await page.waitForURL(`**${href(category.path)}#charts`)
      await categories.getByRole('link', { name: category.title }).and(page.locator('[aria-current="page"]')).waitFor()
      let names = category.charts.map((entry) => entry.name)
      assert.deepEqual(await shownCharts(page), names, category.title)
      // Every chart runs: one keyboard stop each.
      let running = page.locator('[data-docs-chart] [data-slot="chart-surface"][role="application"]')
      await running.nth(names.length - 1).waitFor({ timeout: 30_000 })
      assert.equal(await running.count(), names.length)
      counts[category.name] = names.length
    }
    assert.deepEqual(counts, { area: 10, bar: 10, line: 10, pie: 11, radar: 14, radial: 6, tooltip: 9 })
    assert.deepEqual(problems, [])
  })

  it('filters the interactive area chart’s days, and the interactive pie chart’s month, with their selects', async (t) => {
    let { page, problems } = await open(t, galleryPage('area'))
    let area = chart(page, 'chart-area-interactive')
    let rows = area.locator('[data-slot="chart-table"] tbody tr')
    assert.equal(await rows.count(), 91)
    await area.getByRole('combobox', { name: 'Select a value' }).click()
    await page.getByRole('option', { name: 'Last 7 days' }).click()
    await rows.nth(8).waitFor({ state: 'detached' })
    assert.deepEqual(await rows.locator('th').allTextContents(), [
      '2024-06-23',
      '2024-06-24',
      '2024-06-25',
      '2024-06-26',
      '2024-06-27',
      '2024-06-28',
      '2024-06-29',
      '2024-06-30',
    ])

    await page.goto(galleryPage('pie'))
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    let pie = chart(page, 'chart-pie-interactive')
    let center = pie.locator('[data-slot="chart-center-label"]')
    assert.equal(await center.textContent(), '186Visitors')
    await pie.getByRole('combobox', { name: 'Select a value' }).click()
    await page.getByRole('option', { name: 'March' }).click()
    await center.filter({ hasText: '237Visitors' }).waitFor()
    assert.deepEqual(problems, [])
  })

  it('keeps every x axis’s labels as clear of the plot as shadcn’s, also on a phone and with text at 200%', async (t) => {
    let { page } = await open(t, galleryPage('area'))
    for (let [category, count] of [
      ['area', 10],
      ['bar', 6],
      ['line', 8],
      ['tooltip', 9],
    ] as const) {
      await page.goto(galleryPage(category))
      await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
      for (let width of [1280, 390]) {
        await page.setViewportSize({ width, height: 800 })
        for (let [fontSize, room] of [
          ['', 10],
          ['32px', 0],
        ] as const) {
          await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)
          // Each chart draws again at the new size first.
          await page
            .waitForFunction(`(${closeLabels.toString()})(${room}).problems.length === 0`, undefined, {
              timeout: 10_000,
            })
            .catch(() => {})
          let { problems, labeled } = await page.evaluate(closeLabels, room)
          assert.deepEqual(problems, [], `${category} at ${width}px, ${fontSize || '100%'}: ${problems.join('; ')}`)
          assert.equal(labeled, count, category)
        }
      }
    }
  })

  it('draws the negative chart from -300 to 300 and the active one from 0 to 280, as shadcn’s scales run', async (t) => {
    let { page } = await open(t, galleryPage('bar'))
    for (let [name, span, values] of [
      ['chart-bar-negative', 600, [186, 205, 207, 173, 209, 214]],
      ['chart-bar-active', 280, [187, 200, 275, 173, 90]],
    ] as const) {
      let shares = await surface(page, name).evaluate((node) => {
        let lines = [...node.querySelectorAll('[data-slot="chart-grid"] line')].map((line) =>
          Number(line.getAttribute('y1')),
        )
        let bars = [...node.querySelectorAll<SVGGraphicsElement>('[data-slot="chart-bar"] path')]
        return bars
          .map((bar) => bar.getBBox().height / (Math.max(...lines) - Math.min(...lines)))
          .filter((share) => share > 0)
      })
      assert.equal(shares.length, values.length, name)
      for (let [index, value] of values.entries()) {
        let read = shares[index]! * span
        assert.ok(Math.abs(read - value) < 2, `${name}: ${value} reads ${read}`)
      }
    }
  })

  it('reads stacked, vertical and polar charts by pointer and keyboard, as their tooltips show', async (t) => {
    let { page, problems } = await open(t, galleryPage('bar'))
    assert.equal(await readFirstRow(page, 'chart-bar-stacked'), 'January: Desktop 186, Mobile 80')
    assert.equal(await readFirstRow(page, 'chart-bar-horizontal'), 'January: Desktop 186')
    // The third row of the horizontal chart, near the end of the plot, past its bar.
    await pointAt(page, 'chart-bar-horizontal', 0.95, 0.5)
    assert.match((await tooltip(page, 'chart-bar-horizontal').textContent()) ?? '', /^Desktop(237|73)$/)
    assert.equal(await readFirstRow(page, 'chart-bar-negative'), 'January: Visitors 186')

    await page.goto(galleryPage('radial'))
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    assert.equal(await readFirstRow(page, 'chart-radial-stacked'), 'january: Mobile 570, Desktop 1,260')
    await pointAt(page, 'chart-radial-stacked', 0.5, 0.1)
    assert.equal(await tooltip(page, 'chart-radial-stacked').textContent(), 'Mobile570Desktop1,260')

    await page.goto(galleryPage('pie'))
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    assert.equal(await readFirstRow(page, 'chart-pie-stacked'), 'Desktop: January 186')
    assert.equal(await readFirstRow(page, 'chart-pie-label-list'), 'Chrome 275')
    // The active slice draws past the others' radius; hovering there reads it, as Recharts' shape does.
    for (let [name, expected] of [
      ['chart-pie-interactive', /January.*186/],
      ['chart-pie-donut-active', /Chrome.*275/],
    ] as const) {
      await page.mouse.move(0, 0)
      await surface(page, name).scrollIntoViewIfNeeded()
      let target = await beyondRadius(page, name)
      await page.mouse.move(target.x, target.y)
      await tooltip(page, name).waitFor()
      assert.match((await tooltip(page, name).textContent()) ?? '', expected, name)
    }

    await page.goto(galleryPage('tooltip'))
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    // Upstream's tooltip examples open on their second row, with defaultIndex, and focus starts at the first.
    let formatted = tooltip(page, 'chart-tooltip-label-formatter')
    assert.equal(await formatted.textContent(), 'July 16, 2024Running380Swimming420')
    await readFirstRow(page, 'chart-tooltip-label-formatter')
    assert.equal(await formatted.textContent(), 'July 15, 2024Running450Swimming300')
    await page.keyboard.press('ArrowRight')
    await formatted.filter({ hasText: 'July 16, 2024Running380Swimming420' }).waitFor()
    assert.deepEqual(problems, [])
  })

  it('reads the bar or point under a finger at its middle and near its edges, in the charts with the thinnest marks', async (t) => {
    let { page } = await open(t, galleryPage('bar'), { width: 390, touch: true })
    let read = async (name: string, x: number, y: number) => {
      let box = (await surface(page, name).boundingBox())!
      await page.touchscreen.tap(box.x + x, box.y + y)
      return tooltip(page, name)
    }
    for (let name of ['chart-bar-horizontal', 'chart-bar-interactive']) {
      await surface(page, name).scrollIntoViewIfNeeded()
      let bars = await surface(page, name).evaluate((node) => {
        let own = node.getBoundingClientRect()
        // The path's own box: Firefox counts an outline in the one on the page.
        return [...node.querySelectorAll<SVGGraphicsElement>('[data-slot="chart-bar"] path')].map((path) => {
          let { x, y, width, height } = path.getBBox()
          let scale = own.width / node.querySelector('svg')!.viewBox.baseVal.width
          return { x: x * scale, y: y * scale, width: width * scale, height: height * scale }
        })
      })
      let across = name === 'chart-bar-horizontal'
      let table = await chart(page, name).locator('tbody td').allTextContents()
      assert.equal(bars.length, table.length, name)
      for (let row of across ? [0, 2, 3, 5] : [0, 25, 26, 90]) {
        for (let part of [0.1, 0.5, 0.9]) {
          let bar = bars[row]!
          let [x, y] = across
            ? [bar.x + bar.width / 2, bar.y + bar.height * part]
            : [bar.x + bar.width * part, bar.y + bar.height / 2]
          let shown = await read(name, x, y)
          await shown.filter({ hasText: new RegExp(`(Desktop|Page Views)${table[row]}$`) }).waitFor({ timeout: 5_000 })
        }
      }
    }
  })

  it('names all six months beyond the negative chart’s bars on a wide and a narrow window, readable in both themes', async (t) => {
    let { page } = await open(t, galleryPage('bar'))
    let labels = chart(page, 'chart-bar-negative').locator('[data-slot="chart-label-list"] text:visible')
    for (let [width, short] of [
      [390, true],
      [1280, false],
    ] as const) {
      await page.setViewportSize({ width, height: 800 })
      let expected = ['January', 'February', 'March', 'April', 'May', 'June'].map((month) =>
        short ? month.slice(0, 3) : month,
      )
      await labels.filter({ hasText: new RegExp(`^${expected[1]}$`) }).waitFor({ timeout: 10_000 })
      let names = (await labels.allTextContents()).filter((text) => text !== '')
      assert.deepEqual(names.toSorted(), expected.toSorted(), `${width}px`)
    }
    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      for (let [month, bar] of [
        ['January', 0],
        ['March', 2],
      ] as const) {
        let { contrast, same } = await chart(page, 'chart-bar-negative').evaluate(readLabelColor, { month, bar })
        assert.ok(contrast >= 4.5, `${month} in ${colorScheme}: ${contrast}`)
        // The light gray of the bars above zero reads only on a dark card, and the darker gray only on a light one.
        assert.equal(same, colorScheme === (bar === 0 ? 'dark' : 'light'), `${month} in ${colorScheme}`)
      }
    }
  })

  it('picks the interactive charts’ dates within a day of shadcn’s on a wide and a narrow window', async (t) => {
    let wide =
      'Apr 6, Apr 12, Apr 18, Apr 24, Apr 30, May 6, May 12, May 18, May 24, May 30, Jun 5, Jun 11, Jun 17, Jun 23, Jun 30'
    let { page } = await open(t, galleryPage('area'))
    // Each list is shadcn's own, read on its site.
    for (let [category, width, dates] of [
      ['area', 1280, wide],
      ['line', 1280, wide],
      [
        'bar',
        1280,
        'Apr 2, Apr 8, Apr 14, Apr 20, Apr 26, May 2, May 8, May 14, May 20, May 26, Jun 1, Jun 6, Jun 12, Jun 18, Jun 24, Jun 30',
      ],
      ['area', 390, 'Apr 8, Apr 28, May 18, Jun 6, Jun 30'],
      ['line', 390, 'Apr 7, Apr 27, May 18, Jun 7, Jun 30'],
      ['bar', 390, 'Apr 4, Apr 25, May 17, Jun 7, Jun 30'],
    ] as const) {
      await page.setViewportSize({ width, height: 800 })
      await page.goto(galleryPage(category))
      await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
      let labels = surface(page, `chart-${category}-interactive`).locator('[data-slot="chart-x-axis"] text')
      let expected = dates.split(', ')
      let day = (date: string) => Date.parse(`${date}, 2024 UTC`) / 86_400_000
      await labels.nth(expected.length - 1).waitFor({ state: 'attached' })
      let shown = await labels.allTextContents()
      assert.equal(shown.length, expected.length, `${category} at ${width}px: ${shown.join(', ')}`)
      assert.equal(shown.at(-1), 'Jun 30')
      for (let [index, date] of expected.entries())
        assert.ok(
          Math.abs(day(shown[index]!) - day(date)) <= 1,
          `${category} at ${width}px: ${shown[index]}, not ${date}`,
        )
    }
  })

  // Regression: chart.container()'s own 16 by 9 box beat the square one a pie's styles ask for;
  // https://github.com/janhesters/remixcn/pull/1340#pullrequestreview-6343422484
  it('keeps the square box each pie’s own styles ask for, as the server drew it and once it runs', async (t) => {
    for (let javaScript of [false, true]) {
      let { page } = await open(t, galleryPage('pie'), { javaScript })
      let ratios = await page
        .locator('[data-docs-chart] [data-slot="chart"]')
        .evaluateAll((all) => all.map((node) => getComputedStyle(node).aspectRatio))
      assert.equal(ratios.length, chartCategories.find((category) => category.name === 'pie')!.charts.length)
      assert.deepEqual([...new Set(ratios)], ['1 / 1'], `JavaScript ${javaScript}: ${ratios.join(', ')}`)
      let box = (await chart(page, 'chart-pie-simple').locator('[data-slot="chart"]').boundingBox())!
      assert.deepEqual([Math.round(box.width), Math.round(box.height)], [250, 250], `JavaScript ${javaScript}`)
    }
  })

  it('reads the slice under a finger that slides from one slice onto the next without lifting', async (t) => {
    let { page, problems } = await open(t, galleryPage('pie'), { width: 390, touch: true })
    if (!isChromium(page)) return // Touch input runs through Chromium's DevTools protocol only.
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    let name = 'chart-pie-donut-active'
    await surface(page, name).scrollIntoViewIfNeeded()
    let { from, to } = await acrossEdge(page, name)
    let cdp = await page.context().newCDPSession(page)
    try {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [from] })
      await tooltip(page, name)
        .filter({ hasText: /Chrome.*275/ })
        .waitFor()
      for (let step = 1; step <= 6; step++) {
        let point = { x: from.x + ((to.x - from.x) * step) / 6, y: from.y + ((to.y - from.y) * step) / 6 }
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [point] })
        await page.waitForTimeout(16)
      }
      // Before the finger lifts, the slice under it shows.
      await tooltip(page, name)
        .filter({ hasText: /Safari.*200/ })
        .waitFor({ timeout: 5_000 })
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    } finally {
      await cdp.detach()
    }
    // After it lifts, that slice stays shown.
    await page.waitForTimeout(300)
    assert.match((await tooltip(page, name).textContent()) ?? '', /Safari.*200/)
    assert.deepEqual(problems, [])
  })

  it('shows a chart’s file and copies it, and copies the category’s add command', async (t) => {
    let { page } = await open(t, galleryPage('radar'))
    let name = 'chart-radar-radius'
    let file = copiedChart(allCharts.find((entry) => entry.name === name)!)
    await chart(page, name).locator('summary').first().click()
    await chart(page, name)
      .getByRole('button', { name: `Copy the ${name}.tsx source` })
      .click()
    await page.getByRole('button', { name: 'Copy the radar charts add command' }).click()
    let writes = await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites)
    assert.equal(writes[0], file)
    assert.equal(writes[1], 'npx shadcn@latest add @remixcn/card @remixcn/chart @remixcn/icons')
  })

  it('fits a phone’s width with every category, each chart’s labels inside its card and apart, also with text at 200%, and shows each chart as the server drew it without JavaScript', async (t) => {
    let { page } = await open(t, galleryPage('bar'), { width: 320 })
    for (let category of chartCategories) {
      await page.goto(href(category.path))
      await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
      for (let fontSize of ['', '32px']) {
        await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)
        let overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        )
        assert.equal(overflow, 0, `${category.title} scrolls sideways`)
        // Each chart draws again at the new size; then no label may leave its card or cover another.
        await page
          .waitForFunction(`(${crowdedLabels.toString()})().length === 0`, undefined, { timeout: 10_000 })
          .catch(() => {})
        let crowded = await page.evaluate(crowdedLabels)
        assert.deepEqual(crowded, [], `${category.title} at ${fontSize || '100%'}: ${crowded.join('; ')}`)
        if (category.name !== 'bar') continue
        // The horizontal bar chart shows all six months, each at least half a line from the next.
        let months = await chart(page, 'chart-bar-horizontal')
          .locator('[data-slot="chart-y-axis"] text')
          .evaluateAll((labels) =>
            labels.map((label) => {
              let box = label.getBoundingClientRect()
              return { text: label.textContent, top: box.top, bottom: box.bottom }
            }),
          )
        assert.deepEqual(
          months.map((month) => month.text),
          ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          `months at ${fontSize || '100%'}`,
        )
        for (let [index, month] of months.slice(1).entries()) {
          let above = months[index]!
          let gap = month.top - above.bottom
          assert.ok(gap >= (above.bottom - above.top) / 2, `${above.text} and ${month.text} ${gap}px apart`)
        }
      }
    }

    let still = await open(t, galleryPage('radial'), { javaScript: false })
    let charts = still.page.locator('[data-docs-chart] [data-slot="chart-surface"][role="img"]')
    assert.equal(await charts.count(), 6)
    assert.match(
      (await chart(still.page, 'chart-radial-stacked').locator('[data-slot="chart-summary"]').textContent()) ?? '',
      /Mobile.*Desktop/,
    )
  })
})
