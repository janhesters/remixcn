// Sets a preset installed with the packed remixcn executable beside Create's
// canvases (#266), for every style in light and dark. It packs packages/cli,
// builds the workspace registry, and installs one clean consumer app per
// style with `remixcn init --preset` and `remixcn add`, each preset with
// another icon library and fonts. Each app renders comparison.tsx from its
// installed components and files. Create's preview pages, served on demand
// from apps/docs, show the same preset on Canvas 01 and Canvas 02. Both are
// opened at 1440×900 in headless Chromium; each composition is captured
// beside its card on Create, the Dropdown Menu open, and measured: the
// preset's tokens, the title's font and the faces that loaded, each chart's
// first bar, Preferences' separators, the grid's gap and column, Select's
// chevron as it paints, and the open menu with the side it opens on. It writes one WebP per style and scheme,
// capture.json and summary.md into --out. No lane runs it.
//
// Usage: node --import remix/node-tsx docs/preset-install/capture.tsx [--out <dir>] [--scratch <dir>] [--only <style>]
//   --summarize rewrites summary.md from the capture.json in --out, without capturing again.
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'

import { chromium } from 'playwright'
import type { Browser, Locator, Page } from 'playwright'
import { createAssetServer } from 'remix/assets'
import type { Handle } from 'remix/component'
import { ImportMap } from 'remix/component/server'
import { render } from 'remix/middleware/render'
import { createRequestListener } from 'remix/node-fetch-server'
import { createRouter } from 'remix/router'

import { createDocsSite } from '../../apps/docs/app/router.tsx'
import { defaultPreset, encodePreset, iconLibraryOptions, styleOptions } from '../../packages/cli/src/preset.ts'
import type { PresetConfig } from '../../packages/cli/src/preset.ts'
import { createConsumerApp, packCli, runNode } from '../../test/packed-cli.ts'
import { serveRegistry } from '../../test/static-server.ts'

const root = fileURLToPath(new URL('../..', import.meta.url))
const installed = 'app/ui/public'
const schemes = ['light', 'dark'] as const
type Scheme = (typeof schemes)[number]
const tokens = ['--background', '--foreground', '--primary', '--muted', '--chart-1', '--chart-2', '--radius']

let { values: options } = parseArgs({
  options: {
    out: { type: 'string', default: join(root, 'docs/preset-install/evidence') },
    scratch: { type: 'string' },
    only: { type: 'string' },
    summarize: { type: 'boolean', default: false },
  },
})
let out = resolve(options.out!)
let scratch = options.scratch ? resolve(options.scratch) : mkdtempSync(join(tmpdir(), 'remixcn-preset-install-'))
mkdirSync(out, { recursive: true })
mkdirSync(scratch, { recursive: true })

/** The presets the packed CLI test installs: every style, each with another icon library and fonts. */
const libraries = iconLibraryOptions.map((option) => option.value)
const fonts: Array<[PresetConfig['font'], PresetConfig['fontHeading']]> = [
  ['inter', 'inherit'],
  ['figtree', 'lora'],
  ['geist', 'playfair-display'],
  ['outfit', 'inherit'],
  ['dm-sans', 'instrument-serif'],
  ['noto-sans', 'merriweather'],
  ['manrope', 'inherit'],
  ['jetbrains-mono', 'eb-garamond'],
]
const presets: PresetConfig[] = styleOptions
  .map(({ value: style }, index) => ({
    ...defaultPreset,
    style,
    iconLibrary: libraries[index % libraries.length]!,
    font: fonts[index]![0],
    fontHeading: fonts[index]![1],
  }))
  .filter((preset) => !options.only || preset.style === options.only)

async function listen(fetch: (request: Request) => Promise<Response>) {
  let server = createServer(createRequestListener(fetch))
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done))
  return {
    url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`,
    close: () => new Promise<void>((done) => server.close(() => done())),
  }
}

async function run(command: string[], cwd: string) {
  let result = await runNode(command, cwd)
  if (result.status !== 0) throw new Error(`${command.join(' ')}\n${result.stdout}${result.stderr}`)
  return result
}

/** Installs a preset's app with the packed executable and copies the composition into it. */
async function installApp(bin: string, registryUrl: string, preset: PresetConfig) {
  let app = join(scratch, 'apps', preset.style)
  createConsumerApp(app, registryUrl)
  await run([bin, 'init', '--preset', encodePreset(preset), '--cwd', app], app)
  await run(
    [
      bin,
      'add',
      'button',
      'button-group',
      'card',
      'chart',
      'dropdown-menu',
      'field',
      'item',
      'select',
      'switch',
      '--cwd',
      app,
    ],
    app,
  )
  copyFileSync(join(root, 'docs/preset-install/comparison.tsx'), join(app, 'app/public/preset-comparison.tsx'))
  return app
}

/** Serves an installed app's page: the theme, then preset.css, then the composition for the preset's style. */
async function serveApp(app: string, style: string) {
  let assets = createAssetServer({
    basePath: '/assets',
    rootDir: app,
    mounts: { app: 'app', npm: 'node_modules' },
    allowFiles: ['app/**/public/**'],
    allowPackages: ['remix'],
    files: { extensions: ['.woff2'] },
    watch: false,
  })
  let theme = await assets.getHref(`${installed}/lib/theme.css`)
  let preset = await assets.getHref(`${installed}/lib/preset.css`)
  let entry = await assets.getScriptEntry('app/public/entry.ts')
  let { PresetComparison } = await import(pathToFileURL(join(app, 'app/public/preset-comparison.tsx')).href)

  function ComparisonPage(_handle: Handle) {
    return () => (
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <title>Installed preset</title>
          <link rel="stylesheet" href={theme} />
          <link rel="stylesheet" href={preset} />
          <ImportMap value={entry.importMap} />
          <script type="module" src={entry.href}></script>
        </head>
        <body>
          <PresetComparison style={style} />
        </body>
      </html>
    )
  }

  let router = createRouter({ middleware: [render({ assets })] })
  router.get('/assets/*path', async ({ request }) => (await assets.fetch(request)) ?? new Response('', { status: 404 }))
  router.get('/', (context) => context.render(<ComparisonPage />))
  let server = await listen((request) => router.fetch(request))
  return {
    url: `${server.url}/`,
    close: async () => {
      await server.close()
      await assets.close()
    },
  }
}

interface Measures {
  tokens: Record<string, string>
  titleFont: string
  loadedFaces: string[]
  bars: Record<string, string>
  separators: number
  grid: { gap: string; column: number }
  chevron: string
  menu: { radius: string; padding: string; items: number; side: string; align: string }
}

/** Reads what the comparison checks from a page whose cards are found by `find`. */
async function measure(page: Page, cards: Record<'preferences' | 'contribution' | 'traffic', Locator>) {
  let preferences = await cards.preferences.elementHandle()
  let charts = { contribution: await cards.contribution.elementHandle(), traffic: await cards.traffic.elementHandle() }
  return page.evaluate(
    async ({ preferences, charts, tokens }) => {
      await document.fonts.ready
      let grid = preferences!.parentElement!
      while (
        grid &&
        !(
          getComputedStyle(grid).display === 'grid' &&
          getComputedStyle(grid).gridTemplateColumns.split(' ').length === 7
        )
      )
        grid = grid.parentElement!
      let shape = (card: Element) => {
        let first = card.querySelector('g[data-slot="chart-bar"] > :first-child')
        return first?.getAttribute('d') ?? first?.outerHTML.replace(/\sclass="[^"]*"/g, '') ?? 'none'
      }
      let chevron = preferences!.querySelector('[data-slot="select-icon"] svg')
      return {
        // Each token as the browser resolves it in this scheme, so the asset server's minified CSS reads the same.
        tokens: Object.fromEntries(
          tokens.map((name) => {
            let probe = document.createElement('div')
            let length = name === '--radius'
            if (length) probe.style.width = `var(${name})`
            else probe.style.backgroundColor = `var(${name})`
            document.body.append(probe)
            let value = length ? getComputedStyle(probe).width : getComputedStyle(probe).backgroundColor
            probe.remove()
            return [name, value]
          }),
        ),
        titleFont: getComputedStyle(preferences!.querySelector('[data-slot="card-title"]') ?? preferences!).fontFamily,
        loadedFaces: [...document.fonts]
          .filter((face) => face.status === 'loaded')
          .map((face) => `${face.family.replace(/^["']|["']$/g, '')} ${face.weight}`)
          .sort(),
        bars: Object.fromEntries(Object.entries(charts).map(([name, card]) => [name, shape(card!)])),
        separators: preferences!.querySelectorAll('[data-slot="field-separator"]').length,
        grid: {
          gap: getComputedStyle(grid).columnGap,
          column: Math.round(preferences!.getBoundingClientRect().width),
        },
        // What the chevron paints: each shown element with its attributes and its group's, without data and class attributes.
        chevron: chevron
          ? [...chevron.querySelectorAll('*')]
              .filter((element) => {
                if (element.children.length > 0) return false
                for (let node: Element | null = element; node && node !== chevron; node = node.parentElement)
                  if (getComputedStyle(node).display === 'none') return false
                return true
              })
              .map((element) => {
                let own = (node: Element) =>
                  Object.fromEntries(
                    [...node.attributes]
                      .filter((attribute) => attribute.name !== 'class' && !attribute.name.startsWith('data-'))
                      .map((attribute) => [attribute.name, attribute.value]),
                  )
                let group = element.parentElement === chevron ? {} : own(element.parentElement!)
                return JSON.stringify([element.localName, own(element), group])
              })
              .join('\n')
          : 'none',
      }
    },
    { preferences, charts, tokens },
  )
}

/** Opens the menu card's Dropdown Menu and captures the card with the open menu, and reads the menu. */
async function openMenu(page: Page, card: Locator) {
  let trigger = card.getByRole('button', { name: 'Conversation actions' })
  // The trigger sits at the same place in the window on both sides, so the menu has the same room around it.
  await trigger.evaluate((element) => element.scrollIntoView({ block: 'end', inline: 'center' }))
  await trigger.click()
  let menu = page.getByRole('menu')
  await menu.waitFor({ state: 'visible' })
  await page.waitForTimeout(400)
  let boxes = [await card.boundingBox(), await menu.boundingBox()]
  let x = Math.max(0, Math.min(...boxes.map((box) => box!.x)) - 8)
  let y = Math.max(0, Math.min(...boxes.map((box) => box!.y)) - 8)
  let right = Math.max(...boxes.map((box) => box!.x + box!.width)) + 8
  let bottom = Math.max(...boxes.map((box) => box!.y + box!.height)) + 8
  let shot = await page.screenshot({ clip: { x, y, width: right - x, height: bottom - y } })
  let at = (await trigger.boundingBox())!
  let read = await menu.evaluate(
    (element, at) => {
      let style = getComputedStyle(element)
      let box = element.getBoundingClientRect()
      let near = (a: number, b: number) => Math.abs(a - b) <= 1
      return {
        radius: style.borderTopLeftRadius,
        padding: style.padding,
        items: element.querySelectorAll('[role="menuitem"]').length,
        side: box.bottom <= at.y + 1 ? 'above' : box.top >= at.y + at.height - 1 ? 'below' : 'over',
        align: near(box.right, at.x + at.width) ? 'end' : near(box.left, at.x) ? 'start' : 'other',
      }
    },
    { x: at.x, y: at.y, width: at.width, height: at.height },
  )
  await page.keyboard.press('Escape')
  return { shot, read }
}

/** Lays each row's two screenshots, Create's and the installed app's, side by side under captions, as WebP. */
async function writeSheet(browser: Browser, file: string, caption: string, rows: Array<[string, Buffer, Buffer]>) {
  let page = await browser.newPage({ deviceScaleFactor: 1 })
  let data = await page.evaluate(
    async ({ caption, rows }) => {
      let load = async (src: string) => {
        let image = new Image()
        image.src = `data:image/png;base64,${src}`
        await image.decode()
        return image
      }
      let loaded = await Promise.all(rows.map(async ([label, a, b]) => [label, await load(a), await load(b)] as const))
      let gap = 16
      let head = 28
      let left = Math.max(...loaded.map(([, a]) => a.width))
      let right = Math.max(...loaded.map(([, , b]) => b.width))
      let canvas = document.createElement('canvas')
      canvas.width = left + gap + right
      canvas.height = 32 + loaded.reduce((sum, [, a, b]) => sum + head + Math.max(a.height, b.height) + gap, 0)
      let draw = canvas.getContext('2d')!
      draw.fillStyle = '#ffffff'
      draw.fillRect(0, 0, canvas.width, canvas.height)
      draw.fillStyle = '#111111'
      draw.font = '600 15px sans-serif'
      draw.fillText(caption, 4, 20)
      let y = 32
      for (let [label, a, b] of loaded) {
        draw.font = '13px sans-serif'
        draw.fillText(`${label}: Create`, 4, y + 18)
        draw.fillText(`${label}: installed`, left + gap + 4, y + 18)
        draw.drawImage(a, 0, y + head)
        draw.drawImage(b, left + gap, y + head)
        y += head + Math.max(a.height, b.height) + gap
      }
      return canvas.toDataURL('image/webp', 0.8)
    },
    { caption, rows: rows.map(([label, a, b]) => [label, a.toString('base64'), b.toString('base64')]) },
  )
  await page.close()
  writeFileSync(file, Buffer.from(data.split(',')[1]!, 'base64'))
}

async function settle(page: Page, ready: string) {
  await page.locator(ready).waitFor({ state: 'attached', timeout: 60_000 })
  await page.evaluate(async () => {
    await document.fonts.ready
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
  })
}

interface Result {
  style: string
  code: string
  iconLibrary: string
  font: string
  fontHeading: string
  scheme: Scheme
  create: { canvas01: Measures; canvas02: Measures }
  installed: Measures
}

/** Installs every preset, captures each beside Create and returns the measures. */
async function capture(): Promise<Result[]> {
  let { bin } = packCli(scratch)
  await run([join(root, 'scripts/build-registry.ts'), root, '--out', join(scratch, 'r')], scratch)
  let registry = await serveRegistry(join(scratch, 'r'), '/remixcn/r/')
  let site = await createDocsSite()
  let docs = await listen((request) => site.fetch(request))
  let browser = await chromium.launch()
  let results: Result[] = []

  try {
    for (let preset of presets) {
      let code = encodePreset(preset)
      let app = await installApp(bin, registry.url, preset)
      let served = await serveApp(app, preset.style)
      try {
        for (let scheme of schemes) {
          let context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme })
          let page = await context.newPage()
          let shots: Record<string, Record<'create' | 'installed', Buffer>> = {}
          let take = async (key: string, side: 'create' | 'installed', card: Locator) => {
            await card.scrollIntoViewIfNeeded()
            ;(shots[key] ??= {} as Record<'create' | 'installed', Buffer>)[side] = await card.screenshot()
          }
          let titled = (title: string) =>
            page.locator('[data-slot="card"]').filter({ has: page.getByRole('heading', { name: title, exact: true }) })

          await page.goto(`${docs.url}/create/preview/preview-02/?preset=${code}`)
          await settle(page, `html[data-ready][data-preset="${code}"]`)
          let c01 = { preferences: titled('Preferences'), contribution: titled('Contribution History') }
          await take('Preferences', 'create', c01.preferences)
          await take('Contribution History', 'create', c01.contribution)
          let canvas01 = await measure(page, { ...c01, traffic: c01.contribution })

          await page.goto(`${docs.url}/create/preview/preview/?preset=${code}`)
          await settle(page, `html[data-ready][data-preset="${code}"]`)
          let traffic = page.locator('[data-create-bar-chart]')
          let menuCard = page
            .locator('[data-slot="card"]')
            .filter({ has: page.getByRole('button', { name: 'Conversation actions' }), visible: true })
            .first()
          await take('Traffic channels', 'create', traffic)
          let createMenu = await openMenu(page, menuCard)
          ;(shots['Open Dropdown Menu'] ??= {} as Record<'create' | 'installed', Buffer>).create = createMenu.shot
          let canvas02 = await measure(page, { preferences: menuCard, contribution: traffic, traffic })

          await page.goto(served.url)
          await settle(page, 'html[data-hydrated]')
          let mine = {
            preferences: page.locator('[data-compare="preferences"]'),
            contribution: page.locator('[data-compare="contribution-history"]'),
            traffic: page.locator('[data-compare="traffic-channels"]'),
          }
          await take('Preferences', 'installed', mine.preferences)
          await take('Contribution History', 'installed', mine.contribution)
          await take('Traffic channels', 'installed', mine.traffic)
          let installedMenu = await openMenu(page, page.locator('[data-compare="menu"]'))
          shots['Open Dropdown Menu']!.installed = installedMenu.shot
          let installedMeasures = { ...(await measure(page, mine)), menu: installedMenu.read }

          results.push({
            style: preset.style,
            code,
            iconLibrary: preset.iconLibrary,
            font: preset.font,
            fontHeading: preset.fontHeading,
            scheme,
            create: {
              canvas01: { ...canvas01, menu: createMenu.read },
              canvas02: { ...canvas02, menu: createMenu.read },
            },
            installed: installedMeasures,
          })
          await writeSheet(
            browser,
            join(out, `${preset.style}-${scheme}.webp`),
            `${preset.style}, ${scheme}: preset ${code}, ${preset.iconLibrary} icons, ${preset.font} / ${preset.fontHeading}`,
            Object.entries(shots).map(([label, pair]) => [label, pair.create, pair.installed]),
          )
          await context.close()
          process.stdout.write(`${preset.style} ${scheme}\n`)
        }
      } finally {
        await served.close()
      }
    }
  } finally {
    await browser.close()
    await docs.close()
    await registry.close()
  }
  return results
}

let results: Result[]
if (options.summarize) {
  results = JSON.parse(readFileSync(join(out, 'capture.json'), 'utf8'))
} else {
  results = await capture()
  writeFileSync(join(out, 'capture.json'), `${JSON.stringify(results, null, 2)}\n`)
}

const same = (a: unknown, b: unknown) => (JSON.stringify(a) === JSON.stringify(b) ? 'same' : 'differs')
const rounded = (d: string) => (/[AQC]/.test(d) ? 'rounded' : 'square')
let lines = [
  '# A preset installed beside Create',
  '',
  "Written by `docs/preset-install/capture.tsx`. Each row compares one style and scheme: Create's preview pages against a clean app the packed `remixcn` installed the preset into. Each image sets the cards side by side.",
  '',
  '| Style | Scheme | Tokens | Title font | Faces loaded | Contribution bar | Traffic bar | Separators | Grid gap, card width | Select chevron | Open menu | Image |',
  '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
]
for (let row of results) {
  let c1 = row.create.canvas01
  let c2 = row.create.canvas02
  let mine = row.installed
  lines.push(
    `| ${row.style} | ${row.scheme} | ${same(c1.tokens, mine.tokens)} | ${same(c1.titleFont, mine.titleFont)} | ${same(c1.loadedFaces, mine.loadedFaces)} | Create ${rounded(c1.bars.contribution!)}, installed ${rounded(mine.bars.contribution!)} (${same(c1.bars.contribution, mine.bars.contribution)}) | Create ${rounded(c2.bars.traffic!)}, installed ${rounded(mine.bars.traffic!)} (${same(c2.bars.traffic, mine.bars.traffic)}) | Create ${c1.separators}, installed ${mine.separators} | Create ${c1.grid.gap}, ${c1.grid.column}px; installed ${mine.grid.gap}, ${mine.grid.column}px | ${same(c1.chevron, mine.chevron)} (installed draws ${row.iconLibrary}) | ${same(c2.menu, mine.menu)}: Create opens ${c2.menu.side}, aligned to the ${c2.menu.align}; installed ${mine.menu.side}, ${mine.menu.align} | [${row.style}-${row.scheme}](${row.style}-${row.scheme}.webp) |`,
  )
}
writeFileSync(join(out, 'summary.md'), `${lines.join('\n')}\n`)
process.stdout.write(`Wrote ${results.length} comparisons to ${out}\n`)
