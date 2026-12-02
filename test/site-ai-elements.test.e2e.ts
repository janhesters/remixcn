import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { pages } from '../apps/docs/app/pages.ts'
import { href } from '../apps/docs/app/site.ts'
import { findAccessibilityViolations } from './accessibility.ts'
import {
  clickWithMouse,
  example,
  exampleStatus,
  heading,
  open,
  searchReady,
  useSiteBuild,
  waitForText,
} from './site.ts'

useSiteBuild()

// The AI Elements section of the static site: its index and the 21 pattern
// pages, read as GitHub Pages would serve them. A file of its own, so the
// runner's workers drive it beside the other site suites.
const index = href('docs/ai-elements/')
const patterns = pages.filter((page) => page.path.startsWith('docs/ai-elements/'))

describe('every AI Elements page', () => {
  for (let page of patterns) {
    let url = href(page.path)

    it(`loads ${url} directly, with every module it asks for, and reflows it to 320px without scrolling sideways, also with text at 200%`, async (t) => {
      let opened = await open(t, url)

      assert.equal(await heading(opened.page).textContent(), page.title)
      assert.deepEqual(opened.problems, [])
      let current = opened.page.locator('#docs-navigation [aria-current="page"]')
      assert.equal(await current.getAttribute('href'), url)

      await opened.page.setViewportSize({ width: 320, height: 800 })
      for (let fontSize of ['', '32px']) {
        await opened.page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)
        let width = await opened.page.evaluate(() => document.documentElement.scrollWidth)
        assert.equal(width, 320, `${url} at ${fontSize || 'the default size'}`)
      }
      assert.deepEqual(opened.problems, [])
    })
  }
})

describe('the AI Elements section', () => {
  it('opens from the navigation with the keyboard, lists every pattern, and opens one from its card', async (t) => {
    let { page, problems } = await open(t, href('docs/'))

    let link = page.locator('#docs-navigation').getByRole('link', { name: 'AI Elements', exact: true })
    await link.focus()
    await page.keyboard.press('Enter')
    await waitForText(heading(page), 'AI Elements')
    assert.equal(new URL(page.url()).pathname, index)

    let cards = page.locator('#patterns').locator('..').getByRole('listitem')
    assert.equal(await cards.count(), patterns.length - 1)
    await page
      .locator('#main-content')
      .getByRole('link', { name: /^Chat\b/ })
      .click()
    await waitForText(heading(page), 'Chat')
    assert.equal(new URL(page.url()).pathname, href('docs/ai-elements/chat/'))
    assert.equal(
      await page.locator('#docs-navigation [aria-current="page"]').getAttribute('href'),
      href('docs/ai-elements/chat/'),
    )
    assert.deepEqual(problems, [])
  })

  it('finds a pattern by its title and by one of its helpers, and moves through the results with the arrow keys', async (t) => {
    let { page } = await open(t, href('docs/'))

    for (let [query, title, path] of [
      ['chain of thought', 'Chain of Thought', 'docs/ai-elements/chain-of-thought/'],
      ['toolView', 'Tool', 'docs/ai-elements/tool/'],
    ] as const) {
      await page.keyboard.press('Control+k')
      let search = await searchReady(page)
      await page.keyboard.type(query)
      await waitForText(search.getByRole('option', { selected: true }), title)
      await page.keyboard.press('Enter')
      await waitForText(heading(page), title)
      assert.equal(new URL(page.url()).pathname, href(path))
    }

    // "message" finds the base Message first, an exact title, and AI Message in the AI Elements group.
    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.type('message')
    let selected = search.getByRole('option', { selected: true })
    await selected.filter({ hasText: /^Message$/ }).waitFor()
    let seen = ['Message']
    while (seen.at(-1) !== 'AI Message') {
      assert.ok(seen.length < 40, `ArrowDown never reached AI Message: ${seen.join(', ')}`)
      await page.keyboard.press('ArrowDown')
      let handle = await selected.elementHandle()
      await page.waitForFunction(
        ([option, before]) => option?.getAttribute('aria-selected') !== 'true' || option.textContent !== before,
        [handle, seen.at(-1)] as const,
        { timeout: 5_000 },
      )
      seen.push((await selected.textContent()) ?? '')
    }
    assert.equal(new Set(seen).size, seen.length, `each press moves on: ${seen.join(', ')}`)
    await page.keyboard.press('Enter')
    await waitForText(heading(page), 'AI Message')
    assert.equal(new URL(page.url()).pathname, href('docs/ai-elements/ai-message/'))
  })

  it('runs the Chat demo from a suggestion to its finished reply, and keeps the page where it is', async (t) => {
    let { page, departures, problems } = await open(t, href('docs/ai-elements/chat/'))
    let demo = example(page, 'ChatDemo')

    await demo.getByRole('button', { name: 'Add a dark mode toggle to the settings page.' }).click()
    await demo.locator('[data-slot="chat"][data-status="streaming"]').waitFor({ state: 'attached', timeout: 10_000 })
    await demo.locator('[data-slot="chat"][data-status="ready"]').waitFor({ state: 'attached', timeout: 15_000 })
    let reply = demo.locator('[data-message-id="turn-1-reply"] [data-slot="ai-message-body"]')
    assert.ok((await reply.locator('[data-slot="ai-message-code"] pre').textContent())?.includes('<RadioGroup'))
    assert.equal(new URL(page.url()).pathname, href('docs/ai-elements/chat/'))
    assert.deepEqual(departures, [])
    assert.deepEqual(problems, [])
  })

  it('sends a typed message in the Chat demo, which answers it, and keeps the page where it is', async (t) => {
    let { page, departures, problems } = await open(t, href('docs/ai-elements/chat/'))
    let demo = example(page, 'ChatDemo')
    let field = demo.getByRole('textbox', { name: 'Message' })

    await field.click()
    await page.keyboard.type('Add a dark mode toggle to the settings page.')
    await page.keyboard.press('Enter')
    let question = demo.locator(
      '[data-slot="message-scroller-item"][data-message-id="turn-1-question"] [data-slot="bubble-content"]',
    )
    await waitForText(question, 'Add a dark mode toggle to the settings page.')
    assert.equal(await field.inputValue(), '')
    await demo.locator('[data-slot="chat"][data-status="ready"]').waitFor({ state: 'attached', timeout: 15_000 })
    let reply = demo.locator(
      '[data-slot="message-scroller-item"][data-message-id="turn-1-reply"] [data-slot="ai-message-body"]',
    )
    assert.ok((await reply.locator('[data-slot="ai-message-code"] pre').textContent())?.includes('<RadioGroup'))
    assert.equal(await exampleStatus(page, 'ChatDemo').textContent(), '')
    assert.equal(new URL(page.url()).pathname, href('docs/ai-elements/chat/'))
    assert.deepEqual(departures, [])
    assert.deepEqual(problems, [])
  })

  it('sends a typed message in the Prompt Input example to its own callback, which lists it', async (t) => {
    let { page, departures } = await open(t, href('docs/ai-elements/prompt-input/'))
    let prompt = example(page, 'PromptInputExample')
    let field = prompt.getByRole('textbox', { name: 'Message' })

    await field.fill('Rename the invoice button')
    await prompt.getByRole('button', { name: 'Send' }).click()
    await waitForText(
      prompt.getByRole('list', { name: 'Sent messages' }).getByRole('listitem'),
      'Rename the invoice button',
    )
    assert.equal(await field.inputValue(), '')

    await field.fill('And the receipt link')
    await page.keyboard.press('Enter')
    await waitForText(prompt.getByRole('list', { name: 'Sent messages' }).getByRole('listitem'), 'And the receipt link')
    assert.equal(await exampleStatus(page, 'PromptInputExample').textContent(), '')
    assert.equal(new URL(page.url()).pathname, href('docs/ai-elements/prompt-input/'))
    assert.deepEqual(departures, [])
  })

  it('opens an Inline Citation card on the first tap, and keeps its link on the page on the second', async (t) => {
    let { page, departures } = await open(t, href('docs/ai-elements/inline-citation/'), { width: 390, touch: true })
    let citation = example(page, 'InlineCitationExample')
    let chip = citation.locator('[data-slot="inline-citation-card-trigger"]').first()
    let card = citation.locator('[data-slot="inline-citation-card-body"]').first()
    let status = exampleStatus(page, 'InlineCitationExample')

    await chip.tap()
    await page.waitForFunction((node) => node?.matches(':popover-open'), await card.elementHandle())
    assert.equal(await status.textContent(), '')

    let tabs = page.context().pages().length
    await chip.tap()
    await waitForText(status, `It goes to ${await chip.getAttribute('href')}.`)
    assert.equal(page.context().pages().length, tabs)
    assert.equal(new URL(page.url()).pathname, href('docs/ai-elements/inline-citation/'))
    assert.deepEqual(departures, [])
  })

  it("keeps Prompt Input's native form on the page and says what it would send", async (t) => {
    let { page, departures } = await open(t, href('docs/ai-elements/prompt-input/'))
    let form = example(page, 'PromptInputForm')

    await form.getByRole('textbox', { name: 'Message' }).fill('Rename the invoice button')
    await form.getByRole('button', { name: 'Send' }).click()
    await waitForText(exampleStatus(page, 'PromptInputForm'), 'Rename the invoice button')
    assert.equal(new URL(page.url()).pathname, href('docs/ai-elements/prompt-input/'))
    assert.deepEqual(departures, [])
  })

  it('moves through the File Tree with the arrow keys, Home and End, and selects a file with Enter', async (t) => {
    let { page } = await open(t, href('docs/ai-elements/file-tree/'))
    let tree = example(page, 'FileTreeExample')
    let focused = () => page.evaluate(() => document.activeElement?.textContent?.trim() ?? '')

    await tree.locator('[aria-current="true"]').focus()
    assert.equal(await focused(), 'button.tsx')
    await page.keyboard.press('Home')
    assert.equal(await focused(), 'app')
    await page.keyboard.press('ArrowDown')
    assert.equal(await focused(), 'layout.tsx')
    await page.keyboard.press('End')
    assert.equal(await focused(), 'login-form.tsx')
    await page.keyboard.press('Enter')
    await waitForText(tree.locator('p'), 'Selected: components/login-form.tsx')
    assert.equal(await tree.locator('[aria-current="true"]').textContent(), 'login-form.tsx')
  })
})

describe('the AI Elements section without JavaScript', () => {
  it('reads the index and a pattern page: every card, the install command, the reference and still examples', async (t) => {
    let { page, departures } = await open(t, index, { width: 390, javaScript: false })

    assert.equal(await page.locator(`#main-content a[href^="${index}"]`).count(), patterns.length - 1)
    assert.ok(await page.getByText('npx remixcn add chat').first().isVisible())

    await page
      .locator('#main-content')
      .getByRole('link', { name: /^Prompt Input\b/ })
      .click()
    await waitForText(heading(page), 'Prompt Input')
    for (let name of ['Installation', 'Usage', 'API reference', 'Keyboard and focus', 'Forms', 'Source and credits'])
      assert.ok(await page.getByRole('heading', { level: 2, name }).isVisible(), name)
    assert.ok(await page.getByRole('heading', { level: 3, name: 'PromptInput', exact: true }).isVisible())
    assert.ok(await page.getByText('npx remixcn add prompt-input').first().isVisible())
    assert.equal(await page.getByText('This example runs with JavaScript.').count(), 2)

    let form = example(page, 'PromptInputForm')
    await clickWithMouse(page, form.getByRole('button', { name: 'Send' }))
    assert.deepEqual(departures, [])
  })
})

describe('the AI Elements section, accessibility', () => {
  for (let [path, options] of [
    ['docs/ai-elements/', { width: 1280, colorScheme: 'dark' }],
    ['docs/ai-elements/chat/', { width: 1280, colorScheme: 'light' }],
    ['docs/ai-elements/tool/', { width: 390, colorScheme: 'dark' }],
    ['docs/ai-elements/prompt-input/', { width: 390, colorScheme: 'light' }],
    ['docs/ai-elements/file-tree/', { width: 1280, colorScheme: 'dark' }],
    ['docs/ai-elements/ai-message/', { width: 1280, colorScheme: 'light' }],
  ] as const) {
    it(`finds no WCAG 2.2 A or AA violations on ${path} at ${options.width}px, ${options.colorScheme}`, async (t) => {
      let { page } = await open(t, href(path), options)
      assert.deepEqual(await findAccessibilityViolations(page), [])
    })
  }
})
