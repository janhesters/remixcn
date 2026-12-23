// Measures a component's main demo in headless Chromium for the recorded style
// comparison (#1476): the same code reads shadcn's live page, RemixCN's live
// page and a local build. Each viewport gets a fresh context with a fixed
// clock, time zone and language, and reads each state of the default look in light
// and then in dark: both sites follow the device's color scheme.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { setTimeout as sleep } from 'node:timers/promises'

import type { Browser, BrowserContext, Page, Route } from 'playwright'

import { installHelpers, locatePreview } from './capture.ts'
import { borderSides, focusProperties, normalizeStyles, themeNames, viewportNames } from './style-records.ts'
import type { DemoStyles, PartStyles, RawStyles, SideStyles, ThemeName, ViewportName } from './style-records.ts'
import type { OpenState, Part, Side, StyleSpec } from './style-specs.ts'

declare global {
  interface Window {
    /** The native range's thumb `findThumb` found. */
    __parityThumb?: Element
    /** Whether an element holds more than a label in a script Inter has no letters for. */
    __parityBorrows(element: Element): boolean
  }
}

function installBorrows() {
  window.__parityBorrows = (element) => {
    let text = ((element as HTMLElement).innerText ?? '').replace(/\s+/g, ' ').trim()
    return text.length > 24 && /[\u0590-\u08ff]/.test(text)
  }
}

export const viewportSizes: Record<ViewportName, { width: number; height: number }> = {
  desktop: { width: 1280, height: 800 },
  mobile: { width: 390, height: 844 },
}

/** Demos such as Calendar's show the current month, so every capture reads the same day. */
export const captureTime = '2026-12-22T12:00:00Z'

/**
 * RemixCN names Inter first and loads no font, so what shows depends on the
 * machine. The capture gives it the pinned Inter file Create ships, so every
 * machine measures the default look with Inter installed.
 */
const inter = fileURLToPath(
  new URL('../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
)

export const computedProperties = [
  'display',
  'column-count',
  'height',
  'padding',
  'gap',
  'font-size',
  'font-family',
  'border-radius',
  ...borderSides.flatMap((side) => ['width', 'style', 'color'].map((kind) => `border-${side}-${kind}`)),
  'background-color',
  'background-image',
  'box-shadow',
  'outline-width',
  'outline-style',
  'outline-color',
  'outline-offset',
  'fill',
]

interface Kept {
  status: number
  headers: Record<string, string>
  body: Buffer
}

/**
 * Keeps each file a page loads for the whole run, so fresh contexts don't ask
 * a public site for the same script hundreds of times, which GitHub Pages
 * answers with 429, and every combination reads one deployment.
 */
export function createFileCache() {
  let files = new Map<string, Promise<Kept>>()
  let load = async (route: Route): Promise<Kept> => {
    for (let attempt = 1; ; attempt++) {
      let response = await route.fetch({ timeout: 30_000 })
      if (response.status() === 429 && attempt < 5) {
        await sleep(Math.min(Number(response.headers()['retry-after']) || 5 * attempt, 30) * 1000)
        continue
      }
      let headers = response.headers()
      delete headers['content-encoding']
      delete headers['content-length']
      return { status: response.status(), headers, body: await response.body() }
    }
  }
  return async (route: Route) => {
    let request = route.request()
    if (request.method() !== 'GET') return route.continue()
    // shadcn's pages prefetch every page they link, which no demo shows.
    if (/[?&]_rsc=/.test(request.url())) return route.abort()
    let kept = files.get(request.url())
    if (!kept) {
      kept = load(route)
      files.set(request.url(), kept)
      kept.catch(() => files.delete(request.url()))
    }
    try {
      await route.fulfill(await kept)
    } catch {
      // The page closed, or the file didn't load. The page then shows what's missing.
      await route.abort().catch(() => {})
    }
  }
}

/** Reads each part's raw styles in one go, or null for a part that doesn't show. Runs in the page. */
function readRaw([scope, selectors, properties]: [string, string[], string[]]): (RawStyles | null)[] {
  let roots = [...document.querySelectorAll(scope)]
  return selectors.map((selector) => {
    let [, base, pseudo] = /^(.*?)(::(?:before|after|backdrop))?$/s.exec(selector)!
    let element = base.endsWith('::-webkit-slider-thumb')
      ? window.__parityThumb
      : roots
          .flatMap((root) => [...root.querySelectorAll(base)])
          .find((candidate) => candidate.checkVisibility({ visibilityProperty: true }))
    if (!element) return null
    let computed = getComputedStyle(element, pseudo ?? null)
    if (pseudo && pseudo !== '::backdrop' && (computed.content === 'none' || computed.display === 'none')) return null
    let box = element.getBoundingClientRect()
    let size = (name: 'width' | 'height') => (pseudo ? parseFloat(computed[name]) : box[name])
    return {
      computed: Object.fromEntries(
        properties.map((property) => [property, window.__parity.normalize(computed.getPropertyValue(property))]),
      ),
      width: size('width'),
      height: size('height'),
      svg: element instanceof SVGElement,
      borrowed: window.__parityBorrows(element),
    }
  })
}

/** Ends every running transition and animation at its last frame, apart from the endless ones. */
export async function settle(page: Page) {
  await page.evaluate(async () => {
    let frame = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
    for (let round = 0; round < 3; round++) {
      await frame()
      let running = document.getAnimations().filter((animation) => {
        let end = animation.effect?.getComputedTiming().endTime
        return animation.playState !== 'finished' && end !== Infinity
      })
      if (!running.length) break
      for (let animation of running) animation.finish()
    }
    await frame()
  })
}

const demo = '[data-parity-demo]'

function on(side: Side, part: Part) {
  return typeof part === 'string' ? part : part[side]
}

/**
 * Calls a function, given as text, on a native range's own thumb and says
 * whether it has one. A page can't select it, and asking for its
 * pseudo-element answers with the input's styles, so the browser's debugger
 * hands it over.
 */
export async function withThumb(page: Page, input: string, functionDeclaration: string) {
  let session = await page.context().newCDPSession(page)
  try {
    let { result } = await session.send('Runtime.evaluate', { expression: input })
    let thumb: number | undefined
    let visit = (node: { backendNodeId: number; attributes?: string[]; children?: any[]; shadowRoots?: any[] }) => {
      if (node.attributes?.includes('thumb')) thumb = node.backendNodeId
      for (let child of [...(node.children ?? []), ...(node.shadowRoots ?? [])]) visit(child)
    }
    if (result.objectId) {
      visit((await session.send('DOM.describeNode', { objectId: result.objectId, depth: -1, pierce: true })).node)
    }
    if (thumb === undefined) return false
    let { object } = await session.send('DOM.resolveNode', { backendNodeId: thumb })
    await session.send('Runtime.callFunctionOn', { objectId: object.objectId, functionDeclaration })
    return true
  } finally {
    await session.detach()
  }
}

async function readParts(page: Page, side: Side, parts: Record<string, Part>, scope: string) {
  let selectors = Object.values(parts).map((part) => on(side, part))
  for (let selector of selectors) {
    if (!selector.endsWith('::-webkit-slider-thumb')) continue
    let input = `document.querySelector(${JSON.stringify(`${scope} ${selector.replace(/::.*$/, '')}`)})`
    let found = await withThumb(page, input, 'function () { window.__parityThumb = this }')
    if (!found) await page.evaluate(() => delete window.__parityThumb)
  }
  let raw = await page.evaluate(readRaw, [scope, selectors, computedProperties] as [string, string[], string[]])
  return Object.fromEntries(
    Object.keys(parts).map((name, index): [string, PartStyles] => [name, raw[index] && normalizeStyles(raw[index])]),
  )
}

/** Focuses a control as a keyboard does and says whether it took focus. */
async function focusPart(page: Page, selector: string) {
  return page.evaluate(
    ([scope, selector]) => {
      if (/::[\w-]+$/.test(selector)) return false
      let control = [...document.querySelectorAll<HTMLElement>(`${scope} :is(${selector})`)].find((element) =>
        element.checkVisibility(),
      )
      if (!control?.focus || control.tabIndex < 0) return false
      control.focus({ preventScroll: true })
      return document.activeElement === control && control.matches(':focus-visible')
    },
    [demo, selector] as const,
  )
}

/** Waits until the page draws a theme: shadcn's switches its class a frame or more after the device does. */
export async function showTheme(page: Page, theme: ThemeName) {
  await page.emulateMedia({ colorScheme: theme })
  await page.waitForFunction((theme) => {
    let probe = document.createElement('div')
    probe.style.cssText = 'display: none; background: var(--background)'
    document.documentElement.append(probe)
    let shown = window.__parity.luminance(probe) > 0.5 ? 'light' : 'dark'
    probe.remove()
    return shown === theme
  }, theme)
  await settle(page)
}

/** Reads what the page shows now in light and then in dark, which both sites take from the device. */
async function inThemes<T>(page: Page, read: (theme: ThemeName) => Promise<T>) {
  let results = {} as Record<ThemeName, T>
  for (let theme of themeNames) {
    await showTheme(page, theme)
    results[theme] = await read(theme)
  }
  return results
}

/** The ring each control of the demo draws, on itself or on the part that holds it. */
async function readFocus(page: Page, side: Side, spec: StyleSpec) {
  let styles: Record<ThemeName, Record<string, PartStyles>> = { light: {}, dark: {} }
  // Tab first, so the browser counts the focus that follows as the keyboard's.
  await page.keyboard.press('Tab')
  for (let [name, part] of Object.entries(spec.parts)) {
    let control = name in spec.focusWithin ? spec.focusWithin[name] : part
    if (!control) continue
    // A part that takes focus on one site alone is a difference too, so a part that takes none says so.
    for (let theme of themeNames) styles[theme][name] = null
    if (!(await focusPart(page, on(side, control)))) continue
    let measured = await inThemes(page, () => readParts(page, side, { [name]: part }, demo))
    for (let theme of themeNames) {
      let own = measured[theme][name]
      styles[theme][name] =
        own && Object.fromEntries(Object.entries(own).filter(([property]) => focusProperties.includes(property)))
    }
  }
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  return styles
}

async function openState(page: Page, side: Side, state: OpenState) {
  let shown = page
    .locator(on(side, Object.values(state.parts)[0]).replace(/::[\w-]+$/, ''))
    .filter({ visible: true })
    .first()
  let hovers = state.steps.some((step) => 'hover' in step)
  // A pointer that rests on a trigger before the page listens opens nothing, so it leaves and comes again.
  for (let attempt = 1; ; attempt++) {
    await page.mouse.move(0, 0)
    for (let step of state.steps) {
      if ('press' in step) {
        await page.keyboard.press(step.press)
      } else {
        let [action, part] = Object.entries(step)[0] as ['click' | 'hover' | 'contextMenu', Part]
        let control = page.locator(demo).locator(on(side, part)).filter({ visible: true }).first()
        if (action === 'hover') await control.hover()
        else await control.click({ button: action === 'contextMenu' ? 'right' : 'left' })
      }
      await settle(page)
    }
    try {
      await shown.waitFor({ timeout: hovers ? 3000 : 8000 })
      break
    } catch (error) {
      if (!hovers || attempt === 3) throw error
    }
  }
  await settle(page)
}

/** What the page says about its own look, which the capture checks before it measures. */
export interface Identity {
  url: string
  build: string
  style: string
  radius: string
  font: string
  theme: ThemeName
  width: number
}

export async function readIdentity(page: Page, side: Side, html: string, spec: StyleSpec): Promise<Identity> {
  let read = await page.evaluate((demo) => {
    let shown = document.querySelector(demo)!
    let probe = document.createElement('div')
    probe.style.cssText = 'border-radius: var(--radius); background: var(--background)'
    shown.append(probe)
    let radius = getComputedStyle(probe).borderTopLeftRadius
    let theme = window.__parity.luminance(probe) > 0.5 ? ('light' as const) : ('dark' as const)
    probe.remove()
    return {
      radius,
      font: getComputedStyle(shown).fontFamily.split(',')[0].replace(/["']/g, ''),
      theme,
      width: window.innerWidth,
    }
  }, demo)
  let named = /\\?"styleName\\?"\s*[:=]\s*\\?"([a-z0-9-]+)\\?"|styleName=\\"([a-z0-9-]+)\\"/.exec(html)
  let framed = /^\/view\/([a-z0-9-]+)\//.exec(new URL(page.url()).pathname)
  return {
    url: page.url(),
    build: /data-dpl-id="([^"]+)"/.exec(html)?.[1] ?? 'unknown',
    style: side === 'remixcn' ? spec.style : (framed?.[1] ?? named?.[1] ?? named?.[2] ?? 'unknown'),
    radius: read.radius,
    font: read.font,
    theme: read.theme,
    width: read.width,
  }
}

/** Refuses a page that isn't the default look it's compared as, so a changed site can't pass for a style difference. */
export function checkIdentity(
  identity: Identity,
  spec: Pick<StyleSpec, 'name'> & { style?: StyleSpec['style'] },
  side: Side,
  theme: ThemeName,
  width: number,
) {
  let expected = { ...(spec.style && { style: spec.style }), radius: '10px', theme, width }
  for (let [name, value] of Object.entries(expected)) {
    let own = identity[name as keyof Identity]
    if (own !== value) throw new Error(`${side}'s ${spec.name} page has the ${name} ${own}, not ${value}`)
  }
}

/**
 * Marks the main demo once it runs. Until it hydrates, a demo ignores clicks.
 * React renders a page anew when its server's date isn't the capture's, which
 * drops the mark, so the demo has to keep it for a while.
 */
async function locateDemo(page: Page, side: Side, spec: StyleSpec) {
  for (let attempt = 0; attempt < 10; attempt++) {
    if ((await locatePreview(page, spec.preview[side], 'data-parity-demo', '*')) !== 'missing') {
      let stays = await page.evaluate(async (side) => {
        let marked = document.querySelector('[data-parity-demo]')
        if (!marked) return false
        let runs = () =>
          side === 'remixcn'
            ? !marked.matches('[inert]') && !marked.querySelector('[data-docs-canvas][inert]')
            : [...marked.querySelectorAll('*')].some((element) =>
                Object.keys(element).some((key) => key.startsWith('__reactProps')),
              )
        let since = 0
        let started = performance.now()
        while (performance.now() - started < 5000 && marked.isConnected) {
          await new Promise((done) => requestAnimationFrame(done))
          if (!runs()) since = 0
          else if (!since) since = performance.now()
          else if (performance.now() - since > 150) return true
        }
        return false
      }, side)
      if (stays) return
    }
    await sleep(200)
  }
  throw new Error('the page shows no main demo that runs')
}

const prepared = new WeakSet<BrowserContext>()

/** What every page of a context starts with, added once, since each addition would run again. */
async function prepareContext(context: BrowserContext, side: Side) {
  if (prepared.has(context)) return
  prepared.add(context)
  await context.addInitScript(installHelpers)
  await context.addInitScript(installBorrows)
  if (side === 'remixcn') {
    await context.addInitScript((file) => {
      let face = new FontFace('Inter', `url(data:font/woff2;base64,${file})`, { weight: '100 900' })
      document.fonts.add(face)
      void face.load()
    }, interFile())
  }
  await context.clock.setFixedTime(captureTime)
}

export async function openDemo(context: BrowserContext, side: Side, url: string, spec: StyleSpec) {
  await prepareContext(context, side)
  let page = await context.newPage()
  let response = await page.goto(url, { waitUntil: 'load', timeout: 60_000 })
  if (!response?.ok()) throw new Error(`${url} answered ${response?.status()}`)
  for (let attempt = 0; ; attempt++) {
    await locateDemo(page, side, spec)
    await page.evaluate(async (demo) => {
      document.querySelector(demo)?.scrollIntoView({ block: 'center', behavior: 'instant' })
      // One below the window waits for a scroll to load, so its decoding would never end.
      let images = [...document.querySelectorAll<HTMLImageElement>(`${demo} img`)].filter(
        (image) => image.complete || image.loading !== 'lazy',
      )
      await Promise.all([document.fonts.ready, ...images.map((image) => image.decode().catch(() => {}))])
    }, demo)
    await settle(page)
    if (await page.locator(demo).count()) break
    if (attempt === 5) throw new Error('the main demo keeps rendering anew')
  }
  return { page, html: await response.text() }
}

let interData: string | undefined
function interFile() {
  return (interData ??= readFileSync(inter).toString('base64'))
}

export interface DemoCapture {
  styles: DemoStyles
  identity: Identity
}

export interface MeasureOptions {
  browser: Browser
  spec: StyleSpec
  side: Side
  origin: string
  cache?: (route: Route) => Promise<void>
  /** Shared by every demo of a run: how many pages may be open at once. */
  limit: ReturnType<typeof createLimit>
}

/** Measures a demo in one viewport and both themes: at rest, focused, and opened. */
async function measureViewport({ browser, spec, side, origin, cache }: MeasureOptions, viewport: ViewportName) {
  let context = await browser.newContext({
    viewport: viewportSizes[viewport],
    colorScheme: 'light',
    reducedMotion: 'reduce',
    deviceScaleFactor: 1,
    locale: 'en-US',
    timezoneId: 'UTC',
    serviceWorkers: 'block',
  })
  context.setDefaultTimeout(8_000)
  let stage = 'page'
  try {
    if (cache) await context.route('**/*', cache)
    let { page, html } = await openDemo(context, side, new URL(spec[`${side}Path`], origin).href, spec)
    let captures = await inThemes(page, async (theme): Promise<DemoCapture> => {
      let identity = await readIdentity(page, side, html, spec)
      checkIdentity(identity, spec, side, theme, viewportSizes[viewport].width)
      return { identity, styles: { rest: await readParts(page, side, spec.parts, demo) } }
    })
    let keep = (state: string, read: Record<ThemeName, Record<string, PartStyles>>) => {
      for (let theme of themeNames) captures[theme].styles[state] = read[theme]
    }
    stage = 'focus state'
    keep('focus', await readFocus(page, side, spec))
    for (let state of spec.states) {
      if (state.viewports && !state.viewports.includes(viewport)) continue
      stage = `${state.name} state`
      await openState(page, side, state)
      keep(state.name, await inThemes(page, () => readParts(page, side, state.parts, 'html')))
      if (state.close) await page.locator(on(side, state.close)).filter({ visible: true }).first().click()
      else await page.keyboard.press('Escape')
      await page.mouse.move(0, 0)
      await settle(page)
    }
    return { viewport, captures }
  } catch (error) {
    let [reason] = (error as Error).message.split('\n')
    return { viewport, failure: `${side} · ${spec.name} · ${viewport}: its ${stage} couldn't be measured: ${reason}` }
  } finally {
    await context.close().catch(() => {})
  }
}

export interface SideCapture {
  styles: SideStyles
  identity?: Identity
  /** Each viewport that couldn't be measured, and why. */
  failures: string[]
}

/** Measures one demo on one side in every viewport and theme. A viewport that fails is named, never skipped. */
export async function measureDemo(options: MeasureOptions): Promise<SideCapture> {
  let results = await Promise.all(
    viewportNames.map((viewport) => options.limit(() => measureViewport(options, viewport))),
  )
  let side: SideCapture = { styles: {}, failures: [] }
  for (let { viewport, captures, failure } of results) {
    if (failure) side.failures.push(failure)
    if (!captures) continue
    for (let theme of themeNames) side.styles[`${viewport}-${theme}`] = captures[theme].styles
    side.identity ??= captures.light.identity
  }
  return side
}

/** Lets at most `count` pieces of work run at once, so a run never opens more pages than the machine takes. */
export function createLimit(count: number) {
  let running = 0
  let waiting: (() => void)[] = []
  return async <T>(work: () => Promise<T>): Promise<T> => {
    if (running >= count) await new Promise<void>((start) => waiting.push(start))
    else running++
    try {
      return await work()
    } finally {
      // The next piece takes this one's place, or the place frees up.
      let next = waiting.shift()
      if (next) next()
      else running--
    }
  }
}
