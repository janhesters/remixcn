// Pictures every main demo of the display, layout and content family beside
// shadcn's live one (#1479), in headless Chromium at 1280×800 with a mouse and
// 390×844 with touch, in light and dark, and the demos whose edges only stay
// in RemixCN's in forced colors. It reaches ui.shadcn.com, so no check lane
// runs it.
//
// Usage: node docs/component-parity/batches/1479/pictures.ts --remixcn <origin> --out <dir> [--jobs 6]
// It writes demos-<part>-<size>-<theme>.webp and forced-colors-<theme>.webp, with shadcn's on the left.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'

import { createFileCache, createLimit, openDemo, settle, showTheme, viewportSizes } from '../../style-capture.ts'
import { themeNames, viewportNames } from '../../style-records.ts'
import type { ViewportName } from '../../style-records.ts'
import { styleSpecs } from '../../style-specs.ts'
import type { Side } from '../../style-specs.ts'

const { values } = parseArgs({
  options: {
    remixcn: { type: 'string' },
    out: { type: 'string' },
    jobs: { type: 'string', default: '6' },
  },
})
if (!values.remixcn || !values.out) throw new Error('Name --remixcn and --out')
const out = resolve(values.out)
mkdirSync(out, { recursive: true })

const sides = ['shadcn', 'remixcn'] as const
const origins: Record<Side, string> = { shadcn: 'https://ui.shadcn.com', remixcn: values.remixcn }
const sheets = [
  'alert aspect-ratio attachment avatar badge bubble',
  'card carousel chart code-block',
  'data-table direction empty item kbd marker',
  'message message-scroller progress resizable separator',
  'skeleton table trace typography',
].map((names) => names.split(' '))
const forced = 'avatar card progress resizable separator skeleton'.split(' ')

const browser = await chromium.launch()
const cache = createFileCache()
const limit = createLimit(Number(values.jobs))
const shots = new Map<string, Buffer>()
const failures: string[] = []

async function picture(name: string, side: Side, viewport: ViewportName) {
  let spec = styleSpecs.find((one) => one.name === name)!
  let { width, height } = viewportSizes[viewport]
  let touch = viewport === 'mobile'
  for (let theme of themeNames) {
    let context = await browser.newContext({
      viewport: { width, height },
      hasTouch: touch,
      isMobile: touch,
      colorScheme: theme,
    })
    try {
      if (side === 'shadcn') await context.route((url) => url.host === new URL(origins.shadcn).host, cache)
      let path = side === 'shadcn' ? spec.shadcnPath : spec.remixcnPath
      let { page } = await openDemo(context, side, new URL(path, origins[side]).href, spec)
      await showTheme(page, theme)
      await settle(page)
      // A chart draws itself for up to 1.5 seconds after its page has settled.
      if (name === 'chart') await page.waitForTimeout(2500)
      let demo = page.locator('[data-parity-demo]')
      // A demo taller than the window would show the page's sticky header over it.
      await page.evaluate(() => {
        for (let header of document.querySelectorAll('header'))
          if (!header.closest('[data-parity-demo]')) header.style.visibility = 'hidden'
      })
      shots.set([name, side, viewport, theme].join(' '), await demo.screenshot())
      if (viewport === 'mobile' || !forced.includes(name)) continue
      await page.emulateMedia({ colorScheme: theme, forcedColors: 'active' })
      await page.waitForTimeout(300)
      shots.set([name, side, 'forced', theme].join(' '), await demo.screenshot())
    } catch (error) {
      failures.push(`${name}, ${side}, ${viewport}, ${theme}: ${String(error).split('\n')[0]}`)
    } finally {
      await context.close()
    }
  }
}

/** One sheet: a row per component, shadcn's demo on the left. */
async function writeSheet(file: string, caption: string, names: string[], place: (name: string, side: Side) => string) {
  let rows = names.map((name) => ({
    name,
    pictures: sides.map((side) => shots.get(place(name, side))?.toString('base64') ?? ''),
  }))
  if (rows.some(({ pictures }) => pictures.includes(''))) return failures.push(`${file}: a picture is missing`)
  let page = await browser.newPage({ deviceScaleFactor: 1 })
  let data = await page.evaluate(
    async ({ caption, rows }) => {
      let load = async (source: string) => {
        let image = new Image()
        image.src = `data:image/png;base64,${source}`
        await image.decode()
        return image
      }
      let loaded = await Promise.all(
        rows.map(async ({ name, pictures }) => ({ name, images: await Promise.all(pictures.map(load)) })),
      )
      let column = Math.max(...loaded.flatMap(({ images }) => images.map(({ width }) => width)))
      let heights = loaded.map(({ images }) => 34 + Math.max(...images.map(({ height }) => height)))
      let canvas = document.createElement('canvas')
      canvas.width = column * 2 + 16
      canvas.height = 34 + heights.reduce((sum, height) => sum + height, 0)
      let context = canvas.getContext('2d')!
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.fillStyle = '#111111'
      context.font = '600 15px sans-serif'
      context.fillText(caption, 4, 20)
      context.font = '13px sans-serif'
      let top = 34
      for (let [index, { name, images }] of loaded.entries()) {
        context.fillText(`${name}, shadcn`, 4, top + 15)
        context.fillText(`${name}, RemixCN`, column + 20, top + 15)
        images.forEach((image, side) => context.drawImage(image, side * (column + 16), top + 22))
        top += heights[index]!
      }
      return canvas.toDataURL('image/webp', 0.82)
    },
    { caption, rows },
  )
  writeFileSync(join(out, file), Buffer.from(data.split(',')[1]!, 'base64'))
  await page.close()
}

await Promise.all(
  sheets
    .flat()
    .flatMap((name) =>
      viewportNames.flatMap((viewport) => sides.map((side) => limit(() => picture(name, side, viewport)))),
    ),
)
for (let theme of themeNames) {
  for (let viewport of viewportNames)
    for (let [index, names] of sheets.entries())
      await writeSheet(
        `demos-${index + 1}-${viewport}-${theme}.webp`,
        `Main demos · ${viewportSizes[viewport].width}px · ${theme}`,
        names,
        (name, side) => [name, side, viewport, theme].join(' '),
      )
  await writeSheet(
    `forced-colors-${theme}.webp`,
    `Main demos · 1280px · forced colors, ${theme}`,
    forced,
    (name, side) => [name, side, 'forced', theme].join(' '),
  )
}
await browser.close()
console.log(`${shots.size} pictures, ${failures.length} failures`)
for (let failure of failures) console.log(`  ${failure}`)
if (failures.length) process.exitCode = 1
