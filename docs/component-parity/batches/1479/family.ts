// Compares what the display, layout and content family still does another way
// than shadcn's live Base UI pages (#1479), in headless Chromium: the
// differences prior-decisions.md keeps, the lines each part paints in usual
// and forced colors, what more contrast changes, and the few interactions
// those rows name. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1479/family.ts --remixcn <origin> --out <dir> --ref <build> [--only <task> …] [--jobs <n>]
// It writes family.json and family.md into the folder --out names. --only runs
// the tasks with that name or first word, such as page or lines, and replaces
// just what they read in an earlier family.json there. --list names them all.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { BrowserContextOptions, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import { createFileCache } from '../../style-capture.ts'
import { styleSpecs } from '../../style-specs.ts'
import type { Side } from '../../style-specs.ts'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    remixcn: { type: 'string' },
    ref: { type: 'string' },
    out: { type: 'string' },
    only: { type: 'string', multiple: true },
    jobs: { type: 'string', default: '6' },
    list: { type: 'boolean', default: false },
  },
})
if (!values.list && (!values.remixcn || !values.out || !values.ref)) throw new Error('Name --remixcn, --ref and --out')
const out = resolve(values.out ?? '.')
mkdirSync(out, { recursive: true })

const family =
  'alert aspect-ratio attachment avatar badge bubble card carousel chart code-block data-table direction empty item kbd marker message message-scroller progress resizable separator skeleton table trace typography'.split(
    ' ',
  )
const sides = ['shadcn', 'remixcn'] as const
const origins: Record<Side, string> = { shadcn: values.shadcn!, remixcn: values.remixcn ?? '' }
const viewports = {
  desktop: { width: 1280, height: 800, touch: false },
  phone: { width: 390, height: 844, touch: true },
}
type Size = keyof typeof viewports
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const slot = (name: string) => `[data-slot="${name}"]`

/** One thing read on both sites: the row of prior-decisions.md it's about, the component, and the step. */
interface Fact {
  row: string
  component: string
  step: string
  order: number
  shadcn?: string
  remixcn?: string
}
const facts = new Map<string, Fact>()
const failures: string[] = []
const builds = new Set<string>()
// Fresh contexts share no browser cache, so each page would load the docs' scripts again.
const cache = createFileCache()
// RemixCN names Inter first and loads no font, so the pinned file makes its sizes the same on every machine.
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')
const loadInter = (file: string) => {
  let face = new FontFace('Inter', `url(data:font/woff2;base64,${file})`, { weight: '100 900' })
  document.fonts.add(face)
  void face.load()
}

function fact(row: number | string, component: string, step: string, side: Side, value: unknown) {
  let key = JSON.stringify([row, component, step])
  let entry = facts.get(key) ?? { row: String(row), component, step, order: facts.size }
  entry[side] = String(value)
  facts.set(key, entry)
}

interface Visit {
  component: string
  size?: Size
  theme?: Theme
  options?: BrowserContextOptions
  /** Another path than the component's own page, by side. */
  path?: Record<Side, string>
}

async function visit(
  side: Side,
  { component, size = 'desktop', theme = 'light', options = {}, path }: Visit,
  use: (page: Page) => Promise<void>,
) {
  let { width, height, touch } = viewports[size]
  let context = await browser.newContext({
    viewport: { width, height },
    colorScheme: theme,
    hasTouch: touch,
    ...options,
  })
  try {
    if (side === 'remixcn') await context.addInitScript(loadInter, inter)
    let page = await context.newPage()
    page.setDefaultTimeout(8000)
    if (side === 'shadcn') await page.route((url) => url.host === new URL(origins.shadcn).host, cache)
    let spec = styleSpecs.find(({ name }) => name === component)!
    let address = path?.[side] ?? (side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath)
    let response = await page.goto(new URL(address, origins[side]).href, { waitUntil: 'load', timeout: 45_000 })
    if (!response?.ok()) throw new Error(`${address}: ${response?.status()}`)
    if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    if (options.javaScriptEnabled === false) return await use(page)
    if (side === 'remixcn')
      await page.waitForFunction(
        () => !document.querySelector('[data-docs-canvas][inert], [data-docs-preview][inert]'),
        undefined,
        {
          timeout: 30_000,
        },
      )
    // React marks each element it takes over, so shadcn's controls work from then on.
    else if (!path)
      await page.waitForFunction(
        () => {
          let controls = [...document.querySelectorAll('.preview button, .preview a')]
          return controls.every((control) => Object.keys(control).some((key) => key.startsWith('__reactProps')))
        },
        undefined,
        { timeout: 30_000 },
      )
    await page.waitForTimeout(400)
    await use(page)
  } finally {
    await context.close()
  }
}

/** An example's preview, as specs.ts maps it, or the main demo's. */
async function example(page: Page, side: Side, component: string, id = 'lead'): Promise<Locator> {
  let mark = `data-1479-${id}`
  let locate =
    id === 'lead'
      ? styleSpecs.find(({ name }) => name === component)!.preview[side]
      : specs.find(({ name }) => name === component)!.examples.find((one) => one.id === id)![side]!
  if ((await locatePreview(page, locate, mark, '*')) === 'missing') throw new Error(`${component}: no preview ${id}`)
  let found = page.locator(`[${mark}]`)
  await found.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
  return found
}

/** Names whatever has focus. */
function focused(page: Page) {
  return page.evaluate(() => {
    let active = document.activeElement
    if (!active || active === document.body) return 'the page'
    let name = (active.getAttribute('aria-label') ?? active.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40)
    let kind = active.matches('main') ? 'main' : (active.getAttribute('role') ?? active.tagName.toLowerCase())
    return `${kind}${name && kind !== 'main' ? ` "${name}"` : ''}`
  })
}

async function press(page: Page, ...keys: string[]) {
  for (let key of keys) {
    await page.keyboard.press(key)
    await page.waitForTimeout(120)
  }
}

const settle = (page: Page) => page.waitForTimeout(500)

/**
 * What crosses a part's edge: a line of pixels through the middle of its
 * start or top edge, read outward to inward, as the runs that differ from
 * the color outside.
 */
async function across(page: Page, element: Locator, edge: 'top' | 'start', inside = 3) {
  let box = (await element.boundingBox())!
  let clip =
    edge === 'top'
      ? { x: Math.floor(box.x + box.width / 2), y: Math.floor(box.y) - 4, width: 1, height: 4 + inside }
      : { x: Math.floor(box.x) - 4, y: Math.floor(box.y + box.height / 2), width: 4 + inside, height: 1 }
  let shot = (await page.screenshot({ clip })).toString('base64')
  let reader = await browser.newPage()
  try {
    return await reader.evaluate(async (shot) => {
      let image = new Image()
      image.src = `data:image/png;base64,${shot}`
      await image.decode()
      let canvas = document.createElement('canvas')
      canvas.width = image.width
      canvas.height = image.height
      let context = canvas.getContext('2d')!
      context.drawImage(image, 0, 0)
      let { data } = context.getImageData(0, 0, image.width, image.height)
      let colors = Array.from({ length: data.length / 4 }, (_, index) =>
        Array.from(data.slice(index * 4, index * 4 + 3)),
      )
      let runs: { color: string; length: number }[] = []
      for (let color of colors) {
        let name = `rgb(${color.join(', ')})`
        if (runs.at(-1)?.color === name) runs.at(-1)!.length++
        else runs.push({ color: name, length: 1 })
      }
      let [outside, ...rest] = runs
      return rest.length
        ? `${rest.map(({ color, length }, index) => (index < rest.length - 1 ? `${length}px ${color}` : color)).join(', then ')} on ${outside!.color}`
        : `nothing on ${outside!.color}`
    }, shot)
  } finally {
    await reader.close()
  }
}

type Task = (side: Side) => Promise<void>
const tasks: Record<string, Task> = {}

/** What a whole page shows: its colors, font, names, languages, pictures and examples. */
for (let component of family) {
  tasks[`page-${component}`] = async (side) => {
    await Promise.all(
      themes.map((theme) =>
        visit(side, { component, theme }, async (page) => {
          let read = await page.evaluate((side) => {
            let canvas = document.createElement('canvas')
            canvas.width = canvas.height = 1
            let context = canvas.getContext('2d', { willReadFrequently: true })!
            let previews = [...document.querySelectorAll<HTMLElement>('.preview, [data-docs-preview]')]
            let root = previews[0] ?? document.body
            let style = getComputedStyle(root)
            let rgb = (color: string) => {
              context.clearRect(0, 0, 1, 1)
              context.fillStyle = color
              context.fillRect(0, 0, 1, 1)
              return `rgb(${[...context.getImageData(0, 0, 1, 1).data].slice(0, 3).join(', ')})`
            }
            let resolved = (token: string) => {
              let probe = document.createElement('span')
              probe.style.color = `var(${token})`
              root.append(probe)
              let color = rgb(getComputedStyle(probe).color)
              probe.remove()
              return color
            }
            let arabic = new Set<string>()
            let hosts = new Set<string>()
            for (let preview of previews) {
              let words = document.createTreeWalker(preview, NodeFilter.SHOW_TEXT)
              while (words.nextNode()) {
                let holder = words.currentNode.parentElement!
                if (/[\u0600-\u06ff]{2}/.test(words.currentNode.textContent!) && holder.checkVisibility())
                  arabic.add(holder.closest('[lang]')?.getAttribute('lang') ?? 'none')
              }
              for (let image of preview.querySelectorAll('img')) {
                // shadcn's image server names the picture it fetched.
                let source = new URL(image.currentSrc || image.src)
                hosts.add(new URL(source.searchParams.get('url') ?? source, source).host)
              }
            }
            let own = new Set([location.host])
            let titles = (side === 'shadcn' ? previews : [...document.querySelectorAll('[data-docs-example]')]).map(
              (element) => {
                let own = element.querySelector(':scope > h2, :scope > h3, :scope > * > h3')
                let headings = own
                  ? [own]
                  : [...document.querySelectorAll('main h2[id], main h3[id]')].filter(
                      (heading) =>
                        heading.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING &&
                        !previews.some((preview) => preview.contains(heading)),
                    )
                let heading = headings.at(-1)
                let title = heading?.textContent!.replace(/#$/, '').trim() ?? 'Lead'
                let next = heading?.nextElementSibling
                return {
                  title,
                  described: next?.tagName === 'P' && !next.contains(element) ? next.textContent!.trim() : '',
                }
              },
            )
            return {
              colors: `--foreground ${resolved('--foreground')}, --primary ${resolved('--primary')}`,
              font: style.fontFamily.split(',')[0]!.replaceAll('"', ''),
              arabic: [...arabic].join(', '),
              hosts: [...hosts].filter((host) => !own.has(host)).join(', '),
              titles,
              previews: previews.length,
            }
          }, side)
          fact(8, component, `text and primary, ${theme}`, side, read.colors)
          if (theme === 'dark') return
          fact(9, component, 'font of the preview', side, read.font)
          fact(20, component, 'language of the Arabic text', side, read.arabic || 'no Arabic text')
          fact(21, component, 'pictures from other sites', side, read.hosts || 'none')
          fact(
            43,
            component,
            'examples, in order',
            side,
            read.titles.map(({ title }) => title).join('; ') || 'one frame',
          )
          fact(
            44,
            component,
            'examples with a sentence under the title',
            side,
            `${read.titles.filter(({ described }) => described).length} of ${read.titles.length}`,
          )
          let trees = await Promise.all(
            (await page.locator('.preview, [data-docs-preview]').all()).map((found) => found.ariaSnapshot()),
          )
          let lines = trees.join('\n').split('\n')
          let unnamed = (roles: string) =>
            lines.filter((line) => new RegExp(`^\\s*- (?:${roles})(?: \\[.*\\])?:?$`).test(line)).length
          {
            let demo = await example(page, side, component)
            let kinds = (await demo.ariaSnapshot()).match(/(?<=^\s*- )[a-z]+/gm) ?? []
            let count = (name: string) => kinds.filter((kind) => kind === name).length
            let heard = [...new Set(kinds)]
              .filter((kind) => !['text', 'img', 'paragraph', 'status'].includes(kind))
              .sort()
            fact(
              63,
              component,
              'roles in the main example',
              side,
              heard.map((name) => `${count(name)} ${name}`).join(', ') || 'none',
            )
            fact(
              63,
              component,
              'elements in the main example',
              side,
              await demo.evaluate((element) => element.querySelectorAll(':not(svg *)').length),
            )
          }
          fact(18, component, 'icons read as unnamed images', side, unnamed('img'))
          fact(
            19,
            component,
            'controls and lists without a name',
            side,
            unnamed(
              'button|link|textbox|combobox|checkbox|radio|switch|menubar|navigation|tablist|dialog|alertdialog|region|group',
            ),
          )
        }),
      ),
    )
  }
}

/** The first control's focus mark from the keyboard, and what forced colors keep of it. */
for (let component of family) {
  tasks[`focus-${component}`] = async (side) => {
    await visit(side, { component }, async (page) => {
      let lead = await example(page, side, component)
      let control = lead.locator('button, a[href], [tabindex="0"]').filter({ visible: true }).first()
      for (let forcedColors of ['none', 'active'] as const) {
        await page.emulateMedia({ forcedColors })
        if (!(await control.count())) {
          fact(
            5,
            component,
            `focused control, ${forcedColors === 'active' ? 'forced colors' : 'usual colors'}`,
            side,
            'no control',
          )
          continue
        }
        await control.focus()
        await press(page, 'Shift+Tab', 'Tab')
        await settle(page)
        let mark = await page.evaluate(() => {
          let style = getComputedStyle(document.activeElement!)
          let ring = [...style.boxShadow.matchAll(/(?:rgba?|oklab|oklch|color)\([^)]*\)( -?[\d.]+px){4}/g)]
            .map(([layer]) => layer)
            .filter((layer) => !/, 0\)|\/ 0\)/.test(layer) && !/( 0px){4}$/.test(layer))
          let outline =
            style.outlineStyle === 'none' || style.outlineWidth === '0px'
              ? 'no outline'
              : `${style.outlineWidth} outline`
          return `${outline}, ${ring.length ? `${ring[0]!.match(/([\d.]+)px$/)![1]}px ring` : 'no ring'}`
        })
        fact(
          5,
          component,
          `focused control, ${forcedColors === 'active' ? 'forced colors' : 'usual colors'}`,
          side,
          mark,
        )
      }
    })
  }
}

/** What a reader who asks for more contrast sees change on the page's examples. */
for (let component of family) {
  tasks[`contrast-${component}`] = (side) =>
    visit(side, { component, options: { reducedMotion: 'reduce' } }, async (page) => {
      let colors = () =>
        page.evaluate(() => {
          let read: Record<string, string> = {}
          let all = document.querySelectorAll('.preview, .preview *, [data-docs-preview] *')
          for (let [index, element] of [...all].entries()) {
            if (element.closest('svg') && !element.matches('svg')) continue
            let style = getComputedStyle(element)
            read[`${index} text`] = style.color
            read[`${index} fill`] = style.backgroundColor
            if (style.borderTopWidth !== '0px') read[`${index} border`] = style.borderTopColor
          }
          return read
        })
      // shadcn's page takes on another theme by script, so its colors are read until two readings agree.
      let settled = async () => {
        for (let last = ''; ;) {
          await page.waitForTimeout(300)
          let next = await colors()
          if (JSON.stringify(next) === last) return next
          last = JSON.stringify(next)
        }
      }
      for (let theme of themes) {
        await page.emulateMedia({ colorScheme: theme, contrast: 'no-preference' })
        await page.waitForFunction(
          (dark) =>
            /dark/.test(getComputedStyle(document.documentElement).colorScheme) === dark ||
            !document.querySelector('.preview'),
          theme === 'dark',
        )
        let usual = await settled()
        await page.emulateMedia({ colorScheme: theme, contrast: 'more' })
        let more = await settled()
        let changed = new Set<string>()
        for (let [name, color] of Object.entries(more))
          if (usual[name] && usual[name] !== color) changed.add(`${name.split(' ')[1]} ${usual[name]} → ${color}`)
        fact(
          'contrast',
          component,
          `more contrast, ${theme}`,
          side,
          [...changed].sort().join('; ') || 'nothing changes',
        )
      }
    })
}

/** The lines the parts paint, in usual colors and in forced ones, where only borders and outlines stay. */
const painted: Record<string, [id: string, name: string, part: string, edge: 'top' | 'start'][]> = {
  separator: [
    ['lead', 'lead', slot('separator'), 'top'],
    ['vertical', 'Vertical', slot('separator'), 'start'],
    ['menu', 'Menu', slot('separator'), 'start'],
    ['list', 'List', slot('separator'), 'top'],
    ['rtl', 'RTL', slot('separator'), 'top'],
  ],
  card: [
    ['lead', "lead, the card's edge", slot('card'), 'start'],
    ['lead', "lead, the footer's line", slot('card-footer'), 'top'],
    ['size', "Size, the card's edge", slot('card'), 'start'],
  ],
  resizable: [
    ['lead', "lead, the group's edge", slot('resizable-panel-group'), 'start'],
    ['lead', 'lead, the handle', slot('resizable-handle'), 'start'],
    ['vertical', 'Vertical, the handle', slot('resizable-handle'), 'top'],
  ],
  avatar: [
    ['lead', "lead, the badge's edge", slot('avatar-badge'), 'top'],
    ['avatar-group-count', "Group Count, the count's edge", slot('avatar-group-count'), 'top'],
  ],
  badge: [
    ['variants', "Variants, the default badge's edge", slot('badge'), 'top'],
    ['variants', "Variants, the secondary badge's edge", `${slot('badge')} >> nth=1`, 'top'],
  ],
  bubble: [['lead', "lead, the bubble's edge", slot('bubble-content'), 'top']],
  skeleton: [
    ['lead', "lead, the avatar shape's edge", slot('skeleton'), 'top'],
    ['card', "Card, the card's edge", slot('card'), 'start'],
  ],
  progress: [['lead', "lead, the track's edge", '[data-slot="progress-track"], [data-slot="progress"]', 'top']],
}
for (let [component, places] of Object.entries(painted)) {
  tasks[`lines-${component}`] = async (side) => {
    let row = ['separator', 'card', 'resizable'].includes(component) ? 10 : component === 'progress' ? 'new' : 95
    await Promise.all(
      themes.map((theme) =>
        visit(side, { component, theme, options: { reducedMotion: 'reduce' } }, async (page) => {
          // The pulse would be caught halfway, and shadcn's keeps running with reduced motion.
          await page.addStyleTag({ content: '*, ::before, ::after { animation: none !important }' })
          for (let forcedColors of ['none', 'active'] as const) {
            await page.emulateMedia({ forcedColors, colorScheme: theme })
            await page.waitForTimeout(300)
            for (let [id, name, part, edge] of places) {
              let element = (await example(page, side, component, id)).locator(part).filter({ visible: true }).first()
              await element.scrollIntoViewIfNeeded()
              fact(
                row,
                component,
                `${name}, ${theme}${forcedColors === 'active' ? ', forced colors' : ''}`,
                side,
                await across(page, element, edge),
              )
            }
          }
        }),
      ),
    )
  }
}

/** The style shadcn's page draws its examples in, and a few measures that show it. */
const styled: Record<string, [name: string, part: string]> = {
  attachment: ['attachment', slot('attachment')],
  bubble: ['bubble', slot('bubble-content')],
  'code-block': ['code block', slot('code-block')],
  message: ['bubble', slot('bubble-content')],
  'message-scroller': ['card', slot('card')],
  trace: ['root', slot('trace')],
}
for (let [component, [name, part]] of Object.entries(styled)) {
  tasks[`style-${component}`] = (side) =>
    visit(side, { component }, async (page) => {
      let read = await (
        await example(page, side, component)
      )
        .locator(part)
        .first()
        .evaluate((element) => {
          let style = getComputedStyle(element)
          return `corners ${style.borderTopLeftRadius}, padding ${style.padding}, gap ${style.gap}, text ${style.fontSize}`
        })
      fact(38, component, `the lead's ${name}`, side, read)
      let source = await page.evaluate(() => [
        ...new Set(
          [...document.documentElement.innerHTML.matchAll(/base-(rhea|nova|vega|lyra|maia|mira)\b/g)].map(
            ([, name]) => name,
          ),
        ),
      ])
      fact(38, component, "style names in the page's code", side, source.join(', ') || 'none')
    })
}

/** The cursor over an attachment that opens something, and what its picture opens. */
tasks['cursor-attachment'] = (side) =>
  visit(side, { component: 'attachment' }, async (page) => {
    for (let id of ['image', 'trigger']) {
      let trigger = (await example(page, side, 'attachment', id)).locator(slot('attachment-trigger')).first()
      fact(
        15,
        'attachment',
        `cursor over ${id}'s trigger`,
        side,
        await trigger.evaluate((one) => getComputedStyle(one).cursor),
      )
    }
  })
tasks['opens-attachment'] = async (side) => {
  for (let size of ['desktop', 'phone'] as const)
    await visit(side, { component: 'attachment', size }, async (page) => {
      let found = await example(page, side, 'attachment', 'image')
      let trigger = found.locator(slot('attachment-trigger')).first()
      let [area, card] = await Promise.all([
        trigger.boundingBox(),
        found.locator(slot('attachment')).first().boundingBox(),
      ])
      let covers =
        area && card ? [area.width / card.width, area.height / card.height].map((part) => Math.round(part * 100)) : []
      fact(87, 'attachment', `the pressed area against the card, ${size}`, side, `${covers.join('% × ')}%`)
      let opened = page
        .context()
        .waitForEvent('page', { timeout: 2500 })
        .then(
          () => true,
          () => false,
        )
      if (size === 'phone') await trigger.tap()
      else await trigger.click()
      let tab = await opened
      let dialog = await page.locator('dialog[open], [role="dialog"]').filter({ visible: true }).count()
      fact(
        87,
        'attachment',
        `a press on the picture, ${size}`,
        side,
        tab ? 'another site in a new tab' : dialog ? 'a dialog on the page' : 'nothing',
      )
      if (!dialog) return
      await press(page, 'Escape')
      await settle(page)
      fact(87, 'attachment', `then Escape, ${size}`, side, `focus on ${await focused(page)}`)
    })
}

/** Where a trigger moves to as its panel opens. */
for (let [component, id] of [
  ['code-block', 'show-more'],
  ['trace', 'collapsible'],
] as const) {
  tasks[`jump-${component}`] = (side) =>
    visit(side, { component }, async (page) => {
      let found = await example(page, side, component, id)
      let trigger = found.locator('button[aria-expanded="false"]').filter({ visible: true }).first()
      let top = () =>
        found.evaluate((element) => element.querySelector('[data-slot]')!.getBoundingClientRect().top + scrollY)
      let before = await top()
      await trigger.click()
      await settle(page)
      fact(41, component, 'the example as a panel opens', side, `moves ${Math.round((await top()) - before)}px`)
    })
}

/** Where the examples' links lead. */
for (let [component, row, ids] of [
  ['item', 45, ['lead', 'link', 'image']],
  ['trace', 47, ['link', 'sources']],
] as const) {
  tasks[`links-${component}`] = (side) =>
    visit(side, { component }, async (page) => {
      for (let id of ids) {
        let found = await example(page, side, component, id)
        let targets = await found.locator('a[href]').evaluateAll((links) =>
          links.map((link) => {
            let { host, hash, pathname } = new URL((link as HTMLAnchorElement).href)
            return host !== location.host ? host : pathname === location.pathname ? 'the page itself' : hash || pathname
          }),
        )
        fact(row, component, `links in ${id}`, side, [...new Set(targets)].join(', ') || 'none')
        if (row !== 45 || !targets.length) continue
        let before = page.url()
        await found.locator('a[href]').first().click()
        await page.waitForTimeout(1200)
        let same = new URL(page.url()).pathname === new URL(before).pathname
        fact(
          row,
          component,
          `a press on the first link in ${id}`,
          side,
          `${same ? 'stays on the page' : 'leaves the page'}, ${page.context().pages().length - 1} new tabs`,
        )
        if (!same) await page.goto(before, { waitUntil: 'load' }).then(() => page.waitForTimeout(800))
      }
    })
}

/** Direction's form: whether its button sends it, and what an empty one says. */
tasks['form-direction'] = (side) =>
  visit(side, { component: 'direction' }, async (page) => {
    let found = await example(page, side, 'direction')
    let button = found.locator('[data-slot="card-footer"] button').first()
    fact(
      50,
      'direction',
      'the first button',
      side,
      await button.evaluate((one) =>
        (one as HTMLButtonElement).form ? `sends its form (${(one as HTMLButtonElement).type})` : 'belongs to no form',
      ),
    )
    await button.click()
    await settle(page)
    let where = await page.evaluate(() => (document.activeElement as HTMLInputElement | null)?.type ?? '')
    fact(
      50,
      'direction',
      'a press with empty fields',
      side,
      where === 'email'
        ? 'focus goes to the email field, which asks for a value'
        : `focus stays on the ${where || 'page'}`,
    )
  })

/** Data Table's footer: what pages it, and how it looks. */
tasks['paging-data-table'] = async (side) => {
  await visit(side, { component: 'data-table' }, async (page) => {
    let found = await example(page, side, 'data-table')
    let controls = found.locator('button, a').filter({ hasText: /^(Previous|Next)$/ })
    for (let name of ['Previous', 'Next']) {
      let control = controls.filter({ hasText: name }).first()
      let read = await control.evaluate((one) => {
        let style = getComputedStyle(one)
        return {
          kind: `${one.matches('a') ? 'a link' : 'a button'}${one.matches('[aria-disabled="true"], [data-disabled], :disabled') ? ', off' : ''}`,
          look: `${Math.round((one as HTMLElement).offsetHeight)}px tall, corners ${style.borderTopLeftRadius}, text ${style.fontSize} at weight ${style.fontWeight}, opacity ${style.opacity}`,
        }
      })
      fact(51, 'data-table', `${name} is`, side, read.kind)
      fact(51, 'data-table', `how ${name} looks`, side, read.look)
    }
    let footer = await controls.first().evaluate((one) => {
      let table = one.closest('[data-docs-preview], .preview')!.querySelector('[data-slot="table"]')!
      let row = one as HTMLElement
      while (row.parentElement && !row.parentElement.contains(table)) row = row.parentElement
      let text = [...row.querySelectorAll('*')].find(
        (part) => /selected/.test(part.textContent!) && !part.children.length,
      )
      return {
        text: row.innerText.replace(/\s+/g, ' ').trim(),
        gap: `${Math.round(one.getBoundingClientRect().top - table.getBoundingClientRect().bottom)}px`,
        color: text ? `${getComputedStyle(text).fontSize} ${getComputedStyle(text).color}` : '',
      }
    })
    fact(51, 'data-table', "the footer's words", side, footer.text)
    fact(51, 'data-table', 'from the table to the buttons', side, footer.gap)
    fact(51, 'data-table', "the count's text", side, footer.color)
    fact(
      51,
      'data-table',
      "Amount's heading",
      side,
      (await found.locator('th').filter({ hasText: 'Amount' }).first().locator('button').count())
        ? 'a button that sorts'
        : 'text',
    )
  })
  await visit(side, { component: 'data-table', options: { javaScriptEnabled: false } }, async (page) => {
    let links = await page
      .locator('.preview a[href], [data-docs-preview] a[href]')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')))
    fact(
      51,
      'data-table',
      'paging without JavaScript',
      side,
      links.some((href) => /page=/.test(href ?? '')) ? `links to ${links.find((href) => /page=/.test(href!))}` : 'none',
    )
  })
}

/** What names an avatar with and without the script. */
tasks['name-avatar'] = async (side) => {
  for (let javaScriptEnabled of [true, false])
    await visit(side, { component: 'avatar', options: { javaScriptEnabled } }, async (page) => {
      let first = (await example(page, side, 'avatar', 'basic')).locator(slot('avatar')).first()
      let tree = await first.evaluate((avatar) => {
        let image = avatar.querySelector('img')
        let shown = image && !image.closest('[aria-hidden="true"]') && image.checkVisibility()
        return shown ? `the picture, "${image!.alt}"` : `the fallback, "${avatar.textContent!.trim()}"`
      })
      fact(52, 'avatar', javaScriptEnabled ? 'named by' : 'named by, without JavaScript', side, tree)
    })
}

/** Where a saved thread opens, and how a new message comes in. */
tasks['motion-message-scroller'] = async (side) => {
  await visit(side, { component: 'message-scroller' }, async (page) => {
    let found = await example(page, side, 'message-scroller', 'opening-position')
    let read = await found.evaluate((element) => {
      let scroller = [...element.querySelectorAll<HTMLElement>('*')].find(
        (one) => one.scrollHeight > one.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(one).overflowY),
      )
      if (!scroller) return 'no scroll area'
      let top = scroller.getBoundingClientRect().top
      let first = [...scroller.querySelectorAll('[data-slot="message"], [data-slot="marker"]')].find(
        (one) => one.getBoundingClientRect().bottom > top + 8,
      )
      return `${Math.round(scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop)}px before the end, first in view "${(first?.textContent ?? '').trim().slice(0, 32)}"`
    })
    fact(57, 'message-scroller', 'a saved thread opens', side, read)
  })
  for (let reducedMotion of ['no-preference', 'reduce'] as const)
    await visit(side, { component: 'message-scroller', options: { reducedMotion } }, async (page) => {
      let found = await example(page, side, 'message-scroller', 'animation')
      await page.evaluate(() => {
        let seen = ((window as never as Record<string, unknown>).seen = new Set<string>()) as Set<string>
        let look = () => {
          for (let motion of document.getAnimations()) {
            let target = (motion.effect as KeyframeEffect | null)?.target
            let item = target?.closest('[data-slot^="message"]')
            if (
              !item ||
              !target!.closest('.preview, [data-docs-preview]') ||
              target!.closest('[data-slot*="scroller-button"]')
            )
              continue
            let { duration, easing } = motion.effect!.getComputedTiming()
            let property = 'transitionProperty' in motion ? (motion as CSSTransition).transitionProperty : 'keyframes'
            if (Number.isFinite(Number(duration)) && Number(duration) > 0)
              seen.add(`${property} ${Math.round(Number(duration))}ms ${easing}`)
          }
          requestAnimationFrame(look)
        }
        look()
      })
      await found.getByRole('button', { name: 'Send Message' }).click()
      await page.waitForTimeout(1500)
      let seen = await page.evaluate(() => [...((window as never as Record<string, Set<string>>).seen ?? [])])
      fact(
        57,
        'message-scroller',
        `a new message comes in${reducedMotion === 'reduce' ? ', reduced motion' : ''}`,
        side,
        seen.sort().join('; ') || 'at once, without CSS motion',
      )
    })
}

/** Whether a shape keeps pulsing, and what a screen reader hears while it loads. */
tasks['loading-skeleton'] = async (side) => {
  for (let reducedMotion of ['no-preference', 'reduce'] as const)
    await visit(side, { component: 'skeleton', options: { reducedMotion } }, async (page) => {
      let found = await example(page, side, 'skeleton')
      let running = await found.evaluate(
        (element) =>
          element
            .getAnimations({ subtree: true })
            .filter(
              (motion) => motion.playState === 'running' && Number(motion.effect!.getComputedTiming().duration) > 0,
            ).length,
      )
      fact(
        59,
        'skeleton',
        `pulsing shapes in the lead${reducedMotion === 'reduce' ? ', reduced motion' : ''}`,
        side,
        running,
      )
      if (reducedMotion === 'no-preference')
        fact(
          96,
          'skeleton',
          'what a screen reader reads',
          side,
          (await found.ariaSnapshot()).replaceAll('\n', ' ') || 'nothing',
        )
    })
}

/** Skeleton's Card example: the height of its card and what the card's border adds. */
tasks['card-skeleton'] = async (side) => {
  for (let size of ['desktop', 'phone'] as const)
    await visit(side, { component: 'skeleton', size }, async (page) => {
      let card = (await example(page, side, 'skeleton', 'card')).locator(slot('card')).first()
      let read = await card.evaluate((element) => {
        let { offsetHeight, offsetWidth } = element as HTMLElement
        let { borderTopWidth, borderBottomWidth } = getComputedStyle(element)
        let border = parseFloat(borderTopWidth) + parseFloat(borderBottomWidth)
        return `${offsetWidth} × ${offsetHeight}px, ${offsetHeight - border}px inside its border`
      })
      fact(23, 'skeleton', `the Card example's card, ${size}`, side, read)
    })
}

/** Which alerts interrupt a screen reader, and where an action sits. */
tasks['roles-alert'] = async (side) => {
  await visit(side, { component: 'alert' }, async (page) => {
    for (let id of ['lead', 'basic', 'destructive', 'action', 'custom-colors', 'rtl']) {
      let roles = await (
        await example(page, side, 'alert', id)
      )
        .locator(slot('alert'))
        .evaluateAll((alerts) => alerts.map((alert) => alert.getAttribute('role') ?? 'none'))
      fact(64, 'alert', `role in ${id}`, side, roles.join(', '))
    }
  })
  for (let [where, width, text] of [
    ['1280px', 1280, 1],
    ['390px', 390, 1],
    ['320px, text at 200%', 320, 2],
  ] as const)
    await visit(side, { component: 'alert', options: { viewport: { width, height: 844 } } }, async (page) => {
      if (text > 1) await page.evaluate((text) => (document.documentElement.style.fontSize = `${text * 100}%`), text)
      await settle(page)
      let read = await (
        await example(page, side, 'alert', 'action')
      )
        .locator(slot('alert'))
        .first()
        .evaluate((alert) => {
          let range = document.createRange()
          let action = alert.querySelector('[data-slot="alert-action"]')!.getBoundingClientRect()
          let words = ['alert-title', 'alert-description'].flatMap((name) => {
            let part = alert.querySelector(`[data-slot="${name}"]`)
            if (!part) return []
            range.selectNodeContents(part)
            return [...range.getClientRects()]
          })
          let covered = words.some(
            (box) =>
              box.left < action.right - 1 &&
              action.left < box.right - 1 &&
              box.top < action.bottom - 1 &&
              action.top < box.bottom - 1,
          )
          let below = words.every((box) => box.bottom <= action.top + 1)
          return `${below ? 'below' : 'beside'} the text${covered ? ', over some of it' : ''}`
        })
      fact(65, 'alert', `the action at ${where}`, side, read)
    })
}

/** Whether the keyboard reaches and moves an area that scrolls. */
for (let [component, id, size] of [
  ['card', 'edge-to-edge', 'desktop'],
  ['table', 'lead', 'phone'],
] as const) {
  tasks[`scroll-${component}`] = (side) =>
    visit(side, { component, size, options: { hasTouch: false } }, async (page) => {
      let found = await example(page, side, component, id)
      let area = await found.evaluateHandle((element) =>
        [...element.querySelectorAll<HTMLElement>('*')].find((one) => {
          let { overflowX, overflowY } = getComputedStyle(one)
          return (
            (/auto|scroll/.test(overflowY) && one.scrollHeight > one.clientHeight + 1) ||
            (/auto|scroll/.test(overflowX) && one.scrollWidth > one.clientWidth + 1)
          )
        }),
      )
      if (!(await area.evaluate((one) => Boolean(one))))
        return fact(69, component, 'the scroll area', side, 'nothing scrolls')
      let read = await area.evaluate(
        (one) => `${one!.getAttribute('role') ?? 'no role'}, tabindex ${one!.getAttribute('tabindex') ?? 'none'}`,
      )
      fact(69, component, 'the scroll area', side, read)
      let reached = false
      await found.evaluate((element) => {
        element.tabIndex = -1
        element.focus({ preventScroll: true })
      })
      for (let step = 0; step < 6 && !reached; step++) {
        await press(page, 'Tab')
        reached = await area.evaluate((one) => one === document.activeElement)
      }
      fact(69, component, 'Tab reaches it', side, reached ? 'yes' : 'no')
      if (!reached) return
      await press(page, 'ArrowDown', 'ArrowRight')
      await settle(page)
      fact(
        69,
        component,
        'the arrow keys scroll it',
        side,
        (await area.evaluate((one) => one!.scrollTop + one!.scrollLeft)) > 0 ? 'yes' : 'no',
      )
    })
}

/** Where focus is after a button turns itself off. */
tasks['focus-off-carousel'] = (side) =>
  visit(side, { component: 'carousel' }, async (page) => {
    let next = (await example(page, side, 'carousel')).getByRole('button', { name: 'Next slide' })
    await next.focus()
    for (let step = 0; step < 6; step++) {
      await press(page, 'Enter')
      await settle(page)
    }
    fact(85, 'carousel', 'Next pressed to the last slide', side, `focus on ${await focused(page)}`)
  })
tasks['focus-off-message-scroller'] = (side) =>
  visit(side, { component: 'message-scroller', options: { reducedMotion: 'reduce' } }, async (page) => {
    let found = await example(page, side, 'message-scroller', 'load-history')
    let load = found.getByRole('button', { name: /load|earlier|history/i }).first()
    let name = (await load.textContent())!.trim()
    await load.focus()
    for (let step = 0; step < 6 && !(await load.isDisabled()); step++) {
      await press(page, 'Enter')
      await page.waitForTimeout(1500)
    }
    fact(
      85,
      'message-scroller',
      `${name || 'the load button'} pressed until it turns off`,
      side,
      `focus on ${await focused(page)}`,
    )
  })
tasks['focus-off-trace'] = (side) =>
  visit(side, { component: 'trace' }, async (page) => {
    let replay = page.locator('.preview, [data-docs-preview]').getByRole('button', { name: 'Replay' }).first()
    await replay.waitFor()
    for (let wait = 0; wait < 40 && (await replay.isDisabled()); wait++) await page.waitForTimeout(300)
    await replay.focus()
    await press(page, 'Enter')
    await page.waitForTimeout(700)
    fact(
      85,
      'trace',
      'Replay pressed',
      side,
      `${(await replay.isDisabled()) ? 'off' : 'on'} while it plays, focus on ${await focused(page)}`,
    )
  })

/** What Message's three actions do. */
tasks['actions-message'] = (side) =>
  visit(
    side,
    { component: 'message', options: { permissions: ['clipboard-read', 'clipboard-write'] } },
    async (page) => {
      let buttons = (await example(page, side, 'message', 'actions')).locator('button')
      let names = () =>
        buttons.evaluateAll((all) =>
          all.map(
            (one) =>
              `${one.getAttribute('aria-label') ?? one.textContent!.trim()}${one.getAttribute('aria-pressed') ? `, pressed ${one.getAttribute('aria-pressed')}` : ''}`,
          ),
        )
      fact(86, 'message', 'the actions', side, (await names()).join('; '))
      for (let index of [0, 1]) {
        await buttons.nth(index).focus()
        await press(page, 'Enter')
        await page.waitForTimeout(300)
        fact(85, 'message', `focus after ${['Copy', 'Like'][index]}`, side, await focused(page))
      }
      fact(86, 'message', 'after Copy and Like', side, (await names()).join('; '))
      fact(
        86,
        'message',
        'on the clipboard',
        side,
        (await page.evaluate(() => navigator.clipboard.readText())) ? "the reply's text" : 'nothing',
      )
    },
  )

/** Texts an example cuts off on a phone. */
for (let [component, ids] of [
  ['attachment', ['lead', 'image', 'sizes']],
  ['item', ['lead', 'header', 'image']],
  ['trace', ['lead', 'description', 'sources']],
] as const) {
  tasks[`cut-${component}`] = (side) =>
    visit(side, { component, size: 'phone' }, async (page) => {
      for (let id of ids) {
        let read = await (
          await example(page, side, component, id)
        ).evaluate((element) => {
          let texts = [...element.querySelectorAll<HTMLElement>('*')].filter(
            (one) =>
              one.checkVisibility() &&
              [...one.childNodes].some((node) => node.nodeType === 3 && node.textContent!.trim()),
          )
          let cut = texts.filter((one) => {
            for (let box: HTMLElement | null = one; box && element.contains(box); box = box.parentElement) {
              let style = getComputedStyle(box)
              if (style.textOverflow === 'ellipsis' && box.scrollWidth > box.clientWidth + 1) return true
              if (style.webkitLineClamp !== 'none' && box.scrollHeight > box.clientHeight + 1) return true
            }
            return false
          })
          return `${cut.length} of ${texts.length}`
        })
        fact(88, component, `texts cut off in ${id}, phone`, side, read)
      }
    })
}

/** How the chart's bars are drawn, and what a screen reader gets. */
tasks['tree-chart'] = async (side) => {
  for (let theme of themes)
    await visit(side, { component: 'chart', theme }, async (page) => {
      let found = await example(page, side, 'chart', 'lead')
      await page.waitForTimeout(1800)
      let fills = await found
        .locator(side === 'shadcn' ? '.recharts-bar-rectangle path' : '[data-slot="chart-bar"] path')
        .evaluateAll((bars) => [...new Set(bars.map((bar) => getComputedStyle(bar).fill))])
      fact(97, 'chart', `the lead's bars, ${theme}`, side, fills.join(', '))
      if (theme === 'dark') return
      let tree = await (await example(page, side, 'chart')).ariaSnapshot()
      fact(
        97,
        'chart',
        'data table in the lead',
        side,
        /- table/.test(tree) ? `${tree.match(/- row /g)?.length ?? 0} rows` : 'none',
      )
      fact(
        97,
        'chart',
        'the chart is',
        side,
        tree.match(/- (application|img|figure|group)[^\n]*/)?.[0].slice(2, 180) ?? 'without a role',
      )
    })
}

/** What a screen reader says for the keys. */
tasks['names-kbd'] = (side) =>
  visit(side, { component: 'kbd' }, async (page) => {
    fact(
      99,
      'kbd',
      'the lead reads',
      side,
      (await (await example(page, side, 'kbd')).ariaSnapshot()).replace(/\s*\n\s*/g, ' '),
    )
  })

/** Carousel's Tab stops and arrow keys, and Autoplay's stop. */
tasks['keys-carousel'] = (side) =>
  visit(side, { component: 'carousel' }, async (page) => {
    let where = (region: Locator) =>
      region.evaluate((element) => {
        let items = [...element.querySelectorAll('[data-slot="carousel-item"]')]
        let box = items[0]!
          .closest('[data-slot="carousel-content"], [data-slot="carousel-viewport"]')!
          .getBoundingClientRect()
        let place = items.map((item) => item.getBoundingClientRect())
        let distance = place.map(
          (one) => Math.abs(one.left + one.width / 2 - (box.left + box.width / 2)) + Math.abs(one.top - box.top),
        )
        return `slide ${distance.indexOf(Math.min(...distance)) + 1}`
      })
    let stops: string[] = []
    let lead = await example(page, side, 'carousel')
    await lead.evaluate((element) => {
      element.tabIndex = -1
      element.focus({ preventScroll: true })
    })
    for (let step = 0; step < 4; step++) {
      await press(page, 'Tab')
      if (
        await lead.evaluate((element) => element !== document.activeElement && element.contains(document.activeElement))
      )
        stops.push((await focused(page)).split(/["\n]/)[0]!.trim())
    }
    fact(
      105,
      'carousel',
      'Tab stops in the lead',
      side,
      stops.map((stop) => (stop === 'div' ? 'the slides' : stop)).join(', '),
    )
    fact(
      105,
      'carousel',
      'live text in the lead',
      side,
      (await lead.locator('[aria-live], [role="status"]').count()) ? 'names the slide' : 'none',
    )
    for (let [id, key] of [
      ['orientation', 'ArrowDown'],
      ['orientation', 'ArrowRight'],
      ['rtl', 'ArrowLeft'],
      ['rtl', 'ArrowRight'],
    ] as const) {
      await page.reload({ waitUntil: 'load' })
      await page.waitForTimeout(2500)
      let found = await example(page, side, 'carousel', id)
      let next = found.locator('button').last()
      await next.focus()
      let before = await where(found)
      await press(page, key)
      await page.waitForTimeout(900)
      fact(
        105,
        'carousel',
        `${key} in ${id === 'rtl' ? 'right-to-left text' : 'Vertical'}`,
        side,
        `${before} → ${await where(found)}`,
      )
    }
    let vertical = (await example(page, side, 'carousel', 'orientation')).locator('button').last()
    let place = async () => (await vertical.boundingBox())!
    let rest = await place()
    await page.mouse.move(rest.x + rest.width / 2, rest.y + rest.height / 2)
    await page.mouse.down()
    await page.waitForTimeout(300)
    let held = await place()
    await page.mouse.up()
    fact(
      23,
      'carousel',
      "Vertical's Next while pressed",
      side,
      `moves ${Math.round(held.x - rest.x)}px across, ${Math.round(held.y - rest.y)}px down`,
    )
    let autoplay = await example(page, side, 'carousel', 'plugins')
    fact(
      105,
      'carousel',
      "Autoplay's buttons",
      side,
      (
        await autoplay
          .getByRole('button')
          .evaluateAll((all) => all.map((one) => one.getAttribute('aria-label') ?? one.textContent!.trim()))
      ).join(', '),
    )
  })

/** Whether a panel's label shows whole in a narrow window. */
tasks['labels-resizable'] = async (side) => {
  for (let [where, width, text] of [
    ['390px', 390, 1],
    ['320px, text at 200%', 320, 2],
  ] as const)
    await visit(side, { component: 'resizable', options: { viewport: { width, height: 844 } } }, async (page) => {
      if (text > 1) await page.evaluate((text) => (document.documentElement.style.fontSize = `${text * 100}%`), text)
      await settle(page)
      for (let id of ['lead', 'handle']) {
        let read = await (
          await example(page, side, 'resizable', id)
        )
          .locator(slot('resizable-panel'))
          .evaluateAll((panels) =>
            panels
              .filter((panel) => !panel.querySelector('[data-slot="resizable-panel"]'))
              .map((panel) => {
                let words = document.createTreeWalker(panel, NodeFilter.SHOW_TEXT)
                words.nextNode()
                let range = document.createRange()
                range.selectNodeContents(words.currentNode)
                let lines = [...range.getClientRects()]
                let box = panel.getBoundingClientRect()
                let cut = lines.some((line) => line.left < box.left - 1 || line.right > box.right + 1)
                return `${words.currentNode.textContent!.trim()} ${cut ? 'cut off' : 'whole'}, ${new Set(lines.map(({ top }) => Math.round(top))).size} lines`
              })
              .join('; '),
          )
        fact(108, 'resizable', `labels in ${id}, ${where}`, side, read.replaceAll('1 lines', '1 line'))
      }
    })
}

/** Where shadcn's Typography address leads, and how headings break. */
tasks['page-of-typography'] = async (side) => {
  await visit(
    side,
    {
      component: 'typography',
      path: { shadcn: '/docs/components/base/typography', remixcn: '/docs/components/typography/' },
    },
    async (page) => {
      fact(
        110,
        'typography',
        "the page at the component's address",
        side,
        await page.locator('h1').first().textContent(),
      )
    },
  )
  await visit(side, { component: 'typography' }, async (page) => {
    let found = await example(page, side, 'typography')
    for (let name of ['h1', 'h2', 'p'])
      fact(
        110,
        'typography',
        `how ${name} breaks its lines`,
        side,
        await found
          .locator(name)
          .first()
          .evaluate((one) => getComputedStyle(one).textWrap),
      )
  })
}

/** The box around an example's visible texts, pictures, controls and painted parts. */
function visibleSize(found: Locator): Promise<string> {
  return found.evaluate((frame) => {
    // A turning spinner's box grows and shrinks with its angle, so each one stands at its start.
    for (let motion of frame.getAnimations({ subtree: true }))
      if (motion.effect?.getComputedTiming().iterations === Infinity) {
        motion.pause()
        motion.currentTime = 0
      }
    let clear = /^(transparent|rgba\(.*, 0\)|oklab\(.* \/ 0\))$/
    let frames = '.preview, [data-docs-preview], [data-docs-canvas], [data-docs-frame]'
    let boxes = [...frame.querySelectorAll('*')]
      .filter((one) => {
        if (one.matches(frames) || one.querySelector(frames) || !one.checkVisibility()) return false
        let style = getComputedStyle(one)
        let { width, height } = one.getBoundingClientRect()
        if (style.position === 'fixed' || width <= 1 || height <= 1) return false
        return (
          one.matches('img, svg, input, button, textarea, select') ||
          [...one.childNodes].some((node) => node.nodeType === 3 && node.textContent!.trim()) ||
          !clear.test(style.backgroundColor) ||
          parseFloat(style.borderTopWidth) > 0
        )
      })
      .map((one) => {
        // Only what shows counts: a scroll area or a hidden table cuts what's inside it.
        let { left, top, right, bottom } = one.getBoundingClientRect()
        for (let box = one.parentElement; box && box !== frame; box = box.parentElement) {
          if (getComputedStyle(box).overflow === 'visible') continue
          let around = box.getBoundingClientRect()
          left = Math.max(left, around.left)
          top = Math.max(top, around.top)
          right = Math.min(right, around.right)
          bottom = Math.min(bottom, around.bottom)
        }
        return { left, top, right, bottom }
      })
      .filter(({ left, top, right, bottom }) => right - left > 1 && bottom - top > 1)
    if (!boxes.length) return 'nothing'
    let edge = (pick: (box: (typeof boxes)[number]) => number, best: (...all: number[]) => number) =>
      best(...boxes.map(pick))
    let width = edge((box) => box.right, Math.max) - edge((box) => box.left, Math.min)
    let height = edge((box) => box.bottom, Math.max) - edge((box) => box.top, Math.min)
    return `${Math.round(width)} × ${Math.round(height)}px`
  })
}

/**
 * How much room each example's visible content takes: the box around its
 * texts, pictures, controls and painted parts. The comparison leaves the
 * height of a part with text out, so an empty part inside one shows only here.
 */
for (let component of family) {
  for (let size of Object.keys(viewports) as Size[])
    tasks[`size-${component}-${size}`] = async (side) => {
      let ids = (specs.find(({ name }) => name === component)?.examples ?? [])
        .filter((one) => one.shadcn && one.remixcn)
        .map(({ id }) => id)
      let where = `${viewports[size].width}px`
      await visit(side, { component, size }, async (page) => {
        for (let id of ['lead', ...ids]) {
          let found = await example(page, side, component, id)
          await page.waitForTimeout(150)
          fact('size', component, `${id}, ${where}`, side, await visibleSize(found))
        }
        // The same letters on both sides, Arabic ones too, so what's left has another cause than the font.
        await page.evaluate(loadInter, inter)
        await page.addStyleTag({ content: '* { font-family: Inter, sans-serif !important; }' })
        await page.evaluate(() => document.fonts.ready.then(() => undefined))
        for (let id of ['lead', ...ids]) {
          let found = await example(page, side, component, id)
          await page.waitForTimeout(150)
          fact('size', component, `${id}, ${where}, in one font`, side, await visibleSize(found))
        }
      })
    }
}

/** What the parts behind a different size measure, where the font isn't the reason. */
const parts: [component: string, id: string, step: string, read: (frame: Element) => string][] = [
  [
    'data-table',
    'rtl',
    'page links in their row',
    (frame) => {
      let link = [...frame.querySelectorAll('button, a')].findLast((one) => one.textContent!.trim() === 'التالي')!
      let row = (link.closest('ul') ?? link.parentElement!).getBoundingClientRect()
      let { top, height } = link.getBoundingClientRect()
      return `${height.toFixed(1)}px links, ${(top - row.top).toFixed(1)}px from the top of a ${row.height.toFixed(1)}px row`
    },
  ],
  [
    'trace',
    'lead',
    'gap between the steps and the answer',
    (frame) => getComputedStyle([...frame.querySelectorAll('[data-slot="message-content"]')].at(-1)!).rowGap,
  ],
  [
    'message-scroller',
    'visibility',
    "where the outline's button ends",
    (frame) => {
      let button = [...frame.querySelectorAll('button')].find((one) =>
        /outline/i.test(`${one.getAttribute('aria-label')} ${one.textContent}`),
      )!
      let outside = Math.round(button.getBoundingClientRect().right - innerWidth)
      return outside > 0 ? `${outside}px outside the window` : 'inside the window'
    },
  ],
  [
    'carousel',
    'orientation',
    'width of the slides',
    (frame) => {
      let content = frame.querySelector('[data-slot="carousel-content"]')!
      return `${Math.round(content.getBoundingClientRect().width)}px`
    },
  ],
]
for (let id of ['lead', ...specs.find(({ name }) => name === 'code-block')!.examples.map((one) => one.id)])
  parts.push([
    'code-block',
    id,
    'each block',
    (frame) =>
      [...frame.querySelectorAll('[data-slot="code-block"]')]
        .filter((block) => block.checkVisibility())
        .map((block) => {
          let [code, content, title] = ['code', 'content', 'title'].map((name) =>
            block.querySelector(`[data-slot="code-block-${name}"]`),
          )
          let lines = Math.round(code!.getBoundingClientRect().height / parseFloat(getComputedStyle(code!).lineHeight))
          let shown = Math.min(code!.getBoundingClientRect().height, content!.getBoundingClientRect().height)
          let around = block.getBoundingClientRect().height - shown
          return `${lines} ${lines === 1 ? 'line' : 'lines'}, ${around.toFixed(1)}px around${title && title.getBoundingClientRect().height > 30 ? ', a title on two lines' : ''}`
        })
        .join('; '),
  ])
for (let component of new Set(parts.map(([name]) => name)))
  for (let size of Object.keys(viewports) as Size[])
    tasks[`parts-${component}-${size}`] = async (side) => {
      await visit(side, { component, size }, async (page) => {
        for (let [name, id, step, read] of parts) {
          let spec = specs.find((one) => one.name === component)!.examples.find((one) => one.id === id)
          if (name !== component || (id !== 'lead' && !(spec?.shadcn && spec.remixcn))) continue
          let found = await example(page, side, component, id)
          fact('size', component, `${step} in ${id}, ${viewports[size].width}px`, side, await found.evaluate(read))
        }
      })
    }

if (values.list) {
  console.log(Object.keys(tasks).join(' '))
  process.exit()
}
const file = join(out, 'family.json')
type Saved = { inputs: { builds: string[]; remixcn: string }; failures: string[]; facts: Omit<Fact, 'order'>[] }
const saved: Saved | null = values.only && existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null
if (saved && saved.inputs.remixcn !== values.ref)
  throw new Error(`${file} holds facts of ${saved.inputs.remixcn}, not of ${values.ref}: measure everything again`)
// A stopped run ends at once, so it never writes what it measured halfway.
const browser = await chromium.launch({ handleSIGTERM: false, handleSIGINT: false })
const queue = Object.entries(tasks)
  .filter(([name]) => !values.only || values.only.some((only) => name === only || name.startsWith(`${only}-`)))
  .flatMap(([name, task]) => sides.map((side) => ({ name, side, task })))
const started = Date.now()
await Promise.all(
  Array.from({ length: Number(values.jobs) }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      let { name, side, task } = next
      try {
        await task(side)
      } catch (error) {
        failures.push(`${name}, ${side}: ${error instanceof Error ? error.message.split('\n')[0] : String(error)}`)
      }
    }
  }),
)
const version = `Chromium ${browser.version()}`
await browser.close()

for (let entry of facts.values()) entry.order += saved?.facts.length ?? 0
for (let [index, old] of (saved?.facts ?? []).entries()) {
  let key = JSON.stringify([old.row, old.component, old.step])
  let fresh = [...facts.values()].find((entry) => JSON.stringify([entry.row, entry.component, entry.step]) === key)
  if (fresh) Object.assign(fresh, { ...old, ...fresh, order: index })
  else facts.set(`saved ${key}`, { ...old, order: index })
}
for (let build of saved?.inputs.builds ?? []) builds.add(build)
const all = [...facts.values()].sort(
  (left, right) =>
    left.row.localeCompare(right.row, 'en', { numeric: true }) ||
    left.component.localeCompare(right.component) ||
    left.order - right.order,
)
const inputs = {
  shadcn: origins.shadcn,
  builds: [...builds],
  remixcn: values.ref,
  browser: version,
  measuredAt: new Date().toISOString().slice(0, 10),
}
writeFileSync(
  file,
  `${JSON.stringify({ inputs, failures, facts: all.map((fact) => ({ ...fact, order: undefined })) }, null, 2)}\n`,
)
/** Colors whose red, green and blue are each within one step of 255 count as the same: browsers round them. */
const alike = (left = '', right = '') => {
  let [a, b] = [left, right].map((text) => text.split(/(rgb\([^)]*\))/)) as [string[], string[]]
  let channels = (color: string) => color.match(/[\d.]+/g)!.map(Number)
  return (
    a.length === b.length &&
    a.every((part, index) => {
      let other = b[index]!
      if (index % 2 === 0 || part === other) return part === other
      let [from, to] = [channels(part), channels(other)]
      return from.length === to.length && from.every((channel, at) => Math.abs(channel - to[at]!) <= (at < 3 ? 1 : 0))
    })
  )
}
const cell = (text = 'not measured') => text.replaceAll('|', '\\|').replaceAll('\n', ' ')
const lines = all.map(
  ({ row, component, step, shadcn, remixcn }) =>
    `| ${row} | ${component} | ${cell(step)} | ${cell(shadcn)} | ${cell(remixcn)} | ${alike(shadcn, remixcn) ? 'yes' : 'no'} |`,
)
writeFileSync(
  join(out, 'family.md'),
  [
    '# Family measurements',
    '',
    `Made by [\`family.ts\`](../../../batches/1479/family.ts) on ${inputs.measuredAt} with ${version}: shadcn's live pages (${inputs.builds.join(', ')}) and RemixCN at ${inputs.remixcn}. The first column is the row of [the earlier decisions](../../../prior-decisions.md#decisions), \`new\` what no row has yet, and \`contrast\` what changes for a reader who asks for more contrast.`,
    '',
    '| Row | Component | Step | shadcn | RemixCN | Same |',
    '| --- | --- | --- | --- | --- | --- |',
    ...lines,
    '',
  ].join('\n'),
)
console.log(`${all.length} facts, ${failures.length} failures, ${Math.round((Date.now() - started) / 1000)}s`)
for (let failure of failures) console.log(`  ${failure}`)
if (failures.length) process.exitCode = 1
