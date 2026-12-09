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

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`).first()
}

function focusedText(page: Page) {
  return page.evaluate(() => document.activeElement?.textContent?.trim())
}

function isOpen(card: ReturnType<Page['locator']>) {
  return card.evaluate((element) => element.matches(':popover-open'))
}

/** What the server renders for each row, which hydration must keep. */
function states(page: Page) {
  return page
    .locator(
      '[data-slot="file-tree-row"], [data-slot="trace-collapsible-trigger"], [data-slot="inline-citation-card-trigger"], a',
    )
    .evaluateAll((nodes) =>
      nodes.map((node) =>
        [
          node.localName,
          node.getAttribute('aria-expanded'),
          node.getAttribute('aria-current'),
          node.getAttribute('href'),
          node.textContent?.trim().slice(0, 30),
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
    await links.first().waitFor({ state: 'detached' })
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
  it('keep one tab stop on the selected file, and move between visible rows with the arrow keys', async (t) => {
    let { page } = await open(t)
    let tree = example(page, 'File tree')
    let rows = tree.locator('[data-slot="file-tree-row"]')
    assert.deepEqual(await rows.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('tabindex'))), [
      '-1',
      '-1',
      '-1',
      '-1',
      '-1',
      '0',
      '-1',
    ])

    await page.locator('[data-example="File tree"] h3').click()
    await page.keyboard.press('Tab')
    assert.equal(await focusedText(page), 'button.tsx')

    await page.keyboard.press('ArrowDown')
    assert.equal(await focusedText(page), 'login-form.tsx')
    await page.keyboard.press('ArrowDown')
    assert.equal(await focusedText(page), 'login-form.tsx')
    await page.keyboard.press('Home')
    assert.equal(await focusedText(page), 'app')
    await page.keyboard.press('End')
    assert.equal(await focusedText(page), 'login-form.tsx')
    await page.keyboard.press('p')
    assert.equal(await focusedText(page), 'page.tsx')
  })

  it('open, enter, close and leave folders with Right and Left', async (t) => {
    let { page } = await open(t)
    let tree = example(page, 'File tree')
    let ui = tree.getByRole('button', { name: 'ui', exact: true })

    await tree.getByRole('button', { name: 'button.tsx' }).focus()
    await page.keyboard.press('ArrowLeft')
    assert.equal(await focusedText(page), 'ui')
    await page.keyboard.press('ArrowLeft')
    assert.equal(await ui.getAttribute('aria-expanded'), 'false')
    await tree.getByRole('button', { name: 'button.tsx' }).waitFor({ state: 'detached' })
    await page.keyboard.press('ArrowLeft')
    assert.equal(await focusedText(page), 'components')

    await page.keyboard.press('ArrowRight')
    assert.equal(await focusedText(page), 'ui')
    await page.keyboard.press('ArrowRight')
    assert.equal(await ui.getAttribute('aria-expanded'), 'true')
    await page.keyboard.press('ArrowRight')
    assert.equal(await focusedText(page), 'button.tsx')
  })

  it('swap Left and Right in right-to-left text', async (t) => {
    let { page } = await open(t)
    let tree = example(page, 'شجرة الملفات والمصادر')
    let routes = tree.getByRole('button', { name: 'routes' })

    await routes.focus()
    await page.keyboard.press('ArrowRight')
    assert.equal(await routes.getAttribute('aria-expanded'), 'false')
    await page.keyboard.press('ArrowLeft')
    assert.equal(await routes.getAttribute('aria-expanded'), 'true')
  })

  it('select a file with Enter, Space or the pointer, and call back with its path', async (t) => {
    let { page } = await open(t)
    let tree = example(page, 'File tree')

    let layout = tree.getByRole('button', { name: 'layout.tsx' })
    await layout.click()
    await tree.getByText('Selected: app/layout.tsx').waitFor()
    assert.equal(await layout.getAttribute('aria-current'), 'true')
    assert.equal(await tree.locator('[aria-current]').count(), 1)

    // WebKit doesn't focus a button on click.
    await layout.focus()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await tree.getByText('Selected: app/page.tsx').waitFor()
    await page.keyboard.press('ArrowUp')
    await page.keyboard.press(' ')
    await tree.getByText('Selected: app/layout.tsx').waitFor()
    assert.equal(await tree.locator('[aria-current="true"]').textContent(), 'layout.tsx')
  })

  it('keep the open folders and the focused row by path while the entries change', async (t) => {
    let { page } = await open(t)
    let changing = example(page, 'Changing entries')
    let log = changing.locator('[data-log]')

    await changing.getByRole('button', { name: 'lib' }).click()
    await log.getByText('open app, docs, lib').waitFor()
    let session = changing.getByRole('button', { name: 'session.ts' })
    await session.focus()
    let before = await session.elementHandle()

    // The change comes from elsewhere, so focus stays where the reader left it.
    await changing.getByRole('button', { name: 'Apply the change' }).dispatchEvent('click')
    await changing.getByRole('button', { name: 'cookies.ts' }).waitFor()

    assert.deepEqual(
      await changing
        .locator('[data-slot="file-tree-row"]')
        .evaluateAll((nodes) =>
          nodes.map((node) => `${node.textContent} ${node.getAttribute('aria-expanded') ?? ''}`.trim()),
        ),
      [
        'docs true',
        'setup.md',
        'lib true',
        'cookies.ts',
        'format.ts',
        'session.ts',
        'app true',
        'layout.tsx',
        'page.tsx',
      ],
    )
    assert.ok(await page.evaluate((node) => node === document.activeElement, before))
    await page.keyboard.press('ArrowUp')
    assert.equal(await focusedText(page), 'format.ts')
    await page.keyboard.press('Enter')
    await log.getByText('selected lib/format.ts').waitFor()
  })

  it('leave the open folders to an owner that keeps them, and keep a file action out of the row', async (t) => {
    let { page } = await open(t)
    let controlled = example(page, 'Controlled')
    let src = controlled.getByRole('button', { name: 'src' })

    await src.click()
    await controlled.getByText('Open: none').waitFor()
    assert.equal(await src.getAttribute('aria-expanded'), 'false')
    await src.click()
    await controlled.getByText('Open: src').waitFor()

    await controlled.getByRole('button', { name: 'Diff' }).click()
    await controlled.getByText('diff of src/index.ts').waitFor()
    assert.equal(await controlled.locator('[aria-current]').count(), 0)
  })

  it('clear the selection when its owner passes null after the selected file is removed', async (t) => {
    let { page, errors } = await open(t)
    let controlled = example(page, 'Controlled')
    let log = controlled.locator('[data-log]')
    let readme = controlled.getByRole('button', { name: 'README.md', exact: true })

    await readme.focus()
    await page.keyboard.press('Enter')
    await log.getByText('selected: README.md').waitFor()
    assert.equal(await readme.getAttribute('aria-current'), 'true')

    // From elsewhere, as when the agent drops the file, so focus stays on its row until it goes.
    await controlled.getByRole('button', { name: 'Remove README.md' }).dispatchEvent('click')
    await readme.waitFor({ state: 'detached' })
    await log.getByText('selected: none').waitFor()
    assert.equal(await controlled.locator('[aria-current]').count(), 0)
    assert.equal(await focusedText(page), 'src')
    assert.deepEqual(
      await controlled
        .locator('[data-slot="file-tree-row"]')
        .evaluateAll((nodes) => nodes.map((node) => `${node.textContent} ${node.getAttribute('tabindex')}`)),
      ['src 0', 'index.ts -1'],
    )

    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await log.getByText('selected: src/index.ts').waitFor()
    assert.equal(await controlled.locator('[aria-current="true"]').textContent(), 'index.ts')
    assert.deepEqual(errors, [])
  })

  it('show the server state and move nothing without JavaScript', async (t) => {
    let { newPage } = await open(t, { hydrate: false })
    let still = await newPage({ javaScriptEnabled: false })
    let tree = example(still, 'File tree')
    let ui = tree.getByRole('button', { name: 'ui', exact: true })

    await ui.click()
    assert.equal(await ui.getAttribute('aria-expanded'), 'true')
    assert.equal(await tree.locator('[aria-current="true"]').textContent(), 'button.tsx')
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
