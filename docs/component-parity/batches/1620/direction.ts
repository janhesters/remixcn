// Compares Direction's lead, the login card, on shadcn's live page with two
// RemixCN builds, the one before #1620 and the one after it, in headless
// Chromium. It measures the card and its footer at rest and after a sign-in,
// works the form by mouse, touch and keyboard, switches the example's language,
// and reads the card in forced colors, at 320px with text at 200% and without
// JavaScript. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1620/direction.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes direction.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { BrowserContextOptions, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { settle } from '../../style-capture.ts'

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
type Table = Record<string, Partial<Record<Side, string>>>
const builds = ['before', 'after'] as const
const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }
const pages: Record<Side, string> = {
  shadcn: new URL('/docs/components/base/direction', values.shadcn).href,
  before: new URL('/docs/components/direction/', values.before).href,
  after: new URL('/docs/components/direction/', values.after).href,
}
const themes = ['light', 'dark'] as const
const viewports = [
  { name: '1280×800', file: 'desktop', width: 1280, height: 800, touch: false },
  { name: '390×844', file: 'phone', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const card = '[data-parity-demo] [data-slot="card"]'
const email = 'reader@example.com'
const password = 'synthetic-password-1620'

const sizes: Table = {}
const looks: Table = {}
const presses: Table = {}
const languages: Table = {}
const conditions: Table = {}
const shots: Record<string, Partial<Record<Side, Buffer>>> = {}
const deployments = new Set<string>()
const put = <Value>(
  table: Record<string, Partial<Record<Side, Value>>>,
  name: string,
  side: Side,
  value: NoInfer<Value>,
) => ((table[name] ??= {})[side] = value)

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`

// RemixCN names Inter first and loads no font, so the pinned file makes its sizes the same on every machine.
const inter = readFileSync(
  new URL('../../../../registry/presets/fonts/inter/inter-latin-wght-normal.woff2', import.meta.url),
).toString('base64')

async function withPage(side: Side, options: BrowserContextOptions, use: (page: Page) => Promise<void>) {
  let context = await browser.newContext({ deviceScaleFactor: 2, reducedMotion: 'reduce', ...options })
  try {
    let page = await context.newPage()
    page.setDefaultTimeout(15_000)
    let response = await page.goto(pages[side], { waitUntil: 'load', timeout: 40_000 })
    if (!response?.ok()) throw new Error(`${pages[side]}: ${response?.status()}`)
    if (side === 'shadcn') deployments.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
    let scripts = options.javaScriptEnabled !== false
    if (side !== 'shadcn') {
      await page.evaluate(async (file) => {
        let face = new FontFace('Inter', `url(data:font/woff2;base64,${file})`, { weight: '100 900' })
        document.fonts.add(await face.load())
      }, inter)
      if (scripts)
        await page.locator('[data-docs-example="DirectionDemo"] [data-docs-preview]:not(:has([inert]))').waitFor()
    }
    await page.evaluate(() => document.fonts.ready)
    // shadcn's page hydrates its preview without a mark to wait for.
    if (scripts) await page.waitForTimeout(side === 'shadcn' ? 2000 : 300)
    let selector = side === 'shadcn' ? '.preview' : '[data-docs-example="DirectionDemo"] [data-docs-preview]'
    if ((await locatePreview(page, { selector }, 'data-parity-demo', '[data-slot="card"]')) !== 'found')
      throw new Error(`${side} has no login card`)
    await page.locator(card).scrollIntoViewIfNeeded()
    if (scripts) await settle(page)
    await use(page)
  } finally {
    await context.close()
  }
}

/** Runs in the page: where the card's parts sit, in CSS pixels, and how they look. */
function readCard(selector: string) {
  let element = document.querySelector<HTMLElement>(selector)!
  let footer = element.querySelector<HTMLElement>('[data-slot="card-footer"]')!
  let round = (value: number) => Math.round(value * 100) / 100
  let canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 })
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
    return a === 0 ? 'transparent' : `rgb(${r}, ${g}, ${b})${a === 255 ? '' : ` at ${Math.round((a! / 255) * 100)}%`}`
  }
  let box = element.getBoundingClientRect()
  let frame = element.closest('[data-parity-demo]')!.getBoundingClientRect()
  let foot = footer.getBoundingClientRect()
  let style = getComputedStyle(element)
  let footStyle = getComputedStyle(footer)
  let buttons = [...footer.querySelectorAll('button')].map((button) => button.getBoundingClientRect())
  let status = footer.querySelector<HTMLElement>('[role="status"]')
  let message = status?.textContent ? status.getBoundingClientRect() : undefined
  let borders = parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth)
  let ring = style.boxShadow.match(/0px 0px 0px 1px/) ? 'a 1px shadow ring' : 'no ring'
  return {
    size: {
      card: `${round(box.width)} × ${round(box.height)}`,
      'preview frame': `${round(frame.height)}px high`,
      'card without its border': `${round(box.width - borders)} × ${round(box.height - borders)}`,
      footer: `${round(foot.width)} × ${round(foot.height)}`,
      'last button to the footer’s end': `${round(foot.bottom - buttons.at(-1)!.bottom)}px`,
      'between the buttons': `${round(buttons[1]!.top - buttons[0]!.bottom)}px`,
      'button to message': message ? `${round(message.top - buttons.at(-1)!.bottom)}px` : 'no message',
      message: message
        ? `${round(message.width)} × ${round(message.height)}, ${Math.round(message.height / parseFloat(getComputedStyle(status!).lineHeight))} line(s)`
        : 'no message',
    },
    look: {
      'card edge': borders ? `${style.borderTopWidth} border ${rgb(style.borderTopColor)}` : `${ring}, no border`,
      'card corners': style.borderTopLeftRadius,
      'card fill': rgb(style.backgroundColor),
      'footer line': `${footStyle.borderTopWidth} ${rgb(footStyle.borderTopColor)}`,
      'footer fill': rgb(footStyle.backgroundColor),
      'footer padding': footStyle.padding,
      buttons: buttons.map(({ width, height }) => `${round(width)} × ${round(height)}`).join(' and '),
      'message color': message ? rgb(getComputedStyle(status!).color) : 'no message',
    },
  }
}

/** What the status holds and whether assistive technology finds it. */
async function readStatus(page: Page) {
  let status = page.locator(`${card} [data-slot="card-footer"]`).getByRole('status')
  return (await status.count()) ? `exposed, "${(await status.textContent())!.trim()}"` : 'none'
}

async function picture(page: Page, name: string, side: Side) {
  // The middle of the window, so neither its edge nor a sticky header cuts the card.
  await page.locator(card).evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await settle(page)
  let box = (await page.locator(card).boundingBox())!
  let clip = { x: Math.max(0, box.x - 12), y: Math.max(0, box.y - 12), width: box.width + 24, height: box.height + 24 }
  put(shots, name, side, await page.screenshot({ clip, animations: 'disabled' }))
}

const login = (page: Page) => page.locator(`${card} [data-slot="card-footer"] button`).first()
const fields = (page: Page) => page.locator(`${card} input`)

async function press(page: Page, how: 'mouse' | 'touch' | 'keyboard') {
  if (how === 'mouse') await login(page).click()
  else if (how === 'touch') await login(page).tap()
  else {
    await login(page).focus()
    await page.keyboard.press('Enter')
  }
  await page.waitForTimeout(150)
  await settle(page)
}

async function fill(page: Page) {
  await fields(page).nth(0).fill(email)
  await fields(page).nth(1).fill(password)
}

/** The card at rest and after a sign-in, measured and pictured. */
async function measure(side: Side, viewport: Viewport, theme: (typeof themes)[number]) {
  let options = {
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme: theme,
    hasTouch: viewport.touch,
  }
  await withPage(side, options, async (page) => {
    let note = async (state: string) => {
      let read = await page.evaluate(readCard, card)
      for (let [name, value] of Object.entries(read.size))
        put(sizes, `${viewport.name} ${theme}, ${state}: ${name}`, side, value)
      for (let [name, value] of Object.entries(read.look))
        put(looks, `${viewport.name} ${theme}, ${state}: ${name}`, side, value)
    }
    await note('at rest')
    await picture(page, `at-rest-${viewport.file}-${theme}`, side)
    await fill(page)
    await press(page, viewport.touch ? 'touch' : 'mouse')
    await login(page).evaluate((button) => button.blur())
    if (!viewport.touch) await page.mouse.move(1, 1)
    await settle(page)
    await note('signed in')
    await picture(page, `signed-in-${viewport.file}-${theme}`, side)

    await page.emulateMedia({ forcedColors: 'active' })
    await settle(page)
    let { look } = await page.evaluate(readCard, card)
    put(conditions, `Forced colors, ${viewport.name} ${theme}: card edge`, side, look['card edge'])
    put(conditions, `Forced colors, ${viewport.name} ${theme}: message color`, side, look['message color'])
    if (!viewport.touch) await picture(page, `forced-colors-${theme}`, side)
  })
}

/** An empty and a filled form, sent by one kind of input. */
async function work(side: Side, how: 'mouse' | 'touch' | 'keyboard') {
  let { width, height } = viewports[how === 'touch' ? 1 : 0]
  await withPage(side, { viewport: { width, height }, hasTouch: how === 'touch' }, async (page) => {
    let status = await page
      .locator(`${card} [role="status"]`)
      .elementHandle({ timeout: 500 })
      .catch(() => null)
    let requests: string[] = []
    page.on('request', (request) => requests.push(`${request.url()} ${request.postData() ?? ''}`))
    put(presses, `${how}: status at first`, side, await readStatus(page))
    await press(page, how)
    let refused = await fields(page)
      .first()
      .evaluate((input) => input === document.activeElement)
    put(
      presses,
      `${how}: an empty form`,
      side,
      `${refused ? 'the browser asks for the email' : 'nothing asks'}; status ${await readStatus(page)}`,
    )
    await fill(page)
    await press(page, how)
    let kept =
      (await fields(page).nth(0).inputValue()) === email && (await fields(page).nth(1).inputValue()) === password
    let shown = await page.evaluate((secret) => document.body.innerText.includes(secret), password)
    let sent = requests.some((request) => request.includes(password))
    let same = status && (await page.locator(`${card} [role="status"]`).evaluate((now, first) => now === first, status))
    put(
      presses,
      `${how}: a filled form`,
      side,
      `status ${await readStatus(page)}${status ? `, ${same ? 'the same element' : 'another element'}` : ''}`,
    )
    put(
      presses,
      `${how}: fields and password`,
      side,
      `fields ${kept ? 'kept' : 'changed'}, password ${shown || sent ? 'leaked' : 'neither shown nor sent'}, page ${page.url() === pages[side] ? 'stays' : 'left'}`,
    )
  })
}

/** RemixCN's card in each language of its picker, at rest and signed in, on both sizes. */
async function speak(side: 'before' | 'after', viewport: Viewport) {
  let options = { viewport: { width: viewport.width, height: viewport.height }, hasTouch: viewport.touch }
  for (let name of ['Arabic', 'Hebrew', 'English'])
    await withPage(side, options, async (page) => {
      let picker = page.locator('[data-docs-example="DirectionDemo"]').getByRole('combobox').first()
      if (name !== 'Arabic') {
        await picker.click()
        await page.getByRole('option', { name: new RegExp(`^${name}`) }).click()
        await settle(page)
      }
      let host = await page.locator(card).evaluate((element: HTMLElement) => `${element.lang} ${element.dir}`)
      let rest = (await page.evaluate(readCard, card)).size
      await fill(page)
      await press(page, 'keyboard')
      let done = (await page.evaluate(readCard, card)).size
      put(
        languages,
        `${name}, ${viewport.name}`,
        side,
        `${host}; ${rest.card} at rest, ${done.card} signed in; ${done['button to message']} below the button; ${await readStatus(page)}`,
      )
    })
}

/** Text at 200% on a 320px window, and the server's page without JavaScript. */
async function strain(side: Side) {
  await withPage(side, { viewport: { width: 320, height: 640 }, hasTouch: true }, async (page) => {
    await page.addStyleTag({ content: ':root { font-size: 200% !important }' })
    await settle(page)
    let rest = (await page.evaluate(readCard, card)).size
    put(
      conditions,
      '320px, text at 200%: last button to the footer’s end',
      side,
      rest['last button to the footer’s end'],
    )
    await fill(page)
    await press(page, 'touch')
    let { size } = await page.evaluate(readCard, card)
    let clipped = await page.locator(card).evaluate((element) => {
      let status = element.querySelector('[role="status"]')
      return status ? (status.scrollWidth > status.clientWidth ? 'cut off' : 'whole') : 'none'
    })
    put(
      conditions,
      '320px, text at 200%: message',
      side,
      side === 'shadcn' ? 'no message' : `${size.message}, ${size['button to message']} below the button, ${clipped}`,
    )
    let wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    put(conditions, '320px, text at 200%: page', side, wide ? 'scrolls sideways' : 'fits')
  })
  await withPage(side, { viewport: { width: 1280, height: 800 }, javaScriptEnabled: false }, async (page) => {
    let { size } = await page.evaluate(readCard, card)
    let inert = await page.locator(card).evaluate((element) => Boolean(element.closest('[inert]')))
    put(conditions, 'Without JavaScript', side, `${size.card}, ${inert ? 'takes no input' : 'takes input'}`)
  })
}

/** Draws the three pictures beside each other at one scale. */
async function draw(name: string, caption: string) {
  let page = await browser.newPage()
  try {
    let pictures = sides.map((side) => ({ title: titles[side], source: shots[name]![side]!.toString('base64') }))
    let data = await page.evaluate(
      async ({ pictures, caption }) => {
        let loaded = await Promise.all(
          pictures.map(async ({ title, source }) => {
            let image = new Image()
            image.src = `data:image/png;base64,${source}`
            await image.decode()
            return { title, image }
          }),
        )
        let [gap, head] = [24, 84]
        let canvas = document.createElement('canvas')
        canvas.width = gap + loaded.reduce((sum, { image }) => sum + image.width + gap, 0)
        canvas.height = head + Math.max(...loaded.map(({ image }) => image.height)) + gap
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
          context.drawImage(image, left, head)
          left += image.width + gap
        }
        return canvas.toDataURL('image/webp', 0.85)
      },
      { pictures, caption },
    )
    writeFileSync(join(out, 'pairs', `${name}.webp`), Buffer.from(data.split(',')[1]!, 'base64'))
  } finally {
    await page.close()
  }
}

const jobs = [
  ...sides.flatMap((side) =>
    viewports.flatMap((viewport) => themes.map((theme) => () => measure(side, viewport, theme))),
  ),
  ...sides.flatMap((side) => (['mouse', 'touch', 'keyboard'] as const).map((how) => () => work(side, how))),
  ...builds.flatMap((side) => viewports.map((viewport) => () => speak(side, viewport))),
  ...sides.map((side) => () => strain(side)),
]
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)
for (let name of Object.keys(shots).sort())
  await draw(name, `Direction's login card, ${name.replaceAll('-', ' ')}, at twice its size`)
await browser.close()

const sorted = (table: Table): Table =>
  Object.fromEntries(Object.entries(table).sort(([one], [other]) => (one < other ? -1 : 1)))
const tables = { sizes, looks, presses, languages, conditions }
writeFileSync(
  join(out, 'direction.json'),
  `${JSON.stringify(
    {
      captured,
      reference: pages.shadcn,
      builds: { shadcn: [...deployments], before: values['before-ref'], after: values['after-ref'] },
      ...Object.fromEntries(Object.entries(tables).map(([name, table]) => [name, sorted(table)])),
    },
    null,
    1,
  )}\n`,
)

const line = (...cells: string[]) => `| ${cells.join(' | ')} |`
function section(title: string, note: string, table: Table) {
  let rows = Object.entries(sorted(table)).map(([name, row]) => line(name, ...sides.map((side) => row[side] ?? '-')))
  let header = ['Where', ...sides.map((side) => titles[side])]
  return [`## ${title}`, '', note, '', line(...header), line(...header.map(() => '---')), ...rows, '']
}
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Direction's login card beside shadcn's, before and after #1620",
    '',
    `Captured ${captured}. Reference: ${pages.shadcn}, build ${[...deployments].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    ...section('Sizes and spacing', 'In CSS pixels, at rest and after a sign-in.', sizes),
    ...section('Looks', 'Colors as the browser paints them on their own.', looks),
    ...section('Presses', "The login button. shadcn's sits outside its form.", presses),
    ...section('Languages', "Picked in RemixCN's picker and signed in from the keyboard.", languages),
    ...section('Other conditions', 'Measured after a sign-in unless it says otherwise.', conditions),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
