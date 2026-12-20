// Create's preset fonts and icons (C-3684, C-3685, #381) on the static build,
// as GitHub Pages serves it: the style sample and Canvas 01 load a preset's
// heading and body faces from the site itself, an inherited heading takes the
// body's face, every icon library draws its pinned glyph, also in the
// components' own icons, such as Select's chevron, a reopened preset
// brings back its fonts and icons, the preview links every notice, and a docs
// page loads no font. test/site.ts holds the build and the helpers.
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import {
  defaultPreset,
  encodePreset,
  iconLibraryOptions,
  parsePresetCode,
  updatePreset,
} from '../packages/cli/src/preset.ts'
import type { PresetField, PresetFont, PresetIconLibrary } from '../packages/cli/src/preset.ts'
import { presetFontFace, presetFontFaces, presetFontStack, systemFontStacks } from '../packages/cli/src/preset-fonts.ts'
import { presetIconDrawing, presetIconLibraries } from '../packages/cli/src/preset-icons.ts'
import { presetStyleSheet, resolvePreset } from '../packages/cli/src/preset-theme.ts'
import { href } from '../apps/docs/app/site.ts'
import { createNoticesUrl } from '../apps/docs/app/create.tsx'
import { createHold } from './held-entry.ts'
import { button, open, useSiteBuild } from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

const sample = href('create/preview/sample/')
const canvas01 = href('create/preview/preview-02/')
const create = href('create/')

function code(changes: Partial<Record<PresetField, string>>) {
  let applied = updatePreset(defaultPreset, changes)
  assert.ok(applied.ok)
  return encodePreset(applied.config)
}

/** Polls until `read` gives `expected`; fails with the last value after five seconds. */
async function until<T>(read: () => Promise<T>, expected: T, what: string) {
  let last: T | undefined
  for (let started = Date.now(); Date.now() - started < 5_000;) {
    last = await read()
    if (last === expected) return
    await new Promise((resolve) => setTimeout(resolve, 50))
  }
  assert.equal(last, expected, what)
}

/**
 * Opens a preview page in a page of its own, so no earlier preset's file counts, and waits until its
 * preset applied and its fonts settled. Its `fonts` are the font files it asked for.
 */
async function openPreview(t: TestContext, path: string, preset: string) {
  let fonts: string[] = []
  let opened = await open(t, `${path}?preset=${preset}`, { fonts })
  await settled(opened.page.mainFrame(), preset)
  return { ...opened, fonts }
}

type Frame = ReturnType<Page['mainFrame']>

async function settled(frame: Frame, preset: string) {
  await frame.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
  await until(() => frame.locator('html').getAttribute('data-preset'), preset, 'the preset applies')
  await frame.evaluate(async () => {
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    await document.fonts.ready
  })
}

/** The families of the page's faces that finished loading. */
const loadedFaces = (frame: Frame) =>
  frame.evaluate(() =>
    [...document.fonts]
      .filter((face) => face.status === 'loaded')
      .map((face) => face.family.replace(/^["']|["']$/g, '')),
  )

/** The first family of an element's computed stack, without quotes. */
const firstFamily = (stack: string) =>
  stack
    .split(',')[0]!
    .trim()
    .replace(/^["']|["']$/g, '')

/** A font stack without its quotes and spaces, as engines serialize them differently. */
const plainStack = (stack: string) => stack.replace(/["'\s]/g, '')

/** The fonts the page renders text in, each counted once. */
const renderedFamilies = (frame: Frame) =>
  frame.evaluate(() => [
    ...new Set(
      [...document.body.querySelectorAll('*')]
        .filter(
          (element) =>
            element.childNodes.length > 0 &&
            [...element.childNodes].some((node) => node.nodeType === 3 && node.textContent!.trim()),
        )
        .map((element) => getComputedStyle(element).fontFamily),
    ),
  ])

const fileOf = (font: PresetFont) => presetFontFace(font).file.split('/').at(-1)!

/** Checks the faces a frame loaded and renders, and the font files its page asked for, `fonts`. */
async function assertLoadsFaces(frame: Frame, fonts: string[], body: PresetFont, heading: PresetFont, what: string) {
  let wanted = [presetFontFace(body).family, presetFontFace(heading).family].sort()
  assert.deepEqual(
    [...new Set(await loadedFaces(frame))].sort(),
    [...new Set(wanted)].sort(),
    `${what}: the faces that load`,
  )
  let files = fonts.map((url) => new URL(url))
  assert.ok(
    files.every((url) => url.origin === new URL(frame.url()).origin && url.pathname.startsWith(href())),
    `${what}: ${fonts}`,
  )
  assert.deepEqual(
    [...new Set(files.map((url) => url.pathname.split('/').at(-1)))].sort(),
    [...new Set([fileOf(body), fileOf(heading)])].sort(),
    `${what}: only the preset's own files, from the site: ${fonts}`,
  )
  let rendered = (await renderedFamilies(frame)).map(firstFamily)
  for (let family of wanted) assert.ok(rendered.includes(family), `${what}: text in ${family}`)
  let stack = await frame.evaluate(() => getComputedStyle(document.body).fontFamily)
  assert.equal(
    plainStack(stack),
    plainStack(presetFontStack(body)),
    `${what}: the body's face over its system fallbacks`,
  )
}

/** Each icon of the frame, by the glyphs it holds and the one it shows. */
const iconsShown = (frame: Frame) =>
  frame.locator('svg:has(> [data-preset-icon])').evaluateAll((icons) =>
    icons.map((icon) => {
      let groups = [...icon.querySelectorAll<SVGGElement>(':scope > [data-preset-icon]')]
      let shown = groups.filter((group) => getComputedStyle(group).display !== 'none')
      return {
        libraries: groups.map((group) => group.dataset.presetIcon),
        shown: shown.map((group) => `${group.dataset.presetIcon}:${group.dataset.presetIconGlyph}`),
      }
    }),
  )

const libraries = iconLibraryOptions.map(({ value }) => value)

async function assertIcons(frame: Frame, library: PresetIconLibrary, what: string) {
  let icons = await iconsShown(frame)
  assert.ok(icons.length > 0, `${what}: icons`)
  for (let icon of icons) {
    assert.deepEqual(icon.libraries, libraries, `${what}: every library's drawing`)
    assert.equal(icon.shown.length, 1, `${what}: one drawing shows`)
    assert.ok(icon.shown[0]!.startsWith(`${library}:`), `${what}: ${icon.shown[0]}`)
  }
}

describe('the preset fonts', () => {
  it('load the heading and body faces of the style sample from the site, over the system fallbacks', async (t) => {
    let preset = code({ font: 'figtree', fontHeading: 'playfair-display' })
    let { page, problems, fonts } = await openPreview(t, sample, preset)
    let frame = page.mainFrame()

    await assertLoadsFaces(frame, fonts, 'figtree', 'playfair-display', 'the style sample')
    let [heading, body] = await frame
      .locator('h1')
      .first()
      .evaluate((h1) => [getComputedStyle(h1).fontFamily, getComputedStyle(document.body).fontFamily])
    assert.equal(firstFamily(heading!), 'Playfair Display Variable')
    assert.ok(heading!.includes('ui-serif'), heading)
    assert.equal(firstFamily(body!), 'Figtree Variable')
    assert.deepEqual(problems, [])
  })

  it('load Canvas 01’s heading and body faces from the site', async (t) => {
    let preset = code({ font: 'outfit', fontHeading: 'lora' })
    let { page, problems, fonts } = await openPreview(t, canvas01, preset)

    await assertLoadsFaces(page.mainFrame(), fonts, 'outfit', 'lora', 'Canvas 01')
    assert.deepEqual(problems, [])
  })

  it('set an inherited heading in the body’s face, without the heading font’s file', async (t) => {
    let inherited = code({ font: 'jetbrains-mono', fontHeading: 'inherit' })
    let { page, problems, fonts } = await openPreview(t, canvas01, inherited)

    await assertLoadsFaces(page.mainFrame(), fonts, 'jetbrains-mono', 'jetbrains-mono', 'an inherited heading')
    let rendered = (await renderedFamilies(page.mainFrame())).map(firstFamily)
    assert.ok(!rendered.includes('Lora Variable'))
    let heading = await page
      .mainFrame()
      .evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--font-heading'))
    assert.equal(firstFamily(heading), 'JetBrains Mono Variable')
    assert.ok(heading.includes('monospace'), heading)
    assert.deepEqual(problems, [])
  })

  it('bring back a preset’s fonts when the editor opens its shared link', async (t) => {
    let preset = code({ font: 'manrope', fontHeading: 'eb-garamond' })
    let fonts: string[] = []
    let { page, problems } = await open(t, `${create}?preset=${preset}&item=preview-02`, { fonts })
    // Canvas 01 hydrates in the frame first, as site-canvas waits for it: in WebKit the editor's
    // welcome button didn't hold still within the action timeout while it did, on a busy CI runner.
    let frame = (await page.locator('iframe[data-create-frame]').elementHandle())!
    let document = (await frame.contentFrame())!
    await settled(document, preset)
    let welcome = page.getByRole('dialog', { name: 'Build your own RemixCN' })
    await welcome.waitFor()
    await welcome.getByRole('button', { name: 'Get Started' }).click()
    await welcome.waitFor({ state: 'hidden' })

    await assertLoadsFaces(document, fonts, 'manrope', 'eb-garamond', 'the reopened link')
    assert.deepEqual(problems, [])
  })

  it('leave a docs page in installed fonts, Inter first, without a font request', async (t) => {
    let fonts: string[] = []
    let { page, problems } = await open(t, button, { fonts })

    assert.deepEqual(fonts, [])
    assert.equal(await page.locator('link[href*="create-assets"]').count(), 0)
    assert.equal(await page.evaluate(() => [...document.fonts].length), 0, 'no face declared')
    let stack = await page.evaluate(() => getComputedStyle(document.body).fontFamily)
    assert.equal(firstFamily(stack), 'Inter', stack)
    assert.ok(!presetFontFaces.some(({ family }) => stack.includes(family)), stack)
    assert.ok(stack.includes(systemFontStacks.sans.split(',')[0]!), stack)
    assert.deepEqual(problems, [])
  })

  it('serve every font file and the notices the preview links', async (t) => {
    let { page, problems } = await open(t, `${sample}?preset=${code({})}`)
    let license = await page.locator('link[rel="license"]').getAttribute('href')
    assert.equal(new URL(license!, page.url()).pathname, createNoticesUrl)
    let notices = await page.evaluate(async (url) => (await fetch(url)).text(), license!)

    for (let face of presetFontFaces) {
      assert.ok(notices.includes(`${face.package}@${face.version}`), face.package)
      assert.ok(notices.includes(face.attribution), `${face.font}: its file's own copyright`)
    }
    for (let library of libraries) {
      let { package: name, version } = presetIconLibraries[library]
      assert.ok(notices.includes(`${name}@${version}`), name)
    }
    assert.ok(notices.includes('SIL OPEN FONT LICENSE Version 1.1'))
    assert.ok(notices.includes('Apache License'))

    let sheet = await page.locator('link[href*="create-assets"]').getAttribute('href')
    let css = await page.evaluate(async (url) => (await fetch(url)).text(), sheet!)
    let urls = [...css.matchAll(/url\("([^"]+)"\)/g)].map(([, url]) => new URL(url!, new URL(sheet!, page.url())))
    assert.equal(urls.length, presetFontFaces.length)
    for (let url of urls) {
      assert.ok(url.pathname.startsWith(href()), url.pathname)
      let bytes = await page.evaluate(async (file) => {
        let response = await fetch(file)
        return [response.status, new TextDecoder().decode((await response.arrayBuffer()).slice(0, 4))] as const
      }, url.href)
      assert.deepEqual(bytes, [200, 'wOF2'], url.pathname)
    }
    assert.deepEqual(problems, [])
  })
})

describe('the preset icons', () => {
  it('draw every icon of the style sample and Canvas 01 in each library’s pinned glyph', async (t) => {
    let { page, problems } = await open(t, sample)
    let frame = page.mainFrame()
    for (let path of [sample, canvas01]) {
      for (let library of libraries) {
        let preset = code({ iconLibrary: library })
        await page.goto(`${path}?preset=${preset}`)
        await frame.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
        await until(() => frame.locator('html').getAttribute('data-preset-icon-library'), library, `${library}`)
        await assertIcons(frame, library, `${path} in ${library}`)
      }
    }

    let create = page.getByRole('button', { name: 'Create project' }).locator('svg > [data-preset-icon]')
    await page.goto(`${sample}?preset=${code({ iconLibrary: 'phosphor' })}`)
    await until(() => frame.locator('html').getAttribute('data-preset-icon-library'), 'phosphor', 'Phosphor')
    let drawn = await create
      .filter({ visible: true })
      .evaluate((group) => [group.getAttribute('data-preset-icon-glyph'), group.firstElementChild?.getAttribute('d')])
    let plus = presetIconDrawing('plus', 'phosphor')
    assert.deepEqual(drawn, [plus.glyph, plus.nodes[0]![1].d])
    assert.deepEqual(problems, [])
  })

  it('draw the style sample’s settings glyph on its Options menu, which every keyboard stop of the row acts on', async (t) => {
    // Regression: a separate Project settings button drew the glyph and took a keyboard stop that did nothing; https://github.com/janhesters/remixcn/issues/598
    let { page, problems } = await open(t, `${sample}?preset=${code({})}`)
    await settled(page.mainFrame(), code({}))
    let sampleRoot = page.locator('[data-create-sample]')
    let settings = presetIconDrawing('settings', 'lucide').glyph
    let glyph = `svg:has(> [data-preset-icon="lucide"][data-preset-icon-glyph="${settings}"])`
    assert.equal(await sampleRoot.locator(glyph).count(), 1, 'the sample draws the settings glyph once')

    let trigger = sampleRoot.locator('button', { has: page.locator(glyph) })
    assert.equal(await trigger.getAttribute('aria-haspopup'), 'menu', 'the glyph sits on the menu trigger')
    assert.equal((await trigger.innerText()).trim(), 'Options')

    await page.locator('#create-sample-name').focus()
    let stops: string[] = []
    for (let step = 0; step < 3; step++) {
      await page.keyboard.press('Tab')
      stops.push(await page.evaluate(() => document.activeElement!.textContent!.trim()))
    }
    assert.deepEqual(stops, ['Create project', 'Preview', 'Options'], 'no stop without an action')

    await page.keyboard.press('Enter')
    let menu = page.getByRole('menu')
    await menu.waitFor()
    assert.ok(await menu.getByRole('menuitem', { name: /^Rename/ }).isVisible(), 'the glyph’s control opens the menu')
    assert.deepEqual(problems, [])
  })

  it('draw the components’ own icons, such as Calendar’s chevron, in the preset’s library, as an installed app does', async (t) => {
    let { page, problems } = await open(t, canvas01)
    let frame = page.mainFrame()
    for (let library of libraries) {
      await page.goto(`${canvas01}?preset=${code({ iconLibrary: library })}`)
      await frame.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
      await until(() => frame.locator('html').getAttribute('data-preset-icon-library'), library, library)
      let chevron = frame.locator('[data-slot="calendar-next"] svg[data-preset-component-icon="chevron-right"]').first()
      await chevron.waitFor({ state: 'attached' })
      let painted = await chevron.evaluate((svg) =>
        [...svg.children]
          .filter((child) => getComputedStyle(child).display !== 'none')
          .map((child) => [child.getAttribute('data-preset-icon'), child.getAttribute('data-preset-icon-glyph')]),
      )
      assert.deepEqual(painted, [[library, presetIconDrawing('chevron-right', library).glyph]], library)
    }
    assert.deepEqual(problems, [])
  })

  it('draw Lucide before a preset applies, also without scripting', async (t) => {
    let { page, problems } = await open(t, sample, { javaScript: false })
    await assertIcons(page.mainFrame(), 'lucide', 'without scripting')
    assert.deepEqual(problems, [])
  })

  it('switch with the editor’s Icon Library picker, and come back when the editor reopens its link', async (t) => {
    let { page, problems } = await open(t, create)
    let welcome = page.getByRole('dialog', { name: 'Build your own RemixCN' })
    await welcome.getByRole('button', { name: 'Get Started' }).click()
    await welcome.waitFor({ state: 'hidden' })
    let frame = page.locator('iframe[data-create-frame]').contentFrame()
    await frame.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })

    await page
      .locator('[data-create-picker]')
      .getByRole('button', { name: /^Icon Library / })
      .click()
    await page.getByRole('menu', { name: 'Icon Library' }).getByRole('menuitemradio', { name: 'Remix Icon' }).click()
    await page.keyboard.press('Escape')
    let preset = code({ iconLibrary: 'remixicon' })
    await until(async () => new URL(page.url()).searchParams.get('preset'), preset, 'the URL')
    await until(() => frame.locator('html').getAttribute('data-preset-icon-library'), 'remixicon', 'the frame')

    await page.reload()
    await frame.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    await until(() => frame.locator('html').getAttribute('data-preset'), preset, 'the reopened frame')
    let handle = (await page.locator('iframe[data-create-frame]').elementHandle())!
    await assertIcons((await handle.contentFrame())!, 'remixicon', 'the reopened link')
    assert.deepEqual(problems, [])
  })
})

describe('the preset stylesheet', () => {
  const canvas02 = href('create/preview/preview/')
  const presetSheets = (frame: Frame) =>
    frame.locator('style[data-create-preset]').evaluateAll((sheets) =>
      sheets.map((sheet) => ({
        code: sheet.getAttribute('data-create-preset'),
        text: sheet.textContent,
        inHead: sheet.parentElement === document.head,
      })),
    )
  const sheetOf = (preset: string) => {
    let parsed = parsePresetCode(preset)
    assert.ok(parsed.ok)
    return presetStyleSheet(resolvePreset(parsed.config))
  }

  it('renders one sheet in the head that follows each preset the editor sends, and every card shows the same one', async (t) => {
    let first = code({ style: 'lyra', theme: 'blue' })
    let { page, problems } = await open(t, `${create}?preset=${first}&item=preview`)
    let welcome = page.getByRole('dialog', { name: 'Build your own RemixCN' })
    await welcome.getByRole('button', { name: 'Get Started' }).click()
    await welcome.waitFor({ state: 'hidden' })
    let handle = (await page.locator('iframe[data-create-frame]').elementHandle())!
    let frame = (await handle.contentFrame())!
    await settled(frame, first)
    assert.deepEqual(await presetSheets(frame), [{ code: first, text: sheetOf(first), inHead: true }])

    let last = code({ style: 'mira', theme: 'green', iconLibrary: 'tabler' })
    await page.evaluate(
      ([codes]) => {
        let target = document.querySelector<HTMLIFrameElement>('iframe[data-create-frame]')!.contentWindow!
        for (let preset of codes) {
          target.postMessage({ source: 'remixcn-create', type: 'preset', code: preset }, window.location.origin)
        }
      },
      [[code({ style: 'sera' }), last]],
    )
    await settled(frame, last)
    assert.deepEqual(await presetSheets(frame), [{ code: last, text: sheetOf(last), inHead: true }])
    assert.equal(await frame.locator('html').getAttribute('data-preset-style'), 'mira')
    assert.equal(await frame.locator('html').getAttribute('data-preset-icon-library'), 'tabler')
    assert.match((await frame.locator('[data-create-style-title]').textContent()) ?? '', /^Mira - /)
    assert.deepEqual(problems, [])
  })

  it('starts a card whose script runs after the preset applied on that preset', async (t) => {
    let preset = code({ style: 'sera', iconLibrary: 'phosphor' })
    let hold = createHold(t)
    let { page, problems } = await open(t, `${canvas02}?preset=${preset}`, {
      hold,
      holdPattern: '**/create-alternate-overview.*',
    })
    let title = page.locator('[data-create-style-title]')
    await until(() => page.locator('html').getAttribute('data-preset'), preset, 'the preset applies first')
    assert.match((await title.textContent()) ?? '', /^Nova - /, 'the held card still shows the server’s preset')
    hold.release()
    await until(async () => ((await title.textContent()) ?? '').startsWith('Sera - '), true, 'the card starts on Sera')
    assert.deepEqual(await presetSheets(page.mainFrame()), [{ code: preset, text: sheetOf(preset), inHead: true }])
    assert.deepEqual(problems, [])
  })

  it('renders no sheet without scripting, where the site’s own tokens show', async (t) => {
    let { page } = await open(t, `${canvas02}?preset=${code({ style: 'mira' })}`, { javaScript: false })
    assert.deepEqual(await presetSheets(page.mainFrame()), [])
    assert.equal(await page.locator('html').getAttribute('data-preset'), null)
  })
})
