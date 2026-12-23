// The Create editor (#263) on the static build, as GitHub Pages serves it:
// the header's way in, a shared link and a hard reload, a picker's preview
// by pointer and keys, also on a narrow window, and its commit, locks and
// shuffle, undo and redo on the current canvas with the share link updated in
// place, Back and Forward through visited canvases (C-3628), the reset's
// confirmation, Open Preset, Copy and Share, an inherited heading font, the
// item search, the frame's messages, single-key shortcuts turned off and on
// from the menu in the editor and its preview, keys typed into fields, the
// style sample's Read the docs link, touch on a phone's width, text at 200%,
// the theme and axe-core. test/site.ts holds the build and the helpers.
// Every picker renders through the one Picker control, so the tests drive its
// preview, commit, Escape, lock and touch through Theme, the picker shuffle
// and undo change most visibly, and reach Base Color and the fonts only where
// their own rules show: a link that names a gray, and an inherited heading.
// preset.test.ts checks the rules every picker's change goes through; no test
// drives a picker's disabled choices, such as Lyra's radius.
import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { encodePreset, parsePresetCode, updatePreset, defaultPreset } from '../packages/cli/src/preset.ts'
import type { PresetConfig, PresetField } from '../packages/cli/src/preset.ts'
import { contrastRatio } from '../scripts/color.ts'
import { href } from '../apps/docs/app/site.ts'
import { emulateContrast, findAccessibilityViolations } from './accessibility.ts'
import { createHold } from './held-entry.ts'
import { paintColors, toRgba } from './paint.ts'
import { home, hydrated, isFocused, open, useSiteBuild } from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

const create = href('create/')

function preset(changes: Partial<Record<PresetField, string>>): PresetConfig {
  let applied = updatePreset(defaultPreset, changes)
  assert.ok(applied.ok)
  return applied.config
}

const blue = preset({ theme: 'blue', chartColor: 'blue', radius: 'large' })

function updatePresetOrFail(code: string, changes: Partial<Record<PresetField, string>>): PresetConfig {
  let parsed = parsePresetCode(code)
  assert.ok(parsed.ok)
  let applied = updatePreset(parsed.config, changes)
  assert.ok(applied.ok)
  return applied.config
}

/** Polls until `read` gives `expected`, then returns it; fails with the last value after five seconds. */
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

const urlPreset = (page: Page) => new URL(page.url()).searchParams.get('preset')

function frame(page: Page) {
  return page.locator('iframe[data-create-frame]').contentFrame()
}

/** The preset the preview frame shows, as its root names it. */
const framePreset = (page: Page) => frame(page).locator('html').getAttribute('data-preset')

async function frameReady(page: Page) {
  await frame(page).locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
  await frame(page).locator('[data-create-canvas]').waitFor({ state: 'attached' })
}

/** Opens the editor past its introduction, which the first visit shows. */
async function openEditor(t: TestContext, path: string, options: Parameters<typeof open>[2] = {}) {
  let opened = await open(t, path, options)
  let welcome = opened.page.getByRole('dialog', { name: 'Build your own RemixCN' })
  await welcome.waitFor()
  await welcome.getByRole('button', { name: 'Get Started' }).click()
  await welcome.waitFor({ state: 'hidden' })
  await frameReady(opened.page)
  return opened
}

/** A picker's button, which its label and its value name, such as "Theme Neutral". */
const picker = (page: Page, label: string) =>
  page.locator('[data-create-picker]').getByRole('button', { name: new RegExp(`^${label} (?!Accent)`) })
const status = (page: Page) => page.locator('[data-create-status]')

/** Waits until the URL and the frame both show a preset. */
async function showsPreset(page: Page, code: string, what: string) {
  await until(async () => urlPreset(page), code, `${what}: the URL`)
  await until(() => framePreset(page), code, `${what}: the frame`)
}

/** Waits until the URL and the frame both show a canvas. */
async function showsCanvas(page: Page, name: string, what: string) {
  await until(async () => new URL(page.url()).searchParams.get('item') ?? 'sample', name, `${what}: the URL's canvas`)
  await until(
    () => page.locator('iframe[data-create-frame]').getAttribute('data-create-frame'),
    name,
    `${what}: the frame's canvas`,
  )
}

/** Opens a canvas through the item search. */
async function openCanvas(page: Page, title: string) {
  await page.locator('body').press('Control+p')
  let search = page.getByRole('dialog', { name: 'Open a canvas' })
  await search.waitFor()
  await page.keyboard.type(title.toLowerCase())
  await search.getByRole('option', { name: title, exact: true }).click()
  await search.waitFor({ state: 'hidden' })
}

/** Commits a theme from its picker, and closes the picker. */
async function chooseTheme(page: Page, name: string) {
  await picker(page, 'Theme').click()
  await page.getByRole('menu', { name: 'Theme' }).getByRole('menuitemradio', { name }).click()
  await page.keyboard.press('Escape')
  await showsPreset(page, encodePreset(preset({ theme: name.toLowerCase() })), `choosing ${name}`)
}

const shortcutsItem = (page: Page) => page.getByRole('menuitemcheckbox', { name: 'Single-key shortcuts' })
const theme = (page: Page) => page.locator('html').getAttribute('data-theme')
const frameSetting = (page: Page) => frame(page).locator('html').getAttribute('data-create-character-keys')

/** Opens the editor menu and reads whether single-key shortcuts are on, and the hints its items show. */
async function readMenu(page: Page) {
  let menu = page.getByRole('menu')
  await menu.waitFor()
  let hints = await menu.locator('[data-slot="dropdown-menu-shortcut"]').allTextContents()
  return { checked: await shortcutsItem(page).getAttribute('aria-checked'), hints: hints.join(' ') }
}

/**
 * Waits until every key pressed before it was handled: Ctrl+P, which stays
 * on, opens the item search after them, from the editor or the frame, whose
 * messages arrive in order. Closes the search again.
 */
async function settleKeys(page: Page) {
  await page.keyboard.press('Control+p')
  let search = page.getByRole('dialog', { name: 'Open a canvas' })
  await search.waitFor()
  await page.keyboard.press('Escape')
  await search.waitFor({ state: 'hidden' })
}

/** Presses the character keys where focus is and checks that none of them ran its command. */
async function pressRunsNothing(page: Page, where: string) {
  let before = { preset: urlPreset(page), theme: await theme(page) }
  for (let pressed of ['r', 'o', 'd', 'Shift+D', 'Shift+R']) await page.keyboard.press(pressed)
  await settleKeys(page)
  assert.equal(urlPreset(page), before.preset, `${where}: R shuffles nothing`)
  assert.equal(await theme(page), before.theme, `${where}: D switches no theme`)
  assert.equal(await page.getByRole('dialog', { name: 'Open Preset' }).count(), 0, `${where}: O opens nothing`)
  assert.equal(await page.getByRole('alertdialog').count(), 0, `${where}: Shift+R asks nothing`)
}

/** Adds a textarea and an editable region to a document, beside its own fields. */
async function addFields(target: ReturnType<Page['locator']>) {
  await target.evaluate((body) => {
    let area = document.createElement('textarea')
    area.setAttribute('aria-label', 'Notes')
    let region = document.createElement('div')
    region.contentEditable = 'true'
    region.setAttribute('aria-label', 'Draft')
    region.setAttribute('role', 'textbox')
    body.append(area, region)
  })
}

describe('the Create editor', () => {
  it('opens from the header, writes the default preset into the URL, and welcomes a first visit once', async (t) => {
    let { page, problems } = await open(t, home)

    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Create' }).click()
    let welcome = page.getByRole('dialog', { name: 'Build your own RemixCN' })
    await welcome.waitFor()
    assert.equal(new URL(page.url()).pathname, create)
    await until(async () => urlPreset(page), encodePreset(defaultPreset), 'the URL names the default preset')
    await welcome.getByRole('button', { name: 'Get Started' }).click()
    await frameReady(page)
    assert.equal(await framePreset(page), encodePreset(defaultPreset))

    await page.reload()
    await hydrated(page)
    await frameReady(page)
    assert.equal(await welcome.isVisible(), false, 'the introduction shows once')
    assert.deepEqual(problems, [])
  })

  it('recreates a shared link’s preset and canvas on a direct visit and after a hard reload', async (t) => {
    let link = `${create}?preset=${encodePreset(blue)}&item=button`
    let { page, problems } = await openEditor(t, link)

    assert.equal((await frame(page).locator('[data-docs-example]').count()) > 0, true)
    assert.equal(await page.locator('iframe[data-create-frame]').getAttribute('data-create-frame'), 'button')
    await until(() => framePreset(page), encodePreset(blue), 'the frame shows the shared preset')
    assert.equal(await page.getByRole('button', { name: 'Theme Blue', exact: true }).count(), 1)

    await page.reload()
    await hydrated(page)
    await frameReady(page)
    assert.equal(urlPreset(page), encodePreset(blue))
    await until(() => framePreset(page), encodePreset(blue), 'the reload shows the same preset')
    assert.equal(new URL(page.url()).searchParams.get('item'), 'button')
    assert.deepEqual(problems, [])
  })

  it('previews a choice under the pointer and the keys, puts the preset back on Escape, and commits a choice', async (t) => {
    let { page } = await openEditor(t, create)
    let start = encodePreset(defaultPreset)

    await picker(page, 'Theme').click()
    let menu = page.getByRole('menu', { name: 'Theme' })
    await menu.getByRole('menuitemradio', { name: 'Blue' }).hover()
    await until(() => framePreset(page), encodePreset(preset({ theme: 'blue' })), 'the pointer previews Blue')
    assert.equal(urlPreset(page), start, 'a preview changes no URL')
    await page.keyboard.press('ArrowDown')
    await until(() => framePreset(page), encodePreset(preset({ theme: 'cyan' })), 'the keys preview Cyan')
    await page.keyboard.press('Escape')
    await until(() => framePreset(page), start, 'closing the picker puts the preset back')
    assert.equal(await isFocused(picker(page, 'Theme')), true)

    await picker(page, 'Theme').click()
    await menu.getByRole('menuitemradio', { name: 'Green' }).click()
    let green = encodePreset(preset({ theme: 'green' }))
    await until(async () => urlPreset(page), green, 'a choice goes into the URL')
    await until(() => framePreset(page), green, 'committing Green shows it in the frame')
    await page.keyboard.press('Escape')
    await until(() => framePreset(page), green, 'the chosen preset stays once the picker closes')
  })

  it('keeps locked choices on shuffle, and undoes and redoes with the keys', async (t) => {
    let { page } = await openEditor(t, `${create}?preset=${encodePreset(blue)}`)

    await page.locator('[data-create-picker="theme"]').hover()
    await page.getByRole('button', { name: 'Lock Theme' }).click()
    assert.equal(await page.getByRole('button', { name: 'Unlock Theme' }).getAttribute('aria-pressed'), 'true')
    await page.getByRole('button', { name: 'Shuffle', exact: true }).click()
    await until(async () => urlPreset(page) !== encodePreset(blue), true, 'shuffle moves to another preset')
    let shuffled = urlPreset(page)!
    let parsed = parsePresetCode(shuffled)
    assert.ok(parsed.ok && parsed.config.theme === 'blue', 'the locked theme stays')

    await page.locator('body').press('r')
    await until(async () => urlPreset(page) !== shuffled, true, 'R shuffles again')
    let again = urlPreset(page)!
    await page.keyboard.press('Control+z')
    await until(async () => urlPreset(page), shuffled, 'Ctrl+Z undoes')
    await page.keyboard.press('Control+Shift+z')
    await until(async () => urlPreset(page), again, 'Ctrl+Shift+Z redoes')
    await until(() => framePreset(page), again, 'the frame follows the redo')
  })

  it('updates the share link in place on choices, undo and redo, and keeps the canvas', async (t) => {
    let { page } = await openEditor(t, create)
    let shows = (code: string, what: string) => showsPreset(page, code, what)
    let entries = () => page.evaluate(() => history.length)
    let [start, blueTheme, greenTheme] = [defaultPreset, preset({ theme: 'blue' }), preset({ theme: 'green' })].map(
      encodePreset,
    )
    let before = await entries()

    await chooseTheme(page, 'Blue')
    assert.equal(await entries(), before, 'a choice adds no browser entry')
    await openCanvas(page, 'Button')
    await showsCanvas(page, 'button', 'opening Button')
    assert.equal(await entries(), before + 1, 'a canvas adds one')
    await chooseTheme(page, 'Green')

    for (let [key, code, what] of [
      ['Control+z', blueTheme, 'Ctrl+Z'],
      ['Control+z', start, 'Ctrl+Z again'],
      ['Control+Shift+z', blueTheme, 'Ctrl+Shift+Z'],
      ['Control+Shift+z', greenTheme, 'Ctrl+Shift+Z again'],
    ] as const) {
      await page.keyboard.press(key)
      await shows(code, `${what} on Button`)
      await showsCanvas(page, 'button', `${what} on Button`)
    }
    assert.equal(await entries(), before + 1, 'undo and redo add no browser entry')
  })

  it('restores each visited canvas with its preset on Back and Forward, also after a choice following Back', async (t) => {
    let { page } = await openEditor(t, create)
    let shows = (code: string, what: string) => showsPreset(page, code, what)
    let [blueTheme, greenTheme, redTheme] = ['blue', 'green', 'red'].map((theme) => encodePreset(preset({ theme })))

    await chooseTheme(page, 'Blue')
    await openCanvas(page, 'Button')
    await chooseTheme(page, 'Green')

    await page.goBack()
    await showsCanvas(page, 'sample', 'Back')
    await shows(blueTheme, 'Back')
    await chooseTheme(page, 'Red')
    await showsCanvas(page, 'sample', 'a choice after Back')
    await page.goForward()
    await showsCanvas(page, 'button', 'Forward after the choice')
    await shows(greenTheme, 'Forward after the choice')
    await page.goBack()
    await showsCanvas(page, 'sample', 'Back again')
    await shows(redTheme, 'Back again')

    await page.keyboard.press('Control+z')
    await shows(greenTheme, 'Ctrl+Z after Back goes to the preset shown before it')
    await showsCanvas(page, 'sample', 'Ctrl+Z after Back')
  })

  it('previews choices from the keys on a narrow window too, and sets an inherited heading in the body’s font', async (t) => {
    let mono = encodePreset(preset({ font: 'jetbrains-mono', fontHeading: 'inherit' }))
    let { page } = await openEditor(t, `${create}?preset=${mono}`, { width: 650 })

    let fonts = await frame(page)
      .locator('h1')
      .first()
      .evaluate((heading) => [getComputedStyle(heading).fontFamily, getComputedStyle(document.body).fontFamily])
    assert.equal(fonts[0], fonts[1], 'the heading inherits the body’s monospace stack')

    await picker(page, 'Theme').focus()
    await page.keyboard.press('Enter')
    let menu = page.getByRole('menu', { name: 'Theme' })
    await menu.waitFor()
    let focused = () =>
      page.evaluate(() =>
        document.activeElement?.getAttribute('role') === 'menuitemradio'
          ? (document.activeElement as HTMLButtonElement).value
          : '',
      )
    let first = ''
    await until(async () => (first = await focused()) !== '', true, 'the menu focuses a theme')
    await page.keyboard.press('ArrowDown')
    let theme = ''
    await until(async () => ![first, ''].includes((theme = await focused())), true, 'ArrowDown moves to the next theme')
    let previewed = encodePreset(updatePresetOrFail(mono, { theme }))
    assert.notEqual(previewed, mono)
    await until(() => framePreset(page), previewed, `the keys preview ${theme}`)
    assert.equal(urlPreset(page), mono, 'a preview changes no URL')
    await page.keyboard.press('Escape')
    await until(() => framePreset(page), mono, 'Escape puts the preset back')
  })

  it('asks before it resets, and Shift+R confirms', async (t) => {
    let { page } = await openEditor(t, `${create}?preset=${encodePreset(blue)}`)

    await page.locator('body').press('Shift+R')
    let confirm = page.getByRole('alertdialog', { name: 'Reset to defaults?' })
    await confirm.waitFor()
    await confirm.getByRole('button', { name: 'Cancel' }).click()
    await confirm.waitFor({ state: 'hidden' })
    assert.equal(urlPreset(page), encodePreset(blue))

    await page.locator('body').press('Shift+R')
    await confirm.waitFor()
    await page.keyboard.press('Shift+R')
    await confirm.waitFor({ state: 'hidden' })
    let parsed = parsePresetCode(urlPreset(page)!)
    assert.ok(parsed.ok && parsed.config.theme === 'neutral' && parsed.config.style === 'nova')
  })

  it('opens a pasted preset, and keeps the one it shows with a message for one it can’t read', async (t) => {
    let { page } = await openEditor(t, create)

    await page.locator('body').press('o')
    let dialog = page.getByRole('dialog', { name: 'Open Preset' })
    let field = dialog.getByLabel('Preset code')
    await field.fill('not a preset')
    await dialog.getByRole('button', { name: 'Open', exact: true }).click()
    let error = dialog.getByRole('alert')
    await error.waitFor()
    assert.equal(await field.getAttribute('aria-invalid'), 'true')
    assert.equal(urlPreset(page), encodePreset(defaultPreset))

    await field.fill(`--preset ${encodePreset(blue)}`)
    await dialog.getByRole('button', { name: 'Open', exact: true }).click()
    await dialog.waitFor({ state: 'hidden' })
    await until(async () => urlPreset(page), encodePreset(blue), 'the pasted preset opens')
    await until(() => framePreset(page), encodePreset(blue), 'the frame shows it')
  })

  it('reports a shared link the parser refuses, and keeps the default preset', async (t) => {
    let { page, problems } = await openEditor(t, `${create}?preset=b!!`)

    await until(
      async () => /names no preset the editor can open/.test((await status(page).textContent()) ?? ''),
      true,
      'the status names the refused link',
    )
    assert.equal(await status(page).getAttribute('data-kind'), 'error')
    assert.equal(await framePreset(page), encodePreset(defaultPreset))
    assert.deepEqual(problems, [])
  })

  it('opens a link that names only a base gray with that gray throughout, and refuses one whose theme conflicts', async (t) => {
    let stone = encodePreset({ ...defaultPreset, baseColor: 'stone', theme: 'stone', chartColor: 'stone' })
    let { page, problems } = await openEditor(t, `${create}?baseColor=stone`)
    await until(() => framePreset(page), stone, 'the frame shows Stone')
    await until(async () => urlPreset(page), stone, 'the URL names the Stone preset')
    for (let name of ['Base Color Stone', 'Theme Stone']) {
      assert.equal(await page.getByRole('button', { name, exact: true }).count(), 1, name)
    }
    assert.equal(await status(page).getAttribute('data-kind'), null, 'no error')
    assert.deepEqual(problems, [])

    let conflict = await openEditor(t, `${create}?baseColor=stone&theme=neutral`)
    await until(
      async () =>
        /theme "neutral" isn't available with base color "stone"/.test(
          (await status(conflict.page).textContent()) ?? '',
        ),
      true,
      'the status names the conflict',
    )
    assert.equal(await status(conflict.page).getAttribute('data-kind'), 'error')
    assert.equal(await framePreset(conflict.page), encodePreset(defaultPreset))
    assert.deepEqual(conflict.problems, [])
  })

  it('copies the preset and a link to it, and says so when the clipboard refuses', async (t) => {
    let { page } = await openEditor(t, `${create}?preset=${encodePreset(blue)}&item=card`, {
      before: (opened) => opened.clock.install(),
    })
    let code = `--preset ${encodePreset(blue)}`
    let label = () => page.locator('[data-create-copy]').textContent()

    // Regression: on a busy runner, the click returned after the label's two seconds were over, so the test never
    // read Copied. The paused clock holds the label; https://github.com/janhesters/remixcn/issues/1550
    await page.clock.pauseAt(Date.now() + 60_000)
    await page.locator('[data-create-copy]').click()
    await until(label, 'Copied', 'the button says Copied')
    await page.clock.runFor(1_999)
    assert.equal(await label(), 'Copied', 'the button says Copied for two seconds')
    await page.clock.runFor(1)
    await until(label, code, 'the button shows the preset again')
    await page.getByRole('button', { name: 'Share', exact: true }).click()
    await until(
      async () => (await status(page).textContent())?.startsWith('Copied a link') ?? false,
      true,
      'Share says so',
    )
    let writes = await page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites)
    assert.equal(writes[0], code)
    let link = new URL(writes[1]!)
    assert.equal(link.pathname, create)
    assert.equal(link.searchParams.get('preset'), encodePreset(blue))
    assert.equal(link.searchParams.get('item'), 'card')

    let refused = await openEditor(t, create, { clipboard: 'reject' })
    await refused.page.locator('[data-create-copy]').click()
    await until(() => status(refused.page).getAttribute('data-kind'), 'error', 'a refused copy is an error')
    assert.match((await status(refused.page).textContent()) ?? '', /--preset b0/)
  })

  it('finds a canvas with Ctrl+P and opens it in the frame, which keeps the preset', async (t) => {
    let { page } = await openEditor(t, `${create}?preset=${encodePreset(blue)}`)

    await page.locator('body').press('Control+p')
    let search = page.getByRole('dialog', { name: 'Open a canvas' })
    await search.waitFor()
    await page.keyboard.type('sidebar 07')
    await search.getByRole('option', { name: 'Sidebar 07' }).click()
    await search.waitFor({ state: 'hidden' })
    await until(async () => new URL(page.url()).searchParams.get('item'), 'sidebar-07', 'the URL names the canvas')
    await frameReady(page)
    assert.equal((await frame(page).locator('[data-slot="sidebar"]').count()) > 0, true)
    await until(() => framePreset(page), encodePreset(blue), 'the new canvas shows the preset')
  })

  it('opens the docs landing page in the editor’s window from the style sample’s Read the docs link, by keyboard', async (t) => {
    let { page, problems } = await openEditor(t, `${create}?preset=${encodePreset(blue)}`)
    let link = frame(page).getByRole('link', { name: 'Read the docs' })
    assert.equal(await link.getAttribute('href'), href('docs/'))
    assert.equal(await link.getAttribute('data-variant'), 'link', 'it keeps the sample’s link style')

    await frame(page).getByRole('button', { name: 'Cancel' }).focus()
    await page.keyboard.press('Tab')
    assert.equal(await isFocused(link), true, 'Tab reaches the link after Cancel')
    let ring = await link.evaluate((node) => [node.matches(':focus-visible'), getComputedStyle(node).outlineStyle])
    assert.deepEqual(ring, [true, 'solid'], 'the keyboard shows its focus ring')

    await page.keyboard.press('Enter')
    await until(async () => new URL(page.url()).pathname, href('docs/'), 'the editor’s window opens the docs')
    await page.getByRole('heading', { level: 1, name: 'Introduction' }).waitFor()
    assert.equal(
      await page.locator('iframe[data-create-frame]').count(),
      0,
      'the docs replace the editor, not the frame',
    )
    assert.deepEqual(problems, [])
  })

  it('paints the style sample’s Read the docs link at 4.5:1 or more on the card and the page under Dark Blue with more contrast', async (t) => {
    // Regression: the link painted at about 2.7:1 on its card in the dark Blue preset; https://github.com/janhesters/remixcn/issues/1026
    let { page } = await openEditor(t, `${create}?preset=${encodePreset(blue)}`, { colorScheme: 'dark' })
    await emulateContrast(page, 'more')
    await frame(page).getByRole('link', { name: 'Read the docs' }).waitFor()

    let [link] = await paintColors(frame(page), '[data-create-sample] a[data-variant="link"]')
    let [card] = await paintColors(frame(page), '[data-create-sample] [data-slot="card"]')
    let [body] = await paintColors(frame(page), 'body')
    assert.ok(link && card && body, 'the sample has its link, its card and the page')
    for (let [surface, painted] of [
      ['card', card],
      ['page', body],
    ] as const) {
      let ratio = contrastRatio(toRgba(link.text), toRgba(painted.background))
      assert.ok(ratio >= 4.5, `the link on the ${surface}: ${ratio.toFixed(2)}:1`)
    }
  })

  it('paints the style sample’s Read the docs link at 4.5:1 or more on its card footer under light Lime and Yellow with more contrast', async (t) => {
    // Regression: the link painted at 4.27:1 on the footer's half-muted band in the light Taupe and Yellow preset; https://github.com/janhesters/remixcn/issues/1421
    let { page } = await openEditor(t, create, { colorScheme: 'light' })
    await emulateContrast(page, 'more')
    let selector = '[data-create-sample] [data-slot="card-footer"] a[data-variant="link"]'
    for (let [baseColor, theme] of [
      ['taupe', 'yellow'],
      ['taupe', 'lime'],
      ['neutral', 'yellow'],
      ['neutral', 'lime'],
    ] as const) {
      let shown = preset({ baseColor, theme, chartColor: theme })
      await page.goto(new URL(`${create}?preset=${encodePreset(shown)}`, page.url()).href)
      await frameReady(page)
      await until(() => framePreset(page), encodePreset(shown), `the frame shows ${baseColor} and ${theme}`)
      await frame(page).getByRole('link', { name: 'Read the docs' }).waitFor()

      let [link] = await paintColors(frame(page), selector)
      let [card] = await paintColors(frame(page), '[data-create-sample] [data-slot="card"]')
      assert.ok(link && card, 'the sample has its card and the link in its footer')
      assert.notDeepEqual(link.background, card.background, 'the footer paints its band over the card')
      let ratio = contrastRatio(toRgba(link.text), toRgba(link.background))
      assert.ok(ratio >= 4.5, `${baseColor}/${theme}: ${ratio.toFixed(2)}:1`)
    }
  })

  it('paints the style sample’s Create project button’s text at 4.5:1 or more at rest and on hover under Dark Blue with more contrast', async (t) => {
    // Regression: its text read 4.53:1 at rest but 3.30:1 on the translucent hover fill over the card; https://github.com/janhesters/remixcn/pull/1419
    let { page } = await openEditor(t, `${create}?preset=${encodePreset(blue)}`, { colorScheme: 'dark' })
    await emulateContrast(page, 'more')
    let button = frame(page).getByRole('button', { name: 'Create project' })
    await button.waitFor()
    let selector = '[data-create-sample] button[data-variant="default"]'
    let settled = () =>
      button.evaluate((node) =>
        Promise.all(node.ownerDocument.getAnimations().map((animation) => animation.finished.catch(() => undefined))),
      )

    let [rest] = await paintColors(frame(page), selector)
    assert.ok(rest, 'the sample has its filled button')
    await button.hover()
    await settled()
    let [hovered] = await paintColors(frame(page), selector)
    assert.ok(hovered, 'the hovered button')
    assert.notDeepEqual(hovered.background, rest.background, 'the hover fill shows')

    for (let [state, painted] of [
      ['at rest', rest],
      ['on hover', hovered],
    ] as const) {
      let ratio = contrastRatio(toRgba(painted.text), toRgba(painted.background))
      assert.ok(ratio >= 4.5, `the button’s text ${state}: ${ratio.toFixed(2)}:1`)
    }
  })

  it('passes shortcuts pressed in the frame on, and ignores messages from anywhere but the editor', async (t) => {
    let { page } = await openEditor(t, `${create}?preset=${encodePreset(blue)}`)

    await frame(page)
      .locator('[data-create-sample]')
      .click({ position: { x: 4, y: 4 } })
    await page.keyboard.press('d')
    await until(() => page.locator('html').getAttribute('data-theme'), 'dark', 'D in the frame switches the theme')

    let frameHandle = await page.locator('iframe[data-create-frame]').elementHandle()
    let document = (await frameHandle!.contentFrame())!
    await document.evaluate(() => {
      window.postMessage({ source: 'remixcn-create', type: 'preset', code: 'b1' }, '*')
    })
    await new Promise((resolve) => setTimeout(resolve, 300))
    assert.equal(await framePreset(page), encodePreset(blue), 'the frame takes presets only from the editor')
  })

  it('tells a preview that was ready before the editor ran whether single-key shortcuts are on', async (t) => {
    // Regression: a frame that said it was ready before the editor listened never heard the setting; https://github.com/janhesters/remixcn/pull/834#pullrequestreview-6249606367
    let hold = createHold(t)
    let { page } = await open(t, `${create}?preset=${encodePreset(blue)}`, {
      hold,
      holdPattern: '**/create-editor.*',
    })
    await frameReady(page)
    hold.release()
    await page.getByRole('dialog', { name: 'Build your own RemixCN' }).waitFor()
    await until(() => frameSetting(page), 'on', 'the editor tells the frame once it runs')
    assert.equal(await framePreset(page), encodePreset(blue))
  })

  it('starts with single-key shortcuts on, and turns them off and on from the menu in the editor and its preview', async (t) => {
    let { page } = await openEditor(t, `${create}?preset=${encodePreset(blue)}`)
    let body = page.locator('body')
    let sample = frame(page).locator('[data-create-sample]')

    let trigger = page.getByRole('button', { name: 'Editor menu' })
    await trigger.click()
    let menu = await readMenu(page)
    assert.equal(menu.checked, 'true', 'a fresh browser starts with them on')
    assert.match(menu.hints, /O .*R .*D .*⇧R/, 'the menu shows the single-key hints')
    await page.keyboard.press('Escape')
    await until(() => frameSetting(page), 'on', 'the frame hears the setting once it is ready')

    await body.press('Shift+D')
    await until(() => theme(page), 'dark', 'Shift+D switches the theme while on')
    await body.press('d')
    await until(() => theme(page), 'light', 'D switches it back')

    // Off by keyboard: the menu stays open and announces the new state.
    await trigger.focus()
    await page.keyboard.press('Enter')
    await page.getByRole('menu').waitFor()
    // Focus moves into the menu a frame after it shows; a key pressed before that goes to the trigger.
    await until(
      () => isFocused(page.getByRole('menuitem', { name: /^Navigate/ })),
      true,
      'Enter focuses the first item',
    )
    await page.keyboard.press('End')
    assert.ok(await isFocused(shortcutsItem(page)), 'End reaches the setting')
    await page.keyboard.press('Enter')
    await until(() => shortcutsItem(page).getAttribute('aria-checked'), 'false', 'Enter turns them off')
    menu = await readMenu(page)
    assert.doesNotMatch(menu.hints, /(^|\s)(O|R|D|⇧R)(\s|$)/, 'the single-key hints hide while off')
    assert.match(menu.hints, /Ctrl\+P|⌘P/, 'the Ctrl and ⌘ hints stay')
    await page.keyboard.press('Escape')
    await page.getByRole('menu').waitFor({ state: 'hidden' })
    await until(() => frameSetting(page), 'off', 'the frame hears the change')

    await pressRunsNothing(page, 'the editor')
    await sample.click({ position: { x: 4, y: 4 } })
    await pressRunsNothing(page, 'the frame')

    // A command a frame sends after the change, as a key pressed before it would, runs nothing either.
    await sample.evaluate(() => {
      for (let command of ['shuffle', 'toggle-theme', 'open-preset', 'reset']) {
        window.parent.postMessage({ source: 'remixcn-create', type: 'command', command }, window.location.origin)
      }
    })
    await settleKeys(page)
    assert.equal(urlPreset(page), encodePreset(blue), 'the editor checks its own setting first')
    assert.equal(await page.getByRole('alertdialog').count(), 0)

    // The visible controls and the Ctrl keys stay.
    await page.getByRole('button', { name: 'Shuffle', exact: true }).click()
    await until(async () => urlPreset(page) !== encodePreset(blue), true, 'the Shuffle button still shuffles')
    await sample.click({ position: { x: 4, y: 4 } })
    await page.keyboard.press('Control+z')
    await until(async () => urlPreset(page), encodePreset(blue), 'Ctrl+Z in the frame still undoes')
    await trigger.click()
    await page.getByRole('menuitem', { name: /^Reset/ }).click()
    let confirm = page.getByRole('alertdialog', { name: 'Reset to defaults?' })
    await confirm.waitFor()
    await page.keyboard.press('Shift+R')
    await new Promise((resolve) => setTimeout(resolve, 300))
    assert.ok(await confirm.isVisible(), 'Shift+R confirms no reset while off')
    await confirm.getByRole('button', { name: 'Cancel' }).click()
    await confirm.waitFor({ state: 'hidden' })
    assert.equal(urlPreset(page), encodePreset(blue))

    // Another canvas and a reload keep the choice, which stays out of the URL.
    await openCanvas(page, 'Button')
    await showsCanvas(page, 'button', 'the item search')
    await frameReady(page)
    await until(() => frameSetting(page), 'off', 'a new canvas hears the setting')
    assert.equal(new URL(page.url()).search.includes('shortcut'), false, 'the URL holds no setting')
    await page.reload()
    await frameReady(page)
    await until(() => frameSetting(page), 'off', 'a reload keeps the setting for the frame')
    await pressRunsNothing(page, 'the editor after a reload')
    await trigger.click()
    assert.equal((await readMenu(page)).checked, 'false', 'a reload keeps the setting in the menu')

    // On by pointer brings the keys back in both documents.
    await shortcutsItem(page).click()
    await until(() => shortcutsItem(page).getAttribute('aria-checked'), 'true', 'a click turns them on')
    assert.match((await readMenu(page)).hints, /O .*R .*D .*⇧R/, 'the hints come back')
    await page.keyboard.press('Escape')
    await page.getByRole('menu').waitFor({ state: 'hidden' })
    await until(() => frameSetting(page), 'on', 'the frame hears it')
    await body.press('r')
    await until(async () => urlPreset(page) !== encodePreset(blue), true, 'R shuffles again')
    await frame(page)
      .locator('body')
      .click({ position: { x: 4, y: 4 } })
    await page.keyboard.press('d')
    await until(() => theme(page), 'dark', 'D in the frame switches the theme again')
  })

  it('runs no single-key shortcut while a field in the editor or the frame takes the keys', async (t) => {
    let { page } = await openEditor(t, `${create}?preset=${encodePreset(blue)}`)
    await addFields(page.locator('body'))
    await addFields(frame(page).locator('body'))

    let fields = [
      page.getByRole('textbox', { name: 'Notes' }),
      page.getByRole('textbox', { name: 'Draft' }),
      frame(page).getByRole('textbox', { name: 'Project name' }),
      frame(page).getByRole('textbox', { name: 'Notes' }),
      frame(page).getByRole('textbox', { name: 'Draft' }),
    ]
    for (let field of fields) {
      await field.click()
      // Playwright's Firefox focuses only the frame, not the field, when a click moves focus from a field in the editor into it (#618).
      if (!(await isFocused(field))) await field.click()
      assert.equal(await isFocused(field), true, `${field} takes the keys`)
      await pressRunsNothing(page, `typing into ${field}`)
    }
    assert.equal(await frame(page).getByRole('textbox', { name: 'Project name' }).inputValue(), 'rodDR')
  })

  it('works by touch on a phone’s width, also with text at 200%, without scrolling sideways', async (t) => {
    let { page, problems } = await openEditor(t, create, { width: 375, touch: true })

    await picker(page, 'Theme').tap()
    let menu = page.getByRole('menu', { name: 'Theme' })
    await menu.waitFor()
    await menu.getByRole('menuitemradio', { name: 'Violet' }).tap()
    await menu.waitFor({ state: 'hidden' })
    await until(async () => urlPreset(page), encodePreset(preset({ theme: 'violet' })), 'a tap commits')
    await until(() => framePreset(page), encodePreset(preset({ theme: 'violet' })), 'the frame shows it')

    await page.getByRole('button', { name: 'Lock Theme' }).tap()
    assert.equal(await page.getByRole('button', { name: 'Unlock Theme' }).getAttribute('aria-pressed'), 'true')

    await page.setViewportSize({ width: 320, height: 800 })
    for (let fontSize of ['', '32px']) {
      await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)
      let width = await page.evaluate(() => document.documentElement.scrollWidth)
      assert.equal(width, 320, `the editor at ${fontSize || 'the default size'}`)
    }
    assert.deepEqual(problems, [])
  })

  it('passes axe-core in both themes, and says it needs JavaScript without it', async (t) => {
    for (let colorScheme of ['light', 'dark'] as const) {
      let { page } = await openEditor(t, create, { colorScheme })
      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }

    let { page } = await open(t, create, { javaScript: false })
    assert.equal(await page.getByText('The editor runs with JavaScript.').isVisible(), true)
  })
})
