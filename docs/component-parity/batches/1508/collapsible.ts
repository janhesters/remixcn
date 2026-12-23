// Compares Collapsible's five examples, AI Elements' File Tree and the panels of
// Trace, Code Block and Sidebar 11 on shadcn's live pages with two RemixCN
// builds, the one before #1508 and the one after it, in headless Chromium. It
// reads sizes, colors and icons, watches each panel frame by frame as it opens
// and closes, presses rows at their edges with a mouse and by touch, and works
// them from the keyboard. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1508/collapsible.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes collapsible.json, summary.md and pairs/ into the folder --out names.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, BrowserContext, Locator, Page } from 'playwright'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
    only: { type: 'string', default: '' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = {
  desktop: { width: 1280, height: 800, touch: false },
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

/** Pictures a part with some room around it. */
async function picture({ page, side, viewport, theme, block }: Place, state: string, part: Locator) {
  await settle(page)
  let box = (await part.boundingBox())!
  let x = Math.max(0, box.x - 12)
  let y = Math.max(0, box.y - 12)
  let clip = {
    x,
    y,
    width: Math.min(viewports[viewport].width - x, box.width + 24),
    height: Math.min(viewports[viewport].height - y, box.height + 24),
  }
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

/** Puts an example's top 140px below the window's, clear of both sites' headers. */
const raise = (part: Locator) =>
  part.evaluate((element) => scrollBy({ top: element.getBoundingClientRect().top - 140, behavior: 'instant' }))

const press = ({ viewport }: Place, part: Locator) => (viewports[viewport].touch ? part.tap() : part.click())

/** Presses a trigger only when its panel isn't as asked. */
const show = async (place: Place, trigger: Locator, open: boolean) => {
  if ((await trigger.getAttribute('aria-expanded')) !== String(open)) await press(place, trigger)
}

const rest = async ({ page }: Place) => {
  await page.mouse.move(2, 2)
  await settle(page)
}

/** Presses a trigger and reads its panel's height on every frame until it rests. */
async function watch(trigger: Locator) {
  let read = await trigger.evaluate(async (trigger: HTMLElement) => {
    // The trigger names its panel only while it's open.
    let panel: HTMLElement | null = null
    let find = () => (panel = document.getElementById(trigger.getAttribute('aria-controls') ?? '') ?? panel)
    let height = () => find()?.getBoundingClientRect().height ?? 0
    let first = height()
    let seen: number[] = []
    let moves = ''
    trigger.click()
    for (let start = performance.now(); performance.now() - start < 450;) {
      await new Promise((done) => requestAnimationFrame(done))
      seen.push(height())
      for (let motion of find()?.getAnimations() ?? [])
        if (motion instanceof CSSTransition && motion.transitionProperty === 'height')
          moves = `${motion.effect!.getComputedTiming().duration}ms`
    }
    let last = seen.at(-1)!
    let between = seen.filter((value) => Math.abs(value - first) > 0.5 && Math.abs(value - last) > 0.5).length
    return { changed: Math.abs(first - last) > 0.5, between, moves }
  })
  if (!read.changed) return 'nothing moved'
  return read.between ? `moves over ${read.moves || 'some frames'}` : 'at once'
}

async function noteMotion(place: Place, trigger: Locator, name = 'panel') {
  if (place.theme === 'dark') return
  let open = (await trigger.getAttribute('aria-expanded')) === 'true'
  let first = await watch(trigger)
  let second = await watch(trigger)
  note(place, { [`${name}: opens`]: open ? second : first, [`${name}: closes`]: open ? first : second })
}

/** What Enter and Space do on a focused trigger. */
async function noteKeys(place: Place, trigger: Locator) {
  if (place.theme === 'dark') return
  let read: string[] = []
  for (let key of ['Enter', 'Space']) {
    let before = await trigger.getAttribute('aria-expanded')
    await trigger.press(key)
    await place.page.waitForTimeout(60)
    read.push(`${key} ${(await trigger.getAttribute('aria-expanded')) === before ? 'does nothing' : 'toggles'}`)
  }
  await settle(place.page)
  note(place, { keys: read.join(', ') })
}

/** Presses a trigger 1px inside each of its edges, by mouse or by touch. */
async function noteEdges(place: Place, trigger: Locator, state = trigger) {
  if (place.theme === 'dark') return
  let { page, viewport } = place
  let missed: string[] = []
  for (let edge of ['top', 'bottom', 'left', 'right']) {
    let box = (await trigger.boundingBox())!
    let x = edge === 'left' ? box.x + 1 : edge === 'right' ? box.x + box.width - 1 : box.x + box.width / 2
    let y = edge === 'top' ? box.y + 1 : edge === 'bottom' ? box.y + box.height - 1 : box.y + box.height / 2
    let before = await state.getAttribute('aria-expanded')
    await (viewports[viewport].touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
    await page.waitForTimeout(60)
    await settle(page)
    if ((await state.getAttribute('aria-expanded')) === before)
      missed.push(`${edge} while ${before === 'true' ? 'open' : 'closed'}`)
  }
  note(place, {
    'presses 1px inside its four edges that toggle it': `${4 - missed.length} of 4${missed.length ? `, not the ${missed.join(' or the ')}` : ''}`,
  })
}

/** An icon's drawing, with how it turns. */
async function readIcon(icon: Locator) {
  return icon.first().evaluate((svg) => {
    let shape = [...svg.querySelectorAll('path')].map((path) => path.getAttribute('d')).join(' ')
    // A 24 by 24 drawing fills the shorter side of its box.
    let { width, height } = svg.getBoundingClientRect()
    let style = getComputedStyle(svg)
    let matrix = new DOMMatrix(style.transform === 'none' ? undefined : style.transform)
    let angle = Math.round((Math.atan2(matrix.b, matrix.a) * 180) / Math.PI)
    let own = style.rotate === 'none' ? 0 : parseFloat(style.rotate)
    return {
      shape,
      size: `${Math.round(Math.min(width, height) * 10) / 10}px`,
      turned: `${Math.abs(angle + own)}°`,
      turns: style.transitionDuration.split(', ').every((time) => time === '0s')
        ? 'at once'
        : `over ${style.transitionDuration.split(', ')[0]}`,
    }
  })
}

/** Counts the pixels down the middle of a list that reach none of its rows. */
const deadPixels = (list: Locator) =>
  list.evaluate((list) => {
    let rows = [...list.querySelectorAll('button, a, [data-slot="file-tree-row"]')].filter(
      (row) => row.getBoundingClientRect().height > 0,
    )
    let boxes = rows.map((row) => row.getBoundingClientRect())
    let dead = 0
    for (let y = Math.ceil(boxes[0]!.top); y < boxes.at(-1)!.bottom - 1; y++) {
      let at = document.elementFromPoint(boxes[0]!.x + boxes[0]!.width / 2, y + 0.5)
      if (!rows.some((row) => row.contains(at))) dead++
    }
    return `${dead}px`
  })

type Path = [shadcn: string, remixcn: string]
type Job = {
  block: string
  path: Path
  at: Viewport[]
  reduced?: boolean
  run(place: Place): Promise<void>
}

const collapsiblePage: Path = ['/docs/components/base/collapsible', '/docs/components/collapsible/']
const treePage: Path = ['/docs/ai-elements/base/file-tree', '/docs/ai-elements/file-tree/']
const both: Viewport[] = ['desktop', 'phone']

/** An example's preview: by its place on shadcn's page, by its name on RemixCN's. */
function example({ page, side }: Place, index: number, name: string) {
  return side === 'shadcn'
    ? page.locator('[data-slot="preview"]').nth(index)
    : page.locator(`[data-docs-example="${name}"] [data-docs-preview]`)
}

const triggerLook: Part[] = ['size', 'padding', 'radius', 'fill', 'color', 'text', 'cursor']

/** One Collapsible example: at rest, open and focused, and in light its motion, keys and edges. */
const disclosure = (block: string, index: number, name: string, root: string): Job => ({
  block,
  path: collapsiblePage,
  at: both,
  async run(place) {
    let { page } = place
    let part = example(place, index, name).locator(root).first()
    let trigger = part.locator('button[aria-expanded]').first()
    await raise(part)
    await notePart(place, 'trigger', trigger, triggerLook)
    await noteMotion(place, trigger)
    await noteKeys(place, trigger)
    await noteEdges(place, trigger)
    await show(place, trigger, false)
    await rest(place)
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
    await picture(place, 'closed', part)
    await show(place, trigger, true)
    await raise(part)
    await rest(place)
    let icon = await readIcon(trigger.locator('svg'))
    note(place, { 'icon: size': icon.size, 'icon, open: drawing': icon.shape, 'icon, open: turned': icon.turned })
    if (block === 'Basic') note(place, { 'icon: turns': icon.turns })
    if (block === 'Settings') await notePart(place, 'field', part.locator('input'), ['size', 'radius', 'padding'])
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
    await picture(place, 'open', part)
    await page.keyboard.press('Shift')
    await trigger.focus()
    await picture(place, 'open and focused', part)
  },
})

/** Gives shadcn's File Tree demo, which its page draws in Rhea, the measures of Nova's small Button. */
async function drawInNova(place: Place, tree: Locator) {
  if (place.side !== 'shadcn') return
  await tree.evaluate((tree, nova) => {
    let sheet = document.createElement('style')
    sheet.textContent = `[data-nova-tree] button { height: ${nova.height}; padding: ${nova.padding}; gap: ${nova.gap}; border-radius: ${nova.radius}; font-size: ${nova.fontSize}; line-height: ${nova.lineHeight}; } [data-nova-tree] button svg { width: ${nova.icon}; height: ${nova.icon}; }`
    document.head.append(sheet)
    tree.setAttribute('data-nova-tree', '')
  }, nova)
  // The rows' own transition carries them to their new measures.
  await settle(place.page)
}

const fileTree = (block: string, redraw: boolean): Job => ({
  block,
  path: treePage,
  at: both,
  async run(place) {
    let { page, side } = place
    let preview = example(place, 0, 'FileTreeExample')
    let tree = side === 'shadcn' ? preview.locator('div.max-w-xs').first() : preview.locator('[role="tree"]')
    if (redraw) await drawInNova(place, tree)
    await raise(tree)
    let row = (name: string) =>
      side === 'shadcn'
        ? tree.locator('button').filter({ hasText: new RegExp(`^${name}$`) })
        : tree.locator('[data-slot="file-tree-row"]').filter({ hasText: new RegExp(`^${name}$`) })
    let folder = row('components')
    // The reference's row is its button; RemixCN's treeitem around the row holds the state.
    let opener = side === 'shadcn' ? folder : folder.locator('xpath=ancestor::*[@role="treeitem"][1]')
    let look: Part[] = [...triggerLook, 'gap', 'border']
    let top = (await tree.boundingBox())!
    let first = (await row('app').boundingBox())!
    let last = (await row('login-form.tsx').boundingBox())!
    note(place, {
      'seven rows: height': `${Math.round((last.y + last.height - first.y) * 100) / 100}px`,
      'rows: pixels that reach no row': await deadPixels(tree),
      'tree: width': `${Math.round(top.width)}px`,
    })
    await notePart(place, 'folder row', folder, look)
    await notePart(place, 'file row', row('layout.tsx'), look)
    await notePart(place, 'selected row', row('button.tsx'), ['fill', 'color', 'text'])
    let starts = async (name: string) => {
      let icons = row(name).locator('svg')
      let boxes = await icons.evaluateAll((all) =>
        all.map((icon) => {
          let { x, width, height } = icon.getBoundingClientRect()
          return x + (width - Math.min(width, height)) / 2
        }),
      )
      return boxes.map((x) => `${Math.round((x - first.x) * 100) / 100}px`).join(', ')
    }
    note(place, {
      'folder, first level: icons start at': await starts('components'),
      'folder, second level: icons start at': await starts('ui'),
      'file, second level: icon starts at': await starts('layout.tsx'),
      'file, third level: icon starts at': await starts('button.tsx'),
    })
    let chevron = await readIcon(folder.locator('svg').first())
    let folderIcon = await readIcon(folder.locator('svg').nth(1))
    let fileIcon = await readIcon(row('layout.tsx').locator('svg').first())
    note(place, {
      'chevron: size': chevron.size,
      'chevron, open: turned': chevron.turned,
      'chevron: turns': chevron.turns,
      'folder icon: drawing': folderIcon.shape,
      'file icon: drawing': fileIcon.shape,
      'file icon: size': fileIcon.size,
    })
    await picture(place, 'at rest', tree)

    if (!viewports[place.viewport].touch) {
      for (let [name, part] of [
        ['folder row, hovered', folder],
        ['file row, hovered', row('layout.tsx')],
      ] as const) {
        await part.hover()
        await settle(page)
        await notePart(place, name, part, ['fill', 'color'])
      }
      await picture(place, 'a file hovered', tree)
      let box = (await row('layout.tsx').boundingBox())!
      await page.mouse.down()
      await settle(page)
      let pressed = (await row('layout.tsx').boundingBox())!
      note(place, { 'file row, pressed: moves down': `${Math.round((pressed.y - box.y) * 100) / 100}px` })
      await page.mouse.up()
    } else await row('layout.tsx').tap()
    await rest(place)
    let current = await tree
      .locator('[aria-current="true"], [aria-selected="true"]')
      .evaluateAll((all) => all.map((one) => one.textContent!.trim()))
    note(place, { 'a press on layout.tsx selects': current.join(', ') })
    await picture(place, 'layout.tsx picked', tree)

    // Both sides mark a folder's panel differently, so this watches the tree's own height.
    let toggled = async () => {
      let read = await tree.evaluate(async (tree, name) => {
        let target = [...tree.querySelectorAll('button, [data-slot="file-tree-row"]')].find(
          (row) => row.textContent!.trim() === name,
        ) as HTMLElement
        let list = tree.closest('[role="tree"]') ?? tree
        let first = list.getBoundingClientRect().height
        let seen: number[] = []
        target.click()
        for (let start = performance.now(); performance.now() - start < 450;) {
          await new Promise((done) => requestAnimationFrame(done))
          seen.push(list.getBoundingClientRect().height)
        }
        let last = seen.at(-1)!
        let between = seen.filter((value) => Math.abs(value - first) > 0.5 && Math.abs(value - last) > 0.5).length
        return { changed: Math.abs(first - last) > 0.5, between }
      }, 'components')
      return !read.changed ? 'nothing moved' : read.between ? 'moves over several frames' : 'at once'
    }
    note(place, { 'folder: closes': await toggled(), 'folder: opens': await toggled() })
    await noteEdges({ ...place, block: `${block}, folder row` }, folder, opener)
    let keyed: string[] = []
    for (let key of ['Enter', 'Space', 'ArrowLeft', 'ArrowRight']) {
      let before = await opener.getAttribute('aria-expanded')
      await opener.press(key)
      await page.waitForTimeout(60)
      keyed.push(`${key} ${(await opener.getAttribute('aria-expanded')) === before ? 'does nothing' : 'toggles'}`)
    }
    note(place, { 'folder: keys': keyed.join(', ') })
    await settle(page)
    await picture(place, 'a folder focused', tree)
  },
})

/** One panel's motion and its chevron's, on a page of another component. */
const panelMotion = (
  block: string,
  path: Path,
  scope: Record<'shadcn' | 'remixcn', string>,
  trigger: string,
  reduced = false,
): Job => ({
  block,
  path,
  at: ['desktop'],
  reduced,
  async run(place) {
    let root = place.page.locator(scope[place.side === 'shadcn' ? 'shadcn' : 'remixcn'])
    let button = root.locator(trigger).first()
    await raise(button)
    await noteMotion(place, button)
    let icons = button.locator('svg')
    if (await icons.count()) {
      let turning = await icons.evaluateAll((all) =>
        all
          .map((icon) => getComputedStyle(icon).transitionDuration.split(', ')[0]!)
          .filter((time) => time !== '0s')
          .at(0),
      )
      note(place, { 'chevron: turns': turning ? `over ${turning}` : 'at once' })
    }
  },
})

const previews = { shadcn: '[data-slot="preview"]', remixcn: '[data-docs-preview]' }

const jobs: Job[] = [
  disclosure('Demo', 0, 'CollapsibleDemo', '[data-slot="collapsible"]'),
  disclosure('Basic', 1, 'CollapsibleBasic', '[data-slot="card"]'),
  disclosure('Settings', 2, 'CollapsibleSettings', '[data-slot="card"]'),
  disclosure('RTL', 4, 'CollapsibleRtl', '[data-slot="collapsible"]'),
  {
    block: "Collapsible's File Tree",
    path: collapsiblePage,
    at: both,
    async run(place) {
      let { page } = place
      let card = example(place, 3, 'CollapsibleFileTree').locator('[data-slot="card"]').first()
      // shadcn's preview has a fixed height and centers its example, so an open tree's
      // top would leave it, out of view and reach. This lets the preview grow instead.
      if (place.side === 'shadcn')
        await card.evaluate((card) => {
          for (let around = card.parentElement!; ; around = around.parentElement!) {
            around.style.cssText += '; height: auto; max-height: none; align-items: flex-start'
            if (around.matches('[data-slot="preview"]')) break
          }
        })
      await raise(card)
      let folder = card.getByRole('button', { name: 'components' })
      let file = card.getByText('login-form.tsx').locator('xpath=ancestor-or-self::*[self::a or self::button][1]')
      await notePart(place, 'folder', folder, triggerLook)
      if (!viewports[place.viewport].touch) {
        await folder.hover()
        await settle(page)
        await notePart(place, 'closed folder, hovered', folder, ['fill', 'color'])
        await rest(place)
      }
      await noteMotion(place, folder)
      await noteKeys(place, folder)
      await noteEdges(place, folder)
      await rest(place)
      await picture(place, 'closed', card)
      await press(place, folder)
      await press(place, card.getByRole('button', { name: 'ui', exact: true }))
      await rest(place)
      await notePart(place, 'file', file, [...triggerLook, 'gap'])
      let chevron = await readIcon(folder.locator('svg').first())
      let folderIcon = await readIcon(folder.locator('svg').nth(1))
      let fileIcon = await readIcon(file.locator('svg').first())
      note(place, {
        'chevron: size': chevron.size,
        'chevron, open: turned': chevron.turned,
        'chevron: turns': chevron.turns,
        'folder icon: drawing': folderIcon.shape,
        'file icon: drawing': fileIcon.shape,
        'file icon: size': fileIcon.size,
      })
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
      await picture(place, 'two folders open', card)
      if (!viewports[place.viewport].touch) {
        await folder.hover()
        await settle(page)
        await notePart(place, 'open folder, hovered', folder, ['fill', 'color'])
        await picture(place, 'an open folder hovered', card)
        await rest(place)
      }
      await page.keyboard.press('Shift')
      await folder.focus()
      await picture(place, 'an open folder focused', card)
    },
  },
  fileTree('File Tree page', false),
  fileTree('File Tree in Nova', true),
  panelMotion('Trace', ['/docs/components/base/trace', '/docs/components/trace/'], previews, 'button[aria-expanded]'),
  panelMotion(
    'Code Block',
    ['/docs/components/base/code-block', '/docs/components/code-block/'],
    { shadcn: previews.shadcn, remixcn: '[data-docs-example="CodeBlockTrace"] [data-docs-preview]' },
    '[data-slot="trace-trigger"], [data-slot="trace-collapsible-trigger"]',
  ),
  panelMotion(
    'Sidebar 11',
    ['/preview/base/sidebar-11?preset=b0', '/blocks/view/sidebar-11/'],
    { shadcn: 'body', remixcn: 'body' },
    '[data-sidebar="menu"] button[aria-expanded]',
  ),
  panelMotion('Reduced motion, Basic', collapsiblePage, previews, 'button[aria-expanded]', true),
  panelMotion(
    'Reduced motion, Trace',
    ['/docs/components/base/trace', '/docs/components/trace/'],
    previews,
    'button[aria-expanded]',
    true,
  ),
]

// shadcn's pages load over a hundred script files, whose names carry their
// content's hash, so each is fetched once and shared by every page and run.
// A page's own HTML is fetched once per run.
const cache = join(tmpdir(), 'remixcn-shadcn-static')
mkdirSync(cache, { recursive: true })
const fetched = new Map<string, Promise<{ type: string; body: Buffer }>>()

async function load(url: string, keep: boolean) {
  let file = join(cache, createHash('sha256').update(url).digest('hex'))
  if (keep && existsSync(`${file}.type`))
    return { type: readFileSync(`${file}.type`, 'utf8'), body: readFileSync(file) }
  for (let tries = 1; ; tries++) {
    try {
      let response = await fetch(url)
      if (!response.ok) throw new Error(`${response.status} for ${url}`)
      let type = response.headers.get('content-type') ?? 'application/octet-stream'
      let body = Buffer.from(await response.arrayBuffer())
      if (keep) {
        writeFileSync(file, body)
        writeFileSync(`${file}.type`, type)
      }
      return { type, body }
    } catch (error) {
      if (tries === 6) throw error
      await new Promise((done) => setTimeout(done, tries * 1000))
    }
  }
}

const shareFiles = (context: BrowserContext) =>
  context.route(`${origins.shadcn}/**`, async (route) => {
    let request = route.request()
    let url = request.url()
    let keep = url.includes('/_next/static/')
    if (!keep && !request.isNavigationRequest()) return route.continue()
    if (!fetched.has(url)) fetched.set(url, load(url, keep))
    let { type, body } = await fetched.get(url)!
    await route.fulfill({ contentType: type, body })
  })

/** Gives each job a page of its own, so nothing one opened reaches another. */
async function withPage(browser: Browser, side: Side, viewport: Viewport, theme: Theme, job: Job) {
  let { width, height, touch } = viewports[viewport]
  let context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1.5,
    colorScheme: theme,
    hasTouch: touch,
    reducedMotion: job.reduced ? 'reduce' : 'no-preference',
  })
  try {
    if (side === 'shadcn') await shareFiles(context)
    let page = await context.newPage()
    page.setDefaultTimeout(5000)
    let path = job.path[side === 'shadcn' ? 0 : 1]
    let response = await page.goto(new URL(path, origins[side]).href, {
      waitUntil: 'domcontentloaded',
      timeout: 45_000,
    })
    if (!response?.ok()) throw new Error(`${response?.status()}`)
    await page.evaluate(() => document.fonts.ready)
    // React marks the elements it hydrated, and RemixCN's site lifts inert from an example that runs.
    await page.waitForFunction(
      (reference) =>
        reference
          ? [...document.querySelectorAll('button[aria-expanded]')].some((button) =>
              Object.keys(button).some((key) => key.startsWith('__reactProps')),
            )
          : !document.querySelector('[data-docs-preview] [inert]'),
      side === 'shadcn',
      { timeout: 30_000 },
    )
    await page.waitForTimeout(1000)
    await job.run({ page, side, viewport, theme, block: job.block })
  } catch (error) {
    throw new Error(`${side} ${job.block}, ${viewport} ${theme}: ${String(error)}`, { cause: error })
  } finally {
    await context.close()
  }
}

/** Nova's small Button, read from the File Tree on shadcn's Collapsible page, which Nova draws. */
async function readNova(browser: Browser) {
  let context = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  await shareFiles(context)
  let page = await context.newPage()
  await page.goto(new URL(collapsiblePage[0], origins.shadcn).href, { waitUntil: 'domcontentloaded', timeout: 45_000 })
  let folder = page.locator('[data-slot="preview"]').nth(3).getByRole('button', { name: 'components' })
  let read = await folder.evaluate((button) => {
    let { height, padding, gap, borderRadius: radius, fontSize, lineHeight } = getComputedStyle(button)
    return {
      height,
      padding,
      gap,
      radius,
      fontSize,
      lineHeight,
      icon: getComputedStyle(button.querySelector('svg')!).width,
    }
  })
  await context.close()
  return read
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
    let file = `${name
      .toLowerCase()
      .replace(/['’]/g, '')
      .replace(/[^a-z0-9]+/g, '-')}.webp`
    writeFileSync(join(out, 'pairs', file), Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const nova = await readNova(browser)
const queue = jobs
  .filter(({ block }) => block.includes(values.only!))
  .flatMap((job) =>
    job.at.flatMap((viewport) =>
      themes.flatMap((theme) => sides.map((side) => () => withPage(browser, side, viewport, theme, job))),
    ),
  )
const failures: string[] = []
// Twelve pages at a time keep the machine free enough for each to settle.
await Promise.all(
  Array.from({ length: 12 }, async () => {
    for (let job = queue.shift(); job; job = queue.shift())
      await job().catch((error: unknown) => {
        console.error(String(error).split('\n', 2).join(' '))
        failures.push(String(error))
      })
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
  join(out, 'collapsible.json'),
  `${JSON.stringify({ captured, reference: values.shadcn, nova, before: values['before-ref'], after: values['after-ref'], rows: sorted }, null, 1)}\n`,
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
    // A drawing's whole path is in collapsible.json.
    if (property!.endsWith('drawing')) cells = cells.map((path) => `\`${path.slice(0, 24)}…\``)
    return `| ${property} | ${places.filter((place) => at.includes(place)).join(', ')} | ${cells.join(' | ')} |`
  })
}
const header = ['| What | Size and theme | shadcn | Before | After |', '| --- | --- | --- | --- | --- |']
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Collapsible and File Tree beside shadcn's, before and after #1508",
    '',
    `Captured ${captured}. Reference: ${values.shadcn}${collapsiblePage[0]} and ${treePage[0]}, and the pages of Trace, Code Block and Sidebar 11. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    `Desktop is 1280×800 with a mouse, and phone 390×844 by touch. shadcn's Collapsible page is drawn in Nova. Its File Tree page is drawn in Rhea: "File Tree page" compares it as it is, and "File Tree in Nova" gives its rows the measures of Nova's small Button, read from the File Tree on its Collapsible page (${nova.height} tall, padding ${nova.padding}, gap ${nova.gap}, radius ${nova.radius}, text ${nova.fontSize} / ${nova.lineHeight}, icons ${nova.icon}).`,
    '',
    "## Changed, and the same as shadcn's now",
    '',
    ...header,
    ...lines('fixed'),
    '',
    "## Still different from shadcn's",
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
