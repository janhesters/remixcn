// Compares Message Scroller's controls, spacing and focus with two RemixCN
// builds, the one before #1539 and the one after it, in headless Chromium.
// shadcn's docs page draws the demos in Rhea, so the shared parts are read from
// its own example page with the default preset, which is Nova, and the demos'
// targets, Tab order and focus from the docs page. It presses with the mouse
// or, on the phone, by touch, and with the keyboard. It reaches ui.shadcn.com,
// so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1539/message-scroller.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes message-scroller.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const novaPath = '/preview/base/message-scroller-example?preset=b0'
const spec = specs.find(({ name }) => name === 'message-scroller')!
const themes = ['light', 'dark'] as const
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
interface Setting {
  side: Side
  viewport: (typeof viewports)[number]
  theme: (typeof themes)[number]
}
const key = ({ viewport, theme }: Pick<Setting, 'viewport' | 'theme'>) => `${viewport.name} ${theme}`
const order = viewports.flatMap((viewport) => themes.map((theme) => key({ viewport, theme })))

type Row = Partial<Record<Side, string>>
const tables: Record<'nova' | 'controls' | 'focus' | 'forced', Record<string, Record<string, Row>>> = {
  nova: {},
  controls: {},
  focus: {},
  forced: {},
}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const builds = new Set<string>()

function note(table: keyof typeof tables, setting: Setting, name: string, value: string) {
  let row = ((tables[table][name] ??= {})[key(setting)] ??= {})
  row[setting.side] = value
}

/** Runs in the page: how a part looks, with its colors as sRGB. */
function readPart(element: Element) {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
    return a === 0 ? 'transparent' : `rgb(${r}, ${g}, ${b})${a === 255 ? '' : ` at ${Math.round((a! / 255) * 100)}%`}`
  }
  let style = getComputedStyle(element)
  let line = (width: string, kind: string, color: string) =>
    kind === 'none' || width === '0px' ? 'none' : `${width} ${rgb(color)}`
  // offsetWidth leaves out the scale of a hidden jump button, but rounds, so an unscaled part reads its exact box.
  let box = element.getBoundingClientRect()
  let exact = (painted: number, layout: number) =>
    Math.round((Math.abs(painted - layout) < 1 ? painted : layout) * 100) / 100
  let part = element as HTMLElement
  let shadows = style.boxShadow
    .split(/,(?![^(]*\))/)
    .filter((layer) => !/0px 0px 0px 0px/.test(layer) && layer !== 'none')
  return {
    size: `${exact(box.width, part.offsetWidth)} × ${exact(box.height, part.offsetHeight)}`,
    gap: style.rowGap,
    padding: style.padding,
    border: line(style.borderTopWidth, style.borderTopStyle, style.borderTopColor),
    radius: style.borderTopLeftRadius,
    fill: rgb(style.backgroundColor),
    color: rgb(style.color),
    shadow: shadows.join(',').trim() || 'none',
    outline: line(style.outlineWidth, style.outlineStyle, style.outlineColor),
    cursor: style.cursor.replace('auto', 'default'),
  }
}
type Property = keyof ReturnType<typeof readPart>

/** Waits until every finite transition ended, so nothing reads mid-way. */
const settle = (page: Page) =>
  page.evaluate(async () => {
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    let running = document.getAnimations().filter(({ effect }) => Number.isFinite(effect?.getComputedTiming().endTime))
    await Promise.race([
      Promise.allSettled(running.map((animation) => animation.finished)),
      new Promise((done) => setTimeout(done, 1000)),
    ])
  })

async function withPage(browser: Browser, setting: Setting, path: string, run: (page: Page) => Promise<void>) {
  let { side, viewport, theme } = setting
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
  })
  try {
    let page = await context.newPage()
    let go = () => page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 25_000 })
    // shadcn's site sometimes stalls on a file, so a load that times out starts over, up to twice.
    let response = await go().catch(go).catch(go)
    if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
    if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    await page.evaluate(() => document.fonts.ready)
    await run(page)
  } catch (error) {
    throw new Error(`${side} ${key(setting)} ${path}`, { cause: error })
  } finally {
    await context.close()
  }
}

async function openDocs(browser: Browser, setting: Setting, run: (page: Page) => Promise<void>) {
  let isShadcn = setting.side === 'shadcn'
  await withPage(browser, setting, isShadcn ? spec.shadcnPath : spec.remixcnPath, async (page) => {
    if (isShadcn) {
      // shadcn's page marks no hydrated preview, but React names its props on each element it took over.
      await page.waitForFunction(() => {
        let buttons = [...document.querySelectorAll('.preview [data-slot="card"] button')]
        return (
          buttons.length > 20 &&
          buttons.every((button) => Object.keys(button).some((name) => name.startsWith('__reactProps')))
        )
      })
      await page.waitForTimeout(1000)
    } else {
      await page.waitForFunction(() => {
        let previews = [...document.querySelectorAll('[data-docs-preview]')]
        return previews.length > 0 && previews.every((preview) => !preview.querySelector('[inert]:not(button)'))
      })
    }
    await run(page)
  })
}

async function example(page: Page, side: Side, id: string) {
  let { [side === 'shadcn' ? 'shadcn' : 'remixcn']: locate } = spec.examples.find((example) => example.id === id)!
  let attribute = `data-measured-${id}`
  if (!locate || (await locatePreview(page, locate, attribute, spec.root)) === 'missing')
    throw new Error(`No ${id} preview`)
  let preview = page.locator(`[${attribute}]`)
  await preview.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  await settle(page)
  return preview
}

async function picture(setting: Setting, name: string, page: Page, part: Locator, room = 12) {
  let box = (await part.boundingBox())!
  let { width, height } = setting.viewport
  let [x, y] = [Math.max(0, box.x - room), Math.max(0, box.y - room)]
  ;(shots[`${name} ${key(setting)}`] ??= {})[setting.side] = await page.screenshot({
    clip: {
      x,
      y,
      width: Math.min(width - x, box.width + 2 * room),
      height: Math.min(height - y, box.height + 2 * room),
    },
  })
}

/** The shared parts beside Nova's own example. RemixCN's demo with a transcript and a composer has the same parts. */
async function readNova(browser: Browser, setting: Setting) {
  let parts: [string, string, Property[]][] = [
    ['Card', 'card', ['radius', 'fill']],
    ['Transcript', 'message-scroller-content', ['gap', 'padding']],
    ['Jump button', 'message-scroller-button', ['size', 'radius', 'border', 'fill', 'shadow', 'cursor']],
    ['Card footer', 'card-footer', ['padding', 'border', 'fill']],
    ['Composer', 'input-group', ['radius', 'border', 'fill', 'shadow']],
    ['Composer addon', 'input-group-addon', ['gap']],
    ['Send', 'send', ['size', 'radius', 'border', 'fill', 'color', 'shadow', 'cursor']],
  ]
  let read = async (page: Page, root: Locator) => {
    await settle(page)
    for (let [name, slot, properties] of parts) {
      let part =
        slot === 'send'
          ? root.locator('[data-slot="input-group"] button:visible').last()
          : root.locator(`[data-slot="${slot}"]`).first()
      let reading = await part.evaluate(readPart)
      for (let property of properties) note('nova', setting, `${name}: ${property}`, reading[property])
    }
    await picture(setting, 'nova', page, root.locator('[data-slot="card"]').first())
  }
  if (setting.side !== 'shadcn') {
    await openDocs(browser, setting, async (page) => read(page, await example(page, setting.side, 'previous-context')))
    return
  }
  await withPage(browser, setting, novaPath, async (page) => {
    await page.locator('body.style-nova [data-slot="message-scroller"]').first().waitFor()
    await page.waitForFunction(
      () => getComputedStyle(document.querySelector('[data-slot="card"]')!).borderTopLeftRadius !== '0px',
    )
    await page.waitForTimeout(1500)
    await read(page, page.locator('body'))
  })
}

/**
 * Presses the middle and just inside each edge, and counts the presses that
 * reach the control. Chromium gives a tap 1px from an edge two tabs share to
 * either tab, so the tabs take 2px.
 */
async function pressEdges(page: Page, control: Locator, { viewport }: Setting, inset = 1) {
  let box = (await control.boundingBox())!
  await control.evaluate((element) => {
    let count = (event: Event) => {
      event.stopImmediatePropagation()
      event.preventDefault()
      if (event.type === 'click')
        element.setAttribute('data-presses', `${Number(element.getAttribute('data-presses')) + 1}`)
    }
    let types = ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']
    for (let type of types) element.addEventListener(type, count, true)
    Object.assign(window, {
      stopCounting: () => types.forEach((type) => element.removeEventListener(type, count, true)),
    })
  })
  for (let [x, y] of [
    [box.width / 2, box.height / 2],
    [inset, box.height / 2],
    [box.width - inset, box.height / 2],
    [box.width / 2, inset],
    [box.width / 2, box.height - inset],
  ] as const)
    await (viewport.touch ? page.touchscreen.tap(box.x + x, box.y + y) : page.mouse.click(box.x + x, box.y + y))
  return control.evaluate((element) => {
    ;(window as unknown as { stopCounting(): void }).stopCounting()
    return `${element.getAttribute('data-presses') ?? 0} of 5`
  })
}

async function readControls(browser: Browser, setting: Setting) {
  let { side, viewport } = setting
  await openDocs(browser, setting, async (page) => {
    let look = async (name: string, control: Locator) => {
      let reading = await control.evaluate(readPart)
      for (let property of ['size', 'radius', 'border', 'cursor'] as const)
        note('controls', setting, `${name}: ${property}`, reading[property])
    }
    for (let [id, title] of [
      ['lead', 'Lead preview'],
      ['previous-context', 'Keeping Context Visible'],
      ['streaming', 'Following the Live Edge'],
    ] as const) {
      let preview = await example(page, side, id)
      let add = preview.getByRole('button', { name: 'Add files' })
      await look(`Add files, ${title}`, add)
      note('controls', setting, `Add files, ${title}: presses that reach it`, await pressEdges(page, add, setting))
      if (id !== 'streaming') continue
      await picture(setting, 'composer', page, preview.locator('[data-slot="card-footer"]'), 0)
      let items = page.getByRole('menuitem').filter({ visible: true })
      let opened: string[] = []
      for (let way of [viewport.touch ? 'tap' : 'click', 'Enter', 'Space'] as const) {
        if (way === 'tap') await add.tap()
        else if (way === 'click') await add.click()
        else {
          await add.focus()
          await page.keyboard.press(way)
        }
        await items.first().waitFor({ timeout: 5000 })
        await settle(page)
        opened.push(`${way}: ${await items.count()} items`)
        if (way === 'Enter') await picture(setting, 'menu', page, preview.locator('[data-slot="card"]'), 0)
        await page.keyboard.press('Escape')
        await items.first().waitFor({ state: 'hidden' })
        await settle(page)
      }
      let back = await add.evaluate((element) => element === document.activeElement)
      note(
        'controls',
        setting,
        'Add files, Following the Live Edge: its menu',
        `${opened.join(', ')}. Escape gives focus ${back ? 'back' : 'elsewhere'}`,
      )
    }

    let saved = await example(page, side, 'opening-position')
    for (let name of ['start', 'end', 'last-anchor'])
      await look(`Tab ${name}`, saved.getByRole('tab', { name, exact: true }))
    await picture(setting, 'tabs', page, saved.locator('[data-slot="card"]'), 0)
    let end = saved.getByRole('tab', { name: 'end', exact: true })
    note('controls', setting, 'Tab end: presses that reach it', await pressEdges(page, end, setting, 2))
    await (viewport.touch ? end.tap() : end.click())
    await settle(page)
    note('controls', setting, 'Tab end: selected by a press', `${await end.getAttribute('aria-selected')}`)

    let tracked = await example(page, side, 'visibility')
    await look('Outline button', tracked.getByRole('button', { name: 'Open transcript outline' }))

    await page.emulateMedia({ colorScheme: setting.theme, forcedColors: 'active' })
    let forced = await example(page, side, 'streaming')
    for (let name of ['Add files', 'Send']) {
      let { size, border } = await forced.getByRole('button', { name }).evaluate(readPart)
      note('forced', setting, name, `${size}, border ${border}`)
    }
    await picture(setting, 'forced', page, forced.locator('[data-slot="card-footer"]'), 0)
  })
}

const activeName = (page: Page) =>
  page.evaluate(() => {
    let element = document.activeElement
    if (!element || element === document.body) return 'the page'
    let role = element.getAttribute('role') ?? element.tagName.toLowerCase()
    let name = element.getAttribute('aria-label') ?? element.textContent!.trim().replace(/\s+/g, ' ').slice(0, 32)
    return `${role === 'region' || role === 'section' ? 'transcript' : name || role}`
  })

/** Tabs through an example from just before it, naming each stop inside its card. */
async function tabStops(page: Page, preview: Locator) {
  await preview.evaluate((element) => {
    let start = document.createElement('span')
    start.id = 'measured-start'
    start.tabIndex = -1
    element.before(start)
    start.focus({ preventScroll: true })
  })
  let stops: string[] = []
  while (stops.length < 12) {
    await page.keyboard.press('Tab')
    let isInside = await preview.evaluate((element) => {
      let active = document.activeElement
      let isCode = active?.closest('pre, [data-slot="code"], figure') || active?.textContent?.trim() === 'View Code'
      return !isCode && (element.contains(active) || !!active?.closest('[popover], [data-slot="hover-card-content"]'))
    })
    if (!isInside) break
    stops.push(await activeName(page))
  }
  await page.evaluate(() => document.querySelector('#measured-start')?.remove())
  return stops
}

async function readFocus(browser: Browser, setting: Setting) {
  let { side } = setting
  await openDocs(browser, setting, async (page) => {
    let toEnd = (preview: Locator) =>
      preview
        .locator('[data-slot="message-scroller-viewport"]')
        .evaluate((element) => Math.round(element.scrollHeight - element.clientHeight - element.scrollTop))
    for (let id of [
      'anchoring',
      'group-chat',
      'previous-context',
      'streaming',
      'opening-position',
      'load-history',
      'animation',
      'visibility',
    ]) {
      let preview = await example(page, side, id)
      let { title } = spec.examples.find((example) => example.id === id)!
      if (['previous-context', 'opening-position'].includes(id)) {
        // shadcn's jump button turns on a moment after its demo scrolls into view.
        await page.waitForTimeout(800)
        let left = await toEnd(preview)
        let isInert = await preview
          .locator('[data-slot="message-scroller-button"]')
          .evaluate((element) => element.closest('[inert]') !== null)
        note(
          'focus',
          setting,
          `${title}: where it opens`,
          `${left < 2 ? 'at the end' : `${left}px above the end`}, jump button ${isInert ? 'off' : 'on'}`,
        )
      }
      note('focus', setting, `${title}: Tab stops`, (await tabStops(page, preview)).join(' → ') || 'none')
    }

    let streaming = await example(page, side, 'streaming')
    let reset = streaming.getByRole('button', { name: 'Reset stream' })
    await page.keyboard.press('Shift')
    await reset.focus()
    await page.waitForTimeout(700)
    let tooltip = page.locator('[data-slot="tooltip-content"]').filter({ visible: true })
    let isFocused = await reset.evaluate((element) => element === document.activeElement)
    note(
      'focus',
      setting,
      'Reset with nothing to reset',
      isFocused
        ? `takes focus, and ${(await tooltip.count()) ? 'its tooltip shows' : 'no tooltip shows'}`
        : 'takes no focus, so no tooltip',
    )
    await picture(setting, 'reset-at-rest', page, streaming.locator('[data-slot="card-header"]'), 24)
    await streaming.getByRole('button', { name: 'Send' }).focus()
    await page.keyboard.press('Enter')
    await streaming.locator('button[aria-label="Reset stream"]:not([disabled]):not([aria-disabled="true"])').waitFor()
    await reset.focus()
    await page.keyboard.press('Enter')
    await streaming.locator('button[aria-label="Reset stream"]:is([disabled], [aria-disabled="true"])').waitFor()
    await settle(page)
    let after = await activeName(page)
    await picture(setting, 'reset-pressed', page, streaming.locator('[data-slot="card-header"]'), 24)
    await page.keyboard.press('Tab')
    note('focus', setting, 'Reset pressed with Enter', `focus on ${after}, then Tab to ${await activeName(page)}`)

    let tracked = await example(page, side, 'visibility')
    let viewport = tracked.locator('[data-slot="message-scroller-viewport"]')
    await page.keyboard.press('Shift')
    await tracked.getByRole('button', { name: 'Open transcript outline' }).focus()
    await page.waitForTimeout(700)
    let start = await viewport.evaluate((element) => element.scrollTop)
    await picture(setting, 'outline', page, tracked.locator('[data-slot="card"]'), 100)
    await page.keyboard.press('Tab')
    let question = await activeName(page)
    let isQuestion = await page.evaluate(
      () => !!document.activeElement?.closest('[popover], [data-slot="hover-card-content"]'),
    )
    if (isQuestion) {
      await page.keyboard.press('Enter')
      await page.waitForTimeout(900)
    }
    let moved = Math.round((await viewport.evaluate((element) => element.scrollTop)) - start)
    note(
      'focus',
      setting,
      'Outline from the keyboard',
      isQuestion
        ? `Tab to “${question}”, and Enter scrolls the transcript ${moved}px`
        : 'Tab leaves it, so no question can be reached',
    )
  })
}

/** Sets the three sides beside each other at one scale. */
async function writePicture(browser: Browser, name: string) {
  let isNova = name.startsWith('nova ')
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ caption, columns }) => {
        let loaded = await Promise.all(
          columns.map(async ({ title, source }) => {
            let image = new Image()
            image.src = source
            await image.decode()
            return { title, image }
          }),
        )
        let gap = 24
        let canvas = document.createElement('canvas')
        let widths = loaded.map(({ image }) => Math.max(260, image.width))
        canvas.width = gap + widths.reduce((sum, width) => sum + width + gap, 0)
        canvas.height = 84 + Math.max(...loaded.map(({ image }) => image.height)) + gap
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        let left = gap
        for (let [index, { title, image }] of loaded.entries()) {
          context.fillText(title, left, 68)
          context.drawImage(image, left, 84)
          left += widths[index]! + gap
        }
        return canvas.toDataURL('image/webp', 0.85)
      },
      {
        caption: `Message Scroller, ${name}`,
        columns: sides.map((side) => ({
          title: {
            shadcn: isNova ? 'shadcn Nova' : 'shadcn docs (Rhea)',
            before: 'RemixCN before',
            after: 'RemixCN after',
          }[side],
          source: `data:image/png;base64,${shots[name]![side]!.toString('base64')}`,
        })),
      },
    )
    writeFileSync(join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`), Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const jobs = viewports.flatMap((viewport) =>
  themes.flatMap((theme) =>
    sides.flatMap((side) =>
      [readNova, readControls, readFocus].map((job) => () => job(browser, { side, viewport, theme })),
    ),
  ),
)
// Ten pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 10 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
await Promise.all(Object.keys(shots).map((name) => writePicture(browser, name)))
await browser.close()

writeFileSync(
  join(out, 'message-scroller.json'),
  `${JSON.stringify(
    {
      captured,
      reference: { nova: `${values.shadcn}${novaPath}`, docs: `${values.shadcn}${spec.shadcnPath}` },
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      ...tables,
    },
    null,
    1,
  )}\n`,
)

/** One line per value, with the sizes and themes that read alike together. */
function lines(table: keyof typeof tables) {
  return Object.entries(tables[table]).flatMap(([name, places]) => {
    let joined = new Map<string, string[]>()
    for (let at of order) {
      let values = sides.map((side) => places[at]?.[side] ?? 'not read').join(' | ')
      joined.set(values, [...(joined.get(values) ?? []), at])
    }
    return [...joined].map(
      ([values, at]) => `| ${name} | ${at.length === order.length ? 'all' : at.join(', ')} | ${values} |`,
    )
  })
}
const header = (reference: string) => [
  `| What | Size and theme | ${reference} | Before | After |`,
  '| --- | --- | --- | --- | --- |',
]
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Message Scroller beside shadcn's, before and after #1539",
    '',
    `Captured ${captured}. shadcn's build: ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    '## Shared parts beside Nova',
    '',
    `Reference: ${values.shadcn}${novaPath}. RemixCN: the Keeping Context Visible demo.`,
    '',
    ...header('shadcn Nova'),
    ...lines('nova'),
    '',
    "## The demos' controls",
    '',
    `Reference: ${values.shadcn}${spec.shadcnPath}, which draws them in Rhea. Presses land on the middle and just inside each edge: 1px, and 2px on the tabs, which share edges.`,
    '',
    ...header('shadcn docs'),
    ...lines('controls'),
    '',
    '## Tab order and focus',
    '',
    ...header('shadcn docs'),
    ...lines('focus'),
    '',
    '## In forced colors',
    '',
    ...header('shadcn docs'),
    ...lines('forced'),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
