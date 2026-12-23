import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { featuredBlocks } from '../apps/docs/app/blocks.ts'
import { highlightColors } from '../apps/docs/app/public/highlight.ts'
import type { Tone } from '../apps/docs/app/public/highlight.ts'
import { installedSources } from '../apps/docs/app/reference.ts'
import { href } from '../apps/docs/app/site.ts'
import { guideCommands } from '../apps/docs/app/content/cli.tsx'
import { registriesEntry } from '../apps/docs/app/install.ts'
import { createHold } from './held-entry.ts'
import { button, hydrated, open, useSiteBuild, viewCode, visit } from './site.ts'
import type { Page } from './site.ts'

useSiteBuild()

const dialog = href('docs/components/dialog/')
const cli = href('docs/cli/')
const mcp = href('docs/mcp/')
const registry = href('docs/registry/')
const registryExamples = href('docs/registry/examples/')
// Featured shows Sidebar 07 in the gallery's viewer without Sidebar 13, whose
// preview opens a dialog that takes focus from the page when its frame loads
// (https://github.com/janhesters/remixcn/issues/436#issuecomment-7400774589).
// Its previews load as empty pages in the Code view test: WebKit runs each
// same-origin frame on the page's main thread, and Dashboard 01 hydrating
// there held the page for up to 15 seconds under shard load, past each step's
// five-second wait (#542).
const featured = href('blocks/')
const featuredPreviews = featuredBlocks.map((block) => block.preview)

type Scheme = 'light' | 'dark'
type Locator = ReturnType<Page['locator']>

/** The color a tone paints in a scheme, as the browser computes `rgb(…)` from its hex value. */
function toneColor(tone: Tone, scheme: Scheme) {
  let [light, dark] = /^light-dark\((#\w+), (#\w+)\)$/.exec(highlightColors[tone])!.slice(1)
  let hex = scheme === 'light' ? light! : dark!
  let [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16))
  return `rgb(${r}, ${g}, ${b})`
}

/** A source pane by its title. */
function pane(scope: Page | Locator, title: string | RegExp) {
  let page = 'page' in scope ? scope.page() : scope
  return scope
    .locator('[data-docs-source]')
    .filter({ has: page.locator('[data-slot="code-block-title"]').filter({ hasText: title }) })
    .first()
}

/** The shadcn command a component page's Command panel shows first, also without scripting. */
function command(page: Page) {
  return page
    .locator('[data-docs-source]')
    .filter({ has: page.getByRole('button', { name: 'Copy the shadcn install command', exact: true }) })
    .first()
}

/** Each tone a pane or a peek shows, with the color it paints, and the color of its plain text. */
async function paintedTones(locator: Locator) {
  return locator.evaluate((element) => {
    let code = element.matches('[data-docs-code-peek]')
      ? element
      : element.querySelector('[data-slot="code-block-code"]')!
    let tones: Record<string, string> = {}
    for (let piece of code.querySelectorAll<HTMLElement>('[data-tone]'))
      tones[piece.dataset.tone!] ??= getComputedStyle(piece).color
    // A piece's row, by where it starts: the pieces of one line share it.
    let rows = new Set(
      [...code.querySelectorAll('[data-tone]')].map((piece) => Math.round(piece.getClientRects()[0]?.top ?? 0)),
    )
    let lines = (code.textContent ?? '').replace(/\n$/, '').split('\n').length
    return { tones, plain: getComputedStyle(code).color, rows: rows.size, lines }
  })
}

/**
 * Asserts that a pane shows each of the tones, in their colors for the
 * scheme, apart from its plain text, and that its pieces sit on the code's
 * own lines, not each on a row of its own.
 */
async function assertColored(locator: Locator, tones: Tone[], scheme: Scheme, what: string) {
  let painted = await paintedTones(locator)
  assert.ok(painted.rows <= painted.lines, `${what}: ${painted.rows} rows of pieces on ${painted.lines} lines`)
  for (let tone of tones) {
    assert.equal(painted.tones[tone], toneColor(tone, scheme), `${what}: ${tone} in ${scheme}`)
    assert.notEqual(painted.tones[tone], painted.plain, `${what}: ${tone} stands out`)
  }
}

async function toneCount(locator: Locator) {
  return locator.locator('[data-tone]').count()
}

async function clipboardWrites(page: Page) {
  return page.evaluate(() => (window as unknown as { clipboardWrites: string[] }).clipboardWrites)
}

/** Waits until the page recorded a clipboard write. */
async function clipboardWritten(page: Page) {
  await page.waitForFunction(
    () => (window as unknown as { clipboardWrites: string[] }).clipboardWrites.length > 0,
    null,
    { timeout: 5_000 },
  )
}

/** Runs a step of a test, and names it when it fails, such as a wait that never saw its state. */
async function step<T>(name: string, action: Promise<T>): Promise<T> {
  try {
    return await action
  } catch (error) {
    throw new Error(`${name}: ${error instanceof Error ? error.message : String(error)}`, { cause: error })
  }
}

/** Waits until an element holds the page's focus, where the next key goes. */
async function hasFocus(locator: Locator) {
  let element = await locator.elementHandle()
  await locator.page().waitForFunction((target) => target === document.activeElement, element, { timeout: 5_000 })
}

/**
 * Waits until the page's stylesheets apply. A held page shows its source
 * before they do, and then hides it while the script may still run, and a
 * selection made in text that hides reads empty.
 */
async function stylesApplied(page: Page) {
  await page.waitForFunction(
    () => [...document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')].every((link) => link.sheet),
    null,
    { timeout: 5_000 },
  )
}

/**
 * Selects the code's text from one offset to another, as a reader drags
 * across it, and gives the text the selection holds.
 */
async function selectText(code: Locator, start: number, end: number) {
  return code.evaluate(
    (element, [start, end]) => {
      let walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
      let seen = 0
      let points: Array<[Node, number]> = []
      for (let node = walker.nextNode(); node && points.length < 2; node = walker.nextNode()) {
        let length = (node as Text).length
        for (let at of [start, end].slice(points.length)) {
          if (at > seen + length) break
          points.push([node, at - seen])
        }
        seen += length
      }
      let [[anchor, anchorOffset], [focus, focusOffset]] = points as [[Node, number], [Node, number]]
      document.getSelection()!.setBaseAndExtent(anchor, anchorOffset, focus, focusOffset)
      return document.getSelection()!.toString()
    },
    [start, end],
  )
}

/**
 * The text the page's selection holds, and where its ends sit in the
 * element's text, counted in characters, or undefined outside it.
 */
async function selectionIn(code: Locator) {
  return code.evaluate((element) => {
    let selection = document.getSelection()!
    let at = (node: Node | null, offset: number) => {
      if (!node || !element.contains(node)) return undefined
      let before = document.createRange()
      before.setStart(element, 0)
      before.setEnd(node, offset)
      return before.toString().length
    }
    let range = selection.rangeCount > 0 ? selection.getRangeAt(0) : undefined
    return {
      text: selection.toString(),
      start: range && at(range.startContainer, range.startOffset),
      end: range && at(range.endContainer, range.endOffset),
    }
  })
}

/**
 * Whether the page paints the selection in the element: the pixels under it
 * change once it's gone. It removes the selection, so it comes last. WebKit
 * keeps a selection in text that hides and shows again but paints it no more
 * (https://github.com/janhesters/remixcn/issues/1048).
 */
async function paintsSelection(code: Locator) {
  let page = code.page()
  let clip = await code.evaluate(() => {
    let range = document.getSelection()!.getRangeAt(0)
    window.scrollBy(0, range.getBoundingClientRect().top - 100)
    let { x, y, width, height } = range.getBoundingClientRect()
    let top = Math.max(y, 0)
    return { x, y: top, width, height: Math.min(y + height, window.innerHeight) - top }
  })
  let selected = await page.screenshot({ clip })
  await code.evaluate(() => document.getSelection()!.removeAllRanges())
  let cleared = await page.screenshot({ clip })
  return !selected.equals(cleared)
}

/** Waits until a Code view's file button is the current one and its pane shows, and gives the pane. */
async function chosen(button: Locator, shown: Locator) {
  let element = await button.elementHandle()
  await button
    .page()
    .waitForFunction((target) => target?.getAttribute('aria-current') === 'true', element, { timeout: 5_000 })
  await shown.waitFor({ state: 'visible' })
  return shown
}

describe('the code colors', () => {
  for (let scheme of ['light', 'dark'] as const) {
    it(`color Button's usage, View Code and install commands on load, and a Manual file once it opens, in ${scheme}`, async (t) => {
      let { page, problems } = await open(t, button, { colorScheme: scheme })

      await assertColored(pane(page, /^Usage$/), ['keyword', 'string', 'tag'], scheme, 'Usage')
      await assertColored(command(page), ['name'], scheme, 'Command')
      await assertColored(
        page.locator('[data-docs-code-peek]').first(),
        ['comment', 'keyword'],
        scheme,
        'the closed View Code',
      )
      await viewCode(page, 'ButtonDemo')
      await assertColored(pane(page, /^ButtonDemo$/), ['comment', 'keyword', 'tag'], scheme, 'the open View Code')

      let source = installedSources(['button']).find((file) => file.path === 'registry/ui/button.tsx')!
      await page.getByRole('tab', { name: 'Manual' }).click()
      let file = page.locator(`[data-docs-file="${source.installsTo}"]`)
      // The page carries the file as text, and colors it once it shows.
      assert.equal(await toneCount(file.locator('[data-slot="code-block-code"]')), 0)
      await file.locator('summary').focus()
      await page.keyboard.press('Enter')
      await file.locator('[data-slot="code-block-code"] [data-tone]').first().waitFor()
      await assertColored(file, ['keyword', 'string', 'name', 'comment'], scheme, 'button.tsx')
      assert.equal(await file.locator('[data-slot="code-block-code"]').textContent(), source.code)

      await file.getByRole('button', { name: `Copy the source of ${source.installsTo}` }).click()
      assert.deepEqual(await clipboardWrites(page), [source.code])
      assert.deepEqual(problems, [])
    })
  }

  it('color the CLI, MCP and registry guides by language, keep help text plain, and copy each pane exactly', async (t) => {
    let { page, problems } = await open(t, cli)
    await assertColored(pane(page, /^Terminal$/), ['name'], 'light', 'a CLI command')
    let entry = pane(page, /^components\.json$/)
    await assertColored(entry, ['attribute', 'string'], 'light', 'the registries entry')
    await entry.getByRole('button', { name: 'Copy the registries entry' }).click()
    let add = page
      .locator('[data-docs-source]')
      .filter({ has: page.getByRole('button', { name: 'Copy the add command', exact: true }) })
      .first()
    await add.getByRole('button', { name: 'Copy the add command', exact: true }).click()
    let [entryText, addText] = await clipboardWrites(page)
    assert.equal(entryText, await entry.locator('[data-slot="code-block-code"]').textContent())
    assert.equal(entryText, registriesEntry)
    assert.equal(addText, await add.locator('[data-slot="code-block-code"]').textContent())
    assert.equal(addText, guideCommands.add)

    await page.goto(mcp)
    await assertColored(pane(page, 'Codex: ~/.codex/config.toml'), ['tag', 'attribute', 'string'], 'light', 'TOML')
    await assertColored(pane(page, /^tools\/call: find Dialog$/), ['attribute', 'string'], 'light', 'a tool call')

    await page.goto(registry)
    await assertColored(pane(page, /^registry\.json, one item$/), ['attribute', 'string'], 'light', 'registry.json')

    await page.goto(registryExamples)
    await assertColored(pane(page, /^registry\/lib\/theme\.css$/), ['keyword', 'tag', 'attribute'], 'light', 'CSS')
    await assertColored(pane(page, /^registry\/ui\/button\.tsx$/), ['keyword', 'string', 'tag'], 'light', 'TSX')
    await assertColored(pane(page, /^serve\.mjs$/), ['keyword', 'string'], 'light', 'JavaScript')
    await assertColored(pane(page, /^Output$/), ['tag', 'attribute', 'string'], 'light', 'HTML output')
    assert.equal(await toneCount(pane(page, /^LICENSE$/)), 0, 'a license stays plain')
    assert.equal(await toneCount(pane(page, /^my-registry\/$/)), 0, 'a file tree stays plain')
    assert.deepEqual(problems, [])
  })

  it("color a block's files once its Code view shows them by keyboard, in dark too, and copy each exactly", async (t) => {
    let { page, problems } = await open(t, featured, { colorScheme: 'dark', empty: featuredPreviews })
    let block = featuredBlocks.find((candidate) => candidate.name === 'sidebar-07')!
    let entry = page.locator(`[data-docs-block="${block.name}"]`)

    let files = entry.locator('[data-docs-block-code]')
    assert.equal(await toneCount(files.locator('[data-slot="code-block-code"]')), 0)
    let codeTab = entry.getByRole('tab', { name: 'Code' })
    await codeTab.focus()
    await step('the Code tab takes focus', hasFocus(codeTab))
    await page.keyboard.press('Enter')

    let tree = entry.getByRole('navigation', { name: `Files of ${block.title}` })
    for (let [index, file] of block.files.entries()) {
      let button = tree.getByRole('button', { name: file.installsTo, exact: true })
      await button.focus()
      await step(`${file.installsTo}'s button takes focus`, hasFocus(button))
      await page.keyboard.press('Enter')
      let shown = await step(`Enter chooses ${file.installsTo}`, chosen(button, pane(files, file.installsTo)))
      let code = shown.locator('[data-slot="code-block-code"]')
      await step(`${file.installsTo} is colored`, code.locator('[data-tone]').first().waitFor())
      if (index === 0) await assertColored(shown, ['keyword', 'string', 'tag', 'attribute'], 'dark', file.installsTo)
      assert.equal(await code.textContent(), file.code, file.installsTo)
    }

    let first = block.files[0]!
    let firstButton = tree.getByRole('button', { name: first.installsTo, exact: true })
    await firstButton.click()
    let shown = await step(
      `a click chooses ${first.installsTo} again`,
      chosen(firstButton, pane(files, first.installsTo)),
    )
    let copy = shown.getByRole('button', { name: `Copy the ${first.installsTo} source` })
    await step(`${first.installsTo}'s Copy button shows`, copy.waitFor())
    await copy.click()
    await step(`Copy writes ${first.installsTo}`, clipboardWritten(page))
    assert.deepEqual(await clipboardWrites(page), [first.code])
    assert.deepEqual(problems, [])
  })

  it('color a Manual file on a page Remix opened in place, and copy that page’s file', async (t) => {
    let { page, problems } = await open(t, button)
    await page.getByRole('tab', { name: 'Manual' }).click()
    let theme = installedSources(['button']).find((file) => file.path === 'registry/lib/theme.css')!
    let buttonFile = page.locator(`[data-docs-file="${theme.installsTo}"]`)
    await buttonFile.locator('summary').click()
    await buttonFile.locator('[data-slot="code-block-code"] [data-tone]').first().waitFor()

    await page.locator('[data-docs-sidebar]').getByRole('link', { name: 'Dialog', exact: true }).click()
    await page.waitForURL(`**${dialog}`)
    await page.getByRole('heading', { level: 1, name: 'Dialog' }).waitFor()
    await page.getByRole('tab', { name: 'Manual' }).click()
    let source = installedSources(['dialog']).find((file) => file.path === 'registry/ui/dialog.tsx')!
    let file = page.locator(`[data-docs-file="${source.installsTo}"]`)
    await file.locator('summary').click()
    await file.locator('[data-slot="code-block-code"] [data-tone]').first().waitFor()
    assert.equal(await file.locator('[data-slot="code-block-code"]').textContent(), source.code)
    await file.getByRole('button', { name: `Copy the source of ${source.installsTo}` }).click()
    assert.deepEqual(await clipboardWrites(page), [source.code])
    assert.deepEqual(problems, [])
  })

  it("scroll long colored lines inside their pane at 390px, so the page doesn't scroll sideways", async (t) => {
    let { page } = await open(t, registryExamples, { width: 390 })
    let wide = async (locator: Locator) =>
      locator.locator('pre[data-slot="code-block-content"]').evaluate((pre) => pre.scrollWidth > pre.clientWidth)
    assert.ok(await wide(pane(page, /^registry\/ui\/button\.tsx$/)), 'a long line runs past the pane')
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390)

    await visit(page, dialog)
    await page.getByRole('tab', { name: 'Manual' }).click()
    let source = installedSources(['dialog']).find((file) => file.path === 'registry/ui/dialog.tsx')!
    let file = page.locator(`[data-docs-file="${source.installsTo}"]`)
    await file.locator('summary').click()
    await file.locator('[data-slot="code-block-code"] [data-tone]').first().waitFor()
    assert.ok(await wide(file), 'a long line of a Manual file runs past its pane')
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390)
  })
})

describe('before the script runs', () => {
  it('shows the Manual files as plain text two seconds in, and keeps the file a keyboard reader opened, and its focus, once the tabs run', async (t) => {
    // Created before anything awaits, so its teardown settles the held entry even if the test fails first.
    let hold = createHold(t)
    let { page, problems } = await open(t, button, { hold, width: 390 })
    let source = installedSources(['button']).find((file) => file.path === 'registry/ui/button.tsx')!
    let file = page.locator(`[data-docs-file="${source.installsTo}"]`)
    let code = file.locator('[data-slot="code-block-code"]')

    await page.getByRole('heading', { level: 3, name: 'Manual' }).waitFor({ state: 'visible' })
    assert.equal(await page.locator('html[data-ready]').count(), 0, 'the page has not hydrated yet')
    assert.equal(await page.locator('[data-docs-install-tabs]').isVisible(), false, 'the tabs that do nothing yet hide')
    await file.locator('summary').focus()
    await page.keyboard.press('Enter')
    await page.keyboard.press('Tab')
    assert.ok(await code.isVisible())
    assert.equal(await code.textContent(), source.code)
    assert.equal(await toneCount(code), 0)
    let focused = await page.evaluate(() => {
      document.activeElement?.setAttribute('data-test-focused', '')
      return document.activeElement !== document.body
    })
    assert.ok(focused, 'Tab focuses something in the open file')

    hold.release()
    await hydrated(page)
    await code.locator('[data-tone]').first().waitFor()
    assert.equal(await page.getByRole('tab', { name: 'Manual' }).getAttribute('aria-selected'), 'true')
    assert.ok(await code.isVisible(), 'the open file stays in view')
    assert.equal(await code.textContent(), source.code)
    assert.ok(
      await page.evaluate(() => document.activeElement?.hasAttribute('data-test-focused') ?? false),
      'focus stays where the reader left it',
    )
    await page.getByRole('tab', { name: 'Command' }).click()
    assert.equal(await code.isVisible(), false, 'the tabs pick the panel from then on')
    assert.deepEqual(problems, [])
  })
  it('keeps the text a reader selected in an open Manual file once its colors load', async (t) => {
    let hold = createHold(t)
    let { page, problems } = await open(t, button, { hold })
    let source = installedSources(['button']).find((file) => file.path === 'registry/ui/button.tsx')!
    let file = page.locator(`[data-docs-file="${source.installsTo}"]`)
    let code = file.locator('[data-slot="code-block-code"]')

    await step("the page's stylesheets apply", stylesApplied(page))
    await page.getByRole('heading', { level: 3, name: 'Manual' }).waitFor({ state: 'visible' })
    await file.locator('summary').click()
    assert.equal(await toneCount(code), 0)
    let selected = await selectText(code, 40, 400)
    assert.equal(selected, source.code.slice(40, 400))

    hold.release()
    await hydrated(page)
    await step('the open file is colored', code.locator('[data-tone]').first().waitFor())
    assert.deepEqual(await selectionIn(code), { text: selected, start: 40, end: 400 }, 'the selection stays as it was')
    assert.equal(await code.textContent(), source.code)
    assert.deepEqual(problems, [])
  })

  it("keeps the text a reader selected in Sidebar 07's file once the viewer runs and its Code view colors it", async (t) => {
    let hold = createHold(t)
    let { page, problems } = await open(t, featured, { hold, empty: featuredPreviews })
    let block = featuredBlocks.find((candidate) => candidate.name === 'sidebar-07')!
    let first = block.files[0]!
    let entry = page.locator(`[data-docs-block="${block.name}"]`)
    let code = pane(entry.locator('[data-docs-block-code]'), first.installsTo).locator('[data-slot="code-block-code"]')

    await step("the page's stylesheets apply", stylesApplied(page))
    await step('the source shows once the viewer is late', code.waitFor({ state: 'visible' }))
    assert.equal(await toneCount(code), 0)
    let selected = await selectText(code, 40, 400)
    assert.equal(selected, first.code.slice(40, 400))

    hold.release()
    await hydrated(page)
    // A pointer press, as a reader keeps a selection in WebKit: there a focus
    // move by Tab or script clears the page's selection, even on a bare page
    // (https://github.com/janhesters/remixcn/issues/1048#issuecomment-7564030963).
    // The keyboard path is the Code view test above.
    let codeTab = entry.getByRole('tab', { name: 'Code' })
    await codeTab.click()
    await step('the Code tab takes focus', hasFocus(codeTab))
    await step(`${first.installsTo} is colored`, code.locator('[data-tone]').first().waitFor())
    assert.deepEqual(await selectionIn(code), { text: selected, start: 40, end: 400 }, 'the selection stays as it was')
    assert.equal(await code.textContent(), first.code)
    assert.ok(await paintsSelection(code), 'the selection shows')
    assert.deepEqual(problems, [])
  })
})

describe('without JavaScript', () => {
  it('colors the short panes on the server, and shows long files as plain text that opens with View Code', async (t) => {
    let { page } = await open(t, button, { javaScript: false })
    await assertColored(pane(page, /^Usage$/), ['keyword', 'string', 'tag'], 'light', 'Usage')
    await assertColored(command(page), ['name'], 'light', 'Command')

    let source = installedSources(['button']).find((file) => file.path === 'registry/ui/button.tsx')!
    let file = page.locator(`[data-docs-file="${source.installsTo}"]`)
    await file.locator('summary').click()
    let code = file.locator('[data-slot="code-block-code"]')
    assert.ok(await code.isVisible())
    assert.equal(await code.textContent(), source.code)
    assert.equal(await toneCount(code), 0)
  })
})
