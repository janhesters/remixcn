// Reads where the parts of a modal panel are in every frame of its closing, on
// shadcn's Nova pages and on two RemixCN builds, the one before #1656 and the
// one after it: Sheet on each edge, Trace's sheet, Dialog and Alert Dialog, and
// what else opens a panel of theirs, Command's dialog and Sidebar's sheet on a
// phone. It closes each with Escape and with a press at 390×844 and 1280×800,
// in light and dark, then reads what the closed panel leaves behind, a
// reopening on its way out, and reduced motion. It repeats #1653's panels.ts.
// It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1656/closing.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>] [--only <panel>] [--jobs 6]
// It writes closing.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { ElementHandle, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { createFileCache, createLimit, openDemo, showTheme } from '../../style-capture.ts'
import { styleSpecs } from '../../style-specs.ts'

const { values } = parseArgs({
  options: {
    before: { type: 'string' },
    after: { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    only: { type: 'string' },
    out: { type: 'string' },
    jobs: { type: 'string', default: '6' },
  },
})
if (!values.before || !values.after || !values.out) throw new Error('Name --before, --after and --out')
const out = resolve(values.out)
mkdirSync(join(out, 'pairs'), { recursive: true })

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', before: values.before, after: values.after }
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const views = { '390×844': { width: 390, height: 844 }, '1280×800': { width: 1280, height: 800 } } as const
type View = keyof typeof views
const themes = ['light', 'dark'] as const
const dismissals = ['Escape', 'a press'] as const
type Dismissal = (typeof dismissals)[number]

interface Panel {
  /** Its name in the records, and in --only. */
  id: string
  component: string
  /** The example that opens it on both sites, by its ID in specs.ts. Sidebar's demo is the page itself on shadcn's. */
  example?: string
  /** Its trigger's text, where the example has several. */
  trigger?: string
  /** Only in these windows. */
  views?: View[]
  /** The button that a press closes it with, where a press outside doesn't. */
  closeButton?: string
}
const allPanels: Panel[] = [
  { id: 'sheet', component: 'sheet', example: 'lead' },
  ...['top', 'right', 'bottom', 'left'].map((side): Panel => ({
    id: `sheet-${side}`,
    component: 'sheet',
    example: 'side',
    trigger: side,
  })),
  { id: 'trace', component: 'trace', example: 'sheet' },
  { id: 'dialog', component: 'dialog', example: 'lead' },
  { id: 'alert-dialog', component: 'alert-dialog', example: 'lead', closeButton: 'Cancel' },
  { id: 'command', component: 'command', example: 'basic' },
  { id: 'sidebar', component: 'sidebar', views: ['390×844'] },
]
const panels = allPanels.filter(({ id }) => !values.only || id === values.only)

/** A part's place inside its panel and its size, in px. */
type Box = [x: number, y: number, width: number, height: number]
interface Exit {
  /** The frames that still showed the closing panel. */
  frames: number
  /** The furthest any part moved inside the panel in those frames, and the most its size changed. */
  movedPx: number
  resizedPx: number
  /** The frames in which a press in the middle of the panel would have landed in it. */
  framesTakingPresses: number
  open: Box[]
  /** The parts in the frame where they were furthest off. */
  furthest: Box[]
}
interface Closed {
  /** Whether nothing of the panel shows or takes a press, and whether its trigger has focus. */
  gone: boolean
  focusOnTrigger: boolean
}
type Reading = Exit & Closed
interface Extra {
  /** Reopened while it still closed: the furthest a part was from its place once it settled, or null where it never reopened. */
  reopenedPx: number | null
  /** With reduced motion. */
  reduced: Reading
}
const readings: Record<string, Partial<Record<Side, Reading>>> = {}
const extras: Record<string, Partial<Record<Side, Extra>>> = {}
const shots: Record<string, Buffer> = {}
const failures: string[] = []
const deployments = new Set<string>()

const browser = await chromium.launch()
const cache = createFileCache()
const limit = createLimit(Number(values.jobs))
/** Runs a measurement, up to three times where a site answers late or not at all. */
const attempt = (name: string, run: () => Promise<void>) =>
  limit(async () => {
    for (let tries = 1; ; tries++) {
      try {
        return await run()
      } catch (error) {
        if (tries === 3) return void failures.push(`${name}: ${String(error).split('\n')[0]}`)
        await new Promise((done) => setTimeout(done, 10_000 * tries))
      }
    }
  })

const opened = '[role="dialog"], [role="alertdialog"], dialog[open]'

/** Opens the panel with its trigger from the keyboard, once it's at rest. */
async function show(page: Page, trigger: Locator) {
  await trigger.focus()
  await page.keyboard.press('Enter')
  let panel = page.locator(opened).filter({ visible: true }).last()
  await panel.waitFor()
  await rested(page, panel)
  return (await panel.elementHandle())!
}

/** Waits until nothing finite moves in the page any more. */
async function rested(page: Page, panel?: Locator) {
  await page.waitForTimeout(100)
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .every((one) => one.playState !== 'running' || one.effect?.getComputedTiming().endTime === Infinity),
  )
  await panel?.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))))
}

/** Reads the open panel's parts, then every frame from its dismissal until it's gone. It resolves once it listens. */
const watch = (panel: ElementHandle<Element>) =>
  panel.evaluate((panel) => {
    // Against the panel's own corner and without its scale, so its slide and its zoom don't count.
    let parts = [...panel.children].filter((part): part is HTMLElement => (part as HTMLElement).offsetHeight > 0)
    let read = () => parts.map((part): Box => [part.offsetLeft, part.offsetTop, part.offsetWidth, part.offsetHeight])
    let open = read()
    let box = panel.getBoundingClientRect()
    let middle = [box.left + box.width / 2, box.top + box.height / 2] as const
    let run = async () => {
      let exit = { frames: 0, movedPx: 0, resizedPx: 0, framesTakingPresses: 0, open, furthest: open }
      for (let start = performance.now(); performance.now() - start < 3000;) {
        await new Promise(requestAnimationFrame)
        if (!panel.isConnected || !panel.checkVisibility()) return exit
        if (!panel.hasAttribute('data-closed') && !(panel instanceof HTMLDialogElement && !panel.open)) continue
        exit.frames++
        if (panel.contains(document.elementFromPoint(...middle))) exit.framesTakingPresses++
        let now = read()
        let off = (from: number, to: number) =>
          Math.max(
            0,
            ...now.map((one, part) =>
              Math.max(...one.slice(from, to).map((value, index) => Math.abs(value - open[part]![from + index]!))),
            ),
          )
        exit.resizedPx = Math.max(exit.resizedPx, off(2, 4))
        if (off(0, 2) <= exit.movedPx) continue
        exit.movedPx = off(0, 2)
        exit.furthest = now
      }
      throw new Error('the panel stayed for 3 seconds')
    }
    ;(window as unknown as { __exit: Promise<unknown> }).__exit = run().catch((error: Error) => ({
      failed: error.message,
    }))
  })

/** What a closed panel leaves behind. */
async function readClosed(page: Page, panel: ElementHandle<Element>, trigger: Locator): Promise<Closed> {
  await page.waitForTimeout(150)
  return {
    gone: await panel.evaluate(
      (panel) => !panel.isConnected || (!panel.checkVisibility() && !panel.getClientRects().length),
    ),
    focusOnTrigger: await trigger.evaluate((trigger) => trigger === document.activeElement),
  }
}

async function dismiss(page: Page, how: Dismissal, panel: ElementHandle<Element>, closeButton?: string) {
  if (how === 'Escape') return page.keyboard.press('Escape')
  if (closeButton)
    return page.locator(opened).filter({ visible: true }).last().getByRole('button', { name: closeButton }).click()
  let box = (await panel.boundingBox())!
  let { width, height } = page.viewportSize()!
  let [x, y] = [
    [5, 5],
    [width - 5, 5],
    [5, height - 5],
  ].find(([x, y]) => x! < box.x || x! > box.x + box.width || y! < box.y || y! > box.y + box.height)!
  await page.mouse.click(x!, y!)
}

async function close(page: Page, how: Dismissal, trigger: Locator, closeButton?: string): Promise<Reading> {
  let panel = await show(page, trigger)
  await watch(panel)
  await dismiss(page, how, panel, closeButton)
  let exit = await page.evaluate(() => (window as unknown as { __exit: Promise<Exit | { failed: string }> }).__exit)
  if ('failed' in exit) throw new Error(exit.failed)
  return { ...exit, ...(await readClosed(page, panel, trigger)) }
}

/** Closes the panel and opens it again a few frames into its exit, then reads where its parts settled. */
async function reopen(page: Page, trigger: Locator): Promise<number | null> {
  // shadcn hides the page behind an open panel from the accessibility tree, so the button is found before.
  let button = await trigger.elementHandle()
  let panel = await show(page, trigger)
  let read = (panel: ElementHandle<Element>) =>
    panel.evaluate((panel) =>
      [...panel.children]
        .filter((part) => (part as HTMLElement).offsetHeight > 0)
        .map((part) => [(part as HTMLElement).offsetLeft, (part as HTMLElement).offsetTop]),
    )
  let before = await read(panel)
  // The page itself opens it again, since a call from the script would come after a short exit.
  await panel.evaluate((panel, button) => {
    let reopen = () => {
      let closing = panel.hasAttribute('data-closed') || (panel instanceof HTMLDialogElement && !panel.open)
      if (closing) requestAnimationFrame(() => (button as HTMLElement).click())
      else requestAnimationFrame(reopen)
    }
    requestAnimationFrame(reopen)
  }, button)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)
  await rested(page)
  let again = page.locator(opened).filter({ visible: true }).last()
  if (!(await again.count())) return null
  let after = await read((await again.elementHandle())!)
  let off = Math.max(
    ...before.flatMap((one, part) => one.map((value, index) => Math.abs(value - (after[part]?.[index] ?? Infinity)))),
  )
  await page.keyboard.press('Escape')
  await rested(page)
  return off
}

/** Pictures the panel open, and at half its opacity on its way out, slowed down so the frame is the same on each side. */
async function picture(page: Page, trigger: Locator, key: (state: string) => string) {
  let session = await page.context().newCDPSession(page)
  let panel = await show(page, trigger)
  shots[key('open')] = await page.screenshot()
  await session.send('Animation.enable')
  await session.send('Animation.setPlaybackRate', { playbackRate: 0.02 })
  await page.keyboard.press('Escape')
  await page.waitForFunction((panel) => !panel.isConnected || Number(getComputedStyle(panel).opacity) < 0.75, panel, {
    polling: 'raf',
  })
  if (await panel.evaluate((panel) => panel.isConnected && panel.checkVisibility()))
    shots[key('closing')] = await page.screenshot()
  await session.send('Animation.setPlaybackRate', { playbackRate: 1000 })
  await rested(page)
  await session.send('Animation.setPlaybackRate', { playbackRate: 1 })
  await session.detach()
}

async function openPage(panel: Panel, side: Side, view: View) {
  let style = styleSpecs.find((one) => one.name === panel.component)!
  let site = side === 'shadcn' ? ('shadcn' as const) : ('remixcn' as const)
  let context = await browser.newContext({ viewport: views[view], locale: 'en-US' })
  context.setDefaultTimeout(12_000)
  if (side === 'shadcn') await context.route('**/*', cache)
  let { page, html } = await openDemo(context, site, new URL(style[`${site}Path`], origins[side]).href, style)
  if (side === 'shadcn') deployments.add(/data-dpl-id="([^"]+)"/.exec(html)?.[1] ?? 'unknown')
  if (!panel.example) {
    let trigger = page
      .locator('[data-slot="sidebar-trigger"], [data-slot="sidebar-inset"] button')
      .filter({ visible: true })
      .first()
    return { context, page, trigger }
  }
  let spec = specs.find((one) => one.name === panel.component)!
  let example = spec.examples.find((one) => one.id === panel.example)!
  if ((await locatePreview(page, example[site]!, 'data-closing-demo', spec.root)) === 'missing')
    throw new Error(`no ${panel.example} example`)
  let buttons = page.locator('[data-closing-demo]').getByRole('button')
  let trigger = panel.trigger
    ? buttons.filter({ hasText: new RegExp(`^${panel.trigger}$`, 'i') }).first()
    : buttons.first()
  await trigger.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
  return { context, page, trigger }
}

await Promise.all(
  panels.flatMap((panel) =>
    (panel.views ?? (Object.keys(views) as View[])).flatMap((view) =>
      sides.map((side) =>
        attempt(`${panel.id}, ${view}, ${side}`, async () => {
          let { context, page, trigger } = await openPage(panel, side, view)
          try {
            for (let theme of themes) {
              await showTheme(page, theme)
              for (let how of dismissals)
                (readings[`${panel.id}, ${view}, ${theme}, ${how}`] ??= {})[side] = await close(
                  page,
                  how,
                  trigger,
                  panel.closeButton,
                )
              await picture(page, trigger, (state) => [panel.id, view, theme, state, side].join())
            }
            await showTheme(page, 'light')
            let reopenedPx = await reopen(page, trigger)
            await page.emulateMedia({ reducedMotion: 'reduce' })
            await page.waitForTimeout(100)
            let reduced = await close(page, 'Escape', trigger, panel.closeButton)
            ;(extras[`${panel.id}, ${view}`] ??= {})[side] = { reopenedPx, reduced }
          } finally {
            await context.close()
          }
        }),
      ),
    ),
  ),
)

/** One picture of the panel open and closing, a column per side, all at one scale. */
const canvasPage = await browser.newPage()
async function board(caption: string, rows: { label: string; notes: string[]; shots: Buffer[] }[]) {
  let data = await canvasPage.evaluate(
    async ({ caption, titles, rows }) => {
      let load = async (source: string) => {
        let image = new Image()
        image.src = source
        await image.decode()
        return image
      }
      let images = await Promise.all(rows.map(({ shots }) => Promise.all(shots.map(load))))
      let first = images[0]![0]!
      let scale = first.width > 600 ? 0.5 : 1
      let [width, height, gap, head, label] = [first.width * scale, first.height * scale, 12, 56, 48]
      let canvas = document.createElement('canvas')
      canvas.width = gap + titles.length * (width + gap)
      canvas.height = head + rows.length * (label + height + gap)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 15px sans-serif'
      context.fillText(caption, gap, 20)
      titles.forEach((title, column) => context.fillText(title, gap + column * (width + gap), 46))
      rows.forEach((row, index) => {
        let top = head + index * (label + height + gap)
        context.fillStyle = '#111111'
        context.font = '600 13px sans-serif'
        context.fillText(row.label, gap, top + 18)
        context.font = '13px sans-serif'
        images[index]!.forEach((image, column) => {
          let left = gap + column * (width + gap)
          context.fillText(row.notes[column] ?? '', left, top + 38)
          context.drawImage(image, left, top + label, width, height)
          context.strokeStyle = '#cccccc'
          context.strokeRect(left - 0.5, top + label - 0.5, width + 1, height + 1)
        })
      })
      return canvas.toDataURL('image/webp', 0.82)
    },
    {
      caption,
      titles: sides.map((side) => titles[side]),
      rows: rows.map((row) => ({
        ...row,
        shots: row.shots.map((shot) => `data:image/png;base64,${shot.toString('base64')}`),
      })),
    },
  )
  return Buffer.from(data.split(',')[1]!, 'base64')
}
for (let panel of panels) {
  for (let view of panel.views ?? (Object.keys(views) as View[])) {
    for (let theme of themes) {
      let rows = (['open', 'closing'] as const).map((state) => ({
        label: state === 'open' ? 'Open' : 'On its way out',
        notes: sides.map((side) => {
          let reading = readings[`${panel.id}, ${view}, ${theme}, Escape`]?.[side]
          return state === 'closing' && reading ? `Parts move ${reading.movedPx}px in the panel` : ''
        }),
        shots: sides.map((side) => shots[[panel.id, view, theme, state, side].join()]!),
      }))
      if (rows.some((row) => !row.shots.every(Boolean))) {
        failures.push(`${panel.id}, ${view}, ${theme}: a picture is missing`)
        continue
      }
      let window = view === '390×844' ? 'phone' : 'desktop'
      writeFileSync(
        join(out, 'pairs', `${panel.id}-${window}-${theme}.webp`),
        await board(`${panel.id}, ${view}, ${theme}`, rows),
      )
    }
  }
}
let version = browser.version()
await browser.close()

const keys = (record: object) => Object.keys(record).sort()
const captured = `${new Date().toISOString()} in headless Chromium ${version}`
const builds = { shadcn: [...deployments].sort(), before: values['before-ref']!, after: values['after-ref']! }
/** A line per reading keeps the file short and its changes readable. */
const lines = <Value>(from: Record<string, Partial<Record<Side, Value>>>) =>
  keys(from)
    .map(
      (place) =>
        `  ${JSON.stringify(place)}: {\n${sides.map((side) => `   "${side}": ${JSON.stringify(from[place]![side] ?? null)}`).join(',\n')}\n  }`,
    )
    .join(',\n')
writeFileSync(
  join(out, 'closing.json'),
  `${JSON.stringify({ captured, builds, failures: failures.sort() }, null, 1).slice(0, -2)},\n "readings": {\n${lines(readings)}\n },\n "reopenedAndReduced": {\n${lines(extras)}\n }\n}\n`,
)

const cell = (reading: Reading | undefined) =>
  reading?.frames ? `${reading.movedPx}px in ${reading.frames} frames` : 'Inconclusive'
const places = keys(readings).flatMap((place) =>
  sides.map((side) => ({ place, side, reading: readings[place]![side] })),
)
const left = places.filter(({ reading }) => !reading?.gone || !reading.focusOnTrigger)
const taking = sides.map((side) => places.filter((one) => one.side === side && one.reading?.framesTakingPresses).length)
const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => '---'), ...rows].map((row) => `| ${row.join(' | ')} |`).join('\n')
writeFileSync(
  join(out, 'summary.md'),
  `# Panels while they close

Captured ${captured}, by [\`closing.ts\`](../../../batches/1656/closing.ts). shadcn is deployment ${builds.shadcn.map((one) => `\`${one}\``).join(', ')}, before is \`${builds.before}\` and after is \`${builds.after}\`.

Each cell gives the furthest any part of the panel moved inside it, and how many closing frames showed the panel. The panel's own slide and scale don't count.

${table(
  ['Panel', 'Window', 'Theme', 'Closed with', ...sides.map((side) => titles[side])],
  keys(readings).map((place) => [...place.split(', '), ...sides.map((side) => cell(readings[place]![side]))]),
)}

## Once it's closed

${left.length ? left.map(({ place, side, reading }) => `- ${place}, ${titles[side]}: ${reading ? `${reading.gone ? 'gone' : 'still there'}, focus ${reading.focusOnTrigger ? 'back on the trigger' : 'elsewhere'}` : 'inconclusive'}`).join('\n') : `In all ${places.length} readings the panel takes no space and no press, and its trigger has focus.`}

A press in the middle of the closing panel lands in it in ${sides.map((side, index) => `${taking[index]} of ${keys(readings).length} readings on ${titles[side]}`).join(', ')}.

## Opened again on its way out, and with reduced motion

The first number is how far a part sits from its place after the panel opened again during its exit. The second is how many closing frames reduced motion leaves.

${table(
  ['Panel', 'Window', ...sides.map((side) => titles[side])],
  keys(extras).map((place) => [
    ...place.split(', '),
    ...sides.map((side) => {
      let extra = extras[place]![side]
      return extra
        ? `${extra.reopenedPx === null ? "Didn't reopen" : `${extra.reopenedPx}px`}, ${extra.reduced.frames} frames`
        : 'Inconclusive'
    }),
  ]),
)}

## Failures

${failures.length ? failures.map((one) => `- ${one}`).join('\n') : 'None.'}
`,
)
console.log(`${keys(readings).length} readings, ${failures.length} failures`)
for (let one of failures) console.log(one)
