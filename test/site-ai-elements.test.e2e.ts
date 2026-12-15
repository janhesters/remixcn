import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { pages } from '../apps/docs/app/pages.ts'
import { pageValue } from '../apps/docs/app/public/search-match.ts'
import { href } from '../apps/docs/app/site.ts'
import { findAccessibilityViolations } from './accessibility.ts'
import {
  clickWithMouse,
  example,
  exampleStatus,
  focusLeftDialogs,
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
const message = href('docs/ai-elements/ai-message/')

describe('every AI Elements page', () => {
  for (let page of patterns) {
    let url = href(page.path)

    it(`loads ${url} directly, with every module it asks for, and reflows it to 320px without scrolling sideways, also with text at 200%`, async (t) => {
      let opened = await open(t, url)

      assert.equal(await heading(opened.page).textContent(), page.title)
      assert.deepEqual(opened.problems, [])
      // The index is both the Sections entry AI Elements and its group's Introduction: the first is the current page, and the other current in its list (#230).
      let current = await opened.page
        .locator('#docs-navigation [aria-current]')
        .evaluateAll((links) =>
          links.map((link) => `${link.getAttribute('href')} ${link.getAttribute('aria-current')}`),
        )
      assert.deepEqual(current, url === index ? [`${url} page`, `${url} true`] : [`${index} true`, `${url} page`])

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
    await cards.getByRole('link', { name: /^Chat\b/ }).click()
    await waitForText(heading(page), 'Chat')
    assert.equal(new URL(page.url()).pathname, href('docs/ai-elements/chat/'))
    assert.equal(
      await page.locator('#docs-navigation [aria-current="page"]').getAttribute('href'),
      href('docs/ai-elements/chat/'),
    )
    assert.deepEqual(problems, [])
  })

  // One visit per width follows the links in place, since each page load is
  // most of a test's time and required CI must stay under 10 minutes (#237).
  for (let width of [1280, 390]) {
    it(`opens the AI Elements Introduction, which leads into Chain of Thought and back, the Message pattern, every Get Started guide and llms.txt from the ${width === 1280 ? 'sidebar' : 'Menu'} at ${width}px`, async (t) => {
      let { page, problems } = await open(t, href('docs/components/'), { width })
      let menu = page.locator('#docs-menu')
      let group = (title: string) =>
        width === 1280
          ? page.locator('#docs-navigation').getByRole('list', { name: title })
          : menu.getByRole('region', { name: title })
      let follow = async (title: string, name: string, heads: string, path: string) => {
        if (width === 390) {
          await page.getByRole('button', { name: 'Menu' }).click()
          await menu.waitFor()
        }
        await group(title).getByRole('link', { name, exact: true }).click()
        await waitForText(heading(page), heads)
        assert.equal(new URL(page.url()).pathname, href(path))
        if (width === 390) await menu.waitFor({ state: 'hidden' })
      }
      let texts = async (title: string) => {
        if (width === 390) {
          await page.getByRole('button', { name: 'Menu' }).click()
          await menu.waitFor()
        }
        let found = await group(title)
          .getByRole('link')
          .evaluateAll((links) => links.map((link) => link.textContent?.trim() ?? ''))
        if (width === 390) {
          await page.keyboard.press('Escape')
          await menu.waitFor({ state: 'hidden' })
        }
        return found
      }

      let patternLinks = await texts('AI Elements')
      assert.equal(patternLinks[0], 'Introduction')
      assert.deepEqual(patternLinks.slice(7, 10), ['Inline Citation', 'Message', 'Model Selector'])
      await follow('AI Elements', 'Introduction', 'AI Elements', 'docs/ai-elements/')
      let titleLinks = page.locator('[data-docs-title-actions] > a')
      let footer = page.getByRole('navigation', { name: 'Previous and next pages' })
      let pager = async (links: typeof titleLinks) =>
        links.evaluateAll((found) => found.map((link) => [link.textContent, link.getAttribute('href')]))
      let chainOfThought = href('docs/ai-elements/chain-of-thought/')
      let introduction = [
        ['Previous: Typography', href('docs/components/typography/')],
        ['Next: Chain of Thought', chainOfThought],
      ]
      assert.deepEqual(await pager(titleLinks), introduction)
      if (width === 1280) assert.deepEqual(await pager(footer.getByRole('link')), introduction)
      await titleLinks.last().click()
      await waitForText(heading(page), 'Chain of Thought')
      assert.equal(new URL(page.url()).pathname, chainOfThought)
      let back = width === 1280 ? footer.getByRole('link').first() : titleLinks.first()
      assert.equal(await back.textContent(), 'Previous: Introduction')
      await back.click()
      await waitForText(heading(page), 'AI Elements')
      assert.equal(new URL(page.url()).pathname, index)
      await follow('AI Elements', 'Message', 'Message', 'docs/ai-elements/ai-message/')

      let guides = [
        ['Installation', 'Installation', 'docs/installation/'],
        ['Theming', 'Theming and style overrides', 'docs/theming/'],
        ['Typeset', 'Typeset', 'docs/typeset/'],
        ['CLI', 'CLI', 'docs/cli/'],
        ['Skills', 'Skills', 'docs/skills/'],
        ['RTL', 'Right to left', 'docs/rtl/'],
        ['Remix components', 'Remix components, events and refs', 'docs/remix-components/'],
        ['Forms', 'Forms', 'docs/forms/'],
        ['Browser support', 'Browser and runtime support', 'docs/browser-support/'],
        ['Accessibility', 'Accessibility', 'docs/accessibility/'],
      ] as const
      let started = await texts('Get Started')
      assert.deepEqual(
        started,
        [...guides.slice(0, 5), ['llms.txt'], ...guides.slice(5)].map(([name]) => name),
      )
      for (let [name, title, path] of guides) await follow('Get Started', name, title, path)
      assert.deepEqual(problems, [])

      // The machine-readable index opens as the text file the site serves, not as an article.
      if (width === 390) {
        await page.getByRole('button', { name: 'Menu' }).click()
        await menu.waitFor()
      }
      await group('Get Started').getByRole('link', { name: 'llms.txt', exact: true }).click()
      await page.waitForURL(`**${href()}llms.txt`, { timeout: 5_000 })
      await page.waitForFunction(() => document.body?.innerText.startsWith('# RemixCN'), null, { timeout: 5_000 })
    })
  }

  it('finds a pattern by its title and by one of its helpers, and moves through the results with the arrow keys', async (t) => {
    let { page } = await open(t, href('docs/'))

    for (let [query, title, path] of [
      ['chain of thought', 'Chain of Thought', 'docs/ai-elements/chain-of-thought/'],
      ['toolView', 'Tool', 'docs/ai-elements/tool/'],
    ] as const) {
      await focusLeftDialogs(page)
      await page.keyboard.press('Control+k')
      let search = await searchReady(page)
      await page.keyboard.type(query)
      await waitForText(search.getByRole('option', { selected: true }), title)
      await page.keyboard.press('Enter')
      await waitForText(heading(page), title)
      assert.equal(new URL(page.url()).pathname, href(path))
    }

    // "message" finds the base Message first, an exact title in Components, and the Message pattern under AI Elements.
    await focusLeftDialogs(page)
    await page.keyboard.press('Control+k')
    let search = await searchReady(page)
    await page.keyboard.type('message')
    let selected = search.getByRole('option', { selected: true })
    await search
      .getByRole('group', { name: 'Components' })
      .getByRole('option', { name: 'Message', exact: true, selected: true })
      .waitFor()
    let pattern = search
      .getByRole('group', { name: 'AI Elements' })
      .getByRole('option', { name: 'Message', exact: true })
    assert.equal(await pattern.getAttribute('data-value'), pageValue(message))
    let seen = [await selected.getAttribute('data-value')]
    while (seen.at(-1) !== pageValue(message)) {
      assert.ok(seen.length < 40, `ArrowDown never reached the Message pattern: ${seen.join(', ')}`)
      await page.keyboard.press('ArrowDown')
      await page.waitForFunction(
        (before) =>
          document.querySelector('[role="option"][aria-selected="true"]')?.getAttribute('data-value') !== before,
        seen.at(-1),
        { timeout: 5_000 },
      )
      seen.push(await selected.getAttribute('data-value'))
    }
    assert.equal(new Set(seen).size, seen.length, `each press moves on: ${seen.join(', ')}`)
    await page.keyboard.press('Enter')
    await waitForText(heading(page), 'Message')
    assert.equal(new URL(page.url()).pathname, message)

    // "AI Message", its install name in words, still finds the pattern first.
    await focusLeftDialogs(page)
    await page.keyboard.press('Control+k')
    search = await searchReady(page)
    await page.keyboard.type('AI Message')
    await search
      .getByRole('group', { name: 'AI Elements' })
      .getByRole('option', { name: 'Message', exact: true, selected: true })
      .waitFor()
    assert.equal(await selected.getAttribute('data-value'), pageValue(message))
  })

  it('runs the Chat demo from a suggestion to its finished reply, and keeps the page where it is', async (t) => {
    let { page, departures, problems } = await open(t, href('docs/ai-elements/chat/'))
    let demo = example(page, 'ChatDemo')

    await demo.getByRole('button', { name: 'Add a dark mode toggle to the settings page.' }).click()
    await demo.locator('[data-slot="chat"][data-status="streaming"]').waitFor({ state: 'attached', timeout: 10_000 })
    await demo.locator('[data-slot="chat"][data-status="ready"]').waitFor({ state: 'attached', timeout: 15_000 })
    let reply = demo.locator('[data-message-id="turn-1-reply"] [data-slot="ai-message-body"]')
    assert.ok((await reply.locator('[data-slot="ai-message-code"] pre').textContent())?.includes('mix={radioGroup()}'))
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
    assert.ok((await reply.locator('[data-slot="ai-message-code"] pre').textContent())?.includes('mix={radioGroup()}'))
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
    // A folder's item holds its branch too, so read its row.
    let focused = () =>
      page.evaluate(() => {
        let item = document.activeElement
        return (item?.querySelector(':scope > [data-slot="file-tree-row"]') ?? item)?.textContent?.trim() ?? ''
      })

    await tree.locator('[aria-selected="true"]').focus()
    assert.equal(await focused(), 'button.tsx')
    await page.keyboard.press('Home')
    assert.equal(await focused(), 'app')
    await page.keyboard.press('ArrowDown')
    assert.equal(await focused(), 'layout.tsx')
    await page.keyboard.press('End')
    assert.equal(await focused(), 'login-form.tsx')
    await page.keyboard.press('Enter')
    await waitForText(tree.locator('p'), 'Selected: components/login-form.tsx')
    assert.equal(await tree.getByRole('treeitem', { name: 'login-form.tsx', selected: true }).count(), 1)
  })
})

describe('the AI Elements section without JavaScript', () => {
  it('reads the index and a pattern page: every card, the install command, the reference and still examples', async (t) => {
    let { page, departures } = await open(t, index, { width: 390, javaScript: false })

    let cards = page.locator('#patterns').locator('..').getByRole('listitem')
    assert.equal(await cards.locator(`a[href^="${index}"]`).count(), patterns.length - 1)
    assert.ok(await page.getByText('npx shadcn@latest add @remixcn/chat').first().isVisible())

    await cards.getByRole('link', { name: /^Prompt Input\b/ }).click()
    await waitForText(heading(page), 'Prompt Input')
    for (let name of ['Installation', 'Usage', 'API reference', 'Keyboard and focus', 'Forms', 'Source and credits'])
      assert.ok(await page.getByRole('heading', { level: 2, name }).isVisible(), name)
    assert.ok(await page.getByRole('heading', { level: 3, name: 'PromptInput', exact: true }).isVisible())
    assert.ok(await page.getByText('npx shadcn@latest add @remixcn/prompt-input').first().isVisible())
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
