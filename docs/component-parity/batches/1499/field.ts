// Compares Field on shadcn's page, in Nova, with two RemixCN builds, the one
// before #1499 and the one after it. It reaches ui.shadcn.com, so no check lane
// runs it. It has four parts, which can run side by side:
//
// records   Reads every difference the catalog comparison gave the issue, and
//           what still differs, from the folders parity:styles leaves in --out.
//           Writes records.json and records.md.
// live      Reads Field's gaps on every page row 27 names, and what presses,
//           taps and keys do in the Select example, on choice cards and on a
//           description's link. Writes live.json and live.md.
// radios    Presses each pixel around and between the Radio example's plans,
//           and says which plan it chose. Writes radios.json and radios.md.
// pictures  Pictures every example and its focused, open and chosen states, in
//           light and dark on a wide window and a phone's. Writes pairs/.
//
// Usage: node docs/component-parity/batches/1499/field.ts --part records --measured-before <dir> --measured-after <dir> --out <dir>
//        node docs/component-parity/batches/1499/field.ts --part live|radios|pictures --before <origin> --after <origin> --out <dir>
// Add --before-ref and --after-ref to name the builds. The first measured folder also holds shadcn's measurements.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Locator, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
import type { ExampleSpec, Locate } from '../../specs.ts'
import { createFileCache, openDemo, settle, showTheme, viewportSizes } from '../../style-capture.ts'
import {
  absent,
  alignSides,
  flatten,
  readRecord,
  reasonOf,
  refreshRecord,
  sameValue,
  themeNames,
  viewportNames,
} from '../../style-records.ts'
import type { Combo, Difference, SideStyles, StyleRecord, ViewportName } from '../../style-records.ts'
import { styleSpecs } from '../../style-specs.ts'
import { recommendationOf, rowId, ticketOf } from '../../style-table.ts'

const { values } = parseArgs({
  options: {
    part: { type: 'string' },
    before: { type: 'string' },
    after: { type: 'string' },
    'measured-before': { type: 'string' },
    'measured-after': { type: 'string' },
    'before-ref': { type: 'string', default: 'unnamed' },
    'after-ref': { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
  },
})
const { part, out: target } = values
if (!target || !['records', 'live', 'radios', 'pictures'].includes(part ?? ''))
  throw new Error('Name --out and --part records, live, radios or pictures')
const out = resolve(target)
mkdirSync(out, { recursive: true })

/** An option this part can't do without. */
function need(name: 'before' | 'after' | 'measured-before' | 'measured-after') {
  let value = values[name]
  if (!value) throw new Error(`Name --${name}`)
  return value
}

const sides = ['shadcn', 'before', 'after'] as const
type Side = (typeof sides)[number]
type Row = Partial<Record<Side, string>>
const titles: Record<Side, string> = { shadcn: 'shadcn Nova', before: 'RemixCN before', after: 'RemixCN after' }
const shadcnOrigin = 'https://ui.shadcn.com'
const originOf = (side: Side) => (side === 'shadcn' ? shadcnOrigin : need(side))
const siteOf = (side: Side) => (side === 'shadcn' ? 'shadcn' : 'remixcn')

/** The components of row 27, whose pages show fields. */
const pages =
  'button-group calendar checkbox collapsible combobox date-picker dialog drawer field input input-group input-otp label native-select popover radio-group select sheet switch textarea toggle-group'.split(
    ' ',
  )

const measuredFiles = new Map<string, SideStyles>()
function measured(component: string, side: Side): SideStyles {
  let file = join(need(side === 'after' ? 'measured-after' : 'measured-before'), `${component}.${siteOf(side)}.json`)
  let styles = measuredFiles.get(file) ?? JSON.parse(readFileSync(file, 'utf8')).styles
  measuredFiles.set(file, styles)
  return styles
}

/** Whether a difference's places hold a part, whose name may end in its label. */
function covers(difference: Difference, state: string, part: string) {
  return difference.at.some((place) => {
    let split = place.lastIndexOf(' · ')
    let [wanted, wantedPart] = [place.slice(0, split), place.slice(split + 3)]
    let except = wanted.startsWith('* except ') ? wanted.slice(9).split(', ') : []
    let states = wanted.startsWith('*') ? !except.includes(state) : wanted === state
    return states && (wantedPart === part || wantedPart === part.split(': ')[0])
  })
}

const whereOf = ({ at }: Difference) => at.join('; ').replaceAll('* · ', 'every example · ')

/** What each side measures at the places of a recorded difference, and which build settled it. */
function readPlaces(component: string, difference: Difference) {
  let { property, viewports, themes } = difference
  let combos = viewports.flatMap((viewport) => themes.map((theme): Combo => `${viewport}-${theme}`))
  let cellsOf = (styles: SideStyles) =>
    new Map(
      [...flatten(styles)].filter(
        ([, cell]) =>
          cell.property === property && combos.includes(cell.combo) && covers(difference, cell.state, cell.part),
      ),
    )
  let [reference, old] = alignSides(measured(component, 'shadcn'), measured(component, 'before')).map(cellsOf)
  let [again, fresh] = alignSides(measured(component, 'shadcn'), measured(component, 'after')).map(cellsOf)
  let show = (cells: ReturnType<typeof cellsOf>) =>
    [...new Set([...cells.values()].map(({ value }) => value))].join(', ') || absent
  let same = (left: ReturnType<typeof cellsOf>, right: ReturnType<typeof cellsOf>) =>
    [...new Set([...left.keys(), ...right.keys()])].every((name) =>
      sameValue(property, left.get(name)?.value ?? absent, right.get(name)?.value ?? absent),
    )
  let result = same(again, fresh) ? (same(reference, old) ? 'Matched before' : 'Fixed here') : 'Differs'
  return {
    id: rowId(component, difference),
    where: whereOf(difference),
    at: `${viewports.join(' and ')}, ${themes.join(' and ')}`,
    property,
    recorded: difference.remixcn,
    row: { shadcn: show(reference), before: show(old), after: show(fresh) } as Row,
    result,
  }
}

const readIssued = () =>
  ['field', 'label'].flatMap((component) => {
    let record = readRecord(component)
    return record.differences
      .filter((difference) => {
        let reason = reasonOf(record, difference.reason)
        return reason && recommendationOf(reason) === 'fix' && ticketOf(component, reason) === 1499
      })
      .map((difference) => readPlaces(component, difference))
  })

/** What still differs on a page once it's measured again, with the reasons the records already give. */
function readRemaining(component: string) {
  let record: StyleRecord = readRecord(component)
  let next = refreshRecord(record, record, measured(component, 'shadcn'), measured(component, 'after'))
  return next.differences.map((difference) => {
    let reason = reasonOf(record, difference.reason)
    return {
      id: rowId(component, difference),
      reason: reason
        ? `${recommendationOf(reason) === 'keep' ? 'Keep' : `Fix, #${ticketOf(component, reason)}`}: \`${difference.reason}\``
        : 'New value',
      where: whereOf(difference),
      at: `${difference.viewports.join(' and ')}, ${difference.themes.join(' and ')}`,
      property: difference.property,
      shadcn: difference.shadcn,
      remixcn: difference.remixcn,
    }
  })
}

const field = specs.find(({ name }) => name === 'field')!
const shared = field.examples.filter(({ shadcn, remixcn }) => shadcn && remixcn)
const forms = shared.filter(({ id }) => ['lead', 'rtl', 'responsive', 'fieldset', 'input'].includes(id))
const controls = shared.filter((example) => !forms.includes(example))
const exampleOf = (id: string) => shared.find((example) => example.id === id)!

const gaps: Record<string, Row> = {}
const actions: Record<string, Row> = {}
const shots: Record<string, Partial<Record<Side, Buffer[]>>> = {}
const builds = new Set<string>()
const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`
const board = await browser.newPage()
const cache = createFileCache()

async function openPage(side: Side, component: string, viewport: ViewportName) {
  let context = await browser.newContext({
    viewport: viewportSizes[viewport],
    deviceScaleFactor: 2,
    reducedMotion: 'reduce',
    hasTouch: viewport === 'mobile',
    locale: 'en-US',
    timezoneId: 'UTC',
  })
  context.setDefaultTimeout(20_000)
  if (side === 'shadcn') await context.route('**/*', cache)
  let spec = styleSpecs.find(({ name }) => name === component)!
  let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
  let { page, html } = await openDemo(context, siteOf(side), new URL(path, originOf(side)).href, spec)
  if (side === 'shadcn') builds.add(html.match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  return page
}

/** Where an example is. Before #1499, Select was a native select under another name. */
function locateOf(side: Side, example: ExampleSpec): Locate {
  let locate = example[siteOf(side)]!
  if (side !== 'before') return locate
  return { ...locate, selector: locate.selector.replace('"FieldSelect"', '"FieldNativeSelects"') }
}

/** Marks an example's preview and brings its first field, or its root, into view. */
async function findExample(page: Page, side: Side, example: ExampleSpec) {
  let mark = `data-example-${example.id}`
  let presence = await locatePreview(page, locateOf(side, example), mark, '[data-slot^="field"]')
  if (presence !== 'found') throw new Error(`${side}: no example ${example.id}, ${presence}`)
  let preview = page.locator(`[${mark}]`)
  await preview.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await settle(page)
  return preview
}

/** The box around a preview's fields, with some room, at one width for every side. */
async function clipOf(preview: Locator, width: number) {
  let box = await preview.evaluate((element) => {
    let boxes = [...element.querySelectorAll('[data-slot^="field"]')]
      .map((part) => part.getBoundingClientRect())
      .filter(({ width, height }) => width && height)
    return {
      left: Math.min(...boxes.map(({ left }) => left)),
      right: Math.max(...boxes.map(({ right }) => right)),
      top: Math.min(...boxes.map(({ top }) => top)),
      bottom: Math.max(...boxes.map(({ bottom }) => bottom)),
    }
  })
  return {
    x: Math.max(0, (box.left + box.right) / 2 - width / 2),
    y: box.top - 12,
    width,
    height: box.bottom - box.top + 24,
  }
}

/** Pictures a preview, however tall, in a window that holds it whole. */
async function picture(page: Page, preview: Locator, viewport: ViewportName, width: number) {
  let clip = await clipOf(preview, width)
  let tall = clip.height > viewportSizes[viewport].height - 160
  if (tall) {
    await page.setViewportSize({ ...viewportSizes[viewport], height: Math.ceil(clip.height) + 240 })
    await preview.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await settle(page)
    clip = await clipOf(preview, width)
  }
  let image = await page.screenshot({ clip, animations: 'disabled' })
  if (tall) await page.setViewportSize(viewportSizes[viewport])
  return image
}

const widths: Record<ViewportName, number> = { desktop: 540, mobile: 340 }

async function pictureExamples(side: Side, viewport: ViewportName) {
  let page = await openPage(side, 'field', viewport)
  for (let theme of themeNames) {
    await showTheme(page, theme)
    for (let [group, examples] of Object.entries({ forms, controls })) {
      let pictures: Buffer[] = []
      for (let example of examples)
        pictures.push(await picture(page, await findExample(page, side, example), viewport, widths[viewport]))
      ;(shots[`${group} ${viewport} ${theme}`] ??= {})[side] = pictures
    }
  }
  await page.context().close()
}

const triggers = '[data-slot="select-trigger"], select[name="department"]'

async function centerOf(target: Locator): Promise<[number, number]> {
  let box = (await target.boundingBox())!
  return [box.x + box.width / 2, box.y + box.height / 2]
}

async function press(page: Page, viewport: ViewportName, [x, y]: [number, number]) {
  if (viewport === 'desktop') await page.mouse.click(x, y)
  else await page.touchscreen.tap(x, y)
  // Base UI ignores the release of the press that opened a list for its first 200ms or so.
  await page.waitForTimeout(350)
  await settle(page)
}

/** Focuses a control as Tab does. */
async function tabTo(page: Page, control: Locator) {
  await control.focus()
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Tab')
  await settle(page)
}

async function pictureStates(side: Side, viewport: ViewportName) {
  for (let theme of themeNames) {
    let page = await openPage(side, 'field', viewport)
    await showTheme(page, theme)
    let pictures: Buffer[] = []
    let preview = await findExample(page, side, exampleOf('select'))
    let trigger = preview.locator(triggers).first()
    await tabTo(page, trigger)
    pictures.push(await picture(page, preview, viewport, widths[viewport]))
    // The list opens over the page, so the picture takes the room below the trigger too.
    await trigger.evaluate((element) => window.scrollBy(0, element.getBoundingClientRect().top - 220))
    await settle(page)
    let [x, y] = await centerOf(trigger)
    await press(page, viewport, [x, y])
    let left = Math.max(0, x - widths[viewport] / 2)
    pictures.push(
      await page.screenshot({
        clip: { x: left, y: y - 60, width: widths[viewport], height: 340 },
        animations: 'disabled',
      }),
    )
    await page.keyboard.press('Escape')
    await settle(page)
    let cards = await findExample(page, side, exampleOf('choice-card'))
    await tabTo(page, cards.locator('[role="radio"], input[type="radio"]').first())
    pictures.push(await picture(page, cards, viewport, widths[viewport]))
    await page.keyboard.press('ArrowDown')
    await settle(page)
    await page.mouse.move(2, 2)
    pictures.push(await picture(page, cards, viewport, widths[viewport]))
    ;(shots[`states ${viewport} ${theme}`] ??= {})[side] = pictures
    await page.context().close()
  }
}

/** The pages whose fields show only once a popup opens. */
const popupPages = ['button-group', 'dialog', 'drawer', 'popover', 'sheet']

/** The gap of each visible part of a field inside a selector. */
function readParts(page: Page, inside: string) {
  return page.evaluate((inside) => {
    let wanted = '[data-slot="field-set"], [data-slot="field-group"], [data-slot="field"], [data-slot="field-content"]'
    return [...document.querySelectorAll<HTMLElement>(`${inside} :is(${wanted})`)]
      .filter((part) => part.checkVisibility())
      .map((part) => {
        let { rowGap, padding } = getComputedStyle(part)
        let card = part.dataset.slot === 'field' && part.parentElement?.matches('[data-slot="field-label"]')
        let gap = rowGap === 'normal' ? '0px' : rowGap
        return [part.dataset.slot!, card ? `${gap}, card padding ${padding}` : gap] as const
      })
  }, inside)
}

/** Opens each popup of an example in turn and reads the fields in it. */
async function readPopups(page: Page, preview: string) {
  let buttons = page.locator(`${preview} button:visible:not([aria-haspopup="menu"])`)
  let parts: (readonly [string, string])[] = []
  for (let index = 0; index < Math.min(await buttons.count(), 6); index++) {
    await buttons.nth(index).click()
    await page.waitForTimeout(400)
    let open = page.locator(':is([role="dialog"], dialog[open], [popover]:popover-open):visible')
    if (!(await open.count())) continue
    parts.push(...(await readParts(page, ':is([role="dialog"], dialog, [popover])')))
    await page.keyboard.press('Escape')
    await open.first().waitFor({ state: 'hidden' })
  }
  return parts
}

/** Reads the gaps Field's parts leave in every example both pages have. Native Select's fields are only in RemixCN's own. */
async function readGaps(side: Side, component: string) {
  let page = await openPage(side, component, 'desktop')
  let spec = specs.find(({ name }) => name === component)!
  let found: Record<string, Set<string>> = {}
  let examples = spec.examples.filter((example) =>
    component === 'native-select' ? example[siteOf(side)] : example.shadcn && example.remixcn,
  )
  for (let example of examples) {
    let mark = `data-gaps-${example.id}`
    if ((await locatePreview(page, locateOf(side, example), mark, '*')) === 'missing') continue
    let parts = popupPages.includes(component)
      ? await readPopups(page, `[${mark}]`)
      : await readParts(page, `[${mark}]`)
    for (let [slot, gap] of parts) (found[slot] ??= new Set()).add(gap)
  }
  for (let slot of ['field-set', 'field-group', 'field', 'field-content'])
    (gaps[`${component} · ${slot}`] ??= {})[side] = found[slot] ? [...found[slot]].sort().join(' and ') : absent
  await page.context().close()
}

/** What the accessibility tree says about the focused control. */
async function readFocused(page: Page) {
  let session = await page.context().newCDPSession(page)
  let { nodes } = await session.send('Accessibility.getFullAXTree')
  await session.detach()
  let focused = nodes
    .filter(({ properties }) => properties?.some(({ name, value }) => name === 'focused' && value.value))
    .at(-1)
  let text = (value?: { value?: unknown }) => String(value?.value ?? '')
  return focused
    ? `${text(focused.role)} "${text(focused.name)}", described by "${text(focused.description)}"`
    : 'nothing'
}

const isOpen = (trigger: Locator) =>
  trigger.evaluate((element) =>
    element instanceof HTMLSelectElement ? element.matches(':open') : element.getAttribute('aria-expanded') === 'true',
  )
const chosen = (trigger: Locator) =>
  trigger.evaluate((element) =>
    element instanceof HTMLSelectElement
      ? element.selectedOptions[0].text
      : element.querySelector('[data-slot="select-value"]')!.textContent!,
  )

/** The rows and columns through an element's middle that reach it, or its label, counted from its box. */
async function readReach(target: Locator) {
  return target.evaluate((element) => {
    let box = element.getBoundingClientRect()
    let [x, y] = [box.left + Math.min(20, box.width / 2), box.top + box.height / 2]
    let hits = (x: number, y: number) => {
      let hit = document.elementFromPoint(x, y)
      return (
        !!hit &&
        (element.contains(hit) || (hit.contains(element) === false && hit.closest('a, button, label') === element))
      )
    }
    let walk = (dx: number, dy: number) => {
      let steps = 0
      while (steps < 2000 && hits(x + dx * (steps + 1) * 0.5, y + dy * (steps + 1) * 0.5)) steps++
      return steps * 0.5
    }
    return `${walk(-1, 0) + walk(1, 0)} by ${walk(0, -1) + walk(0, 1)}px`
  })
}

async function act(side: Side, viewport: ViewportName) {
  let page = await openPage(side, 'field', viewport)
  let note = (name: string, value: string) => ((actions[`${viewport} · ${name}`] ??= {})[side] = value)
  let verb = viewport === 'desktop' ? 'Click' : 'Tap'

  let preview = await findExample(page, side, exampleOf('select'))
  let trigger = preview.locator(triggers).first()
  let native = await trigger.evaluate((element) => element instanceof HTMLSelectElement)
  note('Select: element', native ? 'native select' : `button, role ${await trigger.getAttribute('role')}`)
  note('Select: room a press reaches', await readReach(trigger))
  await tabTo(page, trigger)
  note('Select: Tab reaches', await readFocused(page))
  await page.evaluate(() => (document.activeElement as HTMLElement).blur())
  let box = (await trigger.boundingBox())!
  for (let [name, point] of Object.entries({
    'the middle': await centerOf(trigger),
    '2px inside the left edge': [box.x + 2, box.y + box.height / 2],
    '2px inside the bottom edge': [box.x + 40, box.y + box.height - 2],
  } satisfies Record<string, [number, number]>)) {
    await press(page, viewport, point)
    let opened = await isOpen(trigger)
    await page.keyboard.press('Escape')
    await page.waitForTimeout(250)
    note(
      `Select: ${verb} ${name}`,
      `${opened ? 'opens' : 'stays closed'}, Escape ${(await isOpen(trigger)) ? 'leaves it open' : 'closes it'}`,
    )
  }
  await press(page, viewport, await centerOf(preview.locator('label').first()))
  note(
    `Select: ${verb} the label`,
    `focus on the control: ${await trigger.evaluate((element) => element === document.activeElement)}`,
  )
  if (await isOpen(trigger)) await page.keyboard.press('Escape')
  if (!native) {
    await press(page, viewport, await centerOf(trigger))
    await press(page, viewport, await centerOf(page.getByRole('option', { name: 'Design' })))
    note(
      `Select: ${verb} Design in the list`,
      `${await chosen(trigger)}, ${(await isOpen(trigger)) ? 'still open' : 'closed'}`,
    )
  } else note(`Select: ${verb} Design in the list`, "the system's list")
  if (viewport === 'desktop') {
    await tabTo(page, trigger)
    await page.keyboard.press('Enter')
    await page.waitForTimeout(350)
    let opened = await isOpen(trigger)
    await page.keyboard.press('ArrowDown')
    await page.waitForTimeout(100)
    await page.keyboard.press('Enter')
    await page.waitForTimeout(350)
    note('Select: Enter, ArrowDown, Enter', `${opened ? 'opens' : 'stays closed'}, then ${await chosen(trigger)}`)
    if (await isOpen(trigger)) await page.keyboard.press('Escape')
    await tabTo(page, trigger)
    await page.keyboard.type('fin')
    await page.waitForTimeout(250)
    note('Select: typing "fin" while closed', await chosen(trigger))
  }

  let cards = await findExample(page, side, exampleOf('choice-card'))
  let labels = cards.locator('[data-slot="field-label"]:has(> [data-slot="field"])')
  let radios = cards.locator('[role="radio"], input[type="radio"]:not([aria-hidden="true"])')
  let picked = async () => {
    let states = await radios.evaluateAll((all) =>
      all.map((one) => (one instanceof HTMLInputElement ? one.checked : one.getAttribute('aria-checked') === 'true')),
    )
    return ['Kubernetes', 'Virtual Machine'][states.indexOf(true)] ?? 'nothing'
  }
  let [first, second] = [(await labels.nth(0).boundingBox())!, (await labels.nth(1).boundingBox())!]
  note('Choice card: size', `${first.width} by ${first.height}px and ${second.width} by ${second.height}px`)
  note('Choice card: room between', `${Math.round((second.y - first.y - first.height) * 100) / 100}px`)
  note('Choice card: at rest', await picked())
  await press(page, viewport, [second.x + 3, second.y + 3 + 8])
  note(`Choice card: ${verb} 3px inside the second's edge`, await picked())
  await press(page, viewport, [first.x + first.width - 4, first.y + first.height - 12])
  note(`Choice card: ${verb} 4px inside the first's far edge`, await picked())
  // A browser gives a tap between two controls to the nearer one, and one in the very middle to either.
  await press(page, viewport, [first.x + 40, second.y - 2])
  note(`Choice card: ${verb} 2px above the second`, await picked())
  if (viewport === 'desktop') {
    await tabTo(page, radios.first())
    await page.keyboard.press('ArrowDown')
    await settle(page)
    note('Choice card: ArrowDown', await picked())
    await page.keyboard.press('ArrowUp')
    await settle(page)
    note('Choice card: ArrowUp', await picked())
  }

  let boxes = await findExample(page, side, exampleOf('checkbox'))
  let label = boxes.locator('[data-slot="field"] > label').first()
  let checkbox = boxes.locator('[role="checkbox"], input[type="checkbox"]:not([aria-hidden="true"])').first()
  let isChecked = () =>
    checkbox.evaluate((element) =>
      element instanceof HTMLInputElement ? element.checked : element.getAttribute('aria-checked') === 'true',
    )
  let row = (await label.boundingBox())!
  let results: string[] = []
  for (let [name, x] of [
    ["its label's far end", row.x + row.width - 4],
    ['the gap', row.x - 4],
  ] as const) {
    let old = await isChecked()
    await press(page, viewport, [x, row.y + row.height / 2])
    results.push(`${name} ${(await isChecked()) === old ? 'does nothing' : 'toggles it'}`)
  }
  note(`Checkbox: ${verb} beside it`, `${row.width}px label: ${results.join(', ')}`)

  let group = await findExample(page, side, exampleOf('field-group'))
  let link = group.getByRole('link', { name: 'Manage tasks' })
  note("Description's link: room a press reaches", await readReach(link))
  note(
    "Description's link: its line",
    `${await link.evaluate((element) => element.parentElement!.getBoundingClientRect().height)}px`,
  )
  await page.context().close()
}

const plans = ['Monthly', 'Yearly', 'Lifetime']

/** Presses each pixel around and between the plans' radios, each time with a plan chosen that isn't beside it. */
async function pressRadios(side: Side, viewport: ViewportName) {
  let page = await openPage(side, 'field', viewport)
  let preview = await findExample(page, side, exampleOf('radio'))
  let radios = preview.locator('[role="radio"], input[type="radio"]:not([aria-hidden="true"])')
  let labels = preview.locator('[data-slot="field"] > label')
  let picked = () =>
    radios.evaluateAll((all) =>
      all.findIndex((one) =>
        one instanceof HTMLInputElement ? one.checked : one.getAttribute('aria-checked') === 'true',
      ),
    )
  let hit = async (x: number, y: number) => {
    if (viewport === 'desktop') await page.mouse.click(x, y)
    else await page.touchscreen.tap(x, y)
    await page.waitForTimeout(40)
    return picked()
  }
  let marks = await Promise.all([0, 1, 2].map(async (index) => (await radios.nth(index).boundingBox())!))
  let middle = marks[0].x + marks[0].width / 2
  let note = (name: string, value: string) => ((actions[`${viewport} · ${name}`] ??= {})[side] = value)
  /** The plan a press chooses, or -1 when it leaves the one chosen first. */
  let choose = async (x: number, y: number, first: number) => {
    let mark = marks[first]
    if ((await hit(mark.x + 8, mark.y + 8)) !== first) throw new Error(`${side}: couldn't choose ${plans[first]}`)
    let now = await hit(x, y)
    return now === first ? -1 : now
  }
  let scan = async (points: [number, number][], first: number) => {
    let chosen: number[] = []
    for (let [x, y] of points) chosen.push(await choose(x, y, first))
    return chosen
  }
  let count = (chosen: number[], plan: number) => chosen.filter((one) => one === plan).length
  let pixels = (from: number, to: number) =>
    Array.from({ length: Math.floor(to - from) }, (_, index) => from + index + 0.5)
  let bottom = (index: number) => marks[index].y + marks[index].height

  let above = await scan(
    pixels(marks[0].y - 11, marks[0].y).map((y) => [middle, y]),
    2,
  )
  note('Above Monthly', `${count(above, 0)}px choose it`)
  let farther = 0
  let total = 0
  for (let [upper, lower] of [
    [0, 1],
    [1, 2],
  ]) {
    let rows = pixels(bottom(upper), marks[lower].y)
    let chosen = await scan(
      rows.map((y) => [middle, y]),
      upper ? 0 : 2,
    )
    for (let [index, y] of rows.entries()) {
      let away = y - bottom(upper) - (marks[lower].y - y)
      total++
      if ((chosen[index] === upper && away > 1) || (chosen[index] === lower && away < -1)) farther++
    }
    let none = count(chosen, -1)
    note(
      `Between ${plans[upper]} and ${plans[lower]}`,
      `${count(chosen, upper)}px choose ${plans[upper]}, ${count(chosen, lower)}px ${plans[lower]}${none ? `, ${none}px neither` : ''}`,
    )
  }
  note('Presses between two that choose the farther one', `${farther} of ${total}`)
  let below = await scan(
    pixels(bottom(2), bottom(2) + 11).map((y) => [middle, y]),
    0,
  )
  note('Below Lifetime', `${count(below, 2)}px choose it`)
  for (let [index, plan] of plans.entries()) {
    let mark = marks[index]
    let y = mark.y + mark.height / 2
    let label = (await labels.nth(index).boundingBox())!
    let left = await scan(
      pixels(mark.x - 15, mark.x).map((x) => [x, y]),
      (index + 2) % 3,
    )
    let ends = await scan(
      [
        [(mark.x + mark.width + label.x) / 2, y],
        [label.x + label.width - 4, y],
      ],
      (index + 2) % 3,
    )
    note(
      `Beside ${plan}`,
      `${count(left, index)}px before it, ${ends[0] === index ? 'the gap' : 'not the gap'} and ${ends[1] === index ? "the label's far end" : "not the label's far end"} choose it`,
    )
  }
  await page.context().close()
}

/** Draws each side's pictures below each other, one column a side, the same example at the same height. */
async function draw(caption: string, columns: { title: string; pictures: Buffer[] }[]) {
  let data = await board.evaluate(
    async ({ caption, columns }) => {
      let loaded = await Promise.all(
        columns.map(({ pictures }) =>
          Promise.all(
            pictures.map(async (source) => {
              let image = new Image()
              image.src = source
              await image.decode()
              return image
            }),
          ),
        ),
      )
      let tops = [84]
      for (let index of loaded[0].keys())
        tops.push(tops[index] + Math.max(...loaded.map((images) => images[index].height)) + 24)
      let width = Math.max(...loaded.flat().map((image) => image.width))
      let canvas = Object.assign(document.createElement('canvas'), {
        width: 24 + loaded.length * (width + 24),
        height: tops.at(-1)!,
      })
      let context = canvas.getContext('2d')!
      context.fillStyle = '#d4d4d4'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 24px sans-serif'
      context.fillText(caption, 24, 32)
      context.font = '22px sans-serif'
      for (let [column, images] of loaded.entries()) {
        let left = 24 + column * (width + 24)
        context.fillText(columns[column].title, left, 68)
        for (let [index, image] of images.entries()) context.drawImage(image, left, tops[index])
      }
      return canvas.toDataURL('image/webp', 0.8)
    },
    {
      caption,
      columns: columns.map(({ title, pictures }) => ({
        title,
        pictures: pictures.map((picture) => `data:image/png;base64,${picture.toString('base64')}`),
      })),
    },
  )
  return Buffer.from(data.split(',')[1], 'base64')
}

async function runJobs(jobs: (() => Promise<void>)[]) {
  let failures: string[] = []
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (let job = jobs.shift(); job; job = jobs.shift()) {
        // A page may load slowly beside the others, so each job gets one more try.
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            await job()
            break
          } catch (error) {
            if (attempt) failures.push(String(error))
          }
        }
      }
    }),
  )
  if (failures.length) throw new Error(failures.join('\n\n'))
}

const cell = (text = '-') => text.replaceAll('|', '\\|')
const line = (...cells: (string | undefined)[]) => `| ${cells.map(cell).join(' | ')} |`
const table = (header: string[], lines: string[]) => [line(...header), line(...header.map(() => '---')), ...lines, '']
const compareRows = (header: string, rows: Record<string, Row>) =>
  table(
    [header, ...sides.map((side) => titles[side])],
    Object.entries(rows).map(([name, row]) => line(name, row.shadcn, row.before, row.after)),
  )
const refs = `Before: ${values['before-ref']}. After: ${values['after-ref']}.`
function write(name: string, json: object, lines: string[]) {
  writeFileSync(join(out, `${name}.json`), `${JSON.stringify(json, null, 1)}\n`)
  writeFileSync(join(out, `${name}.md`), lines.join('\n'))
}

if (part === 'records') {
  let issued = readIssued()
  let remaining = [...readRemaining('field'), ...readRemaining('label')]
  let counts = ['Fixed here', 'Matched before', 'Differs'].map(
    (result) => `${issued.filter((one) => one.result === result).length} ${result.toLowerCase()}`,
  )
  write('records', { before: values['before-ref'], after: values['after-ref'], recorded: issued, remaining }, [
    "# Field's recorded differences, before and after #1499",
    '',
    `Measured by \`bun run parity:styles\` at 1280×800 with a mouse and 390×844 with touch. Reference: ${shadcnOrigin}${field.shadcnPath}. ${refs}`,
    '',
    '## The recorded differences',
    '',
    `Recorded is what RemixCN had when the comparison was made. Of ${issued.length}: ${counts.join(', ')}.`,
    '',
    ...table(
      ['ID', 'Where', 'Window and theme', 'Property', 'shadcn Nova', 'Recorded', 'Before', 'After', 'Result'],
      issued.map(({ id, where, at, property, recorded, row, result }) =>
        line(id, where, at, property, row.shadcn, recorded, row.before, row.after, result),
      ),
    ),
    '## What still differs',
    '',
    "Every difference of Field's and Label's pages after the change. A name in code is a reason of [`style-reasons.json`](../../../style-reasons.json) or of the page's [record](../../../styles/). [The batch](../../../batches/1499/README.md) gives the reason of each new value.",
    '',
    ...table(
      ['ID', 'Where', 'Window and theme', 'Property', 'shadcn Nova', 'RemixCN', 'Reason'],
      remaining.map((one) => line(one.id, one.where, one.at, one.property, one.shadcn, one.remixcn, one.reason)),
    ),
  ])
}

if (part === 'radios') {
  await runJobs(sides.flatMap((side) => viewportNames.map((viewport) => () => pressRadios(side, viewport))))
  let reference = `${shadcnOrigin}${field.shadcnPath}#radio`
  write(
    'radios',
    {
      captured,
      reference,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      actions,
    },
    [
      "# Which plan a press chooses in Field's Radio example",
      '',
      `Captured ${captured}. Reference: ${reference}, build ${[...builds].join(', ')}. ${refs}`,
      '',
      'Real mouse clicks at 1280×800 and touches at 390×844, one on each pixel through the middle of the radios. Before each press, a plan that is not beside it is chosen.',
      '',
      ...viewportNames.flatMap((viewport) => [
        `## ${viewport === 'desktop' ? 'Clicks' : 'Taps'}`,
        '',
        ...compareRows(
          'Where',
          Object.fromEntries(
            Object.entries(actions)
              .filter(([name]) => name.startsWith(viewport))
              .map(([name, row]) => [name.replace(`${viewport} · `, ''), row]),
          ),
        ),
      ]),
    ],
  )
}

if (part === 'live') {
  await runJobs([
    ...sides.flatMap((side) => viewportNames.map((viewport) => () => act(side, viewport))),
    ...sides.flatMap((side) => pages.map((component) => () => readGaps(side, component))),
  ])
  let slots = ['field-set', 'field-group', 'field', 'field-content']
  let gapRows = Object.fromEntries(
    pages
      .flatMap((name) => slots.map((slot) => `${name} · ${slot}`))
      .filter((name) => sides.some((side) => gaps[name][side] !== absent))
      .map((name) => [name, gaps[name]]),
  )
  let actionRows = Object.fromEntries(Object.entries(actions).sort(([left], [right]) => (left < right ? -1 : 1)))
  let reference = `${shadcnOrigin}${field.shadcnPath}`
  write(
    'live',
    {
      captured,
      reference,
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      gaps: gapRows,
      actions: actionRows,
    },
    [
      "# Field's gaps and controls beside shadcn's Nova, before and after #1499",
      '',
      `Captured ${captured}. Reference: ${reference}, build ${[...builds].join(', ')}. ${refs}`,
      '',
      '## Gaps on every page with fields',
      '',
      'The row gap of each part in the examples both pages have, at 1280×800.',
      '',
      ...compareRows('Page and part', gapRows),
      '## Presses, taps and keys',
      '',
      'Real mouse clicks at 1280×800 and touches at 390×844, at coordinates on the page.',
      '',
      ...compareRows('What', actionRows),
    ],
  )
}

if (part === 'pictures') {
  mkdirSync(join(out, 'pairs'), { recursive: true })
  await runJobs(
    sides.flatMap((side) =>
      viewportNames.flatMap((viewport) => [() => pictureExamples(side, viewport), () => pictureStates(side, viewport)]),
    ),
  )
  for (let [name, row] of Object.entries(shots)) {
    let image = await draw(
      `Field, ${name}`,
      sides.map((side) => ({ title: titles[side], pictures: row[side]! })),
    )
    writeFileSync(join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`), image)
  }
}
await browser.close()
console.log(`Wrote ${out}`)
