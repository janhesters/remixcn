// Compares Navigation Menu on shadcn's docs page, which draws Nova, with two
// RemixCN builds, before and after #1505, in headless Chromium at 1280×800
// with the mouse and at 390×844 with touch. It walks the list and the panels
// with the keys, clicks, hovers and taps the buttons, counts the pixels that
// take a press, follows a switch between two panels frame by frame, and
// measures and pictures the menu in light and dark. It reaches ui.shadcn.com,
// so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1505/navigation-menu.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes navigation-menu.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { BrowserContext, BrowserContextOptions, Locator, Page } from 'playwright'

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
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const viewports = {
  desktop: { width: 1280, height: 800, touch: false },
  phone: { width: 390, height: 844, touch: true },
}
type Size = keyof typeof viewports
type Theme = 'light' | 'dark'

const slot = (name: string) => `[data-slot="navigation-menu${name}"]`
/** The surface a panel shows on: shadcn's popup, or RemixCN's shared viewport. */
const surfaceOf = (side: Side) =>
  side === 'shadcn' ? `nav:not([data-slot]):has(${slot('-content')})` : `${slot('-viewport')}:popover-open`

const builds = new Set<string>()
const browser = await chromium.launch()

type Table = Record<string, Partial<Record<Side, string>>>
const tables: Record<string, Table> = {}
const note = (table: string, row: string, side: Side, value: string) =>
  void (((tables[table] ??= {})[row] ??= {})[side] = value)
const pictures: Record<string, { caption: string; sides: Partial<Record<Side, Buffer[]>> }> = {}
const keep = (name: string, caption: string, side: Side, shots: Buffer[]) =>
  void ((pictures[name] ??= { caption, sides: {} }).sides[side] = shots)

/** Every file of shadcn's page, loaded once and given to each window, since a window of its own starts without a cache. */
const files = new Map<string, Promise<{ status: number; headers: Record<string, string>; body: Buffer }>>()
async function shareFiles(context: BrowserContext) {
  await context.route(`${values.shadcn}/**`, async (route) => {
    let request = route.request()
    if (request.method() !== 'GET') return route.abort()
    let key = `${request.url()} ${request.headers()['rsc'] ?? ''}`
    let file = files.get(key)
    if (!file) {
      file = route.fetch({ timeout: 30_000 }).then(async (response) => ({
        status: response.status(),
        headers: response.headers(),
        body: await response.body(),
      }))
      files.set(key, file)
      file.catch(() => files.delete(key))
    }
    await file.then((found) => route.fulfill(found)).catch(() => route.abort().catch(() => {}))
  })
}

interface View {
  side: Side
  page: Page
  /** The page's nth menu: the demo first, then the Arabic one. */
  menu(nth?: number): Promise<Locator>
}

async function visit(
  side: Side,
  size: Size,
  theme: Theme,
  use: (view: View) => Promise<void>,
  options: BrowserContextOptions = {},
) {
  let { width, height, touch } = viewports[size]
  let context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: touch,
    ...options,
  })
  try {
    if (side === 'shadcn') await shareFiles(context)
    let page = await context.newPage()
    page.setDefaultTimeout(8000)
    let path = side === 'shadcn' ? '/docs/components/base/navigation-menu' : '/docs/components/navigation-menu/'
    let response = await page.goto(new URL(path, origins[side]).href, {
      waitUntil: 'domcontentloaded',
      timeout: 30_000,
    })
    if (!response?.ok()) throw new Error(`${path}: ${response?.status()}`)
    if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    // The menu's script runs once React holds its button, or once RemixCN's preview is no longer inert.
    await page.waitForFunction(
      (trigger) => {
        let button = document.querySelector(trigger)
        if (!button || button.closest('[inert]')) return false
        return (
          button.closest('[data-docs-preview]') || Object.keys(button).some((key) => key.startsWith('__reactProps'))
        )
      },
      slot('-trigger'),
      { timeout: 20_000 },
    )
    await page.waitForTimeout(500)
    await use({
      side,
      page,
      menu: async (nth = 0) => {
        let menu = page.locator(slot('')).nth(nth)
        await menu.evaluate((element) => element.scrollIntoView({ block: 'center' }))
        return menu
      },
    })
  } catch (error) {
    throw new Error(`${side} ${size} ${theme}`, { cause: error })
  } finally {
    await context.close()
  }
}

/** A panel's motion ends well within this. */
const settle = (page: Page) => page.waitForTimeout(450)
const triggers = (menu: Locator) => menu.locator(slot('-trigger')).filter({ visible: true })
/** The first words of what holds focus, and the button whose panel is open. */
const state = (page: Page) =>
  page.evaluate((trigger) => {
    let active = document.activeElement
    // A link's title, without its description.
    let words = (element: Element) => {
      let walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
      return walker.nextNode()?.textContent?.trim() ?? ''
    }
    let focus =
      !active || active === document.body
        ? 'the page'
        : active.closest('[data-slot^="navigation-menu"]')
          ? words(active)
          : 'outside the menu'
    let open = [...document.querySelectorAll(trigger)].find((each) => each.getAttribute('aria-expanded') === 'true')
    return { focus, open: open ? words(open) : 'none' }
  }, slot('-trigger'))
const told = ({ focus, open }: { focus: string; open: string }) => `${focus}; open: ${open}`

/** Focuses a button of the list as the keyboard does, with every panel closed. */
async function start(page: Page, button: Locator) {
  await page.keyboard.press('Escape')
  await settle(page)
  await page.keyboard.press('Shift')
  await button.evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
}
async function walk(page: Page, keys: string[]) {
  let stops: string[] = []
  for (let key of keys) {
    await page.keyboard.press(key)
    await page.waitForTimeout(150)
    stops.push((await state(page)).focus)
  }
  return stops.join(', ')
}

async function listKeys({ side, page, menu }: View) {
  let add = (row: string, value: string) => note('Keyboard, in the list', row, side, value)
  let first = triggers(await menu()).first()
  for (let key of ['Enter', 'Space', 'ArrowDown']) {
    await start(page, first)
    await page.keyboard.press(key)
    await settle(page)
    add(`${key} on Getting started`, told(await state(page)))
  }
  await page.keyboard.press('Shift+Tab')
  await settle(page)
  add('Then Shift+Tab', told(await state(page)))
  await page.keyboard.press('Enter')
  await settle(page)
  add('Then Enter', told(await state(page)))
  await start(page, first)
  add('Arrow Right four times from Getting started', await walk(page, Array(4).fill('ArrowRight')))
  await start(page, first)
  add('Arrow Left from Getting started', await walk(page, ['ArrowLeft']))
  await start(page, first)
  add('End, then Home', await walk(page, ['End', 'Home']))
  let arabic = triggers(await menu(1)).first()
  await start(page, arabic)
  add('Arabic: Arrow Right from the first button', await walk(page, ['ArrowRight']))
  await start(page, arabic)
  add('Arabic: Arrow Left four times', await walk(page, Array(4).fill('ArrowLeft')))
}

async function panelKeys({ side, page, menu }: View) {
  let add = (row: string, value: string) => note('Keyboard, in a panel', row, side, value)
  let first = triggers(await menu()).first()
  let open = async () => {
    await start(page, first)
    await page.keyboard.press('ArrowDown')
    await settle(page)
  }
  await open()
  add('In a panel: Arrow Down three times', await walk(page, Array(3).fill('ArrowDown')))
  await page.keyboard.press('Escape')
  await settle(page)
  add('Escape in a panel', told(await state(page)))
  await open()
  add('In a panel: Tab three times', await walk(page, Array(3).fill('Tab')))
  await settle(page)
  add('The open panel after that', (await state(page)).open)
  await open()
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('ArrowRight')
  await settle(page)
  add('Panel open, Arrow Right to the next button', told(await state(page)))
}

async function mouse({ side, page, menu }: View) {
  let add = (row: string, value: string) => note('Mouse, at 1280×800', row, side, value)
  let buttons = triggers(await menu())
  let away = async () => {
    await page.mouse.move(5, 5)
    await page.keyboard.press('Escape')
    await settle(page)
  }
  let middle = async (part: Locator) => {
    let { x, y, width, height } = (await part.boundingBox())!
    return [Math.round(x + width / 2), Math.round(y + height / 2)] as const
  }
  await away()
  let at = await middle(buttons.first())
  await page.mouse.move(...at)
  await page.waitForTimeout(700)
  add('The pointer rests on Getting started', (await state(page)).open)
  await page.mouse.down()
  await page.mouse.up()
  await settle(page)
  add('Then a click', told(await state(page)))
  await away()
  await page.mouse.move(...at)
  await page.waitForTimeout(700)
  await page.mouse.move(...(await middle(buttons.nth(1))), { steps: 4 })
  await settle(page)
  add('The pointer moves on to Components', (await state(page)).open)
  await page.mouse.move(5, 5)
  await page.waitForTimeout(700)
  add('The pointer leaves', (await state(page)).open)

  // Every pixel of the row's height and the button's width that takes a press meant for it.
  await away()
  let region = await buttons.nth(1).evaluate((button) => {
    let box = button.getBoundingClientRect()
    let hit = (x: number, y: number) => Boolean(document.elementFromPoint(x, y)?.closest('button') === button)
    let count = (length: number, at: (step: number) => boolean) =>
      Array.from({ length: Math.round(length) + 40 }, (_, step) => at(step - 20)).filter(Boolean).length
    let wide = count(box.width, (step) => hit(box.left + step + 0.5, box.top + box.height / 2))
    let tall = count(box.height, (step) => hit(box.left + box.width / 2, box.top + step + 0.5))
    return `${wide} by ${tall}px`
  })
  add('Pixels of Components that take a press', region)
}

async function touch({ side, page, menu }: View) {
  let add = (row: string, value: string) => note('Touch, at 390×844', row, side, value)
  let shown = await menu()
  let buttons = triggers(shown)
  let tap = async (part: Locator, edge = false) => {
    let { x, y, width, height } = (await part.boundingBox())!
    await page.touchscreen.tap(edge ? x + 2 : x + width / 2, edge ? y + 2 : y + height / 2)
    await page.waitForTimeout(700)
  }
  await tap(buttons.first())
  add('A tap on Getting started', (await state(page)).open)
  await tap(buttons.first())
  add('A second tap', (await state(page)).open)
  await tap(buttons.first(), true)
  add('A tap 2px inside its corner', (await state(page)).open)
  let covered = await buttons.nth(1).evaluate((button) => {
    let box = button.getBoundingClientRect()
    return document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)?.closest('button') !== button
  })
  if (covered) add('Then a tap on With Icon', 'the open panel covers it')
  else {
    await tap(buttons.nth(1))
    add('Then a tap on With Icon', (await state(page)).open)
  }
}

/** Colors as the browser paints them, so both sites' color spaces read alike. */
const measure = (part: Locator) =>
  part.evaluate((element: HTMLElement) => {
    let context = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d')!
    let paint = (color: string) => {
      context.clearRect(0, 0, 1, 1)
      context.fillStyle = color
      context.fillRect(0, 0, 1, 1)
      let [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data
      if (alpha === 0) return 'none'
      return `rgb(${red}, ${green}, ${blue}${alpha === 255 ? '' : ` / ${Math.round((alpha! / 255) * 100)}%`})`
    }
    let style = getComputedStyle(element)
    let box = element.getBoundingClientRect()
    let rounded = (value: number) => Math.round(value * 10) / 10
    // Without the empty layers, whose every length is 0.
    let shadows = style.boxShadow
      .split(/,(?![^(]*\))/)
      .filter((layer) => /[1-9]\d*(\.\d+)?px/.test(layer))
      .map((layer) => {
        let color = /^\s*([a-z]+\([^)]*\))/.exec(layer)?.[1] ?? ''
        return `${layer.replace(color, '').trim()} ${paint(color)}`
      })
    return {
      size: `${rounded(box.width)} by ${rounded(box.height)}px`,
      padding: style.padding,
      gap: style.columnGap === 'normal' ? '0px' : style.columnGap,
      corner: style.borderTopLeftRadius,
      border: parseFloat(style.borderTopWidth) ? `${style.borderTopWidth} ${paint(style.borderTopColor)}` : 'none',
      shadow: shadows.join(', ') || 'none',
      background: paint(style.backgroundColor),
      text: `${style.fontSize}, ${style.fontWeight}, ${paint(style.color)}`,
      cursor: style.cursor,
      outline: style.outlineStyle === 'none' ? 'none' : `${style.outlineWidth} ${paint(style.outlineColor)}`,
    }
  })
type Look = keyof Awaited<ReturnType<typeof measure>>

async function noteLook(table: string, part: string, side: Side, element: Locator, looks: Look[]) {
  let found = await measure(element)
  for (let look of looks) note(table, `${part}: ${look}`, side, found[look])
}

/** The menu's part of the preview, with its open panel: one box on every site, so the pictures share a scale. */
async function shoot(page: Page, menu: Locator, size: Size) {
  let { x, y, width } = (await menu.boundingBox())!
  let wide = size === 'desktop' ? 460 : 390
  let left = size === 'desktop' ? Math.max(0, x + width / 2 - 225) : 0
  return page.screenshot({ clip: { x: left, y: y - 16, width: wide, height: 260 } })
}

async function looks(view: View, size: Size, theme: Theme) {
  let { side, page } = view
  let table = `${size === 'desktop' ? '1280×800' : '390×844'}, ${theme}`
  let menu = await view.menu()
  let first = triggers(menu).first()
  let docs = menu.locator(`${slot('-list')} > * > a`).first()
  let shots = [await shoot(page, menu, size)]
  await noteLook(table, 'List', side, menu.locator(slot('-list')), ['size'])
  await noteLook(table, 'Getting started', side, first, [
    'size',
    'padding',
    'gap',
    'corner',
    'background',
    'text',
    'cursor',
  ])
  await noteLook(table, 'Docs link', side, docs, ['size', 'padding', 'gap', 'corner', 'cursor'])
  if (size === 'desktop') {
    await docs.hover()
    await page.waitForTimeout(250)
    await noteLook(table, 'Docs link under the pointer', side, docs, ['background'])
    await page.mouse.move(5, 5)
  }
  await start(page, first)
  await page.waitForTimeout(250)
  await noteLook(table, 'Getting started with focus', side, first, ['background', 'outline', 'shadow'])
  shots.push(await shoot(page, menu, size))
  await page.keyboard.press('Enter')
  await settle(page)
  await noteLook(table, 'Getting started, open', side, first, ['background'])
  let surface = page.locator(surfaceOf(side))
  await noteLook(table, 'Panel', side, surface, ['size', 'corner', 'border', 'shadow', 'background'])
  let content = page.locator(slot('-content')).filter({ visible: true }).first()
  await noteLook(table, 'Panel', side, content, ['padding'])
  let [button, panel] = [(await first.boundingBox())!, (await surface.boundingBox())!]
  note(
    table,
    'Panel: from its button',
    side,
    `${Math.round(panel.x - button.x)}px across, ${Math.round(panel.y - button.y - button.height)}px below`,
  )
  await noteLook(table, 'First link', side, content.locator('a').first(), ['size', 'padding', 'gap', 'corner'])
  shots.push(await shoot(page, menu, size))
  if (size === 'desktop') {
    await page.keyboard.press('Escape')
    await settle(page)
    await triggers(menu).nth(2).hover()
    await page.waitForTimeout(700)
    let iconLink = page.locator(slot('-content')).filter({ visible: true }).first().locator('a').first()
    await noteLook(table, 'With Icon’s first link', side, iconLink, ['size', 'gap'])
  }
  if (size === 'desktop' && theme === 'light') {
    // RemixCN loads no font, so its words are as wide as the machine's own font makes them.
    let same = 'One font on every site, 1280×800, light'
    await page.addStyleTag({ content: '* { font-family: Arial, sans-serif !important; letter-spacing: 0 !important }' })
    await page.waitForTimeout(250)
    await noteLook(same, 'List', side, menu.locator(slot('-list')), ['size'])
    for (let [index, name] of ['Getting started', 'Components', 'With Icon'].entries())
      await noteLook(same, name, side, triggers(menu).nth(index), ['size'])
    await noteLook(same, 'Docs link', side, docs, ['size'])
  }
  keep(
    `${size}-${theme}`,
    `Navigation Menu, ${size} ${theme}: at rest; Getting started with focus; its panel opened with Enter`,
    side,
    shots,
  )
}

/** Follows a switch from Getting started to Components, frame by frame, and pictures it 120ms in. */
async function motion({ side, page, menu }: View) {
  let shown = await menu()
  let buttons = triggers(shown)
  let begin = async () => {
    await page.mouse.move(5, 5)
    await page.keyboard.press('Escape')
    await settle(page)
    await buttons.first().hover()
    await page.waitForTimeout(800)
  }
  await begin()
  await page.evaluate(
    ({ surface, content }) => {
      let frames: { at: number; left: number; width: number; opacity: number[] }[] = []
      let follow = () => {
        let box = document.querySelector(surface)?.getBoundingClientRect()
        let opacity = [...document.querySelectorAll(content)]
          .filter((panel) => panel.getBoundingClientRect().width > 0)
          .map((panel) => Number(getComputedStyle(panel).opacity))
        if (box) frames.push({ at: performance.now(), left: box.left, width: box.width, opacity })
        if (frames.length < 90) requestAnimationFrame(() => setTimeout(follow))
      }
      ;(window as unknown as { frames: typeof frames }).frames = frames
      follow()
    },
    { surface: surfaceOf(side), content: slot('-content') },
  )
  await buttons.nth(1).hover()
  await page.waitForTimeout(1300)
  let read = await page.evaluate(() => {
    let { frames } = window as unknown as {
      frames: { at: number; left: number; width: number; opacity: number[] }[]
    }
    let [first, last] = [frames[0]!, frames.at(-1)!]
    let rests = (frame: typeof first, at: typeof first) =>
      Math.abs(frame.left - at.left) < 0.5 && Math.abs(frame.width - at.width) < 0.5
    let begun = frames.findIndex((frame) => !rests(frame, first))
    let ended = frames.findIndex((frame, index) => index >= begun && rests(frame, last))
    let moving = frames.slice(begun, ended)
    // The frame before the first move is where it starts.
    let from = frames[begun - 1]!.at
    return {
      time: Math.round(frames[ended]!.at - from),
      between: moving.filter((frame) => Math.abs(frame.left - last.left) > 0.5).length,
      both: frames.some(({ opacity }) => opacity.length > 1 && opacity.every((value) => value > 0.05 && value < 0.95)),
      path: `${Math.round(last.left - first.left)}px across, ${Math.round(first.width)}px to ${Math.round(last.width)}px wide`,
    }
  })
  let table = 'A switch from Getting started to Components'
  note(table, 'The panel’s way', side, read.path)
  note(table, 'Until it rests, within a frame or two', side, `${read.time}ms`)
  note(table, 'Frames drawn on the way across', side, read.between ? 'yes, it glides' : 'none, it jumps')
  note(table, 'One panel fades into the next', side, read.both ? 'yes' : 'no, the first goes at once')

  await begin()
  // Every motion that starts from here stands still 120ms in.
  await page.evaluate(() => {
    let hold = () => {
      for (let animation of document.getAnimations()) {
        let length = Number(animation.effect?.getComputedTiming().endTime)
        if (animation.playState !== 'running' || !Number.isFinite(length)) continue
        animation.pause()
        animation.currentTime = Math.min(120, length - 1)
      }
      requestAnimationFrame(hold)
    }
    hold()
  })
  await buttons.nth(1).hover()
  await page.waitForTimeout(500)
  let { x, y } = (await shown.boundingBox())!
  keep('switch', 'Navigation Menu: a switch from Getting started to Components, 120ms in', side, [
    await page.screenshot({ clip: { x: x - 30, y: y - 16, width: 620, height: 420 } }),
  ])
}

async function preference(name: string, { side, page, menu }: View) {
  let shown = await menu()
  let first = triggers(shown).first()
  await start(page, first)
  await noteLook(name, 'Getting started with focus', side, first, ['outline'])
  await page.keyboard.press('Enter')
  await settle(page)
  let surface = page.locator(surfaceOf(side))
  await noteLook(name, 'Panel', side, surface, ['border', 'outline', 'shadow'])
  note(name, 'Panel: motion', side, await surface.evaluate((element) => getComputedStyle(element).transitionDuration))
  let line = await first.evaluate((element) => getComputedStyle(element).textDecorationLine)
  note(name, 'Getting started, open: line', side, line)
  if (name !== 'Forced colors') return
  keep('forced-colors', 'Navigation Menu in forced colors: Getting started’s panel opened with Enter', side, [
    await shoot(page, shown, 'desktop'),
  ])
}

/** Sets each side's pictures, one below the other, beside the other sides' at one scale. */
async function draw(caption: string, columns: { title: string; shots: Buffer[] }[]) {
  let page = await browser.newPage()
  try {
    let data = await page.evaluate(
      async ({ caption, columns }) => {
        let gap = 24
        let loaded = await Promise.all(
          columns.map(async ({ title, shots }) => ({
            title,
            images: await Promise.all(
              shots.map(async (source) => {
                let image = new Image()
                image.src = source
                await image.decode()
                return image
              }),
            ),
          })),
        )
        let wide = loaded[0]!.images[0]!.width
        let tall = loaded[0]!.images.reduce((sum, image) => sum + image.height + gap, 84)
        let canvas = Object.assign(document.createElement('canvas'), {
          width: gap + (wide + gap) * loaded.length,
          height: tall,
        })
        let context = canvas.getContext('2d')!
        context.fillStyle = '#d4d4d4'
        context.fillRect(0, 0, canvas.width, canvas.height)
        context.fillStyle = '#111111'
        context.font = '600 24px sans-serif'
        context.fillText(caption, gap, 32)
        context.font = '22px sans-serif'
        for (let [index, { title, images }] of loaded.entries()) {
          let left = gap + (wide + gap) * index
          context.fillText(title, left, 68)
          let top = 84
          for (let image of images) {
            context.drawImage(image, left, top)
            top += image.height + gap
          }
        }
        return canvas.toDataURL('image/webp', 0.9)
      },
      {
        caption,
        columns: columns.map(({ title, shots }) => ({
          title,
          shots: shots.map((shot) => `data:image/png;base64,${shot.toString('base64')}`),
        })),
      },
    )
    return Buffer.from(data.split(',')[1]!, 'base64')
  } finally {
    await page.close()
  }
}

const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
// One visit first, so the windows after it find shadcn's files.
await visit('shadcn', 'desktop', 'light', async () => {})
// The switch one site at a time, so nothing else slows its frames.
for (let side of sides) await visit(side, 'desktop', 'light', motion)
const jobs = sides.flatMap((side) => [
  () => visit(side, 'desktop', 'light', listKeys),
  () => visit(side, 'desktop', 'light', panelKeys),
  () => visit(side, 'desktop', 'light', mouse),
  () => visit(side, 'phone', 'light', touch),
  ...(['desktop', 'phone'] as const).flatMap((size) =>
    (['light', 'dark'] as const).map((theme) => () => visit(side, size, theme, (view) => looks(view, size, theme))),
  ),
  ...(
    [
      ['Forced colors', { forcedColors: 'active' }],
      ['Reduced motion', { reducedMotion: 'reduce' }],
      ['More contrast', { contrast: 'more' }],
    ] as const
  ).map(
    ([name, options]) =>
      () =>
        visit(side, 'desktop', 'light', (view) => preference(name, view), options),
  ),
])
const failures: unknown[] = []
// Six pages at a time keep the machine free enough for each to settle, and a page that didn't gets one more try.
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let run = jobs.shift(); run; run = jobs.shift()) {
      await run()
        .catch(run)
        .catch((error: unknown) => failures.push(error))
    }
  }),
)
if (failures.length > 0) {
  await browser.close()
  throw new AggregateError(failures, `${failures.length} pages couldn't be read`)
}
await Promise.all(
  Object.entries(pictures).map(async ([name, { caption, sides: shots }]) => {
    let columns = sides.map((side) => ({ title: titles[side], shots: shots[side]! }))
    writeFileSync(join(out, 'pairs', `${name}.webp`), await draw(caption, columns))
  }),
)
await browser.close()

const refs = { shadcn: [...builds].join(', '), before: values['before-ref']!, after: values['after-ref']! }
const order = [
  'Keyboard, in the list',
  'Keyboard, in a panel',
  'Mouse, at 1280×800',
  'Touch, at 390×844',
  'A switch from Getting started to Components',
  'One font on every site, 1280×800, light',
  '1280×800, light',
  '1280×800, dark',
  '390×844, light',
  '390×844, dark',
  'Forced colors',
  'Reduced motion',
  'More contrast',
]
writeFileSync(
  join(out, 'navigation-menu.json'),
  `${JSON.stringify({ captured, reference: values.shadcn, builds: refs, tables: Object.fromEntries(order.map((name) => [name, tables[name]])) }, null, 1)}\n`,
)
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Navigation Menu beside shadcn's Nova",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}, build ${refs.shadcn}. Before: ${refs.before}. After: ${refs.after}.`,
    '',
    'Each keyboard step gives what holds focus, and where it matters the button whose panel is open.',
    '',
    ...order.flatMap((name) => [
      `## ${name}`,
      '',
      `| Part or step | ${sides.map((side) => titles[side]).join(' | ')} |`,
      '| --- | --- | --- | --- |',
      ...Object.entries(tables[name]!).map(
        ([row, cells]) => `| ${row} | ${sides.map((side) => cells[side] ?? 'not there').join(' | ')} |`,
      ),
      '',
    ]),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
