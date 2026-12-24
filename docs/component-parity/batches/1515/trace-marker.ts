// Compares Trace and Marker in shadcn's Nova style with two RemixCN builds, the
// one before #1515 and the one after it, in headless Chromium. shadcn's docs
// pages draw both in Rhea, so the reference for their style is shadcn's own
// example pages with the default preset, which is Nova. The capture copies each
// page's rendered parts into one column of the same width, font and words, so
// only their style and icons can differ. It reads and pictures them at rest,
// under the pointer and with keyboard focus, and presses them with the mouse
// or, on the phone, by touch. On the docs pages it reads every example's icons
// and pictures some examples, and follows the links to a heading on the page by
// click, touch and Enter. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1515/trace-marker.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--component trace|marker]
// It writes trace/ and marker/, each with a JSON file, summary.md and pairs/, into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContext, Page } from 'playwright'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    component: { type: 'string', default: 'trace,marker' },
    out: { type: 'string' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
type Component = 'trace' | 'marker'
const components = values.component!.split(',') as Component[]
for (let component of components) mkdirSync(join(out, component, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Sides<Value> = Partial<Record<Side, Value>>
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const novaPath = (component: Component) => `/preview/base/${component}-example?preset=b0`
const docsPath = (side: Side, page: string) =>
  side === 'shadcn' ? `/docs/components/base/${page}` : `/docs/components/${page}/`
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const scale = 2
const key = (viewport: Viewport, theme: Theme) => `${viewport.name} ${theme}`
const order = viewports.flatMap((viewport) => themes.map((theme) => key(viewport, theme)))

const properties = [
  'size',
  'place',
  'icon',
  'words',
  'padding',
  'border',
  'radius',
  'text',
  'color',
  'opacity',
  'fill',
  'outline',
  'ring',
  'cursor',
  'press',
] as const
type Reading = Record<(typeof properties)[number], string>

/** Runs in the page: builds the column from copies of the page's own parts. */
function buildPanel({ component, width }: { component: Component; width: number }) {
  let isShadcn = document.body.classList.contains('style-nova')
  let slot = (name: string) => `[data-slot="${name}"]`
  let find = (...selectors: string[]) => {
    for (let selector of selectors) {
      let element = document.querySelector<HTMLElement>(selector)
      if (element) return element
    }
    throw new Error(`The page shows no ${selectors.join(' or ')}`)
  }
  let shell = (element: Element, tag = element.tagName, attributes: Record<string, string> = {}) => {
    let copy = document.createElement(tag)
    for (let { name, value } of element.attributes)
      if (/^(class|data-slot|data-variant)$/.test(name)) copy.setAttribute(name, value)
    if (tag.toLowerCase() === 'a') copy.setAttribute('href', '#parity-panel')
    if (tag.toLowerCase() === 'button') copy.setAttribute('type', 'button')
    for (let [name, value] of Object.entries(attributes)) copy.setAttribute(name, value)
    return copy
  }
  let filled = (copy: HTMLElement, ...children: (Node | string)[]) => (copy.append(...children), copy)

  let panel = document.createElement('div')
  panel.id = 'parity-panel'
  // 14px, as in a message, where shadcn's docs show most rows. shadcn's panel takes the size around it.
  panel.style.cssText = `position:fixed;inset:0 auto auto 0;z-index:2147483647;box-sizing:border-box;width:${width}px;padding:20px 16px;display:flex;flex-direction:column;gap:20px;background:var(--background);color:var(--foreground);font-size:14px;line-height:1.5`
  let add = (name: string, root: HTMLElement, part: HTMLElement) => {
    root.setAttribute('data-root', '')
    part.setAttribute('data-part', name)
    panel.append(root)
  }

  if (component === 'trace') {
    let source = find(isShadcn ? '.lucide-terminal' : '[data-docs-example="TraceCollapsibleDemo"] svg')
    let arrow = find(
      isShadcn
        ? '.lucide-arrow-up-right'
        : `[data-docs-example="TraceLink"] a[target] ${slot('trace-title')} ~ ${slot('trace-icon')} svg`,
    )
    // The page's own trace, without a class its example adds, such as a width.
    let list = () => {
      let copy = shell(find(slot('trace')))
      copy.classList.remove('max-w-md')
      return copy
    }
    let icon = (svg: Element) =>
      filled(shell(find(`${slot('trace-line')} > ${slot('trace-icon')}`)), svg.cloneNode(true))
    let description = () => {
      // shadcn's Nova page shows no description, so this is its source's own class list.
      if (!isShadcn) return shell(find(slot('trace-description')))
      let copy = document.createElement('span')
      copy.className = 'cn-trace-description shrink-0 text-muted-foreground/70 tabular-nums'
      copy.setAttribute('data-slot', 'trace-description')
      return copy
    }
    let line = (
      words: string,
      { status, count, trailing }: { status?: string; count?: string; trailing?: boolean } = {},
    ) => {
      let copy = shell(find(slot('trace-line')), 'SPAN', status ? { 'data-status': status } : {})
      copy.append(icon(source), filled(shell(find(slot('trace-title'))), words))
      if (count) copy.append(filled(description(), count))
      if (trailing) copy.append(icon(arrow))
      return copy
    }
    let row = (name: string, part: HTMLElement) => add(name, filled(list(), part), part)
    row('line', line('Ran the test suite'))
    row('line with a count', line('Searched the docs', { count: '4 results' }))
    row('failed line', line('Ran the type check', { status: 'error' }))
    row('line not started', line('Deploy the preview', { status: 'pending', count: '2 steps' }))
    row('link', filled(document.createElement('a'), line('Read the install guide', { trailing: true })))
    panel.querySelector('a')!.href = '#parity-panel'
    let press = document.createElement('button')
    press.type = 'button'
    row('button', filled(press, line('Fetched three pages')))

    let trigger = (words: string, open: boolean, status?: string) => {
      let button = shell(find(slot('trace-collapsible-trigger'), slot('trace-trigger')), 'BUTTON', {
        'aria-expanded': `${open}`,
      })
      button.append(line(words, { status }))
      let chevron = isShadcn && document.querySelector(`${slot('trace-collapsible-trigger')} > ${slot('trace-icon')}`)
      if (chevron) button.append(chevron.cloneNode(true))
      return button
    }
    let collapsible = (button: HTMLElement) =>
      filled(isShadcn ? shell(find(slot('trace-collapsible'))) : document.createElement('div'), button)
    for (let [name, open, status] of [
      ['closed trigger', false],
      ['failed trigger', false, 'error'],
      ['open trigger', true],
    ] as const) {
      let button = trigger(name === 'failed trigger' ? 'Ran the type check' : 'Ran the build', open, status)
      let holder = collapsible(button)
      add(name, filled(list(), holder), button)
      if (!open) continue
      let words = 'The build finished. The site has 32 pages, and every link on them works.'
      let content = shell(find(slot('trace-collapsible-content'), slot('trace-content')), 'DIV', { 'data-open': '' })
      content.style.setProperty('--collapsible-panel-height', 'auto')
      let inner = isShadcn ? filled(shell(find(slot('trace-collapsible-content-inner'))), words) : content
      if (inner === content) content.append(words)
      else content.append(inner)
      inner.setAttribute('data-part', 'panel')
      holder.append(content)
    }
  } else {
    let source = find(isShadcn ? '.lucide-git-branch' : '[data-docs-example="MarkerWithIcon"] svg')
    let parts = (words: string) => [
      filled(shell(find(slot('marker-icon'))), source.cloneNode(true)),
      filled(shell(find(slot('marker-content'))), words),
    ]
    let variant = (name: string, tag = 'DIV') => {
      let element = tag === 'DIV' ? null : document.querySelector(`${tag.toLowerCase()}${slot('marker')}`)
      return shell(element ?? find(`div${slot('marker')}[data-variant="${name}"]`), tag)
    }
    for (let [name, look, tag] of [
      ['marker', 'default', 'DIV'],
      ['bordered marker', 'border', 'DIV'],
      ['separator', 'separator', 'DIV'],
      ['link', 'default', 'A'],
      ['button', 'default', 'BUTTON'],
    ] as const) {
      let words = name === 'separator' ? 'Yesterday' : 'Switched to a new branch'
      let part = variant(look, tag)
      part.append(...(name === 'separator' ? parts(words).slice(1) : parts(words)))
      add(name, part, part)
    }
  }
  let sheet = document.createElement('style')
  // One font on all three, so a width compares the style and not the font (row 9).
  sheet.textContent = '#parity-panel, #parity-panel * { font-family: sans-serif !important }'
  document.head.append(sheet)
  document.body.append(panel)
  let log: string[] = []
  Object.assign(window, { pressed: log })
  panel.addEventListener('click', (event) => {
    event.preventDefault()
    log.push((event.target as Element).closest('button, a')?.getAttribute('data-part') ?? 'nothing')
  })
}

/** Runs in the page: how a part looks now, with its colors as sRGB. */
function readPart(name: string): Reading {
  let element = document.querySelector<HTMLElement>(`#parity-panel [data-part="${name}"]`)!
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let over = (surface: string, color: string) => {
    for (let layer of [surface, color]) {
      context.fillStyle = layer
      context.fillRect(0, 0, 1, 1)
    }
    return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3)
  }
  let rgb = (color: string) => {
    let [black, white] = [over('#000', color), over('#fff', color)]
    let alpha = 1 - (white[1]! - black[1]!) / 255
    if (alpha <= 0) return 'transparent'
    let own = black.map((byte) => Math.min(255, Math.round(byte / alpha))).join(', ')
    return alpha > 0.995 ? `rgb(${own})` : `rgb(${own}) at ${Math.round(alpha * 100)}%`
  }
  let round = (value: number) => Math.round(value * 100) / 100
  let style = getComputedStyle(element)
  let box = element.getBoundingClientRect()
  let owner = element.closest('[data-root]')!.getBoundingClientRect()
  let line = (width: string, kind: string, color: string) =>
    kind === 'none' || width === '0px' ? 'none' : `${width} ${rgb(color)}`
  // Where a part's words or icon paint, from the part's own corner.
  let placeOf = (target: Element | null | undefined) => {
    if (!target) return 'none'
    let own = target.getBoundingClientRect()
    return `${round(own.x - box.x)}, ${round(own.y - box.y)}, ${round(own.width)} × ${round(own.height)}`
  }
  // What a part's own words show, dimmed by every box around them.
  let shown = (target: Element | null) => {
    let alpha = 1
    for (let at = target; at && at.id !== 'parity-panel'; at = at.parentElement)
      alpha *= Number(getComputedStyle(at).opacity)
    return round(alpha)
  }
  let icon = element.querySelector('svg')
  let words = element.querySelector('[data-slot="trace-title"], [data-slot="marker-content"]')
  let count = element.querySelector('[data-slot="trace-description"]')
  let pressable = element.matches('button, a')
  let pattern = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color)\([^)]*\)/
  let ring = style.boxShadow
    .split(/,(?![^(]*\))/)
    .map((layer) => layer.trim())
    .filter((layer) => pattern.test(layer) && layer.replace(pattern, '').trim() !== '0px 0px 0px 0px')
    .map((layer) => `${rgb(layer.match(pattern)![0])} ${layer.replace(pattern, '').trim()}`)
    .join(' and ')
  let taken = 0
  if (pressable)
    for (let y = Math.floor(box.top) - 4; y < box.bottom + 4; y++)
      for (let x = Math.floor(box.left) - 4; x < box.right + 4; x++)
        if (element.contains(document.elementFromPoint(x + 0.5, y + 0.5))) taken++
  let hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
  let cursor = getComputedStyle(hit!).cursor
  let colors = [words ?? element, count].filter((part) => part !== null)
  return {
    size: `${round(box.width)} × ${round(box.height)}`,
    place: `${round(box.x - owner.x)}, ${round(box.y - owner.y)}`,
    icon: placeOf(icon),
    words:
      [words, count]
        .filter((part) => part !== null)
        .map(placeOf)
        .join(' and ') || 'none',
    padding: style.padding,
    border: `${line(style.borderTopWidth, style.borderTopStyle, style.borderTopColor)}, below ${line(style.borderBottomWidth, style.borderBottomStyle, style.borderBottomColor)}`,
    radius: style.borderRadius,
    text: `${getComputedStyle(words ?? element).fontSize} / ${getComputedStyle(words ?? element).lineHeight}`,
    color: colors.map((part) => rgb(getComputedStyle(part).color)).join(' and '),
    opacity: [icon, ...colors]
      .filter((part) => part !== null)
      .map(shown)
      .join(', '),
    fill: rgb(style.backgroundColor),
    outline: line(style.outlineWidth, style.outlineStyle, style.outlineColor),
    ring: ring || 'none',
    // auto over text is the browser's text cursor on plain text and its arrow on a button.
    cursor: pressable ? cursor.replace('auto', 'default') : cursor,
    press: pressable ? `${taken} px²` : 'none',
  }
}

/** Waits until every finite transition ended, so no color reads mid-way. */
const settle = (page: Page) =>
  page.evaluate(async () => {
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    let running = document.getAnimations().filter((animation) => {
      let end = animation.effect?.getComputedTiming().endTime
      return typeof end === 'number' && Number.isFinite(end)
    })
    await Promise.race([
      Promise.allSettled(running.map((animation) => animation.finished)),
      new Promise((done) => setTimeout(done, 1000)),
    ])
  })

interface Report {
  readings: Record<string, Record<string, Sides<Reading>>>
  presses: Record<string, Sides<string>>
  moreContrast: Record<string, Sides<string>>
  pixels: Record<string, Sides<string>>
  icons: Record<string, Sides<string[]>>
}
const report = Object.fromEntries(
  components.map((component) => [component, { readings: {}, presses: {}, moreContrast: {}, pixels: {}, icons: {} }]),
) as unknown as Record<Component, Report>
const links: Record<string, Sides<string>> = {}
const buttons: Record<string, Sides<string>> = {}
const shots: Record<Component, Record<string, Sides<Buffer>>> = { trace: {}, marker: {} }
const drawings: Record<Side, Map<string, string>> = { shadcn: new Map(), before: new Map(), after: new Map() }
const builds = new Set<string>()

function newContext(browser: Browser, viewport: Viewport, theme: Theme): Promise<BrowserContext> {
  return browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: scale,
    colorScheme: theme,
    hasTouch: viewport.touch,
  })
}

async function openPage(context: BrowserContext, side: Side, path: string) {
  let page = await context.newPage()
  // A busy machine takes long to load a page, and no wait here measures anything.
  page.setDefaultTimeout(60_000)
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 60_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page.evaluate(() => document.fonts.ready)
  return page
}

async function openDocs(context: BrowserContext, side: Side, name: string) {
  let page = await openPage(context, side, docsPath(side, name))
  let ready = side === 'shadcn' ? '.preview' : '[data-docs-preview]:not(:has([inert]))'
  await page.locator(ready).first().waitFor({ state: 'attached' })
  // Its Manual panel hides once its tabs run, which moves everything below it.
  if (side !== 'shadcn') await page.locator('[data-docs-ready]').first().waitFor({ state: 'attached' })
  // shadcn's page hydrates its previews without a mark to wait for.
  await page.waitForTimeout(side === 'shadcn' ? 2000 : 300)
  return page
}

const pressables: Record<Component, readonly string[]> = {
  trace: ['link', 'button', 'closed trigger', 'failed trigger', 'open trigger'],
  marker: ['link', 'button'],
}

/** Reads, pictures and presses the column of one side at one size and theme. */
async function readPanel(browser: Browser, component: Component, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  let own = report[component]
  try {
    let page: Page
    if (side === 'shadcn') {
      page = await openPage(context, side, novaPath(component))
      await page.locator(`body.style-nova button[data-slot^="${component}"]`).first().waitFor()
      // Its icons load after its parts.
      for (let icon of component === 'trace' ? ['terminal', 'arrow-up-right'] : ['git-branch'])
        await page.locator(`.lucide-${icon}`).first().waitFor({ state: 'attached' })
      await page.waitForTimeout(500)
    } else page = await openDocs(context, side, component)
    await page.setViewportSize({ width: viewport.width, height: 900 })
    await page.evaluate(buildPanel, { component, width: Math.min(400, viewport.width) })
    await settle(page)
    let at = key(viewport, theme)
    let rows = (own.readings[at] ??= {})
    let note = async (name: string, state: string) => {
      ;(rows[`${name}, ${state}`] ??= {})[side] = await page.evaluate(readPart, name)
    }
    let panel = page.locator('#parity-panel')
    let picture = async (state: string) => {
      ;(shots[component][`${state} ${at}`] ??= {})[side] = await panel.screenshot({ animations: 'disabled' })
    }
    let names = await panel
      .locator('[data-part]')
      .evaluateAll((parts) => parts.map((part) => part.getAttribute('data-part')!))
    for (let name of names) await note(name, 'rest')
    await picture('rest')

    let states: Buffer[] = []
    for (let name of pressables[component]) {
      let part = panel.locator(`[data-part="${name}"]`)
      let box = (await part.boundingBox())!
      let clip = { x: Math.max(0, box.x - 12), y: box.y - 10, width: 232, height: box.height + 20 }
      // A phone has no pointer to rest on a part, so only the desktop reads the hover.
      if (!viewport.touch) {
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
        await settle(page)
        await note(name, 'hover')
        states.push(await page.screenshot({ clip }))
        await page.mouse.move(viewport.width - 1, 899)
      }
      // A key press first, so the focus counts as the keyboard's.
      await page.keyboard.press('Shift')
      await part.evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
      await settle(page)
      await note(name, 'focus')
      states.push(await page.screenshot({ clip }))

      // The middle, and one pixel inside each edge, where the corners don't cut the part.
      let points = [
        [0.5, 0.5],
        [1 / box.width, 0.5],
        [1 - 1 / box.width, 0.5],
        [0.5, 1 / box.height],
        [0.5, 1 - 1 / box.height],
      ].map(([x, y]) => [box.x + box.width * x!, box.y + box.height * y!] as const)
      let took = () =>
        page.evaluate(
          (name) =>
            (window as unknown as { pressed: string[] }).pressed.splice(0).filter((part) => part === name).length,
          name,
        )
      for (let [x, y] of points) await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
      let pointed = await took()
      await part.focus()
      await page.keyboard.press('Enter')
      if (name !== 'link') await page.keyboard.press('Space')
      ;(own.presses[`${name}, ${at}`] ??= {})[side] =
        `${pointed} of 5 ${viewport.touch ? 'taps' : 'clicks'}, ${await took()} of ${name === 'link' ? 1 : 2} keys`
      await part.evaluate((element: HTMLElement) => element.blur())
      if (!viewport.touch) await page.mouse.move(viewport.width - 1, 899)
    }
    ;(shots[component][`states ${at}`] ??= {})[side] = await stack(browser, states, viewport.touch ? 1 : 2)

    if (component === 'trace') {
      await page.emulateMedia({ colorScheme: theme, contrast: 'more' })
      await settle(page)
      let { opacity, color } = await page.evaluate(readPart, 'line not started')
      ;(own.moreContrast[`line not started, ${at}`] ??= {})[side] = `opacity ${opacity}, ${color}`
    }
    await page.emulateMedia({ colorScheme: theme, contrast: null, forcedColors: 'active' })
    await settle(page)
    await picture('forced')
  } finally {
    await context.close()
  }
}

const examplePictures: Record<Component, { name: string; shadcn: string; remixcn: string }[]> = {
  trace: [
    { name: 'status', shadcn: 'status', remixcn: 'TraceStatus' },
    { name: 'link', shadcn: 'link', remixcn: 'TraceLink' },
    { name: 'whole-turn', shadcn: 'whole-turn', remixcn: 'TraceTurn' },
  ],
  marker: [
    { name: 'with-icon', shadcn: 'with-icon', remixcn: 'MarkerWithIcon' },
    { name: 'links-and-buttons', shadcn: 'links-and-buttons', remixcn: 'MarkerLinksAndButtons' },
  ],
}

/** Pictures some whole examples on the docs pages, which shadcn draws in Rhea. */
async function pictureExamples(browser: Browser, component: Component, side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(browser, viewport, theme)
  try {
    let page = await openDocs(context, side, component)
    for (let example of examplePictures[component]) {
      let root = await page.evaluateHandle(
        ({ side, example, component }) => {
          if (side !== 'shadcn')
            return document.querySelector(`[data-docs-example="${example.remixcn}"] [data-docs-preview]`)!
          let heading = document.getElementById(example.shadcn)!
          return [...document.querySelectorAll('.preview')].find(
            (preview) =>
              heading.compareDocumentPosition(preview) & 4 && preview.querySelector(`[data-slot="${component}"]`),
          )!
        },
        { side, example, component },
      )
      let preview = root.asElement()!
      await preview.scrollIntoViewIfNeeded()
      await settle(page)
      let area = await preview.evaluate((element, component) => {
        let boxes = [...element.querySelectorAll(`[data-slot="${component}"]`)].map((part) =>
          part.getBoundingClientRect(),
        )
        let top = Math.min(...boxes.map((box) => box.top))
        return {
          x: Math.min(...boxes.map((box) => box.left)),
          y: top,
          height: Math.max(...boxes.map((box) => box.bottom)) - top,
        }
      }, component)
      let width = Math.min(416, viewport.width)
      ;(shots[component][`${example.name} ${key(viewport, theme)}`] ??= {})[side] = await page.screenshot({
        animations: 'disabled',
        fullPage: true,
        clip: {
          x: Math.max(0, Math.min(area.x - 16, viewport.width - width)),
          y: area.y - 16 + (await page.evaluate(() => scrollY)),
          width,
          height: area.height + 32,
        },
      })
    }
  } finally {
    await context.close()
  }
}

/** Every example of the pages whose icons #1515 owns, by shadcn's heading and RemixCN's export. */
const iconExamples: Record<string, Record<string, string>> = {
  trace: {
    '': 'TraceDemo',
    'trace-line': 'TraceStatic',
    status: 'TraceStatus',
    description: 'TraceDescriptionDemo',
    collapsible: 'TraceCollapsibleDemo',
    'open-state': 'TraceOpen',
    link: 'TraceLink',
    dialog: 'TraceDialog',
    sheet: 'TraceSheet',
    group: 'TraceGroupDemo',
    sources: 'TraceSources',
    'chain-of-thought': 'TraceSteps',
    commit: 'TraceCommit',
    'whole-turn': 'TraceTurn',
  },
  marker: {
    '': 'MarkerDemo',
    status: 'MarkerStatus',
    border: 'MarkerBorder',
    'with-icon': 'MarkerWithIcon',
    'links-and-buttons': 'MarkerLinksAndButtons',
  },
  'code-block': {
    '': 'CodeBlockDemo',
    header: 'CodeBlockWithHeader',
    actions: 'CodeBlockWithActions',
    'show-more': 'CodeBlockShowMore',
    'max-height': 'CodeBlockMaxHeight',
    size: 'CodeBlockSmall',
    trace: 'CodeBlockTrace',
    typeset: 'CodeBlockTypeset',
    'terminal-output': 'CodeBlockTerminalOutput',
    streaming: 'CodeBlockStreaming',
  },
}
const iconsShown: Record<string, Sides<string[]>> = {}

/**
 * Reads the icons each example shows at rest, as the names Lucide gives their
 * shapes on shadcn's pages. A shape no icon of shadcn's has is "own drawing".
 */
async function readIcons(browser: Browser, side: Side, name: string) {
  let context = await newContext(browser, viewports[0], 'light')
  try {
    let page = await openDocs(context, side, name)
    let found = await page.evaluate(
      ({ side, examples }) => {
        let isShadcn = side === 'shadcn'
        // The shapes alone, in one order, since Lucide and RemixCN write their attributes and elements differently.
        let shape = (svg: Element) =>
          [...svg.querySelectorAll('*')]
            .map((part) =>
              [
                part.tagName.toLowerCase(),
                ...['d', 'points', 'cx', 'cy', 'r', 'x1', 'x2', 'y1', 'y2', 'x', 'y', 'width', 'height', 'rx'].flatMap(
                  (name) => (part.hasAttribute(name) ? `${name}=${part.getAttribute(name)}` : []),
                ),
              ]
                .join(' ')
                .replace(/z$/, 'Z'),
            )
            .sort()
            .join('; ')
        let headings = [...document.querySelectorAll('h2[id], h3[id], h4[id]')]
        let result: Record<string, { name: string; shape: string; markup: string }[]> = {}
        for (let [id, exported] of Object.entries(examples)) {
          let preview = isShadcn
            ? [...document.querySelectorAll('.preview')].find((candidate) => {
                let last = headings.filter((heading) => heading.compareDocumentPosition(candidate) & 4).pop()
                return (last?.id ?? '') === id
              })
            : document.querySelector(`[data-docs-example="${exported}"] [data-docs-preview]`)
          if (!preview) throw new Error(`${location.pathname} has no example ${id || 'lead'}`)
          result[exported] = [...preview.querySelectorAll<SVGElement>('svg')]
            .filter((svg) => svg.checkVisibility())
            .map((svg) => ({
              name: svg.getAttribute('class')?.match(/lucide-([\w-]+)/)?.[1] ?? '',
              shape: shape(svg),
              markup: svg.innerHTML,
            }))
        }
        return result
      },
      { side, examples: iconExamples[name]! },
    )
    for (let [example, icons] of Object.entries(found)) {
      ;(iconsShown[`${name}: ${example}`] ??= {})[side] = icons.map((icon) => icon.shape)
      for (let icon of icons) drawings[side].set(icon.name || icon.shape, `${icon.shape}\n${icon.markup}`)
    }
  } finally {
    await context.close()
  }
}

/** The links of the examples to a heading on their page, and one placeholder, which has none. */
const linkTargets = [
  { page: 'marker', remixcn: 'MarkerLinksAndButtons', shadcn: '#links-and-buttons' },
  { page: 'trace', remixcn: 'TraceLink', shadcn: '#link' },
  { page: 'trace', remixcn: 'TraceSteps', shadcn: '#steps' },
  { page: 'trace', remixcn: 'TraceTurn', shadcn: '#turn' },
  { page: 'bubble', remixcn: '#example-right-to-left' },
  { page: 'attachment', remixcn: '#example-content-only' },
  { page: 'navigation-menu', remixcn: '#docs' },
] as const

/** Follows each link by pointer or touch and by Enter, on a fresh page each time. */
async function followLinks(browser: Browser, side: Side, viewport: Viewport, how: 'press' | 'Enter') {
  let context = await newContext(browser, viewport, 'light')
  try {
    await Promise.all(
      linkTargets.map(async (target) => {
        if (!components.includes(target.page === 'trace' ? 'trace' : 'marker')) return
        if (side === 'shadcn' && !('shadcn' in target)) return
        let page = await openDocs(context, side, target.page)
        let link =
          side === 'shadcn'
            ? page.locator(`.preview a[href="${'shadcn' in target ? target.shadcn : ''}"]`).first()
            : target.remixcn.startsWith('#')
              ? page.locator(`[data-docs-preview] a[href="${target.remixcn}"]`).filter({ visible: true }).first()
              : page.locator(`[data-docs-example="${target.remixcn}"] [data-docs-preview] a[href^="#"]`).first()
        await link.evaluate((element) => element.scrollIntoView({ block: 'center' }))
        // RemixCN keeps an example inert until its guard listens.
        await page.waitForFunction((element) => !element!.closest('[inert]'), await link.elementHandle())
        let href = await link.getAttribute('href')
        let start = await page.evaluate(() => scrollY)
        if (how === 'Enter') {
          await link.focus()
          await page.keyboard.press('Enter')
        } else {
          let box = (await link.boundingBox())!
          let point = [box.x + box.width / 2, box.y + box.height / 2] as const
          await (viewport.touch ? page.touchscreen.tap(...point) : page.mouse.click(...point))
        }
        // Long enough for a smooth scroll to end.
        await page.waitForTimeout(700)
        let seen = await page.evaluate(
          ({ href, start }) => {
            let heading = document.getElementById(href.slice(1))
            let header = document.querySelector('header')!.getBoundingClientRect()
            let status = [...document.querySelectorAll('[data-docs-example-status]')]
              .map((one) => one.textContent)
              .join('')
            let active = document.activeElement
            return {
              hash: location.hash,
              heading: heading ? Math.round(heading.getBoundingClientRect().top - header.bottom) : null,
              moved: Math.round(scrollY - start),
              status,
              focus:
                active === document.body || !active
                  ? 'the page'
                  : active.matches(`a[href="${href}"]`)
                    ? 'the link'
                    : active.tagName,
            }
          },
          { href: href!, start },
        )
        await page.keyboard.press('Tab')
        let next = await page.evaluate((href) => {
          let heading = document.getElementById(href.slice(1))
          let active = document.activeElement
          if (!heading || !active) return 'none'
          return heading.compareDocumentPosition(active) & 4 || heading.contains(active)
            ? 'after the heading'
            : 'before the heading'
        }, href!)
        let at = `${target.page} ${href}, ${viewport.name}, ${how === 'Enter' ? 'Enter' : viewport.touch ? 'tap' : 'click'}`
        let id = 'shadcn' in target ? at.replace(` ${href}`, ` ${target.remixcn}`) : at
        let went =
          seen.heading === null
            ? `goes to ${seen.hash}, which the page doesn't have`
            : `goes to ${seen.hash}, heading ${seen.heading}px below the header, next Tab stop ${next}`
        ;(links[id] ??= {})[side] = seen.hash
          ? went
          : `stays, moved ${seen.moved}px, focus on ${seen.focus}${seen.status ? `, says "${seen.status}"` : ''}`
      }),
    )
  } finally {
    await context.close()
  }
}

/** Measures Trace's Replay, Show and Send buttons as the pages ship them, and a small Nova button with Replay's word. */
async function readButtons(browser: Browser, side: Side) {
  let context = await newContext(browser, viewports[0], 'light')
  try {
    let read = async (page: Page, words: string, within: string) => {
      let button = page.locator(`${within} button`).filter({ hasText: words }).first()
      return button.evaluate((element) => {
        let style = getComputedStyle(element)
        let box = element.getBoundingClientRect()
        return `${Math.round(box.width * 100) / 100} × ${box.height}, padding ${style.paddingInlineStart}, cursor ${style.cursor}`
      })
    }
    let page = await openDocs(context, side, 'trace')
    for (let words of ['Replay', 'Show the pnpm output', 'Send message'])
      (buttons[`${words}, on the docs page`] ??= {})[side] = await read(
        page,
        words,
        side === 'shadcn' ? '.preview' : '[data-docs-preview]',
      )
    let same = side === 'shadcn' ? await openPage(context, side, '/preview/base/button-example?preset=b0') : page
    let small =
      side === 'shadcn'
        ? 'button.cn-button-variant-outline.cn-button-size-sm'
        : 'button[data-variant="outline"][data-size="sm"]'
    await same.locator(small).first().waitFor({ state: 'attached' })
    await same.evaluate((small) => {
      let source = document.querySelector<HTMLElement>(small)!
      let copy = document.createElement('button')
      copy.className = source.className
      for (let name of ['data-slot', 'data-variant', 'data-size'])
        if (source.hasAttribute(name)) copy.setAttribute(name, source.getAttribute(name)!)
      copy.textContent = 'Replay'
      copy.style.fontFamily = 'sans-serif'
      let holder = document.createElement('div')
      holder.id = 'same-font'
      holder.append(copy)
      document.body.append(holder)
    }, small)
    ;(buttons['Replay as a small outline button in Nova, in one font'] ??= {})[side] = await read(
      same,
      'Replay',
      '#same-font',
    )
  } finally {
    await context.close()
  }
}

/** Runs `run` on a blank page with `pictures` as decoded images, and gives the canvas it returns. */
async function draw(
  browser: Browser,
  pictures: { title: string; source: Buffer }[],
  options: { columns?: number; caption?: string },
) {
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ pictures, columns, caption }) => {
        let loaded = await Promise.all(
          pictures.map(async ({ title, source }) => {
            let image = new Image()
            image.src = `data:image/png;base64,${source}`
            await image.decode()
            return { title, image }
          }),
        )
        let canvas = document.createElement('canvas')
        let context = canvas.getContext('2d')!
        if (columns) {
          let width = loaded[0]!.image.width
          let rows = Array.from({ length: loaded.length / columns }, (_, row) => loaded[row * columns]!.image.height)
          canvas.width = width * columns
          canvas.height = rows.reduce((sum, height) => sum + height, 0)
          for (let [index, { image }] of loaded.entries()) {
            let top = rows.slice(0, Math.floor(index / columns)).reduce((sum, height) => sum + height, 0)
            context.drawImage(image, (index % columns) * width, top)
          }
          return canvas.toDataURL('image/png')
        }
        let gap = 24
        canvas.width = gap + loaded.reduce((sum, { image }) => sum + image.width + gap, 0)
        canvas.height = 84 + Math.max(...loaded.map(({ image }) => image.height)) + gap
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption!, gap, 32)
        context.font = '22px sans-serif'
        let left = gap
        for (let { title, image } of loaded) {
          context.fillText(title, left, 68)
          context.drawImage(image, left, 84)
          left += image.width + gap
        }
        return canvas.toDataURL('image/webp', 0.85)
      },
      { ...options, pictures: pictures.map(({ title, source }) => ({ title, source: source.toString('base64') })) },
    )
    return Buffer.from(data.split(',')[1]!, 'base64')
  } finally {
    await page.close()
  }
}
const stack = (browser: Browser, pictures: Buffer[], columns: number) =>
  draw(
    browser,
    pictures.map((source) => ({ title: '', source })),
    { columns },
  )

/** Counts the pixels of a build's picture that differ from shadcn's by more than a rounding step. */
async function comparePixels(browser: Browser, component: Component, name: string) {
  let page = await browser.newPage()
  try {
    let shot = shots[component][name]!
    for (let side of ['before', 'after'] as const)
      (report[component].pixels[name] ??= {})[side] = await page.evaluate(
        async (sources) => {
          let pixels = await Promise.all(
            sources.map(async (source) => {
              let image = new Image()
              image.src = `data:image/png;base64,${source}`
              await image.decode()
              let canvas = document.createElement('canvas')
              canvas.width = image.width
              canvas.height = image.height
              let context = canvas.getContext('2d')!
              context.drawImage(image, 0, 0)
              return context.getImageData(0, 0, image.width, image.height)
            }),
          )
          let [left, right] = pixels as [ImageData, ImageData]
          if (left.width !== right.width || left.height !== right.height)
            return `another size, ${right.width} × ${right.height} against ${left.width} × ${left.height}`
          let count = 0
          for (let at = 0; at < left.data.length; at += 4)
            if ([0, 1, 2].some((byte) => Math.abs(left.data[at + byte]! - right.data[at + byte]!) > 8)) count++
          return `${count} of ${left.width * left.height}`
        },
        [shot.shadcn!, shot[side]!].map((picture) => picture.toString('base64')),
      )
  } finally {
    await page.close()
  }
}

/** Draws each shape large, as shadcn, the build before and the build after have it, in one sheet. */
async function drawIconSheet(browser: Browser, component: Component, theme: Theme, names: [string, Sides<string>][]) {
  let page = await browser.newPage({ viewport: { width: 640, height: 400 }, deviceScaleFactor: scale })
  try {
    let [paper, ink] = theme === 'light' ? ['#fff', '#737373'] : ['#0a0a0a', '#a1a1a1']
    let cell = (markup?: string) =>
      markup
        ? `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${markup}</svg>`
        : 'none'
    await page.setContent(
      `<body style="margin:0;background:${paper};color:${ink};font:14px sans-serif"><table cellpadding="8"><tr><th align="left">${component}</th><th>shadcn</th><th>Before</th><th>After</th></tr>${names
        .map(
          ([name, row]) =>
            `<tr><td>${name}</td>${sides.map((side) => `<td align="center" width="110">${cell(row[side])}</td>`).join('')}</tr>`,
        )
        .join('')}</table></body>`,
    )
    let sheet = await page.locator('table').screenshot()
    let encoded = await page.evaluate(
      async (source) => {
        let image = new Image()
        image.src = source
        await image.decode()
        let canvas = document.createElement('canvas')
        canvas.width = image.width
        canvas.height = image.height
        canvas.getContext('2d')!.drawImage(image, 0, 0)
        return canvas.toDataURL('image/webp', 0.85)
      },
      `data:image/png;base64,${sheet.toString('base64')}`,
    )
    writeFileSync(join(out, component, 'pairs', `icons-${theme}.webp`), Buffer.from(encoded.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}

async function runAll(jobs: (() => Promise<unknown>)[], workers: number) {
  let queue = [...jobs]
  await Promise.all(
    Array.from({ length: workers }, async () => {
      for (let job = queue.shift(); job; job = queue.shift()) await job()
    }),
  )
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
// Six pages at a time keep the machine free enough for each to settle.
await runAll(
  [
    ...viewports.flatMap((viewport) =>
      sides.flatMap((side) =>
        // A phone has no keyboard, so Enter runs on the desktop alone.
        (viewport.touch ? (['press'] as const) : (['press', 'Enter'] as const)).map(
          (how) => () => followLinks(browser, side, viewport, how),
        ),
      ),
    ),
    ...(components.includes('trace') ? sides.map((side) => () => readButtons(browser, side)) : []),
    ...sides.flatMap((side) =>
      Object.keys(iconExamples)
        .filter((name) => components.includes(name === 'marker' ? 'marker' : 'trace'))
        .map((name) => () => readIcons(browser, side, name)),
    ),
    ...components.flatMap((component) =>
      viewports.flatMap((viewport) =>
        themes.flatMap((theme) =>
          sides.flatMap((side) => [
            () => readPanel(browser, component, side, viewport, theme),
            () => pictureExamples(browser, component, side, viewport, theme),
          ]),
        ),
      ),
    ),
  ],
  6,
)

const names = new Map([...drawings.shadcn].map(([name, drawing]) => [drawing.split('\n')[0]!, name]))
const nameOf = (shape: string) => names.get(shape) ?? 'own drawing'
const iconRows = Object.entries(iconsShown).sort(([left], [right]) => left.localeCompare(right, 'en'))
const markupOf = (side: Side, shape: string) =>
  [...drawings[side].values()].find((drawing) => drawing.startsWith(`${shape}\n`))?.split('\n')[1]
for (let component of components) {
  let sheet = new Map<string, Sides<string>>()
  for (let [example, row] of iconRows) {
    if (!example.startsWith(`${component}:`) && !(component === 'trace' && example.startsWith('code-block:'))) continue
    let after = row.after!
    for (let [index, shape] of after.entries()) {
      let name = nameOf(shape)
      // Both builds show the same icons in the same places, so the place names the former drawing.
      if (!sheet.has(name))
        sheet.set(name, {
          shadcn: markupOf('shadcn', shape),
          before: markupOf('before', row.before![index]!),
          after: markupOf('after', shape),
        })
    }
  }
  await Promise.all(themes.map((theme) => drawIconSheet(browser, component, theme, [...sheet])))
}
await runAll(
  components.flatMap((component) =>
    Object.keys(shots[component]).flatMap((name) => {
      let isDocs = examplePictures[component].some((example) => name.startsWith(`${example.name} `))
      let title = component === 'trace' ? 'Trace' : 'Marker'
      return [
        async () => {
          let picture = await draw(
            browser,
            sides.map((side) => ({
              title: {
                shadcn: isDocs ? 'shadcn docs (Rhea)' : 'shadcn Nova',
                before: 'RemixCN before',
                after: 'RemixCN after',
              }[side],
              source: shots[component][name]![side]!,
            })),
            { caption: `${title}, ${name}` },
          )
          writeFileSync(join(out, component, 'pairs', `${name.replaceAll(' ', '-')}.webp`), picture)
        },
        ...(isDocs ? [] : [() => comparePixels(browser, component, name)]),
      ]
    }),
  ),
  6,
)
await browser.close()

const sorted = <Value>(record: Record<string, Value>) =>
  Object.fromEntries(Object.entries(record).sort(([left], [right]) => left.localeCompare(right, 'en')))
const table = (first: string, rows: Record<string, Sides<string>>, reference = 'shadcn') => [
  `| ${first} | ${reference} | Before | After |`,
  '| --- | --- | --- | --- |',
  ...Object.entries(sorted(rows)).map(
    ([name, row]) => `| ${name} | ${sides.map((side) => row[side] ?? 'Not there').join(' | ')} |`,
  ),
]

/** Each value that isn't the same on all three, with the sizes and themes that read alike on one line. */
function differences(component: Component, matches: boolean) {
  let joined = new Map<string, string[]>()
  let { readings } = report[component]
  for (let at of order)
    for (let [part, row] of Object.entries(readings[at]!))
      for (let property of properties) {
        let [shadcn, before, after] = sides.map((side) => row[side]![property])
        if ((shadcn === after) !== matches || (matches && before === after)) continue
        let id = `${part}: ${property}|${shadcn}|${before}|${after}`
        joined.set(id, [...(joined.get(id) ?? []), at])
      }
  return [
    '| Part, state: property | Size and theme | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- | --- |',
    ...[...joined].map(([id, places]) => {
      let [part, ...columns] = id.split('|')
      return `| ${part} | ${places.length === order.length ? 'all' : places.join(', ')} | ${columns.join(' | ')} |`
    }),
  ]
}

for (let component of components) {
  let title = component === 'trace' ? 'Trace' : 'Marker'
  let { readings, presses, moreContrast, pixels } = report[component]
  let pages = component === 'trace' ? ['trace', 'code-block'] : ['marker']
  let icons = Object.fromEntries(
    iconRows
      .filter(([example]) => pages.some((name) => example.startsWith(`${name}:`)))
      .map(([example, row]) => [
        example.split(': ')[1]!,
        Object.fromEntries(sides.map((side) => [side, row[side]!.map(nameOf).join(', ')])),
      ]),
  )
  let ownLinks = Object.fromEntries(
    Object.entries(links).filter(([name]) => name.startsWith('trace ') === (component === 'trace')),
  )
  let build = { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] }
  writeFileSync(
    join(out, component, `${component}.json`),
    `${JSON.stringify(
      {
        captured,
        reference: `${values.shadcn}${novaPath(component)}`,
        builds: build,
        readings: Object.fromEntries(order.map((at) => [at, readings[at]!])),
        pixels: sorted(pixels),
        presses: sorted(presses),
        ...(component === 'trace' ? { moreContrast: sorted(moreContrast), buttons } : {}),
        icons,
        links: sorted(ownLinks),
      },
      null,
      1,
    )}\n`,
  )
  writeFileSync(
    join(out, component, 'summary.md'),
    [
      `# ${title} beside shadcn's Nova, before and after #1515`,
      '',
      `Captured ${captured}. Reference: ${values.shadcn}${novaPath(component)}, build ${build.shadcn.join(', ')}. Before: ${build.before}. After: ${build.after}.`,
      '',
      'Each part reads in one font on all three. Places are left, top, then width × height, from the part’s own corner. Opacity lists the icon, the title and the count.',
      '',
      '## Changed, and the same as Nova now',
      '',
      ...differences(component, true),
      '',
      '## Still different from Nova',
      '',
      ...differences(component, false),
      '',
      '## Pixels that differ from Nova',
      '',
      'At two pixels per CSS pixel, by more than 8 of 255 in a channel.',
      '',
      '| Picture | Before | After |',
      '| --- | --- | --- |',
      ...Object.entries(sorted(pixels)).map(([name, row]) => `| ${name} | ${row.before} | ${row.after} |`),
      '',
      '## Presses',
      '',
      'Clicks and taps land on the middle and one pixel inside each edge. Keys are Enter, and Space on a button.',
      '',
      ...table('Part, size and theme', presses, 'shadcn Nova'),
      '',
      '## Icons of the examples',
      '',
      "The icons each docs page shows at rest, named after the icon on shadcn's pages with exactly the same shapes. RemixCN draws a trigger's chevron and Copy's icon without an element of their own, so they aren't in its lists.",
      '',
      ...table('Example', icons, 'shadcn docs'),
      '',
      '## Links',
      '',
      ...table('Link, size and input', ownLinks, 'shadcn docs'),
      '',
      ...(component === 'trace'
        ? [
            '## A line not started, with more contrast',
            '',
            ...table('Size and theme', moreContrast, 'shadcn Nova'),
            '',
            '## Buttons beside a trace',
            '',
            ...table('Button', buttons),
            '',
          ]
        : []),
    ].join('\n'),
  )
}
console.log(`Wrote ${out}`)
