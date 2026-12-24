// Compares what the Sidebar blocks still do another way than shadcn's Base
// blocks (#1478), in headless Chromium: the rows of prior-decisions.md about
// Blocks this issue owns. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1478/blocks.ts --remixcn <origin> --out <dir> [--ref <build>]
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Page } from 'playwright'

import { createFileCache } from '../../style-capture.ts'

const { values } = parseArgs({
  options: {
    shadcn: { type: 'string', default: 'https://ui.shadcn.com' },
    remixcn: { type: 'string' },
    ref: { type: 'string', default: 'unnamed' },
    out: { type: 'string' },
    jobs: { type: 'string', default: '4' },
  },
})
if (!values.remixcn || !values.out) throw new Error('Name --remixcn and --out')
const out = resolve(values.out)
mkdirSync(out, { recursive: true })
type Side = 'shadcn' | 'remixcn'
const sides: Side[] = ['shadcn', 'remixcn']
const slot = (name: string) => `[data-slot="${name}"]`
const facts: { row: string; block: string; step: string; shadcn?: string; remixcn?: string }[] = []
const failures: string[] = []
const builds = new Set<string>()
// A stopped run ends at once, so it never writes what it measured halfway.
const browser = await chromium.launch({ handleSIGTERM: false, handleSIGINT: false })
const cache = createFileCache()

interface Visit {
  phone?: boolean
  height?: number
  javaScriptEnabled?: boolean
}
type Read = (page: Page, side: Side) => Promise<Record<string, unknown>>
const tasks: { row: string; block: string; visit: Visit; read: Read }[] = []
const task = (row: string, block: string, read: Read, visit: Visit = {}) => tasks.push({ row, block, visit, read })

const settle = (page: Page) => page.waitForTimeout(450)
function focused(page: Page) {
  return page.evaluate(() => {
    let active = document.activeElement
    if (!active || active === document.body) return 'the page'
    let name = (active.getAttribute('aria-label') ?? active.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 32)
    return `${active.getAttribute('role') ?? active.tagName.toLowerCase()} "${name}"${active.checkVisibility({ visibilityProperty: true }) ? '' : ', hidden'}`
  })
}

const sections = `${slot('sidebar-content')} summary, ${slot('sidebar-content')} button[aria-expanded]:not([aria-haspopup])`
for (let block of ['05', '07', '08', '10', '12', '16', '02', '11', '15']) {
  task('125', block, async (page) => ({
    'collapsing sections': await page
      .locator(sections)
      .filter({ visible: true })
      .evaluateAll((all) => {
        let native = all.filter((element) => element.matches('summary')).length
        return `${native} details, ${all.length - native} buttons`
      }),
  }))
  task(
    '125',
    block,
    async (page) => {
      let shown = () =>
        page.evaluate(() => [...document.querySelectorAll('a, li')].filter((item) => item.checkVisibility()).length)
      let control = page.locator(sections).filter({ visible: true }).first()
      let before = await shown()
      if (!(await control.count())) return { 'a press without JavaScript': before ? 'no section' : 'no page' }
      await control.click()
      return { 'a press without JavaScript': (await shown()) === before ? 'does nothing' : 'opens or closes it' }
    },
    { javaScriptEnabled: false },
  )
}

for (let block of ['01', '05', '07', '09', '13'])
  task('126', block, async (page) => {
    let lines = (await page.locator('body').ariaSnapshot()).split('\n')
    let count = (role: string) => {
      let all = lines.filter((line) => new RegExp(`^\\s*- ${role}\\b`).test(line))
      return `${all.filter((line) => /"/.test(line)).length} of ${all.length} named`
    }
    return {
      'navigation landmarks': count('navigation'),
      'search landmarks': count('search'),
      'current pages marked': await page.locator('[aria-current]').count(),
    }
  })

for (let block of ['07', '08', '10', '15'])
  task('127', block, async (page) => ({
    "a row's action": await page
      .locator('[data-sidebar="menu-action"]')
      .first()
      .evaluate((element: HTMLElement) => `${element.offsetWidth} × ${element.offsetHeight}px`),
  }))

task(
  '128',
  '01',
  async (page) => {
    let trigger = page.locator('[data-sidebar="trigger"]').first()
    let drawer = page.locator('[data-mobile="true"], dialog[data-slot="sidebar"]').filter({ visible: true })
    let open = async () => {
      await trigger.focus()
      await page.keyboard.press('Enter')
      await settle(page)
    }
    await open()
    let first = await focused(page)
    let size = await drawer
      .locator(slot('sidebar-menu-button'))
      .filter({ visible: true })
      .last()
      .evaluate((element) => getComputedStyle(element).fontSize)
    await page.keyboard.press('Escape')
    await settle(page)
    let escape = await focused(page)
    await open()
    await page.mouse.click(380, 700)
    await settle(page)
    let outside = await focused(page)
    if (!(await drawer.count())) await open()
    await drawer.locator('a[href]').filter({ visible: true }).nth(3).click()
    await settle(page)
    return {
      "the drawer's first focus": first,
      "the drawer's text": size,
      'focus after Escape': escape,
      'focus after a press outside': outside,
      'a link in the drawer': (await drawer.count()) ? 'leaves it open' : 'closes it',
    }
  },
  { phone: true },
)
task('128', '01', async (page) => {
  let trigger = page.locator('[data-sidebar="trigger"]').first()
  await trigger.focus()
  await page.keyboard.press('Enter')
  await settle(page)
  let stops: string[] = []
  for (let index = 0; index < 3; index++) {
    await page.keyboard.press('Shift+Tab')
    let offscreen = await page.evaluate(() => {
      let box = document.activeElement!.getBoundingClientRect()
      return document.activeElement !== document.body && box.right <= 0
    })
    stops.push(offscreen ? 'a link outside the window' : await focused(page))
  }
  return { 'Shift+Tab from the trigger, sidebar collapsed': [...new Set(stops)].join(', then ') }
})

for (let block of ['01', '05', '16'])
  task('129', block, async (page) => {
    let field = page
      .locator(`${slot('sidebar')} input, header input`)
      .filter({ visible: true })
      .first()
    let before = page.url()
    await field.fill('invoices')
    await field.press('Enter')
    await page.waitForTimeout(700)
    let after = new URL(page.url())
    return {
      'Enter in the search field':
        page.url() === before ? 'does nothing' : `loads ${after.search || 'the page again, without the text'}`,
    }
  })

for (let block of ['01', '02', '05', '06', '11'])
  task('130', block, async (page) => ({
    'mentions of Next.js': (await page.locator('body').innerText()).match(/next\.?js/gi)?.length ?? 0,
  }))

for (let block of ['05', '10', '11'])
  task(
    '131',
    block,
    async (page) => ({
      "the menu's scrollbar": await page
        .locator(slot('sidebar-content'))
        .first()
        .evaluate((element: HTMLElement) => {
          let { scrollbarWidth } = getComputedStyle(element)
          return `${scrollbarWidth}, ${element.scrollHeight > element.clientHeight ? 'scrolls' : 'fits'}`
        }),
    }),
    { height: 360 },
  )

task('132', '09', async (page) => {
  let list = page.locator(slot('sidebar-content')).last()
  let mails = () => list.innerText()
  let first = await mails()
  let search = page.locator('input[placeholder], input[type="search"]').filter({ visible: true }).first()
  await search.fill('zzzz')
  await settle(page)
  let searched = await mails()
  await search.fill('')
  await settle(page)
  let before = await mails()
  await page.getByText('Unreads').first().click()
  await settle(page)
  let unread = await mails()
  await page.reload({ waitUntil: 'load' })
  await page.waitForTimeout(900)
  return {
    'typing a search no mail has': searched === first ? 'changes nothing' : 'empties the list',
    Unreads: unread === before ? 'changes nothing' : 'filters the list',
    'the mails after a reload': (await mails()) === first ? 'the same' : 'in another order or number',
  }
})

for (let block of ['12', '15'])
  task('134', block, async (page) => {
    let boxes = page.locator(
      `${slot('sidebar-content')} input[type="checkbox"], ${slot('sidebar-content')} [role="checkbox"]`,
    )
    return { 'calendars that are checkboxes': await boxes.count() }
  })

task(
  '135',
  '13',
  async (page) => {
    let dialog = page.locator('[role="dialog"], dialog[open]').filter({ visible: true }).first()
    if (!(await dialog.count())) {
      await page.locator('button').filter({ visible: true }).first().click()
      await settle(page)
    }
    let box = (await dialog.boundingBox())!
    return {
      'the open dialog at 390px': `${Math.round(box.x)}px from the left, ${Math.round(390 - box.x - box.width)}px from the right, ${Math.round(box.y)}px from the top`,
    }
  },
  { phone: true },
)

task('145', '01', async (page) => {
  let link = page
    .locator(`${slot('sidebar-content')} a[href]`)
    .filter({ visible: true })
    .nth(3)
  await link.click()
  await settle(page)
  let once = await focused(page)
  await link.click()
  await settle(page)
  let twice = await focused(page)
  await page.keyboard.press('Tab')
  return {
    'focus after a press on a link': once,
    'focus after a second press': twice,
    'Tab after that': await focused(page),
  }
})

task('new', '11', async (page) => {
  let row = page.locator(slot('sidebar-menu-button')).filter({ hasText: 'button.tsx' }).first()
  return {
    "the current file's row": await row.evaluate((element) => {
      let { backgroundColor, fontWeight } = getComputedStyle(element)
      return `fill ${backgroundColor}, weight ${fontWeight}`
    }),
  }
})
task('new', '02', async (page) => {
  let chevron = page.locator(`${slot('sidebar-content')} button[aria-expanded] svg`).first()
  return {
    "a section's chevron": await chevron.evaluate((element) => {
      let { transitionDuration, transitionTimingFunction } = getComputedStyle(element)
      return `turns over ${Number.parseFloat(transitionDuration) * 1000}ms on ${transitionTimingFunction.match(/^(cubic-bezier\([^)]*\)|[a-z-]+)/)![0]}`
    }),
  }
})

async function run(side: Side, { row, block, visit, read }: (typeof tasks)[number]) {
  let { phone, height, javaScriptEnabled = true } = visit
  let context = await browser.newContext({
    viewport: phone ? { width: 390, height: 844 } : { width: 1280, height: height ?? 800 },
    javaScriptEnabled,
  })
  try {
    let page = await context.newPage()
    page.setDefaultTimeout(8000)
    let origin = side === 'shadcn' ? values.shadcn! : values.remixcn!
    let path = side === 'shadcn' ? `/preview/base/sidebar-${block}` : `/blocks/view/sidebar-${block}/`
    if (side === 'shadcn') await page.route((url) => url.host === new URL(origin).host, cache)
    let response = await page.goto(new URL(path, origin).href, { waitUntil: 'load', timeout: 45_000 })
    if (!response?.ok()) throw new Error(`${path}: ${response?.status()}`)
    if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    await page.waitForTimeout(javaScriptEnabled ? 900 : 200)
    for (let [step, value] of Object.entries(await read(page, side))) {
      let known = facts.find((fact) => fact.row === row && fact.block === block && fact.step === step)
      if (!known) facts.push((known = { row, block, step }))
      known[side] = String(value)
    }
  } catch (error) {
    failures.push(`${row}, sidebar-${block}, ${side}: ${error instanceof Error ? error.message.split('\n')[0] : error}`)
  } finally {
    await context.close()
  }
}

const queue = tasks.flatMap((task) => sides.map((side) => ({ side, task })))
await Promise.all(
  Array.from({ length: Number(values.jobs) }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) await run(next.side, next.task)
  }),
)
const version = browser.version()
await browser.close()
const order = new Map(tasks.map(({ row, block }, index) => [`${row} ${block}`, index]))
facts.sort((left, right) => order.get(`${left.row} ${left.block}`)! - order.get(`${right.row} ${right.block}`)!)
const measuredAt = new Date().toISOString().slice(0, 10)
const inputs = {
  shadcn: values.shadcn,
  builds: [...builds],
  remixcn: values.ref,
  browser: `Chromium ${version}`,
  measuredAt,
}
writeFileSync(join(out, 'blocks.json'), `${JSON.stringify({ inputs, failures, facts }, null, 2)}\n`)
const cell = (text = 'not measured') => text.replaceAll('|', '\\|').replaceAll('\n', ' ')
writeFileSync(
  join(out, 'blocks.md'),
  [
    '# Sidebar block measurements',
    '',
    `Made by [\`blocks.ts\`](../../../batches/1478/blocks.ts) on ${measuredAt} with ${inputs.browser}: shadcn's live Base blocks (${inputs.builds.join(', ')}) and RemixCN at ${inputs.remixcn}. The first column is the row of [the earlier decisions](../../../prior-decisions.md#decisions), and \`new\` is what no row has yet.`,
    '',
    `Open repairs: row 145 is [#1592](https://github.com/janhesters/remixcn/issues/1592)'s, Sidebar 11's current file [#1588](https://github.com/janhesters/remixcn/issues/1588)'s and Sidebar 02's chevron [#1589](https://github.com/janhesters/remixcn/issues/1589)'s.`,
    '',
    '| Row | Block | Step | shadcn | RemixCN | Same |',
    '| --- | --- | --- | --- | --- | --- |',
    ...facts.map(
      ({ row, block, step, shadcn, remixcn }) =>
        `| ${row} | Sidebar ${block} | ${step} | ${cell(shadcn)} | ${cell(remixcn)} | ${shadcn === remixcn ? 'yes' : 'no'} |`,
    ),
    '',
  ].join('\n'),
)
console.log(`${facts.length} facts, ${failures.length} failures`)
for (let failure of failures) console.log(`  ${failure}`)
if (failures.length) process.exitCode = 1
