// The Create editor's alternate canvas, Canvas 02 (#265), on the static build,
// as GitHub Pages serves it: the item search's way in and a shared link, the
// preset kept across a canvas switch and Back, the cards that read the style
// and fonts, UI Elements once at each width, representative cards by keys and
// pointer with nothing leaving the frame, focus given back by a dialog, the
// preset's heading and body faces and each icon library's drawings (C-3684,
// C-3685), a phone's width by touch, and axe-core in both themes. test/site.ts holds
// the build and the helpers.
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { defaultPreset, encodePreset, iconLibraryOptions, updatePreset } from '../packages/cli/src/preset.ts'
import type { PresetConfig, PresetField, PresetFont, PresetIconLibrary } from '../packages/cli/src/preset.ts'
import { presetFontFace } from '../packages/cli/src/preset-fonts.ts'
import { presetIconDrawing, presetIconGridRoles } from '../packages/cli/src/preset-icons.ts'
import { href } from '../apps/docs/app/site.ts'
import { findAccessibilityViolations } from './accessibility.ts'
import { isFocused, open } from './site.ts'
import type { Page } from './site.ts'
import { useSiteBuild } from './site.ts'

useSiteBuild()

const create = href('create/')
const canvas = href('create/preview/preview/')

function preset(changes: Partial<Record<PresetField, string>>): PresetConfig {
  let applied = updatePreset(defaultPreset, changes)
  assert.ok(applied.ok)
  return applied.config
}

const blue = preset({ theme: 'blue', chartColor: 'blue', radius: 'large' })

/** Polls until `read` gives `expected`; fails with the last value after five seconds. */
async function until<T>(read: () => Promise<T>, expected: T, what: string): Promise<T> {
  let last: T | undefined
  for (let started = Date.now(); Date.now() - started < 5_000;) {
    last = await read()
    if (last === expected) return last
    await new Promise((resolve) => setTimeout(resolve, 50))
  }
  assert.equal(last, expected, what)
  return last as T
}

const frame = (page: Page) => page.locator('iframe[data-create-frame]').contentFrame()
const urlPreset = (page: Page) => new URL(page.url()).searchParams.get('preset')
const urlItem = (page: Page) => new URL(page.url()).searchParams.get('item') ?? 'sample'
const framePreset = (page: Page) => frame(page).locator('html').getAttribute('data-preset')
const frameCanvas = (page: Page) => page.locator('iframe[data-create-frame]').getAttribute('data-create-frame')

async function frameReady(page: Page) {
  await frame(page).locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
  await frame(page).locator('[data-create-canvas]').waitFor({ state: 'attached' })
}

async function openEditor(t: TestContext, path: string, options: Parameters<typeof open>[2] = {}) {
  let opened = await open(t, path, options)
  // The frame's canvas hydrates first, as test/site-presets.test.e2e.ts waits for it: in WebKit the welcome
  // button didn't hold still within the action timeout while it did, in the full shard.
  await frameReady(opened.page)
  let welcome = opened.page.getByRole('dialog', { name: 'Build your own RemixCN' })
  await welcome.waitFor()
  await welcome.getByRole('button', { name: 'Get Started' }).click()
  await welcome.waitFor({ state: 'hidden' })
  await frameReady(opened.page)
  return opened
}

async function openCanvas(page: Page, title: string) {
  await page.locator('body').press('Control+p')
  let search = page.getByRole('dialog', { name: 'Open a canvas' })
  await search.waitFor()
  await page.keyboard.type(title.toLowerCase())
  await search.getByRole('option', { name: title, exact: true }).click()
  await search.waitFor({ state: 'hidden' })
}

/** The names of the canvas's cards a reader sees, once each. */
async function visibleCards(page: Page | ReturnType<typeof frame>) {
  let cells = page.locator('[data-create-card]')
  let names: string[] = []
  for (let index = 0; index < (await cells.count()); index++) {
    let cell = cells.nth(index)
    if (await cell.isVisible()) names.push((await cell.getAttribute('data-create-card'))!)
  }
  return names
}

/** The document in the editor's frame, as it is now: a switch loads another one. */
async function frameDocument(page: Page) {
  let element = await page.locator('iframe[data-create-frame]').elementHandle()
  return (await element!.contentFrame())!
}

type Frame = Awaited<ReturnType<typeof frameDocument>>

/** Waits until the frame shows the preset, its Typography Specimen is in view, and its fonts settled. */
async function fontsSettled(shown: Frame, code: string) {
  await shown.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
  await until(() => shown.locator('html').getAttribute('data-preset'), code, 'the preset applies')
  await shown.locator('[data-create-typography-specimen]').scrollIntoViewIfNeeded()
  await shown.evaluate(async () => {
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    await document.fonts.ready
  })
}

const unquoted = (family: string) => family.trim().replace(/^["']|["']$/g, '')

/**
 * What the Typography Specimen renders and what the frame loaded: the first family of its heading's
 * and its body's stacks, and the families of the faces that finished loading.
 */
async function faces(shown: Frame) {
  let specimen = shown.locator('[data-create-typography-specimen] p')
  let stacks = await Promise.all(
    [specimen.nth(1), specimen.nth(2)].map((line) => line.evaluate((node) => getComputedStyle(node).fontFamily)),
  )
  let loaded = await shown.evaluate(() =>
    [...document.fonts].filter((face) => face.status === 'loaded').map((face) => face.family),
  )
  return {
    heading: unquoted(stacks[0]!.split(',')[0]!),
    body: unquoted(stacks[1]!.split(',')[0]!),
    loaded: [...new Set(loaded.map(unquoted))].sort(),
  }
}

function expectedFaces(body: PresetFont, heading: PresetFont) {
  let families = { heading: presetFontFace(heading).family, body: presetFontFace(body).family }
  return { ...families, loaded: [...new Set([families.heading, families.body])].sort() }
}

/** The names of the font files asked for, each once. */
const fontFiles = (urls: readonly string[]) =>
  [...new Set(urls.map((url) => new URL(url).pathname.split('/').at(-1)))].sort()
const fileOf = (font: PresetFont) => presetFontFace(font).file.split('/').at(-1)!

/** The library and glyph each icon of the Icon Preview Grid shows, in its order. */
const gridIcons = (shown: Frame | Page) =>
  shown.locator('[data-create-icon-grid] li svg').evaluateAll((icons) =>
    icons.map((icon) =>
      [...icon.querySelectorAll<SVGGElement>(':scope > [data-preset-icon]')]
        .filter((group) => getComputedStyle(group).display !== 'none')
        .map((group) => `${group.dataset.presetIcon}:${group.dataset.presetIconGlyph}`)
        .join(' '),
    ),
  )

const gridGlyphs = (library: PresetIconLibrary) =>
  presetIconGridRoles.map((role) => `${library}:${presetIconDrawing(role, library).glyph}`)

describe('Canvas 02 of the Create editor', () => {
  it('opens from the item search, shows its 31 cards, and keeps the preset across canvases, a shared link and Back', async (t) => {
    let { page, problems } = await openEditor(t, `${create}?preset=${encodePreset(blue)}`)
    let code = encodePreset(blue)

    await openCanvas(page, 'Canvas 02')
    await until(async () => urlItem(page), 'preview', 'the URL names the canvas')
    await until(() => frameCanvas(page), 'preview', 'the frame shows it')
    await frameReady(page)
    assert.equal(urlPreset(page), code, 'the switch keeps the preset in the URL')
    await until(() => framePreset(page), code, 'the canvas shows the preset')

    let shown = await visibleCards(frame(page))
    assert.equal(shown.length, 31)
    assert.equal(new Set(shown).size, 31, 'each card shows once')

    await page.goBack()
    await until(async () => urlItem(page), 'sample', 'Back returns to the style sample')
    await frameReady(page)
    await until(() => framePreset(page), code, 'the sample keeps the preset')

    let link = `${create}?preset=${code}&item=preview`
    await page.goto(link)
    await frameReady(page)
    await until(() => frameCanvas(page), 'preview', 'a shared link opens the canvas')
    await until(() => framePreset(page), code, 'and its preset')
    assert.deepEqual(problems, [])
  })

  it('names the committed style and fonts, and squares chart bars under Lyra, in light and dark', async (t) => {
    let fonts = encodePreset(preset({ font: 'jetbrains-mono', fontHeading: 'playfair-display' }))
    for (let colorScheme of ['light', 'dark'] as const) {
      let { page } = await openEditor(t, `${create}?preset=${fonts}&item=preview`, { colorScheme })
      let title = frame(page).locator('[data-create-style-title]')
      await until(() => title.textContent(), 'Nova - Playfair Display', `${colorScheme}: the style and heading font`)
      await until(
        () => frame(page).locator('[data-create-font-labels]').textContent(),
        'Playfair Display - JetBrains Mono',
        `${colorScheme}: the specimen names both fonts`,
      )
      let heading = await frame(page)
        .locator('[data-create-typography-specimen] p')
        .nth(1)
        .evaluate((node) => getComputedStyle(node).fontFamily)
      assert.match(heading, /Playfair Display/, `${colorScheme}: the specimen's heading takes the heading font`)
      assert.equal(await frame(page).locator('[data-create-bar-chart][data-square-bars]').count(), 0)

      await page
        .locator('[data-create-picker]')
        .getByRole('button', { name: /^Style / })
        .click()
      await page.getByRole('menu', { name: 'Style' }).getByRole('menuitemradio', { name: /^Lyra/ }).click()
      await page.keyboard.press('Escape')
      await until(() => title.textContent(), 'Lyra - Playfair Display', `${colorScheme}: the committed style`)
      await frame(page).locator('[data-create-bar-chart][data-square-bars]').waitFor()
    }
  })

  it('loads the committed heading and body faces from the site, an inherited heading too, after a switch and a reopened link', async (t) => {
    let distinct = encodePreset(preset({ font: 'figtree', fontHeading: 'playfair-display' }))
    let fonts: string[] = []
    let { page, problems } = await open(t, `${canvas}?preset=${distinct}`, { fonts })
    await fontsSettled(page.mainFrame(), distinct)
    assert.deepEqual(await faces(page.mainFrame()), expectedFaces('figtree', 'playfair-display'), 'a distinct heading')
    assert.deepEqual(fontFiles(fonts), [fileOf('figtree'), fileOf('playfair-display')].sort(), 'only its own files')
    assert.ok(
      fonts.every((url) => new URL(url).origin === new URL(page.url()).origin),
      `the files come from the site: ${fonts}`,
    )

    let inherited = encodePreset(preset({ font: 'jetbrains-mono', fontHeading: 'inherit' }))
    fonts.length = 0
    await page.goto(`${canvas}?preset=${inherited}`)
    await fontsSettled(page.mainFrame(), inherited)
    assert.deepEqual(
      await faces(page.mainFrame()),
      expectedFaces('jetbrains-mono', 'jetbrains-mono'),
      'an inherited heading',
    )
    assert.deepEqual(fontFiles(fonts), [fileOf('jetbrains-mono')], 'no heading file of its own')
    assert.equal(await page.locator('[data-create-font-labels]').textContent(), 'Inherit - JetBrains Mono')

    let editor = await openEditor(t, `${create}?preset=${distinct}&item=preview-02`)
    await openCanvas(editor.page, 'Canvas 02')
    await until(() => frameCanvas(editor.page), 'preview', 'the switch')
    let switched = await frameDocument(editor.page)
    await fontsSettled(switched, distinct)
    assert.deepEqual(await faces(switched), expectedFaces('figtree', 'playfair-display'), 'after a switch')

    await editor.page.goto(`${create}?preset=${distinct}&item=preview`)
    await frameReady(editor.page)
    let reopened = await frameDocument(editor.page)
    await fontsSettled(reopened, distinct)
    assert.deepEqual(await faces(reopened), expectedFaces('figtree', 'playfair-display'), 'a reopened link')
    assert.deepEqual(problems, [])
    assert.deepEqual(editor.problems, [])
  })

  it('draws the Icon Preview Grid in each icon library, the same after a switch and a reopened link', async (t) => {
    let { page, problems } = await open(t, canvas)
    assert.deepEqual(await gridIcons(page), gridGlyphs('lucide'), 'Lucide before a preset applies')
    for (let { value: library } of iconLibraryOptions) {
      let code = encodePreset(preset({ iconLibrary: library }))
      await page.goto(`${canvas}?preset=${code}`)
      await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
      await until(() => page.locator('html').getAttribute('data-preset-icon-library'), library, library)
      assert.deepEqual(await gridIcons(page), gridGlyphs(library), `the grid in ${library}`)
    }

    let phosphor = encodePreset(preset({ iconLibrary: 'phosphor' }))
    let editor = await openEditor(t, `${create}?preset=${phosphor}&item=preview-02`)
    await openCanvas(editor.page, 'Canvas 02')
    await until(() => frameCanvas(editor.page), 'preview', 'the switch')
    await frameReady(editor.page)
    await until(() => framePreset(editor.page), phosphor, 'the switched canvas takes the preset')
    assert.deepEqual(await gridIcons(await frameDocument(editor.page)), gridGlyphs('phosphor'), 'after a switch')

    await editor.page.reload()
    await frameReady(editor.page)
    await until(() => framePreset(editor.page), phosphor, 'the reopened link')
    assert.deepEqual(await gridIcons(await frameDocument(editor.page)), gridGlyphs('phosphor'), 'a reopened link')
    assert.deepEqual(problems, [])
    assert.deepEqual(editor.problems, [])
  })

  it('shows UI Elements once: in the first column on a narrow frame, in the second on a wide one', async (t) => {
    for (let [width, column] of [
      [375, '1'],
      [1280, '2'],
    ] as const) {
      let { page } = await open(t, `${canvas}?preset=${encodePreset(blue)}`, { width })
      let shown = page.locator('[data-create-card="ui-elements"]').filter({ visible: true })
      assert.equal(await shown.count(), 1, `${width}px`)
      assert.equal(await shown.locator('xpath=..').getAttribute('data-create-column'), column, `${width}px`)
    }
  })

  it('runs its tabs, dialog, selects, toggles and forms in the frame, sends nothing, and gives focus back', async (t) => {
    let { page, problems } = await open(t, `${canvas}?preset=${encodePreset(blue)}`)
    let requests: string[] = []
    page.on('request', (request) => {
      if (request.method() !== 'GET') requests.push(`${request.method()} ${request.url()}`)
    })
    let start = page.url()

    let share = page.getByRole('button', { name: 'Share Feedback' })
    await share.click()
    let dialog = page.getByRole('dialog', { name: 'Share Feedback' })
    await dialog.waitFor()
    await dialog.getByLabel('Name').fill('Ada')
    await dialog.getByRole('combobox', { name: 'Category' }).click()
    await page.getByRole('option', { name: 'Bug Report' }).click()
    await dialog.getByRole('button', { name: 'Submit' }).click()
    await dialog.waitFor({ state: 'hidden' })
    await until(() => isFocused(share), true, 'the dialog gives focus back to its trigger')
    await page.getByText('Feedback in Bug Report stays in this preview. Nothing was sent.').waitFor()

    let codespaces = page.locator('[data-create-card="codespaces-card"]')
    await codespaces.getByRole('tab', { name: 'Codespaces' }).focus()
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Enter')
    let ssh = codespaces.getByRole('tab', { name: 'SSH' })
    await ssh.click()
    assert.equal(
      await codespaces.getByRole('textbox', { name: 'SSH URL' }).inputValue(),
      'git@git.example.com:acme/ui.git',
    )
    await codespaces.getByRole('tab', { name: 'Codespaces' }).click()
    let createButton = codespaces.getByRole('button', { name: /Codespace/ }).filter({ hasText: 'Codespace' })
    await createButton.click()
    await until(() => createButton.isDisabled(), true, 'Create Codespace waits')
    await until(() => createButton.isDisabled(), false, 'and comes back after two seconds')

    let invoice = page.locator('[data-create-card="invoice"]')
    await invoice.getByRole('button', { name: 'Pay Now' }).click()
    await invoice.getByText('This preview charges nothing.', { exact: false }).waitFor()

    // Left to right, so the canvas only scrolls on. WebKit's runner hides a popup whose trigger an earlier
    // sideways scroll left out of view (docs/agent-notes.md), so the trigger comes into view first.
    let shipping = page.locator('[data-create-card="shipping-address"]')
    await shipping.getByLabel('City').fill('Springfield')
    let state = shipping.getByRole('combobox', { name: 'State' })
    await state.scrollIntoViewIfNeeded()
    await state.click()
    await page.getByRole('option', { name: 'Texas' }).click()
    await shipping.getByRole('button', { name: 'Save Address' }).click()
    await shipping.getByText('An app would save the address in Springfield, Texas.', { exact: false }).waitFor()
    await shipping.getByRole('button', { name: 'Cancel' }).click()
    await shipping.getByText('The address is back to where it started.').waitFor()
    assert.equal(await shipping.getByLabel('City').inputValue(), '', 'Cancel resets the form')

    let appointment = page.locator('[data-create-card="book-appointment"]')
    await appointment.getByRole('button', { name: '1:30 PM' }).click()
    await appointment.getByRole('button', { name: 'Book Appointment' }).click()
    await appointment.getByText('An app would book March 18, 2026 at 1:30 PM.', { exact: false }).waitFor()

    let feedback = page.locator('[data-create-card="feedback-form"]')
    await feedback.getByLabel('Topic').selectOption('billing')
    await feedback.getByRole('button', { name: 'Submit' }).click()
    await feedback.getByText('An app would send your feedback about Billing.', { exact: false }).waitFor()

    let waveform = page.locator('[data-create-card="live-waveform"]')
    await waveform.getByRole('button', { name: 'Start Listening' }).click()
    await waveform.locator('[data-waveform-state="listening"]').waitFor()

    assert.equal(page.url(), start, 'the frame stays on its page')
    assert.deepEqual(requests, [], 'nothing is sent')
    assert.deepEqual(problems, [])
  })

  it('lists the files within 10MB as chosen and names the ones it skipped, from their sizes alone, sending nothing, and takes the same file twice in a row', async (t) => {
    let { page, problems } = await open(t, `${canvas}?preset=${encodePreset(blue)}`)
    let sent: string[] = []
    page.on('request', (request) => sent.push(`${request.method()} ${request.url()} ${request.postData() ?? ''}`))
    let upload = page.locator('[data-create-card="file-upload"]')
    let status = upload.getByRole('status')
    let input = upload.locator('input[type="file"]')
    // Each change the input fires, with the files it held then, before the card's own handler empties it.
    await input.evaluate((node: HTMLInputElement) => {
      let seen: string[][] = []
      Object.assign(window, { uploadChanges: seen })
      window.addEventListener(
        'change',
        (event) => {
          if (event.target === node) seen.push([...(node.files ?? [])].map((picked) => `${picked.name}:${picked.size}`))
        },
        { capture: true },
      )
    })
    let changes = () => page.evaluate(() => (window as unknown as { uploadChanges: string[][] }).uploadChanges)
    let file = (name: string, size: number) => ({ name, mimeType: 'image/png', buffer: Buffer.alloc(size) })
    let choose = async (files: ReturnType<typeof file>[], expected: string, what: string) => {
      let before = (await changes()).length
      let picker = page.waitForEvent('filechooser')
      await upload.getByRole('button', { name: 'Browse Files' }).click()
      let chooser = await picker
      assert.equal(chooser.isMultiple(), true, 'the picker takes several files')
      await chooser.setFiles(files)
      await until(async () => (await changes()).length, before + 1, `${what}: the input fires one fresh change`)
      assert.deepEqual(
        (await changes())[before],
        files.map((picked) => `${picked.name}:${picked.buffer.length}`),
        `${what}: the change carries this selection`,
      )
      await until(() => status.textContent(), expected, what)
      assert.deepEqual(
        await input.evaluate((node: HTMLInputElement) => ({ value: node.value, files: node.files?.length })),
        { value: '', files: 0 },
        `${what}: the picker empties, so the same file can be chosen again`,
      )
    }

    await choose(
      [file('sketch.png', 2_048), file('at-limit.png', 10_000_000), file('one-over.png', 10_000_001)],
      'Chosen: sketch.png, at-limit.png. Skipped, over 10MB: one-over.png. This preview uploads nothing.',
      'a mixed selection: within the limit, exactly at it, and one byte over',
    )

    await choose(
      [file('one-over.png', 10_000_001), file('poster.png', 12_000_000)],
      'No file chosen. Skipped, over 10MB: one-over.png, poster.png. This preview uploads nothing.',
      'every file over the limit',
    )

    await choose(
      [file('sketch.png', 2_048)],
      'Chosen: sketch.png. This preview uploads nothing.',
      'a later valid selection replaces the status',
    )
    await choose(
      [file('sketch.png', 2_048)],
      'Chosen: sketch.png. This preview uploads nothing.',
      'the same file again, right after it',
    )

    let names = ['sketch.png', 'at-limit.png', 'one-over.png', 'poster.png']
    assert.deepEqual(
      sent.filter((request) => !request.startsWith('GET ') || names.some((name) => request.includes(name))),
      [],
      'no file data or filename leaves the page',
    )
    assert.deepEqual(problems, [])
  })

  it('keeps every form on its card before its script runs and without scripting: no request, no navigation', async (t) => {
    let code = encodePreset(blue)
    for (let [mode, options] of [
      ['with its entry blocked', { block: '**/entry.ts*' }],
      ['without scripting', { javaScript: false }],
    ] as const) {
      let { page, problems } = await open(t, `${canvas}?preset=${code}`, options)
      let start = page.url()
      let sent: string[] = []
      page.on('request', (request) => {
        if (request.isNavigationRequest() || request.method() !== 'GET')
          sent.push(`${request.method()} ${request.url()}`)
      })

      let feedback = page.locator('[data-create-card="feedback-form"]')
      await feedback.getByLabel('Feedback').fill('Ada was here')
      await feedback.getByRole('button', { name: 'Submit' }).click()
      let shipping = page.locator('[data-create-card="shipping-address"]')
      await shipping.getByLabel('Street address').fill('1 Sample Way')
      await shipping.getByLabel('City').fill('Springfield')
      await shipping.getByRole('button', { name: 'Save Address' }).click()
      await shipping.getByRole('button', { name: 'Cancel' }).click()
      assert.deepEqual(
        [await shipping.getByLabel('Street address').inputValue(), await shipping.getByLabel('City').inputValue()],
        ['', ''],
        `${mode}: Cancel resets the address natively`,
      )
      let search = page.locator('[data-create-card="not-found"]').getByLabel('Search pages')
      await search.fill('pricing')
      await search.press('Enter')
      let submits = page.locator('[data-create-canvas] button[type="submit"]').filter({ visible: true })
      for (let index = 0; index < (await submits.count()); index++) await submits.nth(index).click()

      assert.deepEqual(sent, [], `${mode}: nothing leaves the card`)
      assert.equal(page.url(), start, `${mode}: the page and its preset stay`)
      assert.deepEqual(problems, [], mode)
    }
  })

  it('keeps the editor’s single-key shortcuts from a field in the frame', async (t) => {
    let { page } = await openEditor(t, `${create}?preset=${encodePreset(blue)}&item=preview`)
    let search = frame(page).getByRole('textbox', { name: 'Search pages' })
    await search.click()
    await page.keyboard.type('/rd')
    assert.equal(await search.inputValue(), '/rd')
    await page.waitForTimeout(300)
    assert.equal(urlPreset(page), encodePreset(blue), 'typing R in a field shuffles nothing')
  })

  it('works by touch on a phone’s width, where the canvas scrolls sideways inside the frame', async (t) => {
    let { page, problems } = await open(t, `${canvas}?preset=${encodePreset(blue)}`, { width: 375, touch: true })
    let shell = page.locator('[data-create-alternate-canvas]')
    let sizes = await shell.evaluate((node) => ({ scroll: node.scrollWidth, client: node.clientWidth }))
    assert.ok(sizes.scroll > sizes.client, 'the grid is wider than a phone, as upstream’s is')
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      true,
      'the page itself never scrolls sideways',
    )
    let elements = page.locator('[data-create-card="ui-elements"]').filter({ visible: true })
    let notifications = elements.getByRole('switch', { name: 'Notifications' })
    assert.equal(await notifications.isChecked(), true)
    await notifications.tap()
    await until(() => notifications.isChecked(), false, 'a tap turns the switch off')
    assert.deepEqual(problems, [])
  })

  // The default preset, as the editor's own check uses. Under a colored primary in dark mode, a Link button's
  // text can miss 4.5:1 on a card, since the preset contract checks the primary only as a 3:1 boundary; that's
  // the preset's follow-up, not this canvas's markup.
  it('passes axe-core in both themes, under the default preset and a colored one', async (t) => {
    for (let [name, config] of [
      ['default', defaultPreset],
      ['blue', blue],
    ] as const) {
      for (let colorScheme of ['light', 'dark'] as const) {
        let { page } = await open(t, `${canvas}?preset=${encodePreset(config)}`, { colorScheme, width: 3000 })
        await page.locator('html[data-preset]').waitFor({ state: 'attached' })
        let violations = await findAccessibilityViolations(page)
        assert.deepEqual(violations, [], `${name} in ${colorScheme}: ${violations.join('\n')}`)
      }
    }
  })
})
