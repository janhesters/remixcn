// Compares the icons of Message's examples in shadcn's Nova style with two
// RemixCN builds, the one before #1605 and the one after it, in headless
// Chromium. shadcn's docs page draws Message in Rhea, so the reference for size
// and color is shadcn's own example page with the default preset, which is
// Nova. The capture copies each page's rendered messages into one column of the
// same width, font and words, so only their style and icons can differ. It
// reads and pictures the buttons and attachments at rest, under the pointer,
// with keyboard focus and in forced colors, and presses them. On the docs pages
// it names every icon the examples show, works the buttons, and breaks the
// image. It reaches ui.shadcn.com, so no check lane runs it.
//
// Usage: node docs/component-parity/batches/1605/message-icons.ts --before <origin> --after <origin> --out <dir> [--before-ref <build>] [--after-ref <build>]
// It writes message-icons.json, summary.md and pairs/ into the folder --out names.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { BrowserContext, Page } from 'playwright'

import { locatePreview } from '../../capture.ts'
import { specs } from '../../specs.ts'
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
type Row<Value = string> = Partial<Record<Side, Value>>
type Table = Record<string, Row>
const titles: Record<Side, string> = { shadcn: 'shadcn', before: 'RemixCN before', after: 'RemixCN after' }
const origins: Record<Side, string> = { shadcn: values.shadcn!, before: values.before, after: values.after }
const novaPath = '/preview/base/message-example?preset=b0'
const spec = specs.find(({ name }) => name === 'message')!
const examples = spec.examples.filter(({ id }) => id === 'actions' || id === 'attachment')
const themes = ['light', 'dark'] as const
type Theme = (typeof themes)[number]
const viewports = [
  { name: 'desktop', width: 1280, height: 800, touch: false },
  { name: 'mobile', width: 390, height: 844, touch: true },
] as const
type Viewport = (typeof viewports)[number]
const key = (viewport: Viewport, theme: Theme) => `${viewport.name} ${theme}`

// Lucide's `image` in lucide-react 0.474.0, for the reference of the icon behind a failed image: shadcn's example has none.
const lucideImage =
  '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>'

const parts = ['Copy', 'Like', 'Dislike', 'Retry', 'File', 'Download', 'Failed image'] as const
const buttons = ['Copy', 'Like', 'Dislike', 'Retry', 'Download'] as const

const looks: Record<string, Record<string, Row>> = {}
const presses: Table = {}
const pixels: Table = {}
const reduced: Table = {}
const drawings: Record<string, Row<{ name: string; shape: string; markup: string }>> = {}
const semantics: Table = {}
const behavior: Table = {}
const shots: Record<string, Row<Buffer>> = {}
const builds = new Set<string>()
const put = <Value>(table: Record<string, Row<Value>>, name: string, side: Side, value: Value) =>
  ((table[name] ??= {})[side] = value)

const browser = await chromium.launch()
const captured = `${new Date().toISOString()} in Chromium ${browser.version()}, headless`

function newContext(viewport: Viewport, theme: Theme): Promise<BrowserContext> {
  return browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 2,
    colorScheme: theme,
    hasTouch: viewport.touch,
  })
}

async function openPage(context: BrowserContext, side: Side, path: string) {
  let page = await context.newPage()
  page.setDefaultTimeout(15_000)
  let response = await page.goto(new URL(path, origins[side]).href, { waitUntil: 'load', timeout: 25_000 })
  if (!response?.ok()) throw new Error(`${side} ${path}: ${response?.status()}`)
  if (side === 'shadcn') builds.add((await response.text()).match(/data-dpl-id="([^"]+)"/)?.[1] ?? 'unknown')
  await page.evaluate(() => document.fonts.ready)
  return page
}

/** Opens Message's docs page and marks the previews of its Actions and Attachment examples. */
async function openDocs(context: BrowserContext, side: Side) {
  let page = await openPage(context, side, side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath)
  if (side !== 'shadcn') {
    await page.locator('[data-docs-example="MessageActions"] [data-docs-preview]:not(:has([inert]))').waitFor()
    await page.locator('[data-docs-example="MessageAttachment"] [data-docs-preview]:not(:has([inert]))').waitFor()
    await page.locator('[data-docs-ready]').first().waitFor({ state: 'attached' })
  }
  // shadcn's page hydrates its previews without a mark to wait for.
  await page.waitForTimeout(side === 'shadcn' ? 2000 : 300)
  for (let example of examples) {
    let locate = side === 'shadcn' ? example.shadcn! : example.remixcn!
    let found = await locatePreview(page, locate, `data-example-${example.id}`, '[data-slot="message"]')
    if (found !== 'found') throw new Error(`${side} has no example ${example.id}`)
  }
  return page
}

/** Runs in the page: builds the column from copies of the page's own messages. */
function buildPanel({ width, lucideImage }: { width: number; lucideImage: string }) {
  let isShadcn = document.body.classList.contains('style-nova')
  let slot = (name: string) => `[data-slot="${name}"]`
  let messageOf = (selector: string) => {
    let part = [...document.querySelectorAll(selector)].find((one) => one.closest(slot('message')))
    if (!part) throw new Error(`The page has no message with ${selector}`)
    let copy = part.closest(slot('message'))!.cloneNode(true) as HTMLElement
    copy.querySelector(slot('message-avatar'))?.remove()
    return copy
  }
  let say = (message: HTMLElement, words: string) => {
    let bubble = message.querySelector(slot('bubble-content'))
    if (bubble) bubble.textContent = words
  }
  let mark = (message: HTMLElement, selector: string, name: string) => {
    let part = message.querySelector(selector)
    if (!part) throw new Error(`The page's message has no ${name}`)
    part.setAttribute('data-part', name)
  }

  let rated = messageOf(isShadcn ? '.lucide-thumbs-up' : '[data-example-actions] button[aria-label="Like"]')
  say(rated, 'The install failure is in the workspace package.')
  mark(rated, 'button[aria-label="Copy"]', 'Copy')
  mark(rated, 'button[aria-label^="Like"]:not([aria-label*="down"])', 'Like')
  mark(rated, 'button[aria-label="Dislike"], button[aria-label*="thumbs down"]', 'Dislike')

  let failed = messageOf(isShadcn ? '.lucide-refresh-ccw' : '[data-example-actions] button[aria-label="Retry"]')
  say(failed, 'Okay, drop me a link.')
  let footer = failed.querySelector(slot('message-footer'))!
  let retry = footer.querySelector('button[aria-label="Retry"]')!
  let words = isShadcn
    ? Object.assign(document.createElement('span'), { className: 'font-normal text-destructive' })
    : footer.querySelector('span')!
  words.textContent = 'Failed to send'
  // Nova's page shows this button one size up, so its class takes the docs example's size, and the footer its gap.
  if (isShadcn) {
    retry.classList.replace('cn-button-size-icon', 'cn-button-size-icon-xs')
    ;(footer as HTMLElement).style.gap = '8px'
  }
  footer.replaceChildren(words, retry)
  retry.setAttribute('data-part', 'Retry')

  let file = messageOf(isShadcn ? '.lucide-file-text' : '[data-example-attachment] button[aria-label="Download"]')
  say(file, 'Done. The image is on the cover page.')
  mark(file, `${slot('attachment-media')}`, 'File')
  mark(file, 'button[aria-label="Download"]', 'Download')

  let image = messageOf(`${isShadcn ? '' : '[data-example-attachment] '}${slot('attachment-media')} img`)
  say(image, "Here's the image.")
  let media = image.querySelector(slot('attachment-media'))!
  media.querySelector('img')!.remove()
  if (isShadcn)
    media.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${lucideImage}</svg>`
  media.setAttribute('data-part', 'Failed image')

  let panel = document.createElement('div')
  panel.id = 'parity-panel'
  panel.style.cssText = `position:fixed;inset:0 auto auto 0;z-index:2147483647;box-sizing:border-box;width:${width}px;padding:20px 16px;display:flex;flex-direction:column;gap:20px;background:var(--background);color:var(--foreground);font-size:14px;line-height:1.5`
  panel.append(rated, failed, image, file)
  let sheet = document.createElement('style')
  // One font on all three, so a size compares the style and not the font (row 9).
  sheet.textContent = '#parity-panel, #parity-panel * { font-family: sans-serif !important }'
  document.head.append(sheet)
  document.body.append(panel)
  let log: string[] = []
  Object.assign(window, { pressed: log })
  panel.addEventListener('click', (event) =>
    log.push((event.target as Element).closest('button')?.getAttribute('data-part') ?? 'nothing'),
  )
}

/** Runs in the page: how a part and its icon look now, with colors as sRGB. */
function readPart(name: string) {
  let element = document.querySelector<HTMLElement>(`#parity-panel [data-part="${name}"]`)!
  let canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 })
  let context = canvas.getContext('2d', { willReadFrequently: true })!
  let rgb = (color: string) => {
    context.clearRect(0, 0, 1, 1)
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    let [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
    return a === 0 ? 'transparent' : `rgb(${r}, ${g}, ${b})${a === 255 ? '' : ` at ${Math.round((a! / 255) * 100)}%`}`
  }
  let round = (value: number) => Math.round(value * 100) / 100
  let style = getComputedStyle(element)
  let box = element.getBoundingClientRect()
  let svg = element.querySelector('svg')!
  let icon = svg.getBoundingClientRect()
  let owner = document.getElementById('parity-panel')!.getBoundingClientRect()
  let border = style.borderTopWidth === '0px' ? 'none' : `${style.borderTopWidth} ${rgb(style.borderTopColor)}`
  return [
    `${round(box.width)} × ${round(box.height)} at ${round(box.x - owner.x)}, ${round(box.y - owner.y)}`,
    `icon ${round(icon.width)} × ${round(icon.height)} at ${round(icon.x - box.x)}, ${round(icon.y - box.y)}`,
    `icon color ${rgb(getComputedStyle(svg).color)}, stroke ${getComputedStyle(svg).strokeWidth}`,
    `fill ${rgb(style.backgroundColor)}`,
    `border ${border}`,
    `corners ${style.borderTopLeftRadius}`,
    `cursor ${style.cursor.replace('auto', 'default')}`,
  ].join('; ')
}

/** Reads, pictures and presses the column of one side at one size and theme. */
async function readPanel(side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(viewport, theme)
  try {
    let page: Page
    if (side === 'shadcn') {
      page = await openPage(context, side, novaPath)
      // Its icons load after its parts.
      for (let icon of ['thumbs-up', 'refresh-ccw', 'file-text', 'download'])
        await page.locator(`body.style-nova .lucide-${icon}`).first().waitFor({ state: 'attached' })
      await page.waitForTimeout(500)
    } else page = await openDocs(context, side)
    await page.evaluate(buildPanel, { width: Math.min(400, viewport.width), lucideImage })
    await settle(page)
    let at = key(viewport, theme)
    let note = async (name: string, state: string) =>
      put((looks[at] ??= {}), `${name}, ${state}`, side, await page.evaluate(readPart, name))
    let panel = page.locator('#parity-panel')
    let picture = async (state: string) =>
      put(shots, `${state} ${at}`, side, await panel.screenshot({ animations: 'disabled' }))
    for (let name of parts) await note(name, 'rest')
    await picture('rest')

    for (let state of viewport.touch ? ['focus'] : ['hover', 'focus']) {
      let taken: Buffer[] = []
      for (let name of buttons) {
        let button = panel.locator(`[data-part="${name}"]`)
        let box = (await button.boundingBox())!
        if (state === 'hover') await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
        else {
          // A key press first, so the focus counts as the keyboard's.
          await page.keyboard.press('Shift')
          await button.evaluate((element: HTMLElement) => element.focus({ preventScroll: true }))
        }
        await settle(page)
        await note(name, state)
        let clip = { x: box.x + box.width / 2 - 28, y: box.y + box.height / 2 - 28, width: 56, height: 56 }
        taken.push(await page.screenshot({ clip, animations: 'disabled' }))
        await button.evaluate((element: HTMLElement) => element.blur())
        if (!viewport.touch) await page.mouse.move(viewport.width - 1, viewport.height - 1)
        await settle(page)
      }
      put(shots, `${state} ${at}`, side, await stack(taken))
    }

    await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
    await settle(page)
    let longest = await panel.evaluate((element) =>
      Math.max(
        ...[...element.querySelectorAll('button, svg')].flatMap((one) =>
          getComputedStyle(one).transitionDuration.split(',').map(parseFloat),
        ),
        ...element.getAnimations({ subtree: true }).map(() => Infinity),
      ),
    )
    put(reduced, at, side, `${longest}s`)
    await page.emulateMedia({ colorScheme: theme, reducedMotion: null, forcedColors: 'active' })
    await settle(page)
    for (let name of parts) await note(name, 'forced colors')
    await picture('forced')

    await page.emulateMedia({ colorScheme: theme, forcedColors: null })
    await settle(page)
    // Presses come last, since a tap leaves its button hovered.
    for (let name of buttons) {
      let button = panel.locator(`[data-part="${name}"]`)
      let box = (await button.boundingBox())!
      let took = async () => {
        // A press may reach the page a moment after Playwright sent it.
        await settle(page)
        return page.evaluate(
          (name) => (window as unknown as { pressed: string[] }).pressed.splice(0).filter((one) => one === name).length,
          name,
        )
      }
      // The middle, and one pixel inside each edge.
      let points = [
        [0.5, 0.5],
        [1 / box.width, 0.5],
        [1 - 1 / box.width, 0.5],
        [0.5, 1 / box.height],
        [0.5, 1 - 1 / box.height],
      ].map(([x, y]) => [box.x + box.width * x!, box.y + box.height * y!] as const)
      for (let [x, y] of points) await (viewport.touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y))
      let pointed = await took()
      await button.focus()
      await page.keyboard.press('Enter')
      await page.keyboard.press('Space')
      put(
        presses,
        `${name}, ${at}`,
        side,
        `${pointed} of 5 ${viewport.touch ? 'taps' : 'clicks'}, ${await took()} of 2 keys`,
      )
      await button.evaluate((element: HTMLElement) => element.blur())
    }
  } finally {
    await context.close()
  }
}

/** Pictures both whole examples on the docs pages, which shadcn draws in Rhea, and names their icons. */
async function readExamples(side: Side, viewport: Viewport, theme: Theme) {
  let context = await newContext(viewport, theme)
  try {
    let page = await openDocs(context, side)
    for (let { id } of examples) {
      let first = page.locator(`[data-example-${id}] [data-slot="message"]`).first()
      let column = first.locator('xpath=..')
      await column.scrollIntoViewIfNeeded()
      await settle(page)
      put(shots, `example ${id} ${key(viewport, theme)}`, side, await column.screenshot({ animations: 'disabled' }))
    }
    if (viewport.touch || theme === 'dark') return
    let icons = await page
      .locator('[data-example-actions] [data-slot="message"] svg, [data-example-attachment] [data-slot="message"] svg')
      .evaluateAll((all) =>
        all.map((svg) => ({
          part:
            svg.closest('button')?.getAttribute('aria-label') ??
            (svg.closest('[data-variant="image"]') ? 'Failed image' : 'File'),
          name: svg.getAttribute('class')?.match(/lucide-([\w-]+)/)?.[1] ?? '',
          // The shapes alone, in one order, since both write their attributes and elements differently.
          shape: [...svg.children]
            .map((shape) =>
              [
                shape.tagName.toLowerCase(),
                ...['d', 'points', 'cx', 'cy', 'r', 'x1', 'x2', 'y1', 'y2', 'x', 'y', 'width', 'height', 'rx'].flatMap(
                  (name) => (shape.hasAttribute(name) ? `${name}=${shape.getAttribute(name)}` : []),
                ),
              ].join(' '),
            )
            .join('; '),
          markup: svg.innerHTML,
          semantics: `${svg.closest('button') ? `button named "${svg.closest('button')!.getAttribute('aria-label')}"` : 'no button'}, icon ${svg.getAttribute('aria-hidden') === 'true' ? 'hidden' : 'exposed'}`,
        })),
      )
    if (side === 'shadcn') {
      let shape =
        'rect x=3 y=3 width=18 height=18 rx=2; circle cx=9 cy=9 r=2; path d=m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21'
      put(drawings, 'Failed image', side, { name: 'image', shape, markup: lucideImage })
    }
    for (let { part, name, shape, markup, semantics: read } of icons) {
      put(drawings, part, side, { name, shape, markup })
      put(semantics, part, side, read)
    }
  } finally {
    await context.close()
  }
}

/** Works RemixCN's buttons by pointer or touch, or from the keyboard, and breaks its image. */
async function work(side: 'before' | 'after', how: 'mouse' | 'touch' | 'keyboard') {
  let context = await newContext(viewports[how === 'touch' ? 1 : 0], 'light')
  try {
    let page = await openDocs(context, side)
    await page.evaluate(() => {
      let refuse = false
      Object.assign(window, { refuseCopy: () => (refuse = true) })
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: () => (refuse ? Promise.reject(new Error('refused')) : Promise.resolve()) },
      })
    })
    let actions = page.locator('[data-example-actions]')
    let named = (name: string) => actions.getByRole('button', { name, exact: true })
    let press = async (name: string) => {
      let button = named(name)
      if (how === 'keyboard') {
        await button.focus()
        await page.keyboard.press('Enter')
      } else await (how === 'touch' ? button.tap() : button.click())
    }
    let log: string[] = []
    await press('Copy')
    await named('Copied').waitFor()
    log.push(`Copy: Copied, says "${await actions.getByRole('status').first().textContent()}"`)
    await named('Copy').waitFor()
    await page.evaluate(() => (window as unknown as { refuseCopy(): void }).refuseCopy())
    await press('Copy')
    await named("Couldn't copy").waitFor()
    log.push(`refused copy: says "${await actions.getByRole('status').first().textContent()}"`)
    let pressed = async () =>
      `${await named('Like').getAttribute('aria-pressed')}/${await named('Dislike').getAttribute('aria-pressed')}`
    let rated = [await pressed()]
    for (let name of ['Like', 'Dislike', 'Dislike']) {
      await press(name)
      await page.waitForTimeout(50)
      rated.push(await pressed())
    }
    log.push(`Like/Dislike pressed at first, then after Like, Dislike, Dislike: ${rated.join(', ')}`)
    let delivery = actions.locator('[data-slot="message"]').last().getByRole('status')
    let said = [await delivery.textContent()]
    await press('Retry')
    await delivery.getByText('Sending…').waitFor()
    said.push(await delivery.textContent())
    await delivery.getByText('Delivered').waitFor()
    said.push(await delivery.textContent())
    log.push(`Retry: ${said.join(', ')}`)
    put(behavior, `Actions by ${how}`, side, log.join('; '))
    if (how !== 'mouse') return

    let image = page.locator('[data-example-attachment] img').first()
    let media = image.locator('xpath=..')
    await image.scrollIntoViewIfNeeded()
    let covered = async () => {
      let read = await media.evaluate((element) => {
        let { x, y, width, height } = element.querySelector('svg')!.getBoundingClientRect()
        let top = document
          .elementsFromPoint(x + width / 2, y + height / 2)
          .find((one) => one !== element && element.contains(one))
        return top?.tagName.toLowerCase() === 'img' ? 'the image covers the icon' : 'the icon shows'
      })
      return read
    }
    let whole = await covered()
    await image.evaluate((element: HTMLImageElement) => (element.src = 'data:image/png;base64,AAAA'))
    await page
      .locator('[data-example-attachment] img[data-image-status="error"]')
      .first()
      .waitFor({ state: 'attached' })
    put(behavior, 'The image, then a broken one', side, `${whole}, then ${await covered()}`)
  } finally {
    await context.close()
  }
}

/** Draws pictures beside each other, plain or with a caption and a title each. */
async function draw(pictures: { title: string; source: Buffer }[], caption?: string) {
  let page = await browser.newPage()
  try {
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
        let [gap, head] = caption ? [24, 84] : [0, 0]
        let canvas = document.createElement('canvas')
        canvas.width = gap + loaded.reduce((sum, { image }) => sum + image.width + gap, 0)
        canvas.height = head + Math.max(...loaded.map(({ image }) => image.height)) + gap
        let context = canvas.getContext('2d')!
        if (caption) {
          context.fillStyle = '#d4d4d4'
          context.fillRect(0, 0, canvas.width, canvas.height)
          context.fillStyle = '#111111'
          context.font = '600 24px sans-serif'
          context.fillText(caption, gap, 32)
          context.font = '22px sans-serif'
        }
        let left = gap
        for (let { title, image } of loaded) {
          context.fillText(title, left, 68)
          context.drawImage(image, left, head)
          left += image.width + gap
        }
        return canvas.toDataURL(caption ? 'image/webp' : 'image/png', 0.85)
      },
      { caption, pictures: pictures.map(({ title, source }) => ({ title, source: source.toString('base64') })) },
    )
    return Buffer.from(data.split(',')[1]!, 'base64')
  } finally {
    await page.close()
  }
}
const stack = (pictures: Buffer[]) => draw(pictures.map((source) => ({ title: '', source })))

/** Counts the pixels of a build's picture that differ from shadcn's by more than a rounding step. */
async function comparePixels(name: string) {
  let page = await browser.newPage()
  try {
    for (let side of ['before', 'after'] as const) {
      let read = await page.evaluate(
        async (sources) => {
          let [left, right] = await Promise.all(
            sources.map(async (source) => {
              let image = new Image()
              image.src = `data:image/png;base64,${source}`
              await image.decode()
              let canvas = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height })
              let context = canvas.getContext('2d')!
              context.drawImage(image, 0, 0)
              return context.getImageData(0, 0, image.width, image.height)
            }),
          )
          if (left!.width !== right!.width || left!.height !== right!.height)
            return `another size, ${right!.width} × ${right!.height} against ${left!.width} × ${left!.height}`
          let count = 0
          for (let at = 0; at < left!.data.length; at += 4)
            if ([0, 1, 2].some((byte) => Math.abs(left!.data[at + byte]! - right!.data[at + byte]!) > 8)) count++
          return `${count} of ${left!.width * left!.height}`
        },
        [shots[name]!.shadcn!, shots[name]![side]!].map((picture) => picture.toString('base64')),
      )
      put(pixels, name, side, read)
    }
  } finally {
    await page.close()
  }
}

/** Draws each icon large, as each side has it. */
async function drawIcons(theme: Theme) {
  let page = await browser.newPage({ viewport: { width: 640, height: 400 }, deviceScaleFactor: 2 })
  try {
    let [paper, ink] = theme === 'light' ? ['#fff', '#737373'] : ['#0a0a0a', '#a1a1a1']
    let cell = (markup: string) =>
      `<td align="center" width="140"><svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${markup}</svg></td>`
    let rows = parts.map(
      (part) => `<tr><td>${part}</td>${sides.map((side) => cell(drawings[part]![side]!.markup)).join('')}</tr>`,
    )
    await page.setContent(
      `<body style="margin:0;background:${paper};color:${ink};font:14px sans-serif"><table cellpadding="8"><tr><th></th>${sides.map((side) => `<th>${titles[side]}</th>`).join('')}</tr>${rows.join('')}</table></body>`,
    )
    let sheet = await page.locator('table').screenshot()
    let picture = await draw([{ title: '', source: sheet }], `Message's icons at 72px, ${theme}`)
    writeFileSync(join(out, 'pairs', `icons-${theme}.webp`), picture)
  } finally {
    await page.close()
  }
}

const settings = viewports.flatMap((viewport) => themes.map((theme) => ({ viewport, theme })))
const jobs = [
  ...sides.flatMap((side) =>
    settings.map(
      ({ viewport, theme }) =>
        () =>
          readPanel(side, viewport, theme),
    ),
  ),
  ...sides.flatMap((side) =>
    settings.map(
      ({ viewport, theme }) =>
        () =>
          readExamples(side, viewport, theme),
    ),
  ),
  ...(['before', 'after'] as const).flatMap((side) =>
    (['mouse', 'touch', 'keyboard'] as const).map((how) => () => work(side, how)),
  ),
]
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) await job()
  }),
)

const names = Object.keys(shots).sort()
for (let name of names) {
  if (!name.startsWith('example')) await comparePixels(name)
  let style = name.startsWith('example') ? 'Rhea' : 'Nova'
  let picture = await draw(
    sides.map((side) => ({
      title: side === 'shadcn' ? `shadcn ${style}` : titles[side],
      source: shots[name]![side]!,
    })),
    `Message, ${name}, at twice its size`,
  )
  writeFileSync(join(out, 'pairs', `${name.replaceAll(' ', '-')}.webp`), picture)
}
for (let theme of themes) await drawIcons(theme)
await browser.close()

const sorted = <Value>(table: Record<string, Value>) =>
  Object.fromEntries(Object.entries(table).sort(([one], [other]) => (one < other ? -1 : 1)))
const symbols: Table = Object.fromEntries(
  parts.map((part) => {
    let row = drawings[part]!
    let show = (side: Side) => (row[side]!.shape === row.shadcn!.shape ? `Lucide's ${row.shadcn!.name}` : 'Own drawing')
    return [part, { shadcn: `Lucide's ${row.shadcn!.name}`, before: show('before'), after: show('after') }]
  }),
)
writeFileSync(
  join(out, 'message-icons.json'),
  `${JSON.stringify(
    {
      captured,
      reference: { nova: `${origins.shadcn}${novaPath}`, docs: `${origins.shadcn}${spec.shadcnPath}` },
      builds: { shadcn: [...builds], before: values['before-ref'], after: values['after-ref'] },
      symbols,
      drawings: Object.fromEntries(
        parts.map((part) => [part, Object.fromEntries(sides.map((side) => [side, drawings[part]![side]!.shape]))]),
      ),
      looks: Object.fromEntries(Object.entries(sorted(looks)).map(([at, table]) => [at, sorted(table)])),
      pixels: sorted(pixels),
      presses: sorted(presses),
      reducedMotion: sorted(reduced),
      semantics: sorted(semantics),
      behavior: sorted(behavior),
    },
    null,
    1,
  )}\n`,
)

const line = (...cells: string[]) => `| ${cells.join(' | ')} |`
function section(title: string, note: string, table: Table) {
  let header = ['Where', ...sides.map((side) => titles[side])]
  let rows = Object.entries(table).map(([name, row]) => line(name, ...sides.map((side) => row[side] ?? '-')))
  return [`## ${title}`, '', note, '', line(...header), line(...header.map(() => '---')), ...rows, '']
}
const differing: Table = {}
let compared = 0
for (let [at, table] of Object.entries(sorted(looks)))
  for (let [name, row] of Object.entries(sorted(table))) {
    compared++
    if (new Set(sides.map((side) => row[side])).size > 1) differing[`${name}, ${at}`] = row
  }
writeFileSync(
  join(out, 'summary.md'),
  [
    "# Message's icons beside shadcn's Nova, before and after #1605",
    '',
    `Captured ${captured}. Reference: ${origins.shadcn}${novaPath}, and ${origins.shadcn}${spec.shadcnPath} for the examples, build ${[...builds].join(', ')}. Before: ${values['before-ref']}. After: ${values['after-ref']}.`,
    '',
    ...section(
      'The symbols',
      "Whether each icon's shapes equal Lucide's. shadcn's example has no icon behind its image, so that row's reference is Lucide's `image` from lucide-react 0.474.0.",
      symbols,
    ),
    ...section(
      'Pixels that differ from Nova',
      'Each picture of the column, or of its buttons, in one font.',
      sorted(pixels),
    ),
    ...section(
      'Sizes, places, colors, borders and corners that differ',
      `Of ${compared} readings, the ones where the three don't agree. message-icons.json has them all.`,
      differing,
    ),
    ...section('Presses', 'The middle and one pixel inside each edge, then Enter and Space.', sorted(presses)),
    ...section('Reduced motion', 'The longest transition of a button or icon.', sorted(reduced)),
    ...section('What assistive technology gets', 'On the docs pages.', sorted(semantics)),
    ...section('Behavior', "On RemixCN's docs page. shadcn's buttons do nothing.", sorted(behavior)),
  ].join('\n'),
)
console.log(`Wrote ${out}`)
