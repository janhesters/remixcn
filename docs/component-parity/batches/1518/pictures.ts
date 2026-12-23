// Pictures the docs page's shared parts on shadcn's site, which draws Nova,
// beside two RemixCN builds, the one before #1518 and the one after it, in
// headless Chromium, at one scale. It also measures with a real pointer and,
// on a phone, touch how far each control reaches on Button, Dialog and
// Accordion. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1518/pictures.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes pairs/<view>-<window>-<theme>.webp, targets.json and targets.md into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Page } from 'playwright'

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
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const themes = ['light', 'dark'] as const
const viewports = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'mobile', width: 390, height: 844 },
] as const
// RemixCN names Inter first and loads no font, so its text is drawn as a reader who has the font sees it.
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')
const interFace = `@font-face { font-family: Inter; src: url(data:font/woff2;base64,${inter}); font-weight: 100 900 }`

/** Where each control is on both sites. The second is RemixCN's, in both builds. */
const controls = {
  'header link': ['header nav a[href="/docs/components"]', '[data-docs-main-nav] a[href$="/docs/components/"]'],
  search: ['header button[data-slot="dialog-trigger"]', '[data-docs-search-trigger]'],
  'theme button': ['header button:has(.sr-only):not([data-slot="popover-trigger"])', '[data-docs-theme-toggle]'],
  'menu button': ['header button[data-slot="popover-trigger"]', '[data-docs-menu-trigger]'],
  'next page link': [
    'h1 ~ * a[href]:last-of-type, h1 ~ a[href]:last-of-type',
    '[data-docs-title-actions] a[rel="next"]',
  ],
  'installation tab': [
    'main [role="tab"][aria-selected="false"]',
    '[data-docs-install-tabs] [role="tab"][aria-selected="false"]',
  ],
  'outline link': ['a[href="#usage"]:not(h2 a)', '[data-docs-toc] a[href="#usage"]'],
} as const
const at = (side: Side, name: keyof typeof controls) => controls[name][side === 'shadcn' ? 0 : 1]

const browser = await chromium.launch()
const builds = new Set<string>()

async function visit(
  side: Side,
  name: string,
  viewport: (typeof viewports)[number],
  theme: (typeof themes)[number],
  scripts = true,
) {
  let phone = viewport.name === 'mobile'
  let context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme: theme,
    reducedMotion: 'reduce',
    hasTouch: phone,
    isMobile: phone,
    javaScriptEnabled: scripts,
  })
  let page = await context.newPage()
  page.setDefaultTimeout(15_000)
  let path = side === 'shadcn' ? `/docs/components/base/${name}` : `/docs/components/${name}/`
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  if (!scripts) return { page, close: () => context.close() }
  if (side !== 'shadcn') {
    await page.addStyleTag({ content: interFace })
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  }
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(1200)
  return { page, close: () => context.close() }
}

/** Opens a popup from its control, again until the page has hydrated and shows it. */
async function openFrom(page: Page, control: string, popup: string) {
  for (let attempt = 0; attempt < 8; attempt++) {
    await page.locator(control).first().click()
    let shown = await page
      .locator(popup)
      .first()
      .waitFor({ timeout: 1500 })
      .then(() => true)
      .catch(() => false)
    if (shown) return page.waitForTimeout(400)
  }
  throw new Error(`${popup} never opened`)
}

/** Brings a heading 90px below the window's top, clear of either header. shadcn's headings end with a # link. */
async function bring(page: Page, heading: string) {
  await page
    .locator('main h2, main h3')
    .filter({ hasText: new RegExp(`^${heading}#?$`) })
    .first()
    .evaluate((node) => window.scrollTo(0, node.getBoundingClientRect().top + scrollY - 90))
  await page.waitForTimeout(300)
}

const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
async function picture(side: Side, viewport: (typeof viewports)[number], theme: (typeof themes)[number]) {
  let { page, close } = await visit(side, 'button', viewport, theme)
  let keep = async (view: string) => {
    ;(shots[`${view}-${viewport.name}-${theme}`] ??= {})[side] = await page.screenshot()
  }
  try {
    await keep('page')
    await bring(page, 'Default')
    await keep('example')
    await bring(page, 'Installation')
    // From the keyboard, so the ring shows on the tab the arrow opened.
    await page.locator('main [role="tab"][aria-selected="true"]').first().focus()
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(300)
    await keep('tabs')
    await page.evaluate(() => window.scrollTo(0, 0))
    if (viewport.name === 'mobile') {
      let menu = side === 'shadcn' ? '[data-slot="popover-content"]' : '[data-docs-menu]:popover-open'
      await openFrom(page, at(side, 'menu button'), menu)
      await keep('menu')
    } else {
      await openFrom(page, at(side, 'search'), side === 'shadcn' ? '[role="dialog"]' : 'dialog[open]')
      await keep('search')
    }
  } finally {
    await close()
  }
}

type Row = Partial<Record<Side, string>>
const targets: Record<string, Row> = {}
/** How far a control takes the pointer from its middle, by the browser's own hit test, then a real press at its reach. */
async function reach(side: Side, name: string, viewport: (typeof viewports)[number]) {
  let { page, close } = await visit(side, name, viewport, 'light')
  try {
    for (let control of Object.keys(controls) as (keyof typeof controls)[]) {
      let found = page.locator(at(side, control)).filter({ visible: true }).first()
      if (!(await found.count())) continue
      // The element itself, since a press that selects a tab changes what its selector finds.
      let target = (await found.elementHandle())!
      await target.evaluate((node) => {
        if (!node.closest('header')) node.scrollIntoView({ block: 'center' })
      })
      await page.waitForTimeout(150)
      let size = await target.evaluate((node) => {
        let box = node.getBoundingClientRect()
        let [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
        let far = (dx: number, dy: number) => {
          let step = 0
          while (step < 600 && node.contains(document.elementFromPoint(x + dx * (step + 0.5), y + dy * (step + 0.5))))
            step += 0.5
          return step
        }
        return { width: far(-1, 0) + far(1, 0), top: y - far(0, -1), height: far(0, -1) + far(0, 1), x }
      })
      // A press just inside the top edge must reach the control too, by mouse, or by a finger on a phone.
      await target.evaluate((node) => {
        node.addEventListener(
          'click',
          (event) => {
            event.preventDefault()
            event.stopImmediatePropagation()
            node.setAttribute('data-parity-pressed', '')
          },
          { capture: true, once: true },
        )
      })
      let [x, y] = [size.x, size.top + 1]
      if (viewport.name === 'mobile') await page.touchscreen.tap(x, y)
      else await page.mouse.click(x, y)
      let pressed = await target.evaluate((node) => node.hasAttribute('data-parity-pressed'))
      ;(targets[`${name} | ${viewport.name} | ${control}`] ??= {})[side] =
        `${Math.round(size.width)} by ${Math.round(size.height)}px${pressed ? '' : ', edge press missed'}`
    }
  } finally {
    await close()
  }
}

/** The components whose records name the page's text size, which their examples' parts without their own inherit. */
const inheriting = ['accordion', 'chart', 'empty', 'progress', 'questionnaire', 'skeleton', 'spinner', 'trace']
const inherited: Record<string, Row> = {}
/** The text an example inherits from the page: its lead preview's computed size and line height, which no script sets. */
async function readInherited(side: Side, name: string, viewport: (typeof viewports)[number]) {
  let row = (inherited[`${name} | ${viewport.name}`] ??= {})
  let opened: Awaited<ReturnType<typeof visit>> | undefined
  try {
    opened = await visit(side, name, viewport, 'light', false)
    let preview = side === 'shadcn' ? '[data-slot="preview"], .preview' : '[data-docs-preview]'
    row[side] = await opened.page
      .locator(preview)
      .first()
      .evaluate((node) => {
        let style = getComputedStyle(node)
        let round = (length: string) => Math.round(parseFloat(length) * 100) / 100
        return `${round(style.fontSize)}px on ${round(style.lineHeight)}px`
      })
  } catch {
    row[side] = 'not read'
  } finally {
    await opened?.close()
  }
}

/** Sets the three sides' pictures beside each other at one scale, with a title above each. */
async function draw(row: Partial<Record<Side, Buffer>>, caption: string) {
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ items, caption }) => {
        let images = await Promise.all(
          items.map(async ({ source }) => {
            let image = new Image()
            image.src = source
            await image.decode()
            return image
          }),
        )
        let canvas = document.createElement('canvas')
        canvas.width = images.reduce((total, image) => total + image.width + 24, 24)
        canvas.height = 84 + Math.max(...images.map((image) => image.height)) + 24
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption, 24, 32)
        context.font = '22px sans-serif'
        let left = 24
        images.forEach((image, index) => {
          context.fillText(items[index]!.title, left, 68)
          context.drawImage(image, left, 84)
          left += image.width + 24
        })
        return canvas.toDataURL('image/webp', 0.82)
      },
      {
        caption,
        items: sides.map((side) => ({
          title: titles[side],
          source: `data:image/png;base64,${row[side]!.toString('base64')}`,
        })),
      },
    )
    return Buffer.from(data.split(',')[1]!, 'base64')
  } finally {
    await page.close()
  }
}

const jobs = [
  ...viewports.flatMap((viewport) =>
    themes.flatMap((theme) => sides.map((side) => () => picture(side, viewport, theme))),
  ),
  ...['button', 'dialog', 'accordion'].flatMap((name) =>
    viewports.flatMap((viewport) => sides.map((side) => () => reach(side, name, viewport))),
  ),
  ...inheriting.flatMap((name) =>
    viewports.flatMap((viewport) => sides.map((side) => () => readInherited(side, name, viewport))),
  ),
]
/** Runs a read again when a slow page ran out of time, and stops the capture once it failed three times. */
async function settle(job: () => Promise<void>) {
  for (let attempt = 1; ; attempt++) {
    try {
      let started = Date.now()
      await job()
      console.log(`${jobs.length} reads left, the last took ${Date.now() - started}ms`)
      return
    } catch (error) {
      if (attempt === 3) throw error
      console.log(`Reading again: ${String(error).split('\n')[0]}`)
    }
  }
}

// Six pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await settle(job)
  }),
)
for (let [name, row] of Object.entries(shots)) {
  writeFileSync(join(out, 'pairs', `${name}.webp`), await draw(row, `Button's page, ${name.replaceAll('-', ', ')}`))
}
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
await browser.close()

const ordered = Object.entries(targets).sort(([left], [right]) => left.localeCompare(right, 'en'))
const refs = { shadcn: [...builds].join(', '), before: values['before-ref'], after: values['after-ref'] }
writeFileSync(
  join(out, 'targets.json'),
  `${JSON.stringify({ captured, builds: refs, targets: Object.fromEntries(ordered), inherited }, null, 1)}\n`,
)
writeFileSync(
  join(out, 'targets.md'),
  [
    '# The docs page’s press areas and inherited text',
    '',
    `Captured ${captured}. shadcn build ${refs.shadcn}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    '## How far each control takes a press',
    '',
    'Each size is what the browser’s own hit test gives from the control’s middle. A real mouse press, or on a phone a real tap, 1px inside the top of that area reached the control unless a cell says it missed.',
    '',
    '| Page | Window | Control | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- | --- | --- |',
    ...ordered.map(([name, row]) => `| ${name} | ${sides.map((side) => row[side] ?? 'not there').join(' | ')} |`),
    '',
    '## The text an example inherits from its page',
    '',
    '| Page | Window | shadcn Nova | Before | After |',
    '| --- | --- | --- | --- | --- |',
    ...Object.entries(inherited)
      .sort(([left], [right]) => left.localeCompare(right, 'en'))
      .map(([name, row]) => `| ${name} | ${sides.map((side) => row[side]).join(' | ')} |`),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}: ${Object.keys(shots).length} pictures, ${ordered.length} controls`)
