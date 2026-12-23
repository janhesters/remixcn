// Pictures of the comparison (#1476): each page as it opens, and close-ups of
// its parts at four times their size, shadcn's beside RemixCN's. Both sides of
// a pair show the same number of CSS pixels at the same scale, so a pixel that
// differs is a difference and not a crop. `parity:styles --shots <folder>`
// writes them.
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

import type { Browser, BrowserContext, Page, Route } from 'playwright'

import { locatePreview, writePair } from './capture.ts'
import { openDemo, settle, showTheme, viewportSizes } from './style-capture.ts'
import type { createLimit } from './style-capture.ts'
import { themeNames, viewportNames } from './style-records.ts'
import type { ThemeName, ViewportName } from './style-records.ts'
import type { Side, StyleSpec } from './style-specs.ts'
import { specs } from './specs.ts'

/** How many times its size a close-up shows a part. */
export const magnification = 4

interface Closeup {
  /** An example's title. Without one, it's the demo that leads the page. */
  example?: string
  /** What stands in the middle, within the example. */
  part: string
  /** Focuses the part with the keyboard, or opens it with a click. */
  act?: 'focus' | 'open'
  /** Where it shows the docs' own frame instead: the corner where the preview meets its code. */
  frame?: true
}

const frame: Closeup = { part: '', frame: true }

/** What the pages the comparison names show close up. Any other page shows its main demo. */
const closeups: Record<string, Record<string, Closeup>> = {
  button: {
    default: { example: 'Default', part: '[data-slot="button"]' },
    outline: { example: 'Outline', part: '[data-slot="button"]' },
    'outline focused': { example: 'Outline', part: '[data-slot="button"]', act: 'focus' },
    frame,
  },
  input: { input: { part: 'input' }, 'input focused': { part: 'input', act: 'focus' }, frame },
  select: {
    trigger: { part: '[role="combobox"], [data-slot="select-trigger"]' },
    'list open': { part: '[role="combobox"], [data-slot="select-trigger"]', act: 'open' },
    frame,
  },
  checkbox: {
    checkbox: { part: '[role="checkbox"], input[type="checkbox"]' },
    'checkbox focused': { part: '[role="checkbox"], input[type="checkbox"]', act: 'focus' },
    frame,
  },
  card: { card: { part: '[data-slot="card"]' }, frame },
}

/** The pages whose pictures are checked in. */
export const picturedPages = Object.keys(closeups)

interface Box {
  x: number
  y: number
  width: number
  height: number
}

/** The box a close-up shows, once its part is in the middle of the window. Runs in the page. */
function findBox([scope, part, open]: [string, string, boolean]): Box | null {
  let element = [...document.querySelectorAll(`${scope} :is(${part})`)].find((one) => one.checkVisibility())
  if (!element) return null
  let boxes = [element.getBoundingClientRect()]
  if (open)
    for (let popup of document.querySelectorAll('[role="listbox"]'))
      if (popup.checkVisibility()) boxes.push(popup.getBoundingClientRect())
  let [x, y] = [Math.min(...boxes.map((box) => box.x)), Math.min(...boxes.map((box) => box.y))]
  return {
    x,
    y,
    width: Math.max(...boxes.map((box) => box.right)) - x,
    height: Math.max(...boxes.map((box) => box.bottom)) - y,
  }
}

const mark = 'data-parity-shot'

async function prepareCloseup(page: Page, side: Side, spec: StyleSpec, closeup: Closeup): Promise<Box | null> {
  await page.keyboard.press('Escape')
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  if (closeup.frame) {
    let code = {
      shadcn: '[data-slot="component-preview"] [data-slot="code"]',
      remixcn: '[data-docs-lead] [data-docs-code] > summary',
    }[side]
    return page.evaluate((code) => {
      let element = [...document.querySelectorAll(code)].find((one) => one.checkVisibility())
      element?.scrollIntoView({ block: 'center', behavior: 'instant' })
      let box = element?.getBoundingClientRect()
      return box ? { x: box.x, y: box.y - 40, width: 200, height: 120 } : null
    }, code)
  }
  let example = specs.find(({ name }) => name === spec.name)?.examples.find(({ title }) => title === closeup.example)
  let locate = closeup.example ? example?.[side] : spec.preview[side]
  await page.evaluate((mark) => document.querySelector(`[${mark}]`)?.removeAttribute(mark), mark)
  if (!locate || (await locatePreview(page, locate, mark, '*')) === 'missing') return null
  let control = page.locator(`[${mark}]`).locator(closeup.part).filter({ visible: true }).first()
  await control.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
  if (closeup.act === 'open') await control.click()
  if (closeup.act === 'focus') {
    await page.keyboard.press('Tab')
    await control.focus()
  }
  await settle(page)
  return page.evaluate(findBox, [`[${mark}]`, closeup.part, closeup.act === 'open'] as [string, string, boolean])
}

/** The least and the most a close-up shows, in CSS pixels. A larger part shows from its start corner. */
const least = { width: 120, height: 56 }
const most = { width: 300, height: 260 }
const margin = 12

async function shoot(page: Page, box: Box, size: Pick<Box, 'width' | 'height'>, viewport: ViewportName) {
  let window = viewportSizes[viewport]
  let fit = (start: number, length: number, shown: number, room: number) => {
    let from = length + 2 * margin > shown ? start - margin : start - (shown - length) / 2
    return Math.round(Math.max(0, Math.min(from, room - shown)))
  }
  return page.screenshot({
    clip: {
      x: fit(box.x, box.width, size.width, window.width),
      y: fit(box.y, box.height, size.height, window.height),
      ...size,
    },
  })
}

export interface ShotOptions {
  browser: Browser
  spec: StyleSpec
  origins: Record<Side, string>
  /** Serves another site's files a run already loaded. */
  cache: (route: Route) => Promise<void>
  limit: ReturnType<typeof createLimit>
  out: string
}

async function shootViewport({ browser, spec, origins, cache, out }: ShotOptions, viewport: ViewportName) {
  let contexts: BrowserContext[] = []
  let written: string[] = []
  try {
    let open = async (side: Side) => {
      let context = await browser.newContext({
        viewport: viewportSizes[viewport],
        deviceScaleFactor: magnification,
        reducedMotion: 'reduce',
        hasTouch: viewport === 'mobile',
        locale: 'en-US',
        timezoneId: 'UTC',
        serviceWorkers: 'block',
      })
      contexts.push(context)
      context.setDefaultTimeout(10_000)
      if (side === 'shadcn') await context.route('**/*', cache)
      let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
      return (await openDemo(context, side, new URL(path, origins[side]).href, spec)).page
    }
    let [shadcn, remixcn] = await Promise.all([open('shadcn'), open('remixcn')])
    let write = async (theme: ThemeName, name: string, scale: string, shots: Record<Side, Buffer>) => {
      let file = `${spec.name}-${name.replaceAll(' ', '-')}-${viewport}-${theme}.webp`
      let caption = `${spec.name} · ${name} · ${viewportSizes[viewport].width}px · ${theme}${scale}`
      await writePair(browser, out, file, caption, shots, { shadcn: [], remixcn: [] })
      written.push(file)
    }
    for (let theme of themeNames) {
      await Promise.all([shadcn, remixcn].map((page) => showTheme(page, theme)))
      let whole = async (page: Page) => {
        await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
        await settle(page)
        return page.screenshot({ scale: 'css' })
      }
      let [left, right] = await Promise.all([whole(shadcn), whole(remixcn)])
      await write(theme, 'page', '', { shadcn: left, remixcn: right })
      for (let [name, closeup] of Object.entries(closeups[spec.name] ?? { demo: { part: '*' } })) {
        let [first, second] = await Promise.all([
          prepareCloseup(shadcn, 'shadcn', spec, closeup),
          prepareCloseup(remixcn, 'remixcn', spec, closeup),
        ])
        if (!first || !second) throw new Error(`${spec.name}: a page has no ${name} to show close up`)
        let fit = (side: 'width' | 'height') =>
          Math.min(most[side], Math.max(least[side], Math.ceil(Math.max(first[side], second[side])) + 2 * margin))
        let size = { width: fit('width'), height: fit('height') }
        let [one, other] = await Promise.all([
          shoot(shadcn, first, size, viewport),
          shoot(remixcn, second, size, viewport),
        ])
        await write(theme, name, `, ${magnification} times its size`, { shadcn: one, remixcn: other })
      }
    }
  } finally {
    await Promise.all(contexts.map((context) => context.close().catch(() => {})))
  }
  return written
}

/** Writes a page's pictures in both themes and at both widths, and gives their file names. */
export async function writeShots(options: ShotOptions) {
  mkdirSync(join(options.out), { recursive: true })
  let written = await Promise.all(
    viewportNames.map((viewport) => options.limit(() => shootViewport(options, viewport))),
  )
  return written.flat()
}
