import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'
import type { BrowserContext } from 'playwright'

import { findAccessibilityViolations } from './accessibility.ts'
import { createReferencesExamples } from './fixtures/references/server.tsx'

// Pages open with reduced motion, so folders and rows open in 0s.
async function open(t: TestContext, { hydrate = true } = {}) {
  let examples = await createReferencesExamples()
  t.after(() => void examples.close())

  let server = await createTestServer(examples.fetch)
  // The runner runs cleanups in the order they were added, and t.serve() adds the
  // close of its page and server. So the contexts a test opens beside that page
  // close first: a connection one keeps open would hold the server's close (#93).
  let contexts: BrowserContext[] = []
  t.after(() => Promise.all(contexts.map((context) => context.close())))
  let page = await t.serve(server)
  let errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(String(error)))
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/')
  if (hydrate) await page.locator('html[data-ready]').waitFor({ state: 'attached' })

  async function newPage(options: { javaScriptEnabled?: boolean; hasTouch?: boolean }) {
    let context = await page
      .context()
      .browser()!
      .newContext({ ...options, baseURL: server.baseUrl })
    contexts.push(context)
    let next = await context.newPage()
    await next.emulateMedia({ reducedMotion: 'reduce' })
    await next.goto('/')
    if (options.javaScriptEnabled !== false) await next.locator('html[data-ready]').waitFor({ state: 'attached' })
    return next
  }

  return { page, server, errors, newPage }
}

type Page = Awaited<ReturnType<typeof open>>['page']
type Locator = ReturnType<Page['locator']>

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`).first()
}

function focusedText(page: Page) {
  return page.evaluate(() => document.activeElement?.textContent?.trim())
}

/** The text of the focused element, or of its row for a tree item, without its branch. */
function focusedItem(page: Page) {
  return page.evaluate(() => {
    let item = document.activeElement
    return (item?.querySelector(':scope > [data-slot="file-tree-row"]') ?? item)?.textContent?.trim()
  })
}

/** Each tree item's row text, then its aria-expanded or other attribute. */
function treeItems(tree: Locator, attribute = 'aria-expanded') {
  return tree
    .locator('[role="treeitem"]')
    .evaluateAll(
      (nodes, name) =>
        nodes.map((node) =>
          `${node.querySelector(':scope > [data-slot="file-tree-row"]')?.textContent} ${node.getAttribute(name) ?? ''}`.trim(),
        ),
      attribute,
    )
}

/** The row of the tree item with this name, where a press lands. */
function rowOf(tree: Locator, name: string) {
  return tree.getByRole('treeitem', { name, exact: true }).locator(':scope > [data-slot="file-tree-row"]')
}

function isOpen(card: ReturnType<Page['locator']>) {
  return card.evaluate((element) => element.matches(':popover-open'))
}

/** What the server renders for each row, which hydration must keep. */
function states(page: Page) {
  return page
    .locator('[role="treeitem"], [data-slot="sources-trigger"], [data-slot="inline-citation-card-trigger"], a')
    .evaluateAll((nodes) =>
      nodes.map((node) =>
        [
          node.localName,
          node.getAttribute('aria-expanded'),
          node.getAttribute('aria-current'),
          node.getAttribute('aria-selected'),
          node.getAttribute('href'),
          (node.querySelector(':scope > [data-slot="file-tree-row"]') ?? node).textContent?.trim().slice(0, 30),
        ].join(' '),
      ),
    )
}

describe('Sources examples', () => {
  it('keep the server HTML through hydration, without console errors', async (t) => {
    let { page, errors, newPage } = await open(t)
    let hydrated = await states(page)
    let still = await newPage({ javaScriptEnabled: false })
    assert.deepEqual(hydrated, await states(still))
    assert.deepEqual(errors, [])
  })

  it('open and close the list with Enter and Space, and link each unique source in a new tab', async (t) => {
    let { page } = await open(t)
    let sources = example(page, 'Sources')
    let trigger = sources.getByRole('button', { name: 'Used 3 sources' })
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true')

    let links = sources.getByRole('link')
    assert.deepEqual(await links.evaluateAll((nodes) => nodes.map((node) => node.textContent)), [
      'Install the starter | docs.example.com (opens in a new tab)',
      'create-starter | registry.example.org (opens in a new tab)',
      'example.net (opens in a new tab)',
    ])
    for (let link of await links.all()) {
      assert.equal(await link.getAttribute('target'), '_blank')
      assert.equal(await link.getAttribute('rel'), 'noreferrer')
    }

    await trigger.focus()
    await page.keyboard.press('Enter')
    await links.first().waitFor({ state: 'hidden' })
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
    await page.keyboard.press(' ')
    await links.first().waitFor()
    await page.keyboard.press('Tab')
    assert.equal(await focusedText(page), 'Install the starter | docs.example.com (opens in a new tab)')
  })

  it('play the demo: the text first, then one source at a time, with the repeat shown once', async (t) => {
    let { page } = await open(t)
    let demo = example(page, 'Sources demo')
    let replay = demo.getByRole('button', { name: 'Replay' })
    await replay.click()

    await demo.getByRole('button', { name: 'Used 1 source' }).waitFor()
    await demo.getByRole('button', { name: 'Used 2 sources' }).waitFor()
    await demo.getByRole('button', { name: 'Used 3 sources' }).waitFor({ timeout: 10_000 })
    assert.ok((await demo.textContent())?.includes('Run pnpm create starter'))
    assert.equal(await focusedText(page), 'Replay')
  })

  it('link only http and https URLs, and show markup in a title as text', async (t) => {
    let { page } = await open(t)
    let unsafe = example(page, 'Unsafe URLs')
    assert.deepEqual(
      await unsafe.getByRole('link').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href'))),
      ['https://docs.example.com/%3Cb%3Etags%3C/b%3E', 'http://plain.example.com/page'],
    )
    assert.equal(await unsafe.locator('img, b').count(), 0)
    for (let name of ['A script link', 'A data link', 'not a url']) await unsafe.getByText(name).waitFor()
  })

  it('hide the row while the demo has no source yet, and keep a row opened during the reply open', async (t) => {
    let { page } = await open(t)
    let demo = example(page, 'Sources demo')
    let row = demo.locator('[data-slot="sources-trigger"]')
    await demo.getByRole('button', { name: 'Replay' }).click()
    await row.waitFor({ state: 'hidden' })

    await demo.getByRole('button', { name: 'Used 1 source' }).click()
    await demo.getByRole('button', { name: 'Used 3 sources' }).waitFor({ timeout: 10_000 })
    assert.equal(await row.getAttribute('aria-expanded'), 'true')
    assert.equal(await demo.getByRole('link').count(), 3)
  })

  it('without JavaScript, show working links in an open row and keep a closed one in the page', async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    let still = await newPage({ javaScriptEnabled: false })
    let server = still.locator('[data-server-only]')

    let link = server.getByRole('link', { name: 'Install the starter' })
    assert.equal(await link.isVisible(), true)
    assert.equal(await link.getAttribute('href'), 'https://docs.example.com/install')

    let closed = server.locator('a', { hasText: 'Kept in the page' })
    assert.equal(await closed.count(), 1)
    assert.equal(await closed.isVisible(), false)
    let trigger = server.getByRole('button', { name: 'Used 1 more source' })
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
  })

  it('in right-to-left text, put the globe right of the title and mirror the arrow left of a link', async (t) => {
    let { page } = await open(t)
    let trigger = page.getByRole('button', { name: 'المصادر المستخدمة: 2' })
    let box = (await trigger.boundingBox())!
    let globe = (await trigger.locator('svg').boundingBox())!
    assert.ok(globe.x + globe.width / 2 > box.x + box.width / 2, 'the globe starts the row, on the right')

    let link = page.getByRole('link', { name: 'تثبيت المشروع' })
    let line = (await link.boundingBox())!
    let arrow = link.locator('svg')
    let end = (await arrow.boundingBox())!
    assert.ok(end.x + end.width / 2 < line.x + line.width / 2, 'the arrow ends the link, on the left')
    assert.equal(await arrow.evaluate((node) => getComputedStyle(node).transform), 'matrix(-1, 0, 0, 1, 0, 0)')
  })
})

describe('Inline Citation examples', () => {
  it('open the card on keyboard focus, let Tab reach its link, and close it with Escape', async (t) => {
    let { page } = await open(t)
    let citation = example(page, 'Inline citation')
    let chip = citation.getByRole('link', { name: 'docs.example.com (opens in a new tab)' }).first()
    let card = citation.locator('[data-slot="inline-citation-card-body"]').first()

    await chip.focus()
    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Tab')
    await page.waitForFunction((node) => node.matches(':popover-open'), await card.elementHandle())
    await page.keyboard.press('Tab')
    assert.equal(await focusedText(page), 'docs.example.com (opens in a new tab)')
    assert.ok(await card.evaluate((node) => node.contains(document.activeElement)))

    await page.keyboard.press('Escape')
    await page.waitForFunction((node) => !node.matches(':popover-open'), await card.elementHandle())
    assert.ok(await chip.evaluate((node) => node === document.activeElement))
  })

  it('open the card while the mouse rests on the chip, and keep it while the mouse moves onto it', async (t) => {
    let { page } = await open(t)
    let citation = example(page, 'Inline citation')
    let card = citation.locator('[data-slot="inline-citation-card-body"]').first()

    await citation.locator('[data-slot="inline-citation-card-trigger"]').first().hover()
    await page.waitForFunction((node) => node.matches(':popover-open'), await card.elementHandle())
    await card.getByText('Streaming responses').hover()
    await page.waitForTimeout(300)
    assert.equal(await isOpen(card), true)
    await page.mouse.move(0, 0)
    await page.waitForFunction((node) => !node.matches(':popover-open'), await card.elementHandle())
  })

  it('open the card on the first tap, and follow the link on the second', async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    let touch = await newPage({ hasTouch: true })
    let citation = example(touch, 'Inline citation')
    let chip = citation.locator('[data-slot="inline-citation-card-trigger"]').first()
    let card = citation.locator('[data-slot="inline-citation-card-body"]').first()

    await chip.tap()
    await touch.waitForFunction((node) => node.matches(':popover-open'), await card.elementHandle())
    assert.equal(new URL(touch.url()).pathname, '/')
    await card.getByText('How the server sends a page').waitFor()

    // The source's site is made up, so the browser gets a page of its own.
    await touch
      .context()
      .route('https://docs.example.com/**', (route) =>
        route.fulfill({ contentType: 'text/html', body: '<title>Streaming responses</title>' }),
      )
    let opened = touch.context().waitForEvent('page')
    await chip.tap()
    let tab = await opened
    await tab.waitForLoadState()
    assert.equal(tab.url(), 'https://docs.example.com/guides/streaming')
    await tab.close()
  })

  it('open the card of a chip without a link from its button with Enter', async (t) => {
    let { page } = await open(t)
    let citation = example(page, 'Chip without a link')
    let chip = citation.getByRole('button', { name: 'javascript:alert(1)' })
    let card = citation.locator('[data-slot="inline-citation-card-body"]')

    assert.equal(await citation.getByRole('link').count(), 0)
    await chip.focus()
    await page.keyboard.press('Escape')
    await page.waitForFunction((node) => !node.matches(':popover-open'), await card.elementHandle())
    await page.keyboard.press('Enter')
    await page.waitForFunction((node) => node.matches(':popover-open'), await card.elementHandle())
    assert.equal(await chip.getAttribute('aria-expanded'), 'true')
  })

  it('keep each citation in its paragraph and the chip a working link without JavaScript', async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    let still = await newPage({ javaScriptEnabled: false })
    let citation = example(still, 'Inline citation')

    assert.equal(await citation.locator('p [data-slot="inline-citation-card-body"]').count(), 3)
    assert.equal(await citation.locator('[data-slot="inline-citation-card-body"]').first().isVisible(), false)
    assert.equal(
      await citation.locator('[data-slot="inline-citation-card-trigger"]').first().getAttribute('href'),
      'https://docs.example.com/guides/streaming',
    )
  })
})

describe('File Tree examples', () => {
  it('keep one tab stop on the selected file, and move between visible items with the arrow keys', async (t) => {
    let { page } = await open(t)
    let tree = example(page, 'File tree')
    assert.equal(await tree.getByRole('tree', { name: 'Changed files' }).count(), 1)
    assert.deepEqual(await treeItems(tree, 'tabindex'), [
      'app -1',
      'layout.tsx -1',
      'page.tsx -1',
      'components -1',
      'ui -1',
      'button.tsx 0',
      'login-form.tsx -1',
    ])

    await page.locator('[data-example="File tree"] h3').click()
    await page.keyboard.press('Tab')
    assert.equal(await focusedItem(page), 'button.tsx')

    await page.keyboard.press('ArrowDown')
    assert.equal(await focusedItem(page), 'login-form.tsx')
    await page.keyboard.press('ArrowDown')
    assert.equal(await focusedItem(page), 'login-form.tsx')
    await page.keyboard.press('Home')
    assert.equal(await focusedItem(page), 'app')
    await page.keyboard.press('End')
    assert.equal(await focusedItem(page), 'login-form.tsx')
    await page.keyboard.press('p')
    assert.equal(await focusedItem(page), 'page.tsx')
  })

  it('open, enter, close and leave folders with Right and Left', async (t) => {
    let { page } = await open(t)
    let tree = example(page, 'File tree')
    let ui = tree.getByRole('treeitem', { name: 'ui', exact: true })

    await tree.getByRole('treeitem', { name: 'button.tsx' }).focus()
    await page.keyboard.press('ArrowLeft')
    assert.equal(await focusedItem(page), 'ui')
    await page.keyboard.press('ArrowLeft')
    assert.equal(await ui.getAttribute('aria-expanded'), 'false')
    await tree.getByRole('treeitem', { name: 'button.tsx' }).waitFor({ state: 'hidden' })
    await page.keyboard.press('ArrowLeft')
    assert.equal(await focusedItem(page), 'components')

    await page.keyboard.press('ArrowRight')
    assert.equal(await focusedItem(page), 'ui')
    await page.keyboard.press('ArrowRight')
    assert.equal(await ui.getAttribute('aria-expanded'), 'true')
    await page.keyboard.press('ArrowRight')
    assert.equal(await focusedItem(page), 'button.tsx')
  })

  it('give focus back to a folder that closes around the focused file', async (t) => {
    let { page } = await open(t)
    let tree = example(page, 'File tree')

    await tree.getByRole('treeitem', { name: 'button.tsx' }).focus()
    await rowOf(tree, 'components').click()
    await tree.getByRole('treeitem', { name: 'button.tsx' }).waitFor({ state: 'hidden' })
    assert.equal(await tree.getByRole('treeitem', { name: 'components' }).getAttribute('aria-expanded'), 'false')
    assert.equal(await focusedItem(page), 'components')
  })

  it('swap Left and Right in right-to-left text', async (t) => {
    let { page } = await open(t)
    let tree = example(page, 'شجرة الملفات والمصادر')
    let routes = tree.getByRole('treeitem', { name: 'routes' })

    await routes.focus()
    await page.keyboard.press('ArrowRight')
    assert.equal(await routes.getAttribute('aria-expanded'), 'false')
    await page.keyboard.press('ArrowLeft')
    assert.equal(await routes.getAttribute('aria-expanded'), 'true')
  })

  it("stack rows of a small button's height without a gap, so every press reaches one", async (t) => {
    let { page } = await open(t)
    let rows = await example(page, 'File tree')
      .locator('[data-slot="file-tree-row"]')
      .evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect()).map(({ top, bottom }) => [top, bottom]))

    assert.equal(rows.length, 7)
    for (let [index, [top, bottom]] of rows.entries()) {
      assert.ok(Math.abs(bottom! - top! - 28) < 0.1, `row ${index} is ${bottom! - top!}px tall`)
      if (index > 0) assert.ok(Math.abs(top! - rows[index - 1]![1]!) < 0.1, `a gap above row ${index}`)
    }
  })

  it('mark only the selected row in forced colors', async (t) => {
    let { page } = await open(t)
    await page.emulateMedia({ forcedColors: 'active' })
    if (!(await page.evaluate(() => matchMedia('(forced-colors: active)').matches))) return
    let marked = await example(page, 'File tree')
      .locator('[data-slot="file-tree-row"]')
      .evaluateAll((nodes) => {
        let probe = document.body.appendChild(document.createElement('i'))
        probe.style.cssText = 'border-top: 1px solid Canvas'
        let canvas = getComputedStyle(probe).borderTopColor
        probe.remove()
        // A transparent border shows in forced colors, unless it's painted like the page.
        return nodes
          .filter((node) => {
            let { outlineStyle, borderTopColor } = getComputedStyle(node)
            return outlineStyle !== 'none' || borderTopColor !== canvas
          })
          .map((node) => node.textContent?.trim())
      })
    assert.deepEqual(marked, ['button.tsx'])
  })

  it('select a file with Enter, Space or the pointer, and announce its path', async (t) => {
    let { page } = await open(t)
    let tree = example(page, 'File tree')

    let layout = tree.getByRole('treeitem', { name: 'layout.tsx' })
    await rowOf(tree, 'layout.tsx').click()
    await tree.getByText('Selected: app/layout.tsx').waitFor()
    assert.equal(await layout.getAttribute('aria-selected'), 'true')
    assert.equal(await tree.locator('[aria-selected="true"]').count(), 1)

    await layout.focus()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await tree.getByText('Selected: app/page.tsx').waitFor()
    await page.keyboard.press('ArrowUp')
    await page.keyboard.press(' ')
    await tree.getByText('Selected: app/layout.tsx').waitFor()
    assert.deepEqual(
      (await treeItems(tree, 'aria-selected')).filter((item) => item.endsWith(' true')),
      ['layout.tsx true'],
    )
  })

  it('keep the open folders and the focused item by path while the entries change', async (t) => {
    let { page } = await open(t)
    let changing = example(page, 'Changing entries')
    let log = changing.locator('[data-log]')

    await rowOf(changing, 'lib').click()
    await log.getByText('open app, docs, lib').waitFor()
    let session = changing.getByRole('treeitem', { name: 'session.ts' })
    await session.focus()
    let before = await session.elementHandle()

    // The change comes from elsewhere, so focus stays where the reader left it.
    await changing.getByRole('button', { name: 'Apply the change' }).dispatchEvent('click')
    await changing.getByRole('treeitem', { name: 'cookies.ts' }).waitFor()

    assert.deepEqual(await treeItems(changing), [
      'docs true',
      'setup.md',
      'lib true',
      'cookies.ts',
      'format.ts',
      'session.ts',
      'app true',
      'layout.tsx',
      'page.tsx',
    ])
    assert.ok(await page.evaluate((node) => node === document.activeElement, before))
    await page.keyboard.press('ArrowUp')
    assert.equal(await focusedItem(page), 'format.ts')
    await page.keyboard.press('Enter')
    await log.getByText('selected lib/format.ts').waitFor()
  })

  it('announce the selected file again on each press and Enter, so it can open again', async (t) => {
    let { page } = await open(t)
    let changing = example(page, 'Changing entries')
    let log = changing.locator('[data-log]')

    await rowOf(changing, 'layout.tsx').click()
    await rowOf(changing, 'layout.tsx').click()
    await page.keyboard.press('Enter')
    await log.getByText('selected app/layout.tsx; selected app/layout.tsx; selected app/layout.tsx').waitFor()
    assert.equal(await changing.getByRole('treeitem', { name: 'layout.tsx' }).getAttribute('aria-selected'), 'true')
  })

  it('leave the open folders to an owner that keeps them, and keep a file action out of the item', async (t) => {
    let { page } = await open(t)
    let controlled = example(page, 'Controlled')
    let src = controlled.getByRole('treeitem', { name: 'src' })

    await rowOf(controlled, 'src').click()
    await controlled.getByText('Open: none').waitFor()
    assert.equal(await src.getAttribute('aria-expanded'), 'false')
    await rowOf(controlled, 'src').click()
    await controlled.getByText('Open: src').waitFor()

    assert.equal(await controlled.locator('[data-slot="file-tree-row"]').getByRole('button').count(), 0)
    assert.equal(await controlled.getByRole('treeitem', { name: 'index.ts', exact: true }).count(), 1)
    let diff = controlled.getByRole('button', { name: 'Diff' })
    await diff.click()
    await controlled.getByText('diff of src/index.ts').waitFor()
    assert.equal(await controlled.locator('[aria-selected="true"]').count(), 0)

    // The button keeps its own keys: none of them moves the tree's focus.
    for (let key of ['ArrowDown', 'ArrowUp', 'End', 'Home', 'r', 'ArrowLeft']) {
      await page.keyboard.press(key)
      assert.ok(await diff.evaluate((node) => node === document.activeElement), `${key} keeps focus on Diff`)
    }
    assert.equal(await src.getAttribute('aria-expanded'), 'true')
    assert.equal(await controlled.locator('[aria-selected="true"]').count(), 0)
  })

  it('clear the selection when its owner passes null after the selected file is removed', async (t) => {
    let { page, errors } = await open(t)
    let controlled = example(page, 'Controlled')
    let log = controlled.locator('[data-log]')
    let readme = controlled.getByRole('treeitem', { name: 'README.md', exact: true })

    await readme.focus()
    await page.keyboard.press('Enter')
    await log.getByText('selected: README.md').waitFor()
    assert.equal(await readme.getAttribute('aria-selected'), 'true')

    // From elsewhere, as when the agent drops the file, so focus stays on its item until it goes.
    await controlled.getByRole('button', { name: 'Remove README.md' }).dispatchEvent('click')
    await readme.waitFor({ state: 'detached' })
    await log.getByText('selected: none').waitFor()
    assert.equal(await controlled.locator('[aria-selected="true"]').count(), 0)
    assert.equal(await focusedItem(page), 'src')
    assert.deepEqual(await treeItems(controlled, 'tabindex'), ['src 0', 'index.ts -1'])

    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await log.getByText('selected: src/index.ts').waitFor()
    assert.deepEqual(
      (await treeItems(controlled, 'aria-selected')).filter((item) => item.endsWith(' true')),
      ['index.ts true'],
    )
    assert.deepEqual(errors, [])
  })

  it('show the server state and move nothing without JavaScript', async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    let still = await newPage({ javaScriptEnabled: false })
    let tree = example(still, 'File tree')
    let ui = tree.getByRole('treeitem', { name: 'ui', exact: true })

    assert.equal(await tree.getByRole('tree', { name: 'Changed files' }).count(), 1)
    await rowOf(tree, 'ui').click()
    assert.equal(await ui.getAttribute('aria-expanded'), 'true')
    assert.deepEqual(
      (await treeItems(tree, 'aria-selected')).filter((item) => item.endsWith(' true')),
      ['button.tsx true'],
    )
    let server = still.locator('[data-server-only]')
    assert.equal(await server.getByRole('treeitem', { name: 'page.tsx' }).isVisible(), true)
  })
})

describe('Sources, Inline Citation and File Tree pages', () => {
  it("pass axe's WCAG 2.2 A and AA rules in both color schemes", async (t) => {
    let { page } = await open(t)
    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }
  })

  it('reflow to a 320px wide viewport without scrolling sideways, also with text at 200%', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })

    for (let fontSize of ['', '32px']) {
      for (let colorScheme of ['light', 'dark'] as const) {
        await page.emulateMedia({ colorScheme })
        await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)

        let { width, overflowing } = await page.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          overflowing: [...document.body.querySelectorAll('*')]
            .filter(
              (element) =>
                !element.matches(':popover-open, [popover] *') && element.getBoundingClientRect().right > innerWidth,
            )
            .map((element) => `${element.localName}: ${element.textContent?.trim().slice(0, 40)}`)
            .at(-1),
        }))
        assert.equal(width, 320, `${colorScheme}, root font size ${fontSize || 'default'}: ${width}px, ${overflowing}`)
      }
    }
  })
})
