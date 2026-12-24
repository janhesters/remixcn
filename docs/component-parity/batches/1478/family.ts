// Compares what the overlay, disclosure and navigation family still does
// another way than shadcn's live Base UI pages (#1478), in headless Chromium:
// the differences prior-decisions.md keeps, the motion of the backdrops, and
// where focus goes after a press beside or on the article's text while a list
// is open. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1478/family.ts --remixcn <origin> --out <dir> [--ref <build>] [--only <task> …] [--jobs <n>]
// It writes family.json and family.md into the folder --out names. --only runs
// the tasks with that name or first word, such as page or edge, and replaces
// just what they read in an earlier family.json there. --list names them all.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { BrowserContextOptions, Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { createFileCache } from '../../style-capture.ts'
import { styleSpecs } from '../../style-specs.ts'
import type { Part, Side } from '../../style-specs.ts'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    remixcn: { type: 'string' },
    ref: { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
    only: { type: 'string', multiple: true },
    jobs: { type: 'string', default: '6' },
    list: { type: 'boolean', default: false },
  },
})
if (!values.remixcn || !values.out) throw new Error('Name --remixcn and --out')
const out = resolve(values.out)
mkdirSync(out, { recursive: true })

const family =
  'accordion alert-dialog breadcrumb collapsible context-menu dialog drawer dropdown-menu hover-card menubar navigation-menu pagination popover scroll-area sheet sidebar tabs toast tooltip'.split(
    ' ',
  )
const sides = ['shadcn', 'remixcn'] as const
const origins: Record<Side, string> = { shadcn: values.shadcn!, remixcn: values.remixcn }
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
// A stopped run ends at once, so it never writes what it measured halfway.
const browser = await chromium.launch({ handleSIGTERM: false, handleSIGINT: false })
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
    if (side === 'remixcn') await page.waitForFunction(() => !document.querySelector('[data-docs-preview] [inert]'))
    // React marks each element it takes over, so shadcn's controls work from then on.
    else if (!path || component === 'sidebar')
      await page.waitForFunction(() => {
        let controls = [...document.querySelectorAll('.preview button, .preview a, [data-slot="sidebar-menu-button"]')]
        return controls.every((control) => Object.keys(control).some((key) => key.startsWith('__reactProps')))
      })
    await page.waitForTimeout(400)
    await use(page)
  } finally {
    await context.close()
  }
}

/** An example's preview: shadcn's by its heading's id, RemixCN's by its export. Without either, the lead. */
async function preview(page: Page, side: Side, heading?: string, name?: string): Promise<Locator> {
  let mark = `data-1478-${heading ?? 'lead'}`
  let locate =
    side === 'shadcn'
      ? { selector: '.preview', heading }
      : { selector: `${name ? `[data-docs-example="${name}"]` : '[data-docs-lead]'} [data-docs-preview]` }
  if ((await locatePreview(page, locate, mark, '*')) === 'missing') throw new Error(`no preview ${heading ?? 'lead'}`)
  let found = page.locator(`[${mark}]`)
  await found.evaluate((element) => element.scrollIntoView({ block: 'center' }))
  return found
}

const partOf = (part: Part, side: Side) => (typeof part === 'string' ? part : part[side])

/** Names whatever has focus, and where it is. */
function focused(page: Page, popup?: string) {
  return page.evaluate((popup) => {
    let active = document.activeElement
    if (!active || active === document.body) return 'the page'
    let name = (active.getAttribute('aria-label') ?? active.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40)
    let kind = active.matches('main') ? 'main' : (active.getAttribute('role') ?? active.tagName.toLowerCase())
    let within = popup ? (active.closest(popup) ? ', inside' : ', outside') : ''
    return `${kind}${name && kind !== 'main' ? ` "${name}"` : ''}${within}`
  }, popup)
}

async function press(page: Page, ...keys: string[]) {
  for (let key of keys) {
    await page.keyboard.press(key)
    await page.waitForTimeout(120)
  }
}

const settle = (page: Page) => page.waitForTimeout(500)
const shown = async (page: Page, selector: string) =>
  page.evaluate(
    (selector) => [...document.querySelectorAll(selector)].filter((element) => element.checkVisibility()).length > 0,
    selector,
  )
const openWord = async (page: Page, selector: string) => ((await shown(page, selector)) ? 'open' : 'closed')

/** Opens the main demo's popup the way the recorded comparison does, and gives its selector. */
async function openLead(page: Page, side: Side, component: string) {
  let spec = styleSpecs.find(({ name }) => name === component)!
  let state = spec.states[0]!
  let lead = component === 'sidebar' ? page.locator('body') : await preview(page, side)
  for (let step of state.steps) {
    if ('press' in step) await page.keyboard.press(step.press)
    else {
      let part = 'click' in step ? step.click : 'hover' in step ? step.hover : step.contextMenu
      let control = lead.locator(partOf(part, side)).filter({ visible: true }).first()
      if ('hover' in step) await control.hover()
      else await control.click({ button: 'contextMenu' in step ? 'right' : 'left' })
    }
  }
  await settle(page)
  return partOf(Object.values(state.parts)[0]!, side)
}

type Task = (side: Side) => Promise<void>
const tasks: Record<string, Task> = {}

/** Sidebar's comparison reads the frame its docs page shows, so the page itself needs its own path. */
const docsPath = (component: string) =>
  component === 'sidebar'
    ? { shadcn: '/docs/components/base/sidebar', remixcn: '/docs/components/sidebar/' }
    : undefined

/** What a whole page shows: its colors, font, names, languages, pictures and examples. */
for (let component of family) {
  tasks[`page-${component}`] = async (side) => {
    await Promise.all(
      themes.map((theme) =>
        visit(side, { component, theme, path: docsPath(component) }, async (page) => {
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
              for (let image of preview.querySelectorAll('img')) hosts.add(new URL(image.currentSrc || image.src).host)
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
for (let component of family.filter((name) => name !== 'sidebar' && name !== 'scroll-area')) {
  tasks[`focus-${component}`] = async (side) => {
    await visit(side, { component }, async (page) => {
      let lead = await preview(page, side)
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

/** What a reader who asks for more contrast sees change, on the page's examples and the open popup. */
for (let component of family) {
  tasks[`contrast-${component}`] = (side) =>
    visit(side, { component, options: { reducedMotion: 'reduce' } }, async (page) => {
      if (styleSpecs.find(({ name }) => name === component)!.states.length && component !== 'sidebar')
        await openLead(page, side, component)
      let colors = () =>
        page.evaluate(() => {
          let read: Record<string, string> = {}
          let popups = '[data-slot$="-content"], [data-slot$="-popup"], [data-slot="toast"]'
          let all = document.querySelectorAll(
            `.preview, .preview *, [data-docs-preview] *, ${popups}, :is(${popups}) *`,
          )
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

/** Each popup's edge and size, and what forced colors keep of the edge. */
const popups = family.filter((name) => styleSpecs.find((spec) => spec.name === name)!.states.length)
for (let component of popups.filter((name) => !['collapsible', 'toast'].includes(name))) {
  tasks[`edge-${component}`] = async (side) => {
    let read = (page: Page, popup: string) =>
      page
        .locator(popup)
        .filter({ visible: true })
        .first()
        .evaluate((element) => {
          let widths = (style: CSSStyleDeclaration) =>
            [style.borderTopWidth, style.borderRightWidth, style.borderBottomWidth, style.borderLeftWidth]
              .map(Number.parseFloat)
              .join(' ')
          let style = getComputedStyle(element)
          let ring = /(0px ){3}1px(,|$)/.test(style.boxShadow)
          let outline =
            style.outlineStyle === 'none' || style.outlineWidth === '0px' ? '' : `, ${style.outlineWidth} outline`
          let box = element as HTMLElement
          return {
            edge: `border ${widths(style)}${ring ? ', 1px ring' : ''}${outline}`,
            size: `${box.offsetWidth} × ${box.offsetHeight}px`,
          }
        })
    for (let size of ['desktop', 'phone'] as const) {
      if (component === 'sidebar' && size === 'desktop') continue
      if (size === 'phone' && ['hover-card', 'tooltip'].includes(component)) continue
      let path = component === 'sidebar' ? sidebarPaths : undefined
      await visit(
        side,
        { component, size, path, options: { hasTouch: false, reducedMotion: 'reduce' } },
        async (page) => {
          let popup = await openLead(page, side, component)
          let { edge, size: box } = await read(page, popup)
          fact(10, component, `edge, ${size}`, side, edge)
          fact(23, component, `open panel, ${size}`, side, box)
          await page.emulateMedia({ forcedColors: 'active' })
          await page.waitForTimeout(150)
          fact(10, component, `edge, ${size}, forced colors`, side, (await read(page, popup)).edge)
        },
      )
    }
  }
}
const sidebarPaths: Record<Side, string> = {
  shadcn: '/preview/base/sidebar-07',
  remixcn: '/blocks/view/sidebar-07/',
}

/** How long and on which curve each dialog and its backdrop move. */
for (let component of ['dialog', 'alert-dialog', 'drawer', 'sheet']) {
  tasks[`motion-${component}`] = async (side) => {
    await visit(side, { component }, async (page) => {
      let popup = await openLead(page, side, component)
      for (let reducedMotion of ['no-preference', 'reduce'] as const) {
        await page.emulateMedia({ reducedMotion })
        let read = await page.evaluate(
          ({ popup, overlay }) => {
            let motion = (element: Element | null, pseudo?: string) => {
              if (!element) return 'not there'
              let style = getComputedStyle(element, pseudo)
              let [name, duration, curve] =
                style.animationName !== 'none'
                  ? ['animation', style.animationDuration, style.animationTimingFunction]
                  : ['transition', style.transitionDuration, style.transitionTimingFunction]
              let first = curve.match(/^(cubic-bezier\([^)]*\)|[a-z-]+)/)?.[0]
              return `${name} ${Number.parseFloat(duration) * 1000}ms ${first}`
            }
            let panel = [...document.querySelectorAll(popup)].find((element) => element.checkVisibility()) ?? null
            return {
              panel: motion(panel),
              backdrop: overlay ? motion(document.querySelector(overlay)) : motion(panel, '::backdrop'),
            }
          },
          { popup, overlay: side === 'shadcn' ? slot(`${component}-overlay`) : '' },
        )
        let when = reducedMotion === 'reduce' ? ', reduced motion' : ''
        fact(12, component, `backdrop${when}`, side, read.backdrop)
        fact(12, component, `panel${when}`, side, read.panel)
      }
    })
  }
}

/** Where a trigger moves to as its panel opens. */
for (let component of ['accordion', 'collapsible']) {
  tasks[`jump-${component}`] = async (side) => {
    await visit(side, { component }, async (page) => {
      let lead = await preview(page, side)
      let trigger = lead.locator('button[aria-expanded="false"]').filter({ visible: true }).first()
      // An accordion that closes its open item moves the triggers below it, so the first one is what must stay.
      let first = (await lead.locator('button[aria-expanded]').filter({ visible: true }).first().elementHandle())!
      let top = () => first.evaluate((element) => element.getBoundingClientRect().top + scrollY)
      let before = await top()
      await trigger.click()
      await settle(page)
      let after = await top()
      fact(41, component, 'the first trigger as a panel opens', side, `moves ${Math.round(after - before)}px`)
    })
  }
}

tasks.accordion = (side) =>
  visit(side, { component: 'accordion' }, async (page) => {
    let lead = await preview(page, side)
    let read = await lead
      .locator(slot('accordion-trigger'))
      .first()
      .evaluate((element) => {
        let drawn = getComputedStyle(element, '::after')
        let mask = drawn.maskImage !== 'none' && drawn.content !== 'none'
        return `${element.querySelectorAll('svg').length} svg elements${mask ? `, one drawn icon, ${drawn.width}` : ''}`
      })
    fact(54, 'accordion', "the trigger's icon", side, read)
  })

/** What a preview's links do, and where they point. */
for (let component of ['breadcrumb', 'pagination']) {
  tasks[`links-${component}`] = (side) =>
    visit(side, { component }, async (page) => {
      let lead = await preview(page, side)
      let links = lead.locator('a[href]')
      let hrefs = await links.evaluateAll((all) => all.map((link) => link.getAttribute('href')).join(' '))
      let row = component === 'pagination' ? 51 : 45
      fact(row, component, "the lead's links", side, hrefs)
      let before = page.url()
      await links.first().click()
      await settle(page)
      let after = page.url()
      fact(
        45,
        component,
        'a press on the first link',
        side,
        after === before
          ? 'stays'
          : after === `${before}#`
            ? 'adds # to the address'
            : `goes to ${new URL(after).pathname}`,
      )
    })
}

tasks.structure = (side) =>
  Promise.all(
    popups
      .filter((name) => name !== 'sidebar')
      .map((component) =>
        visit(side, { component, options: { reducedMotion: 'reduce' } }, async (page) => {
          let popup = await openLead(page, side, component)
          let read = await page
            .locator(popup)
            .filter({ visible: true })
            .first()
            .evaluate((element) => {
              let item = element.querySelector('[role^="menuitem"], [data-slot$="-item"]')
              let role = element.getAttribute('role')
              return `${element.tagName.toLowerCase()}${role ? ` role ${role}` : ''}${item ? `, items ${item.tagName.toLowerCase()}` : ''}`
            })
          fact(63, component, 'the panel', side, read)
        }),
      ),
  ).then(() => {})

tasks['alert-dialog'] = (side) =>
  visit(side, { component: 'alert-dialog' }, async (page) => {
    let popup = slot('alert-dialog-content')
    for (let [name, heading, example] of [
      ['Basic', 'basic', 'AlertDialogBasic'],
      ['Destructive', 'destructive', 'AlertDialogDestructive'],
    ] as const) {
      let trigger = (await preview(page, side, heading, example)).locator('button').filter({ visible: true }).first()
      await trigger.focus()
      await press(page, 'Enter')
      await settle(page)
      fact(66, 'alert-dialog', `${name}, first focus`, side, await focused(page, popup))
      let before = page.url()
      await press(page, 'Enter')
      await settle(page)
      let moved = page.url() === before ? '' : `, page goes to ${new URL(page.url()).pathname}`
      fact(66, 'alert-dialog', `${name}, Enter right after`, side, `${await openWord(page, popup)}${moved}`)
      if (await shown(page, popup)) await press(page, 'Escape')
      await settle(page)
    }
  })

for (let component of ['alert-dialog', 'dialog']) {
  tasks[`tab-${component}`] = (side) =>
    visit(side, { component }, async (page) => {
      let popup = await openLead(page, side, component)
      let outside = new Set<string>()
      for (let index = 0; index < 10; index++) {
        await press(page, 'Tab')
        let at = await focused(page, popup)
        if (at.endsWith(', outside') || at === 'the page') outside.add(at)
      }
      fact(
        68,
        component,
        'ten presses of Tab',
        side,
        outside.size ? `reach ${[...outside].join(' and ')}` : 'stay inside',
      )
    })
}

for (let [component, heading, example] of [
  ['dialog', 'scrollable-content', 'DialogScrollableContent'],
  ['sheet', 'side', 'SheetSides'],
] as const) {
  tasks[`scroll-${component}`] = (side) =>
    visit(side, { component }, async (page) => {
      let popup = slot(`${component}-content`)
      let trigger = (await preview(page, side, heading, example)).locator('button').filter({ visible: true }).first()
      await trigger.focus()
      await press(page, 'Enter')
      await settle(page)
      fact(69, component, 'first focus', side, await focused(page, popup))
      let area = page.locator(popup).filter({ visible: true }).locator(':scope, *').filter({ visible: true })
      let index = await area.evaluateAll((all) =>
        all.findIndex(
          (element) =>
            element.scrollHeight > element.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(element).overflowY),
        ),
      )
      if (index < 0) return fact(69, component, 'the scroll area', side, 'nothing scrolls')
      let scroller = area.nth(index)
      fact(
        69,
        component,
        'the scroll area',
        side,
        await scroller.evaluate(
          (element) =>
            `tabindex ${element.getAttribute('tabindex') ?? 'none'}, name ${element.getAttribute('aria-label') ?? element.getAttribute('aria-labelledby') ?? 'none'}`,
        ),
      )
      let stops: string[] = []
      for (let step = 0; step < 8; step++) {
        let onArea = await scroller.evaluate((element) => element === document.activeElement)
        if (onArea) {
          await press(page, 'ArrowDown', 'ArrowDown', 'ArrowDown')
          await settle(page)
          let moved = await scroller.evaluate((element) => element.scrollTop)
          fact(
            69,
            component,
            'the keyboard on the scroll area',
            side,
            `Tab stop ${step}, Down scrolls ${moved > 0 ? 'it' : 'nothing'}`,
          )
          return
        }
        stops.push(await focused(page))
        await press(page, 'Tab')
      }
      fact(69, component, 'the keyboard on the scroll area', side, 'Tab never reaches it')
    })
}

tasks['sheet-form'] = (side) =>
  visit(side, { component: 'sheet' }, async (page) => {
    let popup = await openLead(page, side, 'sheet')
    let submit = page
      .locator(popup)
      .filter({ visible: true })
      .locator(`${slot('sheet-footer')} button`)
      .first()
    fact(
      50,
      'sheet',
      'Save changes',
      side,
      await submit.evaluate((button: HTMLButtonElement) => (button.form ? `submits its form` : 'belongs to no form')),
    )
  })

/** The list's height in the lead and the right-to-left example, where the capture finds no matching part. */
tasks['pagination-list'] = async (side) => {
  for (let [heading, name] of [
    [undefined, undefined],
    ['rtl', 'PaginationRtl'],
  ] as const) {
    for (let size of ['desktop', 'phone'] as const) {
      for (let theme of themes) {
        await visit(side, { component: 'pagination', size, theme }, async (page) => {
          let list = (await preview(page, side, heading, name)).locator(slot('pagination-content')).first()
          let height = await list.evaluate((element) => element.getBoundingClientRect().height)
          let step = `${heading ? 'right-to-left' : 'lead'} list, ${size}, ${theme}`
          fact(23, 'pagination', step, side, `${Math.round(height * 100) / 100}px tall`)
        })
      }
    }
  }
}

tasks['context-menu-edge'] = (side) =>
  visit(side, { component: 'context-menu', size: 'phone', options: { hasTouch: false } }, async (page) => {
    let lead = await preview(page, side)
    let box = (await lead.locator(slot('context-menu-trigger')).first().boundingBox())!
    await page.mouse.click(240, box.y + 40, { button: 'right' })
    await settle(page)
    let menu = page.locator(slot('context-menu-content')).filter({ visible: true }).first()
    let { x, width } = (await menu.boundingBox())!
    let place = x + width <= 242 ? "to the pointer's left" : `moved ${Math.round(240 - x)}px left, under the pointer`
    fact('new', 'context-menu', 'opened 150px from the right edge of a phone', side, place)
  })

tasks['context-menu'] = (side) =>
  visit(side, { component: 'context-menu' }, async (page) => {
    let lead = await preview(page, side)
    let area = lead.locator(slot('context-menu-trigger')).first()
    let menu = slot('context-menu-content')
    await area.evaluate((element) => {
      let sentinel = document.createElement('button')
      sentinel.id = 'before-1478'
      element.closest('[data-1478-lead]')!.before(sentinel)
      sentinel.focus()
    })
    await press(page, 'Tab')
    let reached = await area.evaluate((element) => element.contains(document.activeElement))
    fact(78, 'context-menu', 'Tab from before the area', side, reached ? 'reaches the area' : 'passes the area')
    if (reached) {
      await press(page, 'Shift+F10')
      await settle(page)
      fact(78, 'context-menu', 'Shift+F10', side, await openWord(page, menu))
      await press(page, 'Escape')
      await settle(page)
      fact(
        78,
        'context-menu',
        'Escape',
        side,
        (await area.evaluate((element) => element === document.activeElement))
          ? 'focus on the area'
          : await focused(page),
      )
    } else {
      fact(78, 'context-menu', 'Shift+F10', side, 'not possible')
      fact(78, 'context-menu', 'Escape', side, 'not possible')
    }
  })

tasks.popover = (side) =>
  visit(side, { component: 'popover' }, async (page) => {
    let popup = await openLead(page, side, 'popover')
    fact(79, 'popover', 'first focus', side, await focused(page, popup))
    let left = 0
    for (let step = 1; step <= 8 && !left; step++) {
      await press(page, 'Tab')
      if (!(await focused(page, popup)).endsWith(', inside')) left = step
    }
    fact(79, 'popover', 'Tab', side, left ? `leaves after ${left} presses` : 'stays inside')
  })

tasks['hover-focus'] = async (side) => {
  await visit(side, { component: 'hover-card' }, async (page) => {
    let lead = await preview(page, side)
    await lead.locator('button, a').first().focus()
    await press(page, 'Shift+Tab', 'Tab')
    await page.waitForTimeout(150)
    let soon = await shown(page, slot('hover-card-content'))
    await page.waitForTimeout(1200)
    let later = await shown(page, slot('hover-card-content'))
    fact(
      81,
      'hover-card',
      'keyboard focus on the trigger',
      side,
      soon ? 'opens at once' : later ? 'opens after a delay' : 'opens nothing',
    )
  })
  await visit(side, { component: 'tooltip' }, async (page) => {
    let disabled = await preview(page, side, 'disabled-button', 'TooltipDisabled')
    await disabled.evaluate((element) => {
      let sentinel = document.createElement('button')
      element.before(sentinel)
      sentinel.focus()
    })
    await press(page, 'Tab')
    await settle(page)
    let button = disabled.locator('button').first()
    let inside = await disabled.evaluate((element) => element.contains(document.activeElement))
    fact(
      81,
      'tooltip',
      'Tab to the disabled button',
      side,
      `${inside ? 'reaches it' : 'passes it'}, tooltip ${await openWord(page, slot('tooltip-content'))}`,
    )
    let described = await button.evaluate((element) => {
      let holder = element.closest('[aria-describedby]')
      return holder
        ? document.getElementById(holder.getAttribute('aria-describedby')!)?.textContent?.trim() || 'nothing'
        : 'nothing'
    })
    fact(81, 'tooltip', 'the button is described by', side, described)
  })
}

tasks.tabs = (side) =>
  visit(side, { component: 'tabs' }, async (page) => {
    let vertical = await preview(page, side, 'vertical', 'TabsVertical')
    let list = vertical.locator(slot('tabs-list')).first()
    let tab = (index: number) => vertical.locator(slot('tabs-trigger')).nth(index)
    fact(82, 'tabs', "the vertical list's orientation", side, (await list.getAttribute('aria-orientation')) ?? 'none')
    await tab(0).click()
    for (let key of ['ArrowDown', 'ArrowRight']) {
      await tab(0).focus()
      await press(page, key)
      fact(
        82,
        'tabs',
        `vertical, ${key}`,
        side,
        (await tab(1).evaluate((element) => element === document.activeElement)) ? 'next tab' : 'stays',
      )
    }
    let lead = await preview(page, side)
    let first = lead.locator(slot('tabs-trigger'))
    await first.nth(0).click()
    await press(page, 'ArrowRight', 'Tab')
    await press(page, 'Shift+Tab')
    fact(82, 'tabs', 'Right, Tab, then Shift+Tab', side, await focused(page))
    fact(
      82,
      'tabs',
      'the selected tab then',
      side,
      await lead.locator('[role="tab"][aria-selected="true"]').first().innerText(),
    )
  })

tasks.toast = (side) =>
  visit(side, { component: 'toast' }, async (page) => {
    let toast = slot('toast')
    let lead = await preview(page, side)
    let trigger = lead.locator('button').first()
    await trigger.focus()
    await press(page, 'Enter')
    await settle(page)
    let snapshot = await page
      .locator(toast)
      .filter({ visible: true })
      .first()
      .evaluate((element) => {
        let labelled = element.getAttribute('aria-labelledby')
        let name =
          element.getAttribute('aria-label') ?? (labelled ? document.getElementById(labelled)?.textContent?.trim() : '')
        return `${element.getAttribute('role') ?? element.tagName.toLowerCase()}, ${name ? `named "${name}"` : 'no name'}`
      })
    fact(84, 'toast', 'the toast', side, snapshot)
    await press(page, 'F6')
    await settle(page)
    fact(84, 'toast', 'F6', side, await focused(page, toast))
    let action = page.locator(slot('toast-action')).filter({ visible: true }).first()
    if (!(await action.count())) return fact(84, 'toast', 'after the action', side, 'no action')
    await action.focus()
    await press(page, 'Enter')
    await settle(page)
    fact(
      84,
      'toast',
      'after the action',
      side,
      (await trigger.evaluate((element) => element === document.activeElement))
        ? 'focus on the button that opened it'
        : `focus on ${await focused(page)}`,
    )
  })

tasks.sidebar = async (side) => {
  await visit(side, { component: 'sidebar', path: sidebarPaths }, async (page) => {
    let label = page
      .locator(`${slot('sidebar-content')} ${slot('sidebar-menu-button')} > span`)
      .filter({ visible: true })
      .first()
    let read = await label.evaluate((element) => {
      element.textContent = 'Quarterly planning and budget review for the whole department'
      let row = element.closest('[data-slot="sidebar-menu-button"]')!
      let style = getComputedStyle(element)
      return `row ${Math.round(row.getBoundingClientRect().height)}px tall, ${style.textOverflow === 'ellipsis' && element.scrollWidth > element.clientWidth ? 'text cut off' : 'whole text'}`
    })
    fact(89, 'sidebar', "a long label in Sidebar 07's row", side, read)
    let account = page.locator(`${slot('sidebar-footer')} ${slot('avatar')}`).first()
    fact(
      111,
      'sidebar',
      'the account',
      side,
      await account.evaluate((element) =>
        element.querySelector('img') ? 'a photo' : `initials ${element.textContent!.trim()}`,
      ),
    )
  })
  await visit(side, { component: 'sidebar', path: docsPath('sidebar') }, async (page) => {
    if (side === 'shadcn') await page.locator('iframe').first().waitFor({ state: 'attached' })
    let demo = await page.evaluate(() => {
      let frame = [...document.querySelectorAll('iframe')].find((element) => element.src.includes('sidebar'))
      if (frame) {
        let box = frame.getBoundingClientRect()
        return `a frame ${Math.round(box.width)}px wide, in a preview of ${Math.round(frame.closest('main')!.querySelector('h1')!.parentElement!.getBoundingClientRect().width)}px`
      }
      return document.querySelector('[data-docs-lead] [data-slot="sidebar"]') ? 'live in the page' : 'none'
    })
    fact(111, 'sidebar', "the page's demo", side, demo)
  })
}

// shadcn's Drawer page draws Rhea, so Nova's measures come from its source:
// .cn-drawer-swipe-handle and .cn-drawer-header-base in the pinned style-nova.css.
tasks['drawer-nova'] = async (side) => {
  let steps = ['the swipe handle, as Nova draws it', "the header's gap on a wide window, as Nova draws it"]
  if (side === 'shadcn') {
    fact('new', 'drawer', steps[0]!, side, '96 × 4px')
    fact('new', 'drawer', steps[1]!, side, '2px')
    return
  }
  await visit(side, { component: 'drawer' }, async (page) => {
    let example = await preview(page, side, 'swipe-handle', 'DrawerWithSwipeHandle')
    await example.locator('button').first().click()
    await settle(page)
    let popup = page.locator(slot('drawer-popup')).filter({ visible: true }).first()
    let handle = await popup.locator(slot('drawer-swipe-handle')).evaluate((element) => {
      let style = getComputedStyle(element, '::after')
      return `${parseFloat(style.width)} × ${parseFloat(style.height)}px`
    })
    fact('new', 'drawer', steps[0]!, side, handle)
    let gap = await popup.locator(slot('drawer-header')).evaluate((element) => getComputedStyle(element).rowGap)
    fact('new', 'drawer', steps[1]!, side, gap)
  })
}
tasks.breadcrumb = (side) =>
  visit(side, { component: 'breadcrumb' }, async (page) => {
    let collapsed = await preview(page, side, 'collapsed', 'BreadcrumbCollapsed')
    let dots = collapsed.locator(`button, ${slot('breadcrumb-ellipsis')}`).first()
    fact(
      92,
      'breadcrumb',
      'the dots',
      side,
      await dots.evaluate((element) => {
        let box = element.getBoundingClientRect()
        return `${element.tagName.toLowerCase()}, ${Math.round(box.width)} × ${Math.round(box.height)}px`
      }),
    )
    let levels = () => collapsed.locator('a[href]').filter({ visible: true }).count()
    let before = await levels()
    await dots.click()
    await settle(page)
    let after = await levels()
    fact(
      92,
      'breadcrumb',
      'a press on them',
      side,
      after > before ? `shows ${after - before} hidden level` : 'does nothing',
    )
  })

tasks.drawer = async (side) => {
  await visit(side, { component: 'drawer' }, async (page) => {
    let popup = await openLead(page, side, 'drawer')
    let look = await page
      .locator(popup)
      .filter({ visible: true })
      .first()
      .evaluate((element) => {
        let style = getComputedStyle(element.querySelector('[data-slot="drawer-content"]') ?? element)
        let box = element.getBoundingClientRect()
        return `corner ${style.borderTopLeftRadius}, ${Math.round(innerHeight - box.bottom)}px above the window's edge`
      })
    fact(38, 'drawer', 'the bottom drawer', side, look)
  })
  await visit(side, { component: 'drawer' }, async (page) => {
    let snap = await preview(page, side, 'snap-points', 'DrawerSnapPoints')
    await snap.locator('button').first().click()
    await settle(page)
    let names = await page
      .locator(`${slot('drawer-popup')} button`)
      .filter({ visible: true })
      .allInnerTexts()
    fact(
      107,
      'drawer',
      'buttons in the snap point drawer',
      side,
      names
        .map((name) => name.trim())
        .filter(Boolean)
        .join(', ') || 'none',
    )
  })
  await visit(side, { component: 'drawer' }, async (page) => {
    let popup = slot('drawer-popup')
    let left = (await preview(page, side, 'position', 'DrawerSides'))
      .locator('button')
      .filter({ hasText: /left/i })
      .first()
    await left.click()
    await settle(page)
    let box = (await page.locator(popup).filter({ visible: true }).first().boundingBox())!
    fact(
      152,
      'drawer',
      "the left drawer's place",
      side,
      `${Math.round(box.x)}px from the edge, ${Math.round(box.y)}px from the top`,
    )
    await page.mouse.click(2, 2)
    await settle(page)
    fact(152, 'drawer', "a press in the window's corner", side, await openWord(page, popup))
    if (!(await shown(page, popup))) {
      await left.click()
      await settle(page)
    }
    await page.mouse.click(box.x + box.width + 60, 400)
    await settle(page)
    fact(152, 'drawer', 'a press 60px beside the drawer', side, await openWord(page, popup))
  })
}

/** Where focus goes when a press outside closes an open list, and what the next Tab reaches. */
for (let [component, heading, example] of [
  ['select', undefined, undefined],
  ['pagination', 'icons-only', 'PaginationWithRows'],
  ['popover', undefined, undefined],
  ['dropdown-menu', undefined, undefined],
  ['menubar', undefined, undefined],
] as const) {
  tasks[`press-${component}`] = async (side) => {
    let ways = [
      'on the article text',
      'on the preview around the control',
      'beside the article',
      'outside the main element',
      // shadcn's main element takes no focus and RemixCN's does, so each page is tried both ways too.
      'on the article text, main made focusable',
      'on the article text, main not focusable',
    ] as const
    let listed = ['select', 'pagination'].includes(component)
    for (let how of listed ? ways : ways.filter((way) => way.startsWith('on the article text'))) {
      await visit(side, { component }, async (page) => {
        if (how.endsWith('focusable'))
          await page.evaluate((focusable) => {
            let main = document.querySelector('main h1')!.closest('main')!
            if (focusable) main.setAttribute('tabindex', '-1')
            else main.removeAttribute('tabindex')
          }, how.endsWith('made focusable'))
        let found = await preview(page, side, heading, example)
        let control = listed ? found.locator(slot('select-trigger')).first() : found.locator('button').first()
        await control.click()
        await settle(page)
        let list = slot(listed ? 'select-content' : `${component}-content`)
        if (!(await shown(page, list))) throw new Error(`${component}: the list didn't open`)
        let point = await found.evaluate((element, how) => {
          let box = element.getBoundingClientRect()
          if (how === 'on the preview around the control') return { x: box.left + 24, y: box.bottom - 24 }
          let article = document.querySelector('main h1')!.getBoundingClientRect()
          let right = Math.max(box.right, article.right)
          if (how === 'beside the article') return { x: right + 14, y: 420 }
          if (how === 'outside the main element') {
            for (let y = 200; y < innerHeight - 20; y += 20)
              for (let x of [6, innerWidth - 24, 230, 250]) {
                let hit = document.elementFromPoint(x, y)
                if (hit && !hit.closest('main, a, button, [data-slot$="-content"]')) return { x, y }
              }
            return null
          }
          let words = [...document.querySelectorAll('main p')].find((paragraph) => {
            let place = paragraph.getBoundingClientRect()
            let hit = document.elementFromPoint(place.left + 30, place.top + place.height / 2)
            return (
              !element.contains(paragraph) &&
              place.top > 120 &&
              place.bottom < innerHeight - 20 &&
              hit !== null &&
              !hit.closest('a, button, [data-slot$="-content"]')
            )
          })
          if (!words) return null
          let place = words.getBoundingClientRect()
          return { x: place.left + 30, y: place.top + place.height / 2 }
        }, how)
        if (!point && how === 'outside the main element')
          return fact('press', component, `a press ${how}`, side, 'nowhere, it fills the window')
        if (!point) throw new Error(`${component}: no article text in view`)
        await page.mouse.click(point.x, point.y)
        await settle(page)
        let onControl = await control.evaluate((element) => element === document.activeElement)
        fact(
          'press',
          component,
          `a press ${how}`,
          side,
          `${await openWord(page, list)}, focus on ${onControl ? 'the control' : await focused(page)}`,
        )
        await press(page, 'Tab')
        fact('press', component, `a press ${how}, then Tab`, side, await focused(page))
      })
    }
  }
}

if (values.list) {
  console.log(Object.keys(tasks).join(' '))
  process.exit()
}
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

const file = join(out, 'family.json')
type Saved = { inputs: { builds: string[] }; failures: string[]; facts: Omit<Fact, 'order'>[] }
const saved: Saved | null = values.only && existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null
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
const cell = (text = 'not measured') => text.replaceAll('|', '\\|').replaceAll('\n', ' ')
const lines = all.map(
  ({ row, component, step, shadcn, remixcn }) =>
    `| ${row} | ${component} | ${cell(step)} | ${cell(shadcn)} | ${cell(remixcn)} | ${shadcn === remixcn ? 'yes' : 'no'} |`,
)
writeFileSync(
  join(out, 'family.md'),
  [
    '# Family measurements',
    '',
    `Made by [\`family.ts\`](../../../batches/1478/family.ts) on ${inputs.measuredAt} with ${version}: shadcn's live pages (${inputs.builds.join(', ')}) and RemixCN at ${inputs.remixcn}. The first column is the row of [the earlier decisions](../../../prior-decisions.md#decisions); \`press\` is the focus after a press outside an open popup, \`new\` what no row has yet, and \`contrast\` what changes for a reader who asks for more contrast.`,
    '',
    `Open repairs: row 12 is [#1585](https://github.com/janhesters/remixcn/issues/1585)'s for Dialog and Alert Dialog and [#1586](https://github.com/janhesters/remixcn/issues/1586)'s for Drawer, whose handle and header gap it owns too. Pagination's list on a phone, in row 23, is [#1590](https://github.com/janhesters/remixcn/issues/1590)'s. Every \`press\` row is [#1587](https://github.com/janhesters/remixcn/issues/1587)'s, and the context menu near a phone's right edge is [#1591](https://github.com/janhesters/remixcn/issues/1591)'s.`,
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
