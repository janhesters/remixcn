// Compares the Sidebar blocks and the Sidebar page's demo on shadcn's live
// pages, drawn in Nova, with two RemixCN builds, the one before #1507 and the
// one after it, in headless Chromium. It reads and pictures the column, the
// phone's drawer, the drawer's edge from 640px, the search field, the team
// menu, Sidebar 10's narrow page and its Tab order, counts the pixels between
// rows that reach no row, and presses around the drawer's inner edge by mouse
// and by touch. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1507/sidebar.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes sidebar.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'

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
const titles: Record<Side, string> = { shadcn: 'shadcn (Nova)', before: 'RemixCN before', after: 'RemixCN after' }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = {
  desktop: { width: 1280, height: 800, touch: false },
  drawer: { width: 718, height: 817, touch: false },
  'drawer touch': { width: 718, height: 817, touch: true },
  phone: { width: 390, height: 844, touch: true },
} as const
type Viewport = keyof typeof viewports

type Row = Partial<Record<Side, string>>
const rows: Record<string, Row> = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}

interface Place {
  page: Page
  side: Side
  viewport: Viewport
  theme: Theme
  block: string
}

function note({ side, viewport, theme, block }: Place, read: Record<string, string>) {
  for (let [property, value] of Object.entries(read))
    (rows[`${block}, ${property} | ${viewport} ${theme}`] ??= {})[side] = value
}

async function picture(
  { page, side, viewport, theme, block }: Place,
  state: string,
  clip: { x: number; y: number; width: number; height: number },
) {
  ;(shots[`${block}, ${state}, ${viewport} ${theme}`] ??= {})[side] = await page.screenshot({ clip })
}

/** Runs in the page: a part's box and look, with its colors as the browser paints them. */
function readPart(element: Element) {
  let canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let paint = (surface: string, color: string) => {
    for (let layer of [surface, color]) {
      context.fillStyle = layer
      context.fillRect(0, 0, 1, 1)
    }
    return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3)
  }
  let rgb = (color: string) => {
    let [black, white] = [paint('#000', color), paint('#fff', color)]
    let alpha = 1 - (white[1]! - black[1]!) / 255
    if (alpha <= 0) return 'transparent'
    let own = black.map((byte) => Math.min(255, Math.round(byte / alpha))).join(', ')
    return alpha > 0.995 ? `rgb(${own})` : `rgb(${own}) at ${Math.round(alpha * 100)}%`
  }
  let px = (value: number) => `${Math.round(value * 100) / 100}px`
  let box = element.getBoundingClientRect()
  let style = getComputedStyle(element)
  let seconds = [...new Set(style.transitionDuration.split(', '))].join(', ')
  return {
    size: `${px(box.width)} × ${px(box.height)}`,
    place: `${px(box.x)}, ${px(box.y)}`,
    padding: style.padding,
    gap: style.rowGap === 'normal' ? '0px' : style.rowGap,
    border: style.borderTopWidth === '0px' ? 'none' : `${style.borderTopWidth} ${rgb(style.borderTopColor)}`,
    radius: style.borderRadius,
    fill: rgb(style.backgroundColor),
    color: rgb(style.color),
    text: `${style.fontSize} / ${style.lineHeight}, ${style.fontWeight}`,
    cursor: style.cursor === 'auto' ? 'default' : style.cursor,
    motion:
      seconds === '0s'
        ? 'at once'
        : `${style.transitionProperty}, ${seconds}, ${style.transitionTimingFunction.split(/,(?![^(]*\))/)[0]}`,
  }
}
type Part = keyof ReturnType<typeof readPart>

async function notePart(place: Place, name: string, part: Locator, keys: Part[]) {
  let read = await part.first().evaluate(readPart)
  note(place, Object.fromEntries(keys.map((key) => [`${name}: ${key}`, read[key]])))
}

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

// The docs page holds several examples' drawers and menus, so only an open one counts.
const drawer = '[data-mobile="true"]:not([data-closed])'

async function openDrawer({ page, viewport }: Place) {
  let trigger = page.locator('[data-sidebar="trigger"]').first()
  await (viewports[viewport].touch ? trigger.tap() : trigger.click())
  await page.locator(drawer).waitFor()
  await settle(page)
  return (await page.locator(drawer).boundingBox())!
}

const drawerGone = (page: Page) =>
  page
    .locator(drawer)
    .waitFor({ state: 'hidden', timeout: 1200 })
    .then(
      () => true,
      () => false,
    )

/** Counts, down the middle of every menu's rows, the pixels that reach no row. */
const deadPixels = (page: Page, root: string) =>
  page.evaluate((root) => {
    let dead = 0
    for (let menu of document.querySelectorAll(`${root} [data-sidebar="menu"]`)) {
      let items = [...menu.querySelectorAll(':scope > [data-sidebar="menu-item"]')].filter(
        (item) => item.getBoundingClientRect().bottom < innerHeight - 80,
      )
      for (let [index, item] of items.slice(1).entries()) {
        let above = items[index]!.getBoundingClientRect()
        let box = item.getBoundingClientRect()
        for (let y = Math.round(above.bottom) - 2; y < box.top + 2; y++)
          if (!document.elementFromPoint(box.x + 60, y + 0.5)?.closest('a, button, summary, [role="button"]')) dead++
      }
    }
    return `${dead}px`
  }, root)

type Job = { block: string; path?: [shadcn: string, remixcn: string]; at: Viewport[]; run(place: Place): Promise<void> }

const jobs: Job[] = [
  {
    // The column, its rows, its sub-list, its rail and its account.
    block: 'Sidebar 07',
    at: ['desktop'],
    async run(place) {
      let { page } = place
      let part = (slot: string) => page.locator(`[data-sidebar="${slot}"]`)
      await notePart(place, 'content', part('content'), ['gap'])
      await notePart(place, 'group', part('group'), ['size'])
      await notePart(place, 'second group', part('group').nth(1), ['size', 'place'])
      await notePart(place, 'group label', part('group-label'), ['gap', 'size', 'color', 'text'])
      await notePart(place, 'menu', part('menu').nth(1), ['gap'])
      let row = page.locator('[data-sidebar="menu-button"]', { hasText: /^Models/ })
      await notePart(place, 'section row', row, ['size', 'padding', 'radius', 'color', 'text', 'cursor', 'motion'])
      await notePart(place, 'project link', page.locator('[data-sidebar="menu-button"]', { hasText: 'Travel' }), [
        'size',
        'padding',
        'cursor',
      ])
      await notePart(place, 'project action', part('menu-action').first(), ['cursor', 'motion'])
      await notePart(place, 'sub-list', part('menu-sub'), ['place', 'padding'])
      await notePart(place, 'sub-list link', part('menu-sub-button'), ['size', 'place', 'motion'])
      await notePart(place, 'rail', part('rail'), ['size', 'place', 'cursor', 'motion'])
      note(place, {
        'pixels between rows that reach no row': await deadPixels(page, '[data-slot="sidebar-container"]'),
      })
      await picture(place, 'at rest', { x: 0, y: 0, width: 420, height: 800 })
      await row.hover()
      await settle(page)
      await notePart(place, 'section row, hovered', row, ['fill', 'color'])
      let trigger = part('trigger').first()
      await trigger.hover()
      await settle(page)
      await notePart(place, 'trigger, hovered', trigger, ['fill', 'color'])
      let edge = (await part('rail').boundingBox())!
      await page.mouse.move(edge.x + edge.width / 2, 400)
      await settle(page)
      await picture(place, 'rail hovered', { x: 0, y: 0, width: 420, height: 800 })
      let line = await part('rail').evaluate((rail) => {
        let { left, width } = getComputedStyle(rail, '::after')
        return `${left} into the rail, ${width} wide`
      })
      note(place, { 'rail: hovered line': line })
      await page.mouse.move(900, 600)
      await page.keyboard.press('Shift')
      await row.focus()
      await settle(page)
      await picture(place, 'a row focused', { x: 0, y: 0, width: 420, height: 800 })
    },
  },
  {
    // The Sidebar page's demo: its account's words and its team menu, on both sizes.
    block: 'Demo',
    path: ['/view/base-nova/sidebar-demo', '/docs/components/sidebar/'],
    at: ['desktop', 'phone'],
    async run(place) {
      let { page, viewport, side } = place
      let preview = side === 'shadcn' ? page.locator('body') : page.locator('[data-docs-preview]').first()
      await preview.evaluate((element) => element.scrollIntoView({ block: 'center' }))
      if (viewport === 'phone') {
        await preview.locator('[data-sidebar="trigger"]').first().tap()
        await page.locator(drawer).waitFor()
        await settle(page)
      }
      let root = viewport === 'phone' ? page.locator(drawer) : preview
      let account = root.locator('[data-sidebar="footer"] [data-sidebar="menu-button"]')
      let words = await account.evaluate((button) => {
        let lines = [...button.querySelectorAll('span')].filter((line) => line.children.length === 0)
        return lines.map((line) => {
          let style = getComputedStyle(line)
          return [line.textContent!.trim(), `${style.fontSize} / ${style.lineHeight}, ${style.fontWeight}`] as const
        })
      })
      for (let [text, look] of words) if (text !== 'CN') note(place, { [`account, ${text}`]: look })
      let team = root.locator('[data-sidebar="header"] [data-sidebar="menu-button"]')
      await (viewport === 'phone' ? team.tap() : team.click())
      let menu = page.locator('[role="menu"]:not([data-closed])')
      await menu.waitFor()
      await settle(page)
      note(place, {
        'teams: words': (await menu.locator('[role^="menuitem"]').allInnerTexts())
          .map((text) => text.replace(/\s+/g, ' ').trim())
          .join(' | '),
        'teams: say which is picked': String((await menu.locator('[aria-checked]').count()) > 0),
      })
      await notePart(place, 'teams: menu', menu, ['size'])
      let box = (await team.boundingBox())!
      let top = Math.max(0, box.y - 8)
      await picture(place, 'team menu open', {
        x: Math.max(0, box.x - 8),
        y: top,
        width: Math.min(560, viewports[viewport].width - Math.max(0, box.x - 8)),
        height: Math.min(300, viewports[viewport].height - top),
      })
    },
  },
  ...(['Sidebar 14', 'Sidebar 11'] as const).map((block): Job => ({
    // The drawer's edge from 640px: where each press lands and what it does.
    block,
    at: ['drawer', 'drawer touch'],
    async run(place) {
      let { page, viewport } = place
      let right = block === 'Sidebar 14'
      for (let inside of [-4, 1, 8, 12]) {
        let box = await openDrawer(place)
        let x = right ? box.x + inside : box.x + box.width - inside
        if (inside === -4) {
          let rail = page.locator('[data-sidebar="rail"]')
          let found = (await rail.count())
            ? await rail.last().evaluate((element, sheet) => {
                let { left, right, width } = element.getBoundingClientRect()
                return width === 0
                  ? 'none'
                  : `${Math.round(left)}px to ${Math.round(right)}px, the drawer ${Math.round(sheet.x)}px to ${Math.round(sheet.x + sheet.width)}px`
              }, box)
            : 'none'
          note(place, { 'drawer: rail': found })
          if (viewport === 'drawer') {
            await page.mouse.move(x, 600)
            await settle(page)
            await picture(place, 'drawer edge hovered', { x: 0, y: 0, width: 718, height: 817 })
          }
        }
        let hit = await page.evaluate((x) => {
          let at = document.elementFromPoint(x, 600)
          return at?.closest('[data-sidebar="rail"]') ? 'the rail' : at?.closest('a, button') ? 'a row' : 'no control'
        }, x)
        await (viewport === 'drawer touch' ? page.touchscreen.tap(x, 600) : page.mouse.click(x, 600))
        let closed = await drawerGone(page)
        note(place, {
          [`drawer: a press ${Math.abs(inside)}px ${inside < 0 ? 'outside' : 'inside'} its inner edge`]: `${closed ? 'closes it' : 'leaves it open'} (${hit})`,
        })
        if (!closed) {
          await page.keyboard.press('Escape')
          await drawerGone(page)
        }
      }
      let trigger = page.locator('[data-sidebar="trigger"]').first()
      await openDrawer(place)
      await page.keyboard.press('Escape')
      await drawerGone(page)
      await settle(page)
      note(place, {
        'drawer: Escape': `closes it, focus ${(await trigger.evaluate((element) => element === document.activeElement)) ? 'on' : 'not on'} the trigger`,
      })
    },
  })),
  ...(['Sidebar 01', 'Sidebar 02', 'Sidebar 06'] as const).map((block): Job => ({
    // The search or newsletter field in the phone's drawer.
    block,
    at: ['phone'],
    async run(place) {
      let { page } = place
      await openDrawer(place)
      let field = page.locator(`${drawer} input`).first()
      await notePart(place, 'field', field, ['size', 'fill', 'border', 'radius', 'text'])
      note(place, { 'pixels between rows that reach no row': await deadPixels(page, drawer) })
      await picture(place, 'phone drawer', { x: 0, y: 0, width: 390, height: 844 })
      await field.focus()
      await settle(page)
      await picture(place, 'field focused', { x: 0, y: 0, width: 390, height: 844 })
    },
  })),
  {
    // The phone's drawer with submenus: a tap where two rows meet.
    block: 'Sidebar 08',
    at: ['phone'],
    async run(place) {
      let { page } = place
      await openDrawer(place)
      await picture(place, 'phone drawer', { x: 0, y: 0, width: 390, height: 844 })
      let links = page.locator(`${drawer} [data-sidebar="menu-button"]`)
      await page.evaluate(() =>
        document.addEventListener(
          'click',
          (event) => {
            event.preventDefault()
            event.stopPropagation()
            ;(window as { tapped?: string }).tapped =
              (event.target as Element).closest('a, button, summary')?.textContent?.trim() || 'no row'
          },
          { capture: true },
        ),
      )
      let first = (await links.filter({ hasText: 'Design Engineering' }).boundingBox())!
      let second = (await links.filter({ hasText: /Sales/ }).boundingBox())!
      let missed = 0
      for (let y = first.y + first.height - 2; y <= second.y + 2; y++) {
        await page.touchscreen.tap(first.x + 60, y)
        if ((await page.evaluate(() => (window as { tapped?: string }).tapped)) === 'no row') missed++
      }
      note(place, {
        'taps between two project rows that reach neither': String(missed),
        'pixels between rows that reach no row': await deadPixels(page, drawer),
      })
    },
  },
  {
    // The workspaces' buttons on a wide window, and the page's tiles on the phone.
    block: 'Sidebar 10',
    at: ['desktop', 'phone'],
    async run(place) {
      let { page, viewport } = place
      let tiles = page.locator('[data-slot="sidebar-inset"] > div:last-child > div')
      if (viewport === 'phone') {
        await notePart(place, 'first tile', tiles.first(), ['size'])
        await notePart(place, 'second tile', tiles.nth(1), ['size'])
        await page.keyboard.press('Escape')
        await settle(page)
        await picture(place, 'phone page', { x: 0, y: 0, width: 390, height: 844 })
        return
      }
      await page.keyboard.press('Escape')
      await settle(page)
      let link = page.locator('[data-sidebar="menu-button"]', { hasText: 'Personal Life Management' }).first()
      let item = page.locator('[data-sidebar="menu-item"]').filter({ has: link }).last()
      await link.evaluate((element) => element.scrollIntoView({ block: 'center' }))
      await page.keyboard.press('Shift')
      await link.focus()
      let order: string[] = []
      for (let stop = 0; stop < 2; stop++) {
        await page.keyboard.press('Tab')
        order.push(
          await item.evaluate((item) => {
            let active = document.activeElement!
            if (!item.contains(active)) return 'outside the row'
            let row = item.getBoundingClientRect()
            return active.getBoundingClientRect().x - row.x < row.width / 2 ? 'open its pages' : 'add a page'
          }),
        )
        if (stop === 0) {
          await settle(page)
          let box = (await item.boundingBox())!
          await picture(place, 'workspace row focused', { x: 0, y: box.y - 60, width: 420, height: 160 })
        }
      }
      note(place, { 'workspace: Tab from its link': order.join(', then ') })
    },
  },
]

/** Gives each job a page of its own, so nothing one opened reaches another. */
async function withPage(browser: Browser, side: Side, viewport: Viewport, theme: Theme, job: Job) {
  let { width, height, touch } = viewports[viewport]
  let context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1.5,
    colorScheme: theme,
    hasTouch: touch,
  })
  try {
    let page = await context.newPage()
    page.setDefaultTimeout(10_000)
    let slug = job.block.toLowerCase().replace(' ', '-')
    let [reference, own] = job.path ?? [`/preview/base/${slug}?preset=b0`, `/blocks/view/${slug}/`]
    let path = side === 'shadcn' ? reference : own
    let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
    if (!response?.ok()) throw new Error(`${response?.status()}`)
    await page.locator('[data-slot="sidebar-wrapper"]').first().waitFor({ state: 'attached' })
    await page.evaluate(() => document.fonts.ready)
    // Neither site's pages mark when they hydrated.
    await page.waitForTimeout(1500)
    await job.run({ page, side, viewport, theme, block: job.block })
  } catch (error) {
    throw new Error(`${side} ${job.block}, ${viewport} ${theme}: ${String(error)}`, { cause: error })
  } finally {
    await context.close()
  }
}

/** Sets the three sides beside each other at one scale. */
async function writePicture(browser: Browser, name: string) {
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
        canvas.width = Math.max(900, gap + loaded.reduce((sum, { image }) => sum + image.width + gap, 0))
        canvas.height = 84 + Math.max(...loaded.map(({ image }) => image.height)) + gap
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        let left = gap
        for (let { title, image } of loaded) {
          context.fillText(title, left, 68)
          context.drawImage(image, left, 84)
          left += image.width + gap
        }
        return canvas.toDataURL('image/webp', 0.85)
      },
      {
        caption: name,
        columns: sides.map((side) => ({
          title: titles[side],
          source: `data:image/png;base64,${shots[name]![side]!.toString('base64')}`,
        })),
      },
    )
    let file = `${name.toLowerCase().replaceAll(',', '').replaceAll(' ', '-')}.webp`
    writeFileSync(join(out, 'pairs', file), Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const queue = jobs.flatMap((job) =>
  job.at.flatMap((viewport) =>
    themes.flatMap((theme) => sides.map((side) => () => withPage(browser, side, viewport, theme, job))),
  ),
)
const failures: string[] = []
// Eight pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let job = queue.shift(); job; job = queue.shift())
      await job().catch((error: unknown) => failures.push(String(error)))
  }),
)
if (failures.length) {
  await browser.close()
  throw new Error(`${failures.length} readings failed:\n${failures.join('\n')}`)
}
await Promise.all(Object.keys(shots).map((name) => writePicture(browser, name)))
await browser.close()

const places = Object.keys(viewports).flatMap((viewport) => themes.map((theme) => `${viewport} ${theme}`))
const sorted = Object.fromEntries(Object.entries(rows).sort(([left], [right]) => left.localeCompare(right, 'en')))
writeFileSync(
  join(out, 'sidebar.json'),
  `${JSON.stringify({ captured, reference: values.shadcn, before: values['before-ref'], after: values['after-ref'], rows: sorted }, null, 1)}\n`,
)

/** The rows of one verdict, with the sizes and themes that read alike on one line. */
function lines(verdict: 'fixed' | 'different' | 'same') {
  let joined = new Map<string, string[]>()
  for (let [id, { shadcn = 'none', before = 'none', after = 'none' }] of Object.entries(sorted)) {
    let [property, place] = id.split(' | ') as [string, string]
    if (verdict !== (shadcn !== after ? 'different' : before === after ? 'same' : 'fixed')) continue
    let key = JSON.stringify([property, shadcn, before, after])
    joined.set(key, [...(joined.get(key) ?? []), place])
  }
  return [...joined].map(([key, at]) => {
    let [property, ...cells] = (JSON.parse(key) as string[]).map((cell) => cell.replaceAll('|', '/'))
    return `| ${property} | ${places.filter((place) => at.includes(place)).join(', ')} | ${cells.join(' | ')} |`
  })
}
const header = ['| What | Size and theme | shadcn Nova | Before | After |', '| --- | --- | --- | --- | --- |']
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Sidebar beside shadcn's Nova, before and after #1507",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}/preview/base/ with the preset \`b0\`, and /view/base-nova/sidebar-demo for the demo. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    'Desktop is 1280×800, drawer 718×817, with a mouse and by touch, and phone 390×844 by touch.',
    '',
    '## Changed, and the same as Nova now',
    '',
    ...header,
    ...lines('fixed'),
    '',
    '## Still different from Nova',
    '',
    ...header,
    ...lines('different'),
    '',
    '## The same on all three',
    '',
    ...header,
    ...lines('same'),
    '',
  ].join('\n'),
)
console.log(`Wrote ${out}`)
