// The Create editor's Get Code (#267) on the static build, as GitHub Pages
// serves it: the header's one project action on wide and phone windows, the
// cancelable event it opens Get Code with, a header that runs after the
// editor, each tab's and mode's copy for the committed preset, a shared
// preset after a reload and a canvas change, a preview that never reaches the
// commands, the keyboard's way through the dialog and back to its button, a
// clipboard that refuses, reflow at 320px with text at 200%, axe-core in both
// themes, and the header without JavaScript. test/site.ts holds the build and the helpers.
import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { defaultPreset, encodePreset, updatePreset } from '../packages/cli/src/preset.ts'
import type { PresetConfig, PresetField } from '../packages/cli/src/preset.ts'
import { presetStyleSheet, resolvePreset } from '../packages/cli/src/preset-theme.ts'
import { getCodeSetup } from '../apps/docs/app/create.tsx'
import { getCodeOutput, linkedStyleSheets, linkSnippet, themeCss } from '../apps/docs/app/public/create-get-code.ts'
import { href } from '../apps/docs/app/site.ts'
import { findAccessibilityViolations } from './accessibility.ts'
import { createHold } from './held-entry.ts'
import { hydrated, isFocused, open } from './site.ts'
import type { Page } from './site.ts'
import { useSiteBuild } from './site.ts'

useSiteBuild()

const create = href('create/')

function preset(changes: Partial<Record<PresetField, string>>): PresetConfig {
  let applied = updatePreset(defaultPreset, changes)
  assert.ok(applied.ok)
  return applied.config
}

const blue = preset({ theme: 'blue', chartColor: 'blue', radius: 'large', font: 'figtree' })
const blueCode = encodePreset(blue)
const command = (manager: string, config = blue) =>
  getCodeOutput(getCodeSetup, config).newProject.find((entry) => entry.id === manager)!.code
const applied = (config = blue) => getCodeOutput(getCodeSetup, config).apply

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

const frame = (page: Page) => page.locator('iframe[data-create-frame]').contentFrame()
const framePreset = (page: Page) => frame(page).locator('html').getAttribute('data-preset')

/** Opens the editor past its introduction, once its preview frame runs. */
async function openEditor(t: TestContext, path: string, options: Parameters<typeof open>[2] = {}) {
  let opened = await open(t, path, options)
  await closeWelcome(opened.page)
  return opened
}

async function closeWelcome(page: Page) {
  let welcome = page.getByRole('dialog', { name: 'Build your own RemixCN' })
  if (await welcome.isVisible()) {
    await welcome.getByRole('button', { name: 'Get Started' }).click()
    await welcome.waitFor({ state: 'hidden' })
  }
  await frame(page).locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
}

const getCodeButton = (page: Page) => page.locator('[data-docs-header]').getByRole('button', { name: 'Get Code' })
const dialog = (page: Page) => page.getByRole('dialog', { name: 'Get Code' })
const status = (page: Page) => dialog(page).locator('[data-get-code-status]:not([hidden] *)')
const writes = (page: Page) =>
  page.evaluate(() => [...(window as unknown as { clipboardWrites: string[] }).clipboardWrites])

async function openGetCode(page: Page) {
  await getCodeButton(page).click()
  await dialog(page).waitFor()
}

/** Copies with the panel's Copy button and returns what reached the clipboard. */
async function copyFrom(page: Page, label: string) {
  let before = (await writes(page)).length
  await dialog(page).getByRole('button', { name: label, exact: true }).click()
  await until(
    () => dialog(page).getByRole('button', { name: 'Copied', exact: true }).isVisible(),
    true,
    `${label} says Copied`,
  )
  let after = await writes(page)
  assert.equal(after.length, before + 1, `${label} copies once`)
  return after.at(-1)!
}

/**
 * Makes each clipboard write wait until the test answers it, with a refusal or a success, and gives
 * what a test of a late answer reads: how many copies show Copied, and a wait for the writes started.
 */
async function holdClipboard(page: Page) {
  await page.evaluate(() => {
    let writes = (window as unknown as { clipboardWrites: string[] }).clipboardWrites
    let answers: ((refuse: boolean) => void)[] = []
    Object.assign(window, {
      answerClipboard: (refuse: boolean) => answers.shift()?.(refuse),
    })
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: (text: string) =>
          new Promise<void>((resolve, reject) => {
            writes.push(text)
            answers.push((refuse) =>
              refuse ? reject(new DOMException('Write permission denied.', 'NotAllowedError')) : resolve(),
            )
          }),
      },
    })
  })
  return {
    answer: (refuse = false) =>
      page.evaluate(
        (value) => (window as unknown as { answerClipboard: (refuse: boolean) => void }).answerClipboard(value),
        refuse,
      ),
    copied: () => dialog(page).getByRole('button', { name: 'Copied', exact: true }).count(),
    pending: (count: number) => until(async () => (await writes(page)).length, count, 'the write started'),
    settled: () => page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 100)))),
  }
}

/** Commits a theme in its picker, and waits until the frame shows it. */
async function chooseTheme(page: Page, name: string) {
  await page
    .locator('[data-create-picker]')
    .getByRole('button', { name: /^Theme / })
    .click()
  await page.getByRole('menu', { name: 'Theme' }).getByRole('menuitemradio', { name }).click()
  await page.keyboard.press('Escape')
  let code = encodePreset(preset({ theme: name.toLowerCase() }))
  await until(() => framePreset(page), code, `the frame shows ${name}`)
}

/** The header's buttons and links after the navigation, which an app's action joins. */
const headerEnd = (page: Page) =>
  page
    .locator('[data-docs-header-end]')
    .locator('a:visible, button:visible')
    .evaluateAll((nodes) => nodes.map((node) => node.textContent?.trim() || node.getAttribute('aria-label')))

describe('Get Code in the Create editor', () => {
  it('is the header’s one project action on a wide window and a phone’s, and only on the editor', async (t) => {
    for (let width of [1280, 375]) {
      let { page, problems } = await openEditor(t, `${create}?preset=${blueCode}`, { width })
      let end = await headerEnd(page)
      assert.equal(end.at(-1), 'Get Code', `Get Code ends the header at ${width}px`)
      assert.equal(await page.locator('[data-docs-app-action]').count(), 1, `one project action at ${width}px`)
      let rows = await page.evaluate(
        () =>
          new Set(
            ['[data-docs-brand]', '[data-docs-app-action]'].map((selector) =>
              Math.round(document.querySelector(selector)!.getBoundingClientRect().top),
            ),
          ).size,
      )
      assert.equal(rows, 1, `the brand and Get Code share the header's one row at ${width}px`)
      assert.equal(
        await page.getByRole('link', { name: 'RemixCN', exact: true }).count(),
        1,
        'the brand keeps its name',
      )
      await openGetCode(page)
      assert.equal(await dialog(page).getAttribute('data-preset'), blueCode)
      assert.deepEqual(problems, [])
    }

    let { page } = await open(t, href('docs/'))
    assert.equal(await page.locator('[data-docs-app-action]').count(), 0, 'the docs have no project action')
  })

  it('copies each tab’s and mode’s output for the committed preset', async (t) => {
    let { page } = await openEditor(t, `${create}?preset=${blueCode}`)
    await openGetCode(page)

    assert.equal(
      await dialog(page).locator('[data-get-code-command="new-project"]:visible').textContent(),
      command('npm'),
    )
    assert.equal(await copyFrom(page, 'Copy Commands'), command('npm'))
    assert.match((await status(page).textContent()) ?? '', /^Copied the npm commands/)

    await dialog(page).getByRole('tab', { name: 'bun' }).click()
    assert.equal(
      await dialog(page).locator('[data-get-code-command="new-project"]:visible').textContent(),
      command('bun'),
    )
    let icon = await writes(page)
    await dialog(page).getByRole('button', { name: 'Copy the bun commands' }).click()
    await until(async () => (await writes(page)).length, icon.length + 1, 'the icon button copies')
    assert.equal((await writes(page)).at(-1), command('bun'))
    let links = dialog(page).locator('[data-get-code-links="new-project-links"]')
    assert.equal(await links.textContent(), linkSnippet(getCodeSetup, linkedStyleSheets('full'), true))
    await dialog(page)
      .locator('[data-get-code-panel="new-project"]')
      .getByRole('button', { name: 'Copy the stylesheet links' })
      .click()
    await until(async () => (await writes(page)).at(-1), await links.textContent(), 'the links copy')

    await dialog(page).getByRole('tab', { name: 'Existing Project' }).click()
    for (let [title, mode] of [
      ['Full preset', 'full'],
      ['Theme only', 'theme'],
      ['Fonts only', 'font'],
    ] as const) {
      await dialog(page)
        .getByRole('radio', { name: new RegExp(`^${title}`) })
        .check()
      let expected = applied()[mode]
      assert.equal(await dialog(page).locator('[data-get-code-command="existing-project"]').textContent(), expected)
      assert.equal(await copyFrom(page, 'Copy Commands'), expected, title)
      assert.equal(
        await dialog(page).locator('[data-get-code-links="existing-project-links"]').textContent(),
        linkSnippet(getCodeSetup, linkedStyleSheets(mode)),
        title,
      )
      // Only the full preset replaces the app's icons.tsx, which shadcn asks about first.
      assert.equal(await dialog(page).locator('[data-get-code-replace]').count(), mode === 'full' ? 1 : 0, title)
      // The modes that write fonts.css say which faces it loads.
      assert.equal(await dialog(page).locator('[data-get-code-fonts]').count(), mode === 'theme' ? 0 : 1, title)
      // Every mode asks before it replaces a preset file the app has with other content.
      assert.match((await dialog(page).locator('[data-get-code-keep]').textContent()) ?? '', /answer y/, title)
    }

    await dialog(page).getByRole('tab', { name: 'Theme Tokens' }).click()
    assert.equal(await dialog(page).locator('[data-get-code-theme]').textContent(), themeCss(blue))
    assert.equal(await copyFrom(page, 'Copy Theme'), themeCss(blue))
    assert.match((await status(page).textContent()) ?? '', /^Copied the theme CSS/)
  })

  it('gives Theme Tokens that take effect where the panel says to link them, also after an installed preset', async (t) => {
    // A monospace body font, whose stack the body's --font-sans takes, not the theme's own --font-mono.
    let mono = preset({ theme: 'blue', chartColor: 'blue', radius: 'large', font: 'jetbrains-mono' })
    let { page } = await openEditor(t, `${create}?preset=${encodePreset(mono)}`)
    await openGetCode(page)
    await dialog(page).getByRole('tab', { name: 'Theme Tokens' }).click()
    let instructions = await dialog(page)
      .locator('[data-get-code-panel="theme"] [data-slot="field-description"]')
      .innerText()
    assert.match(
      instructions.replace(/\s+/g, ' '),
      /a stylesheet your app links last: after theme\.css, and after preset-theme\.css and preset-fonts\.css when Get Code wrote them/,
      'the panel says to link the copy after theme.css and the preset stylesheets',
    )
    let copied = await copyFrom(page, 'Copy Theme')
    assert.equal(copied, themeCss(mono))
    // The copy names the fonts without loading a file, so the app loads the faces itself, as the panel says.
    assert.doesNotMatch(copied, /@font-face|@import|url\(/, 'the copied tokens load no font file')

    // An app with another preset's stylesheets from Get Code links theme.css, then them; the copied CSS comes last, as the panel says.
    let theme = readFileSync(new URL('../registry/lib/theme.css', import.meta.url), 'utf8')
    let installed = presetStyleSheet(resolvePreset(preset({ theme: 'violet', chartColor: 'emerald', radius: 'none' })))
    let tokens = ['--primary', '--chart-1', '--radius', '--font-sans']
    // The editor's page, done with its copy, renders each order of stylesheets.
    let app = page
    let read = async (sheets: string[]) => {
      await app.setContent(
        `<!doctype html><html><head>${sheets.map((sheet) => `<style>${sheet}</style>`).join('')}</head><body></body></html>`,
      )
      return app.evaluate(
        (names) => [
          ...names.map((name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()),
          getComputedStyle(document.body).fontFamily,
        ],
        tokens,
      )
    }
    let alone = await read([theme, copied])
    let before = await read([theme, installed])
    let after = await read([theme, installed, copied])
    assert.deepEqual(after, alone, 'the copied tokens win over the installed preset')
    for (let [index, name] of tokens.entries()) assert.notEqual(before[index], alone[index], `${name} changes`)
    assert.match(after.at(-1)!, /^["']?JetBrains Mono Variable/, 'the body text takes the chosen body font')
  })

  it('keeps a shared preset’s output after a reload and a canvas change, and leaves previews out', async (t) => {
    let { page } = await openEditor(t, `${create}?preset=${blueCode}&item=card`)
    await openGetCode(page)
    assert.equal(
      await dialog(page).locator('[data-get-code-command="new-project"]:visible').textContent(),
      command('npm'),
    )
    await page.keyboard.press('Escape')
    await dialog(page).waitFor({ state: 'hidden' })

    await page.reload()
    await hydrated(page)
    await closeWelcome(page)
    await openGetCode(page)
    assert.equal(await dialog(page).getAttribute('data-preset'), blueCode, 'after a reload')
    await page.keyboard.press('Escape')
    await dialog(page).waitFor({ state: 'hidden' })

    await page.locator('body').press('Control+p')
    let search = page.getByRole('dialog', { name: 'Open a canvas' })
    await search.waitFor()
    await page.keyboard.type('button')
    await search.getByRole('option', { name: 'Button', exact: true }).click()
    await search.waitFor({ state: 'hidden' })
    await until(async () => new URL(page.url()).searchParams.get('item'), 'button', 'the canvas changed')
    await openGetCode(page)
    assert.equal(await dialog(page).getAttribute('data-preset'), blueCode, 'on another canvas')
    await page.keyboard.press('Escape')
    await dialog(page).waitFor({ state: 'hidden' })

    // A choice under the pointer previews in the frame, but Get Code keeps the committed preset.
    await page
      .locator('[data-create-picker]')
      .getByRole('button', { name: /^Theme / })
      .click()
    let menu = page.getByRole('menu', { name: 'Theme' })
    await menu.getByRole('menuitemradio', { name: 'Violet' }).hover()
    let violet = encodePreset({ ...blue, theme: 'violet' })
    await until(() => framePreset(page), violet, 'the frame previews Violet')
    // The open picker keeps pointers from the page, so the button's own click opens Get Code.
    await getCodeButton(page).evaluate((button: HTMLButtonElement) => button.click())
    await dialog(page).waitFor()
    assert.equal(await dialog(page).getAttribute('data-preset'), blueCode, 'a preview never reaches Get Code')
    assert.equal(
      await dialog(page).locator('[data-get-code-command="new-project"]:visible').textContent(),
      command('npm'),
    )
    await until(() => framePreset(page), blueCode, 'the frame puts the committed preset back')
  })

  it('opens only for its own action, which the header asks for with a cancelable event, and gives focus back to it', async (t) => {
    let { page } = await openEditor(t, `${create}?preset=${blueCode}`)
    await page.evaluate(() => {
      let seen: { action: unknown; canceled: boolean }[] = []
      Object.assign(window, { appActions: seen })
      window.addEventListener('docs:app-action', (event) =>
        seen.push({ action: (event as Event & { action?: unknown }).action, canceled: event.defaultPrevented }),
      )
    })
    let other = await getCodeButton(page).evaluate((button) =>
      button.dispatchEvent(
        Object.assign(new Event('docs:app-action', { bubbles: true, cancelable: true }), { action: 'deploy' }),
      ),
    )
    assert.equal(other, true, 'the editor leaves another action alone')
    await new Promise((resolve) => setTimeout(resolve, 300))
    assert.equal(await dialog(page).count(), 0, 'another action opens nothing')

    await openGetCode(page)
    assert.deepEqual(
      await page.evaluate(() => (window as unknown as { appActions: unknown[] }).appActions),
      [
        { action: 'deploy', canceled: false },
        { action: 'get-code', canceled: true },
      ],
      'the header names its action, and the editor takes it',
    )
    await dialog(page).getByRole('button', { name: 'Close', exact: true }).click()
    await dialog(page).waitFor({ state: 'hidden' })
    await until(() => isFocused(getCodeButton(page)), true, 'focus returns to the button that asked')
  })

  it('waits for the header as well as the editor, and opens once the header runs late', async (t) => {
    let hold = createHold(t)
    let { page } = await open(t, `${create}?preset=${blueCode}`, { hold, holdPattern: '**/public/chrome.tsx.js' })
    let welcome = page.getByRole('dialog', { name: 'Build your own RemixCN' })
    await welcome.waitFor()
    await welcome.getByRole('button', { name: 'Get Started' }).click()
    await welcome.waitFor({ state: 'hidden' })
    await page.locator('[data-docs-app-ready]').waitFor({ state: 'attached' })
    assert.equal(await getCodeButton(page).isVisible(), false, 'Get Code waits for the header while the editor runs')

    hold.release()
    await getCodeButton(page).waitFor()
    assert.equal(await getCodeButton(page).isEnabled(), true, 'the header turns Get Code on once it runs')
    await openGetCode(page)
    assert.equal(await dialog(page).getAttribute('data-preset'), blueCode)
    await page.keyboard.press('Escape')
    await dialog(page).waitFor({ state: 'hidden' })
    await until(() => isFocused(getCodeButton(page)), true, 'focus returns to Get Code')
  })

  it('works from the keyboard, and gives focus back to its header button', async (t) => {
    let { page } = await openEditor(t, `${create}?preset=${blueCode}`)
    await getCodeButton(page).focus()
    await page.keyboard.press('Enter')
    await dialog(page).waitFor()
    assert.equal(
      await isFocused(dialog(page).getByRole('tab', { name: 'New Project' })),
      true,
      'focus starts on the tabs',
    )

    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('Enter')
    let existing = dialog(page).getByRole('tab', { name: 'Existing Project' })
    assert.equal(await existing.getAttribute('aria-selected'), 'true')

    await page.keyboard.press('Tab')
    assert.equal(
      await isFocused(dialog(page).getByRole('radio', { name: /^Full preset/ })),
      true,
      'Tab reaches the modes',
    )
    await page.keyboard.press('ArrowDown')
    let theme = dialog(page).getByRole('radio', { name: /^Theme only/ })
    assert.equal(await theme.isChecked(), true, 'the arrow keys pick a mode')
    let expected = applied().theme
    await until(
      () => dialog(page).locator('[data-get-code-command="existing-project"]').textContent(),
      expected,
      'the command follows the mode',
    )

    let copy = dialog(page).locator('[data-get-code-copy="existing-project"]')
    await copy.focus()
    await page.keyboard.press('Enter')
    await until(async () => (await writes(page)).at(-1), expected, 'Enter copies')
    assert.equal(await isFocused(copy), true, 'focus stays on the button that copied')

    await page.keyboard.press('Escape')
    await dialog(page).waitFor({ state: 'hidden' })
    await until(() => isFocused(getCodeButton(page)), true, 'focus returns to Get Code')
  })

  it('reports a copy only for the command still on screen when the clipboard answers late', async (t) => {
    let { page, problems } = await openEditor(t, `${create}?preset=${blueCode}`)
    let { answer, copied, pending, settled } = await holdClipboard(page)

    await openGetCode(page)
    let copyCommand = dialog(page).getByRole('button', { name: 'Copy Commands', exact: true })

    // Another package manager before the answer: the bun command on screen isn't marked copied.
    await copyCommand.click()
    await pending(1)
    await dialog(page).getByRole('tab', { name: 'bun' }).click()
    await answer()
    await settled()
    assert.equal(await copied(), 0, 'the bun command is not marked copied')
    assert.equal(await status(page).textContent(), '', 'no status for the npm copy')
    // Copy's drawing has a rect and Check's has none, so the pane's icon shows it wasn't marked copied.
    assert.equal(
      await dialog(page).locator('[data-get-code-copy-icon="new-project"] svg rect').count(),
      1,
      'the bun pane shows the copy icon, not the check',
    )
    assert.equal(await copyCommand.textContent(), 'Copy Commands')

    // Another pane before a refusal: nothing in the new pane is selected or reported.
    await copyCommand.click()
    await pending(2)
    await dialog(page).getByRole('tab', { name: 'Existing Project' }).click()
    await answer(true)
    await settled()
    assert.equal(await status(page).getAttribute('data-kind'), null, 'no error for the earlier pane')
    assert.equal(await page.evaluate(() => document.getSelection()?.toString() ?? ''), '', 'nothing is selected')

    // A second copy while the first waits: only the second reports.
    let theme = applied().theme
    await copyCommand.click()
    await pending(3)
    await dialog(page)
      .getByRole('radio', { name: /^Theme only/ })
      .check()
    await copyCommand.click()
    await pending(4)
    assert.equal((await writes(page)).at(-1), theme)
    await answer()
    await settled()
    assert.equal(await copied(), 0, 'the full preset copy reports nothing')
    await answer()
    await until(copied, 1, 'the theme copy says Copied')
    assert.equal(
      await dialog(page).locator('[data-get-code-copy-icon="existing-project"] svg rect').count(),
      0,
      'the copied pane shows the check icon',
    )
    assert.match((await status(page).textContent()) ?? '', /^Copied the theme only commands/)
    assert.deepEqual(problems, [])
  })

  it('reports no late copy once Back or Forward shows another preset in the open dialog', async (t) => {
    let { page, problems } = await openEditor(t, create)
    let [blueConfig, greenConfig] = ['blue', 'green'].map((theme) => preset({ theme })) as [PresetConfig, PresetConfig]
    let [blueTheme, greenTheme] = [blueConfig, greenConfig].map(encodePreset)
    await chooseTheme(page, 'Blue')
    await page.locator('body').press('Control+p')
    let search = page.getByRole('dialog', { name: 'Open a canvas' })
    await search.waitFor()
    await page.keyboard.type('button')
    await search.getByRole('option', { name: 'Button', exact: true }).click()
    await search.waitFor({ state: 'hidden' })
    await until(async () => new URL(page.url()).searchParams.get('item'), 'button', 'the canvas changed')
    await chooseTheme(page, 'Green')

    let { answer, copied, pending, settled } = await holdClipboard(page)
    await openGetCode(page)
    let copyCommand = dialog(page).getByRole('button', { name: 'Copy Commands', exact: true })
    let shownCommand = () => dialog(page).locator('[data-get-code-command="new-project"]:visible').textContent()

    // Back shows Blue while the Green copy waits: its success doesn't mark the Blue command copied.
    await copyCommand.click()
    await pending(1)
    await page.goBack()
    await until(() => dialog(page).getAttribute('data-preset'), blueTheme, 'Back shows Blue in the dialog')
    assert.equal(await shownCommand(), command('npm', blueConfig))
    await answer()
    await settled()
    assert.equal(await copied(), 0, 'the Blue command is not marked copied')
    assert.equal(await status(page).textContent(), '', 'no status for the Green copy')

    // Forward shows Green while the Blue copy waits: its refusal selects nothing and reports nothing.
    await copyCommand.click()
    await pending(2)
    await page.goForward()
    await until(() => dialog(page).getAttribute('data-preset'), greenTheme, 'Forward shows Green in the dialog')
    assert.equal(await shownCommand(), command('npm', greenConfig))
    await answer(true)
    await settled()
    assert.equal(await status(page).getAttribute('data-kind'), null, 'no error for the Blue copy')
    assert.equal(await page.evaluate(() => document.getSelection()?.toString() ?? ''), '', 'nothing is selected')

    // A copy of the preset on screen still reports.
    await copyCommand.click()
    await pending(3)
    await answer()
    await until(copied, 1, 'the Green copy says Copied')
    assert.deepEqual(problems, [])
  })

  it('selects the text and says how to copy it when the clipboard refuses', async (t) => {
    let { page } = await openEditor(t, `${create}?preset=${blueCode}`, { clipboard: 'reject' })
    await openGetCode(page)
    await dialog(page).getByRole('button', { name: 'Copy Commands', exact: true }).click()
    await until(() => status(page).getAttribute('data-kind'), 'error', 'a refused copy is an error')
    assert.match((await status(page).textContent()) ?? '', /didn’t let|didn't let/)
    assert.equal(
      await page.evaluate(() => document.getSelection()?.toString()),
      command('npm'),
      'the command is selected',
    )
    assert.equal(await dialog(page).getByRole('button', { name: 'Copied', exact: true }).count(), 0)
  })

  it('fits a phone at 320px with text at 200%, passes axe-core in both themes, and hides without JavaScript', async (t) => {
    let { page, problems } = await openEditor(t, create, { width: 320 })
    await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))
    await openGetCode(page)
    for (let tab of ['New Project', 'Existing Project', 'Theme Tokens']) {
      await dialog(page).getByRole('tab', { name: tab }).click()
      let overflow = await dialog(page).evaluate((node) => node.scrollWidth - node.clientWidth)
      assert.equal(overflow, 0, `${tab} doesn't scroll sideways`)
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, `${tab}: the page`)
    }
    assert.deepEqual(problems, [])

    for (let colorScheme of ['light', 'dark'] as const) {
      // The default preset, as the editor's own axe-core check uses: the frame's canvas belongs to its own checks.
      let opened = await openEditor(t, create, { colorScheme })
      await openGetCode(opened.page)
      for (let tab of ['New Project', 'Existing Project', 'Theme Tokens']) {
        await dialog(opened.page).getByRole('tab', { name: tab }).click()
        assert.deepEqual(await findAccessibilityViolations(opened.page), [], `${tab} in ${colorScheme}`)
      }
    }

    let { page: still } = await open(t, create, { javaScript: false })
    assert.equal(await still.locator('[data-docs-app-action]').isVisible(), false, 'Get Code waits for the editor')
  })
})
