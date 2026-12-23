import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { MenuValueChangeEvent } from '../registry/ui/dropdown-menu.tsx'
import { createComposerExamples } from './fixtures/composer/server.tsx'

// Pages open with reduced motion, so transitions take 0s. A held entry
// module keeps the page from hydrating until the test releases it.
async function open(t: TestContext, { javaScript = true, hold }: { javaScript?: boolean; hold?: Promise<void> } = {}) {
  let examples = await createComposerExamples()
  t.after(() => void examples.close())

  let server = await createTestServer(examples.fetch)
  let page = await t.serve(server)
  if (!javaScript) {
    let context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    t.after(() => context.close())
    page = await context.newPage()
  }
  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  if (hold) {
    await page.route('**/entry.ts*', async (route) => {
      await hold
      await route.continue()
    })
  }
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  // A held entry module also holds the load event, so such a page is read once it commits.
  await page.goto('/', { waitUntil: hold ? 'commit' : 'load' })
  if (javaScript && !hold) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  return { page, errors }
}

type Page = Awaited<ReturnType<typeof open>>['page']
type Locator = ReturnType<Page['locator']>

function example(page: Page, id: string) {
  return page.locator(`[data-example="${id}"]`).first()
}

function engine(page: Page) {
  return page.context().browser()?.browserType().name()
}

function isFocused(locator: Locator) {
  return locator.evaluate((element) => element === document.activeElement)
}

function focusedLabel(page: Page) {
  return page.evaluate(() => {
    let element = document.activeElement
    return element?.getAttribute('aria-label') ?? element?.textContent?.trim() ?? null
  })
}

/** Reads what the echo page says the server received. */
async function received(page: Page) {
  await page.locator('[data-echo="request"]').waitFor()
  let request = await page.locator('[data-echo="request"]').innerText()
  let fields = await page
    .locator('[data-echo="fields"] > div')
    .evaluateAll((rows) =>
      rows.map((row) => `${row.querySelector('dt')?.textContent}=${row.querySelector('dd')?.textContent}`),
    )
  return { request, fields }
}

/** Records every page load the page starts, such as a form's submit. */
function navigations(page: Page) {
  let started: string[] = []
  page.on('request', (request) => {
    if (request.isNavigationRequest()) started.push(`${request.method()} ${new URL(request.url()).pathname}`)
  })
  return started
}

/** Presses where the element is, as a person would, also on a disabled one, and gives a submit time to start. */
async function pressAnyway(locator: Locator) {
  await locator.click({ force: true })
  await locator.page().waitForTimeout(300)
}

function file(name: string, text = 'made-up notes') {
  return { name, mimeType: 'text/plain', buffer: Buffer.from(text) }
}

function sent(page: Page) {
  return example(page, 'prompt-input-example').locator('li').allInnerTexts()
}

/** The Context card open now: it renders in the body once its entry runs (#824), and one opens at a time. */
function openCard(page: Page) {
  return page.locator('[data-slot="context-content"]:popover-open')
}

describe('Context, Model Selector and Prompt Input examples', () => {
  it('pass axe-core WCAG 2.2 A and AA checks, in both color schemes, also with a card and a menu open', async (t) => {
    let { page } = await open(t)

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme })
      let violations = await findAccessibilityViolations(page)
      assert.deepEqual(violations, [], `${colorScheme}:\n${violations.join('\n')}`)
    }

    await example(page, 'context-example').getByRole('button').focus()
    await openCard(page).waitFor()
    let card = await findAccessibilityViolations(page)
    assert.deepEqual(card, [], `card:\n${card.join('\n')}`)

    await example(page, 'model-selector-example')
      .getByRole('button', { name: /^Model:/ })
      .click()
    await page.getByRole('menuitemradio', { name: 'GPT-5 mini' }).waitFor()
    let menu = await findAccessibilityViolations(page)
    assert.deepEqual(menu, [], `menu:\n${menu.join('\n')}`)
  })

  it('hydrate the server HTML without errors, and keep every closed card and menu hidden', async (t) => {
    let { page, errors } = await open(t)

    assert.deepEqual(errors, [])
    let shown = await page
      .locator('[data-slot="context-content"], [role="menu"]')
      .evaluateAll((elements) => elements.filter((element) => element.checkVisibility()).length)
    assert.equal(shown, 0)
  })

  it('open the Context card on hover and on keyboard focus, with the tokens, the bar and each kind', async (t) => {
    let { page } = await open(t)
    let context = example(page, 'context-example')
    let trigger = context.getByRole('button', { name: '8% context' })
    let card = openCard(page)

    await trigger.hover()
    await card.waitFor()
    assert.match(await card.innerText(), /Context\s+10\.7k \/ 128k/)
    assert.equal(await card.getByRole('progressbar', { name: 'Context used' }).getAttribute('aria-valuenow'), '8')
    assert.deepEqual(await card.locator('dt').allInnerTexts(), ['Input', 'Output', 'Reasoning'])
    assert.deepEqual(await card.locator('dd').allInnerTexts(), ['8.4k', '1.3k', '980'])

    await page.mouse.move(0, 0)
    await card.waitFor({ state: 'hidden' })

    // The trigger comes first on the page, so Shift+Tab would leave the document: focus it after no click instead.
    await trigger.focus()
    assert.ok(await trigger.evaluate((button) => button.matches(':focus-visible')))
    await card.waitFor()
    await page.keyboard.press('Escape')
    await card.waitFor({ state: 'hidden' })
    assert.ok(await isFocused(trigger))
  })

  it('show each limit: near it, past it, and without one', async (t) => {
    let { page } = await open(t)
    let limits = example(page, 'context-limits')

    assert.deepEqual(await limits.getByRole('button').allInnerTexts(), [
      '2% context',
      '91% context',
      '106% context',
      'Context',
    ])
    let over = limits.getByRole('button', { name: '106% context' })
    await over.hover()
    let card = openCard(page).filter({ hasText: '212k' })
    await card.waitFor()
    assert.match(await card.innerText(), /212k \/ 200k/)
    assert.equal(await card.getByRole('progressbar').getAttribute('aria-valuenow'), '100')

    await limits.getByRole('button', { name: 'Context', exact: true }).hover()
    let unknown = openCard(page).filter({ hasText: '5.4k' })
    await unknown.waitFor()
    assert.match(await unknown.innerText(), /5\.4k \/ \?/)
    assert.equal(await unknown.getByRole('progressbar').count(), 0)
  })

  it('pick a model and an effort with the keyboard, and send both with the message', async (t) => {
    let { page } = await open(t)
    let selector = example(page, 'model-selector-example')
    let model = selector.getByRole('button', { name: 'Model: GPT-5' })

    await model.focus()
    await page.keyboard.press('ArrowDown')
    // Focus moves into a menu once it's placed, after it shows.
    await page.locator('[role="menuitemradio"]:focus').waitFor()
    assert.equal(await focusedLabel(page), 'GPT-5')
    let openWidth = () =>
      page.locator('[role="menu"]:popover-open').evaluate((menu) => (menu as HTMLElement).offsetWidth)
    assert.equal(await openWidth(), 192, "the models have shadcn's w-48, not their narrow button's width")
    // The provider labels are no stops: OpenAI's two models, then Anthropic's.
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    assert.equal(await focusedLabel(page), 'Claude Haiku 4.5')
    await page.keyboard.press('Enter')
    await selector.getByRole('button', { name: 'Model: Claude Haiku 4.5' }).waitFor()
    assert.equal(await focusedLabel(page), 'Model: Claude Haiku 4.5')

    await page.keyboard.press('Tab')
    assert.equal(await focusedLabel(page), 'Effort Medium')
    await page.keyboard.press('Enter')
    await page.locator('[role="menuitemradio"]:focus').waitFor()
    assert.equal(await openWidth(), 144, "the efforts have shadcn's w-36")
    await page.keyboard.press('End')
    await page.keyboard.press('Enter')
    await selector.getByRole('button', { name: 'Effort High' }).waitFor()

    await selector.getByRole('textbox', { name: 'Message' }).fill('Rename the button')
    await selector.getByRole('button', { name: 'Send' }).click()
    assert.equal(
      await selector.getByRole('status').innerText(),
      'Sent “Rename the button” to Claude Haiku 4.5 with High effort.',
    )
  })

  it('send with Enter, add a line with Shift+Enter, and wait for text before sending', async (t) => {
    let { page } = await open(t)
    let prompt = example(page, 'prompt-input-example')
    let field = prompt.getByRole('textbox', { name: 'Message' })
    let send = prompt.getByRole('button', { name: 'Send' })

    assert.ok(await send.isDisabled())
    await field.click()
    await page.keyboard.press('Enter')
    await page.keyboard.type('Line one')
    await page.keyboard.press('Shift+Enter')
    await page.keyboard.type('Line two')
    assert.equal(await field.inputValue(), 'Line one\nLine two')
    assert.ok(!(await send.isDisabled()))
    assert.deepEqual(await sent(page), [])

    await page.keyboard.press('Enter')
    await prompt.locator('li').waitFor()
    assert.deepEqual(await sent(page), ['Line one\nLine two\nGPT-5 · Medium effort'])
    assert.equal(await field.inputValue(), '')
    assert.ok(await send.isDisabled())
    assert.ok(await isFocused(field))
  })

  it('move focus to the cleared field when Enter or Space on Send sends the message', async (t) => {
    let { page } = await open(t)
    let prompt = example(page, 'prompt-input-example')
    let field = prompt.getByRole('textbox', { name: 'Message' })
    let send = prompt.getByRole('button', { name: 'Send' })

    for (let [index, key] of ['Enter', 'Space'].entries()) {
      await field.fill(`Message ${index + 1}`)
      await send.focus()
      await page.keyboard.press(key)
      await prompt.locator('li').nth(index).waitFor()
      assert.equal(await field.inputValue(), '')
      assert.ok(await send.isDisabled())
      assert.ok(await isFocused(field), `${key} leaves focus in the composer`)
    }
  })

  it('attach files from the file picker, remove them with the keyboard, and send the rest', async (t) => {
    let { page } = await open(t)
    let prompt = example(page, 'prompt-input-example')
    let field = prompt.getByRole('textbox', { name: 'Message' })
    let attach = prompt.getByLabel('Attach files')

    // The attach button is the file input's label, so a click opens the browser's own picker.
    let chooser = page.waitForEvent('filechooser')
    await prompt.locator('[data-slot="prompt-input-attach"]').click()
    await (await chooser).setFiles([file('a.txt'), file('b.txt')])
    chooser = page.waitForEvent('filechooser')
    await prompt.locator('[data-slot="prompt-input-attach"]').click()
    await (await chooser).setFiles([file('c.txt')])
    assert.deepEqual(await prompt.locator('[data-slot="attachment-title"]').allInnerTexts(), [
      'a.txt',
      'b.txt',
      'c.txt',
    ])
    assert.equal(await prompt.locator('[role="status"]').innerText(), '3 files attached')

    await prompt.getByRole('button', { name: 'Remove a.txt' }).focus()
    await page.keyboard.press('Enter')
    await prompt.getByRole('button', { name: 'Remove a.txt' }).waitFor({ state: 'detached' })
    assert.equal(await focusedLabel(page), 'Remove b.txt')
    await page.keyboard.press('Space')
    await prompt.getByRole('button', { name: 'Remove b.txt' }).waitFor({ state: 'detached' })
    assert.equal(await focusedLabel(page), 'Remove c.txt')

    await field.fill('With one file')
    await field.press('Enter')
    await prompt.locator('li').waitFor()
    assert.deepEqual(await sent(page), ['With one file\nGPT-5 · Medium effort · c.txt'])
    assert.equal(await prompt.locator('[data-slot="attachment"]').count(), 0)
    assert.equal(await attach.evaluate((input: HTMLInputElement) => input.files?.length), 0)
  })

  it('reach the attach button with Tab, show its focus ring, and move focus to it when the last file goes', async (t) => {
    let { page } = await open(t)
    let prompt = example(page, 'prompt-input-example')
    let attach = prompt.getByLabel('Attach files')

    await prompt.getByRole('textbox', { name: 'Message' }).focus()
    await page.keyboard.press('Tab')
    assert.ok(await isFocused(attach))
    let ring = await prompt
      .locator('[data-slot="prompt-input-attach"]')
      .evaluate((label) => [getComputedStyle(label).outlineStyle, getComputedStyle(label).outlineWidth])
    assert.deepEqual(ring, ['solid', '2px'])

    await attach.setInputFiles([file('only.txt')])
    await prompt.getByRole('button', { name: 'Remove only.txt' }).click()
    await prompt.locator('[data-slot="attachment"]').waitFor({ state: 'detached' })
    assert.ok(await isFocused(attach))
  })

  it('send the text, the files and the model with a native form, with and without a client entry', async (t) => {
    let { page } = await open(t)

    for (let id of ['prompt-input-form', 'server-only-prompt-input']) {
      await page.goto('/')
      await page.locator('html[data-ready]').waitFor({ state: 'attached' })
      let form = example(page, id)
      await form.getByLabel('Attach files').setInputFiles([file('screenshot.txt', 'pretend pixels')])
      await form.getByRole('textbox', { name: 'Message' }).fill('Fix the header')
      await form.getByRole('button', { name: 'Send' }).click()
      let { request, fields } = await received(page)
      assert.equal(request, 'POST /echo', id)
      let expected = ['files=screenshot.txt (14 bytes)', 'text=Fix the header', 'model=gpt-5']
      if (id === 'server-only-prompt-input') expected.push('effort=medium')
      assert.deepEqual([...fields].sort(), [...expected].sort(), id)
    }
  })

  it('keep and send the current choices when a listener on the form around the menus cancels a change', async (t) => {
    let { page } = await open(t)
    let menus = [
      { id: 'prompt-input-example', button: 'Model: GPT-5', pick: 'Claude Sonnet 4.5', kept: 'GPT-5' },
      { id: 'prompt-input-example', button: 'Effort Medium', pick: 'High', kept: 'Medium' },
      { id: 'prompt-input-form', button: 'Model: GPT-5', pick: 'Claude Sonnet 4.5', kept: 'GPT-5' },
    ]

    for (let { id, button, pick, kept } of menus) {
      let composer = example(page, id)
      await composer.locator('form').evaluate((form, type) => {
        form.addEventListener(type, (event) => event.preventDefault())
      }, MenuValueChangeEvent.type)
      let trigger = composer.getByRole('button', { name: button, exact: true })
      await trigger.click()
      await page.getByRole('menuitemradio', { name: pick, exact: true }).click()
      // A choice that slipped through would show a render later.
      await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))))
      assert.equal(
        await page.getByRole('menuitemradio', { name: pick, exact: true }).getAttribute('aria-checked'),
        'false',
      )
      assert.equal(
        await page.getByRole('menuitemradio', { name: kept, exact: true }).getAttribute('aria-checked'),
        'true',
      )
      assert.equal(await trigger.count(), 1, `${id}: ${button} keeps its choice`)
      await page.keyboard.press('Escape')
      await page.getByRole('menuitemradio').first().waitFor({ state: 'hidden' })
    }

    let prompt = example(page, 'prompt-input-example')
    await prompt.getByRole('textbox', { name: 'Message' }).fill('Fix the footer')
    await prompt.getByRole('button', { name: 'Send' }).click()
    await prompt.locator('li').waitFor()
    assert.match((await sent(page))[0]!, /GPT-5 · Medium effort/)

    let form = example(page, 'prompt-input-form')
    await form.getByRole('textbox', { name: 'Message' }).fill('Fix the header')
    await form.getByRole('button', { name: 'Send' }).click()
    let { request, fields } = await received(page)
    assert.equal(request, 'POST /echo')
    assert.ok(fields.includes('model=gpt-5'), fields.join(', '))
  })

  it('work without JavaScript: the file picker opens, an empty message stays, and the form sends', async (t) => {
    let { page } = await open(t, { javaScript: false })
    let form = example(page, 'prompt-input-form')

    let chooser = page.waitForEvent('filechooser')
    await form.locator('[data-slot="prompt-input-attach"]').click()
    await (await chooser).setFiles([file('notes.txt')])
    await form.getByRole('button', { name: 'Send' }).click()
    assert.equal(new URL(page.url()).pathname, '/', 'the browser keeps an empty message from being sent')

    await form.getByRole('textbox', { name: 'Message' }).fill('No script')
    await form.getByRole('button', { name: 'Send' }).click()
    let { request, fields } = await received(page)
    assert.equal(request, 'POST /echo')
    assert.deepEqual([...fields].sort(), ['files=notes.txt (13 bytes)', 'model=gpt-5', 'text=No script'])
  })

  it('send a plain form without a Context, also without JavaScript', async (t) => {
    let { page } = await open(t, { javaScript: false })
    let form = example(page, 'server-only-native-form')

    await form.getByRole('button', { name: 'Send' }).click()
    assert.equal(new URL(page.url()).pathname, '/', 'the browser keeps an empty message from being sent')
    await form.getByRole('textbox', { name: 'Prompt' }).fill('Plain and native')
    await form.getByRole('button', { name: 'Send' }).click()
    assert.deepEqual(await received(page), { request: 'POST /echo', fields: ['prompt=Plain and native'] })
  })

  it('leave Enter to the browser in a form no client entry renders, while the page runs its script', async (t) => {
    let { page } = await open(t)
    let form = example(page, 'server-only-native-form')
    let prompt = form.getByRole('textbox', { name: 'Prompt' })

    await prompt.fill('One')
    await prompt.press('Enter')
    await page.keyboard.type('Two')
    assert.equal(await prompt.inputValue(), 'One\nTwo')
    await form.getByRole('button', { name: 'Send' }).click()
    assert.equal((await received(page)).request, 'POST /echo')
  })

  it('without JavaScript, read the share used on each Context button, with every card hidden', async (t) => {
    let { page } = await open(t, { javaScript: false })

    assert.equal(await example(page, 'context-example').getByRole('button', { name: '8% context' }).count(), 1)
    assert.deepEqual(await example(page, 'context-limits').getByRole('button').allInnerTexts(), [
      '2% context',
      '91% context',
      '106% context',
      'Context',
    ])
    let server = example(page, 'server-only-context').getByRole('button', { name: '8% context' })
    assert.equal(await server.getAttribute('data-slot'), 'context-trigger')
    await server.hover()
    await server.focus()
    let shown = await page
      .locator('[data-slot="context-content"]')
      .evaluateAll((elements) => elements.filter((element) => element.checkVisibility()).length)
    assert.equal(shown, 0)
    assert.ok((await page.locator('[data-slot="context-content"]').count()) >= 6, 'each card is in the HTML')
  })

  it('without JavaScript, send the model the button shows, and send nothing where only a script could', async (t) => {
    let { page } = await open(t, { javaScript: false })
    let started = navigations(page)

    // The menu can't change what the form sends without a script, so its button shows the choice it sends.
    let native = example(page, 'prompt-input-form')
    let model = native.getByRole('button', { name: 'Model: GPT-5' })
    assert.ok(await model.isDisabled())
    await pressAnyway(model)
    assert.equal(await page.locator('[role="menu"]:popover-open').count(), 0)
    assert.equal(await page.getByRole('menuitemradio', { name: 'Claude Sonnet 4.5' }).count(), 0, 'no choice to press')

    for (let id of ['prompt-input-example', 'model-selector-example']) {
      let form = example(page, id)
      await form.getByRole('textbox', { name: 'Message' }).fill('A private draft')
      assert.ok(await form.getByRole('button', { name: 'Send' }).isDisabled(), id)
      await pressAnyway(form.getByRole('button', { name: 'Send' }))
    }
    assert.deepEqual(started, [])
    assert.equal(new URL(page.url()).search, '')

    await native.getByRole('textbox', { name: 'Message' }).fill('Use the model shown')
    await native.getByRole('button', { name: 'Send' }).click()
    let { fields } = await received(page)
    assert.deepEqual([...fields].sort(), ['files=(no file)', 'model=gpt-5', 'text=Use the model shown'])
  })

  it('keep text and files someone adds before the script runs, send nothing until it does, then send them', async (t) => {
    let release!: () => void
    let hold = new Promise<void>((resolve) => (release = resolve))
    let { page, errors } = await open(t, { hold })
    let started = navigations(page)
    let prompt = example(page, 'prompt-input-example')
    let selector = example(page, 'model-selector-example')
    await prompt.getByRole('textbox', { name: 'Message' }).waitFor()

    await prompt.getByRole('textbox', { name: 'Message' }).fill('Typed early')
    await prompt.getByLabel('Attach files').setInputFiles([file('early.txt')])
    // Only their listeners can send these messages, and the menus can't reach the form yet.
    await pressAnyway(prompt.getByRole('button', { name: 'Send' }))
    await selector.getByRole('textbox', { name: 'Message' }).fill('Also early')
    await pressAnyway(selector.getByRole('button', { name: 'Send' }))
    await pressAnyway(prompt.getByRole('button', { name: /^Model:/ }))
    assert.deepEqual(started, [])
    assert.equal(await page.locator('[role="menu"]:popover-open').count(), 0)
    assert.equal(new URL(page.url()).search, '')
    release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })

    await prompt.locator('[data-slot="attachment-title"]').waitFor()
    assert.deepEqual(await prompt.locator('[data-slot="attachment-title"]').allInnerTexts(), ['early.txt'])
    assert.equal(await prompt.getByRole('textbox', { name: 'Message' }).inputValue(), 'Typed early')
    await prompt.getByRole('textbox', { name: 'Message' }).press('Enter')
    await prompt.locator('li').waitFor()
    assert.deepEqual(await sent(page), ['Typed early\nGPT-5 · Medium effort · early.txt'])
    assert.equal(await selector.getByRole('textbox', { name: 'Message' }).inputValue(), 'Also early')
    await selector.getByRole('button', { name: 'Send' }).click()
    assert.equal(await selector.getByRole('status').innerText(), 'Sent “Also early” to GPT-5 with Medium effort.')
    assert.deepEqual(errors, [])
  })

  it('leave an input method composition to the input method, and send once it commits', async (t) => {
    let { page } = await open(t)
    if (engine(page) !== 'chromium') return
    let prompt = example(page, 'prompt-input-example')
    let field = prompt.getByRole('textbox', { name: 'Message' })
    await field.focus()
    let session = await page.context().newCDPSession(page)

    await session.send('Input.imeSetComposition', { text: 'にほ', selectionStart: 2, selectionEnd: 2 })
    // The Enter that commits the composition reaches the page as keyCode 229 while it composes.
    await session.send('Input.dispatchKeyEvent', {
      type: 'rawKeyDown',
      key: 'Enter',
      code: 'Enter',
      windowsVirtualKeyCode: 229,
    })
    await session.send('Input.insertText', { text: '日本' })
    await session.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter' })
    assert.equal(await field.inputValue(), '日本')
    assert.deepEqual(await sent(page), [])

    await page.keyboard.press('Enter')
    await prompt.locator('li').waitFor()
    assert.deepEqual(await sent(page), ['日本\nGPT-5 · Medium effort'])
  })

  it('swap the buttons and the menus in right-to-left text', async (t) => {
    let { page } = await open(t)
    let rtl = example(page, 'composer-rtl')
    let box = async (locator: Locator) => (await locator.boundingBox())!

    let attach = await box(rtl.locator('[data-slot="prompt-input-attach"]'))
    let model = await box(rtl.getByRole('button', { name: /^النموذج:/ }))
    let send = await box(rtl.getByRole('button', { name: 'إرسال' }))
    assert.ok(attach.x > model.x && model.x > send.x, `${attach.x} > ${model.x} > ${send.x}`)
    assert.equal(await rtl.getByRole('button', { name: 'السياق 8٪' }).count(), 1)
  })

  it('reflow to a 320px wide viewport without scrolling sideways, also with text at 200%', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })
    let prompt = example(page, 'prompt-input-example')
    await prompt
      .getByLabel('Attach files')
      .setInputFiles([file('quarterly-report-with-a-long-name.pdf'), file('notes.txt')])

    for (let fontSize of ['', '32px']) {
      for (let colorScheme of ['light', 'dark'] as const) {
        await page.emulateMedia({ colorScheme })
        await page.evaluate((size) => (document.documentElement.style.fontSize = size), fontSize)

        let { width, overflowing, outside } = await page.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          overflowing: [...document.body.querySelectorAll('*')]
            .filter((element) => element.getBoundingClientRect().right > innerWidth)
            .map((element) => `${element.localName}: ${element.textContent?.trim().slice(0, 40)}`)
            .at(-1),
          // Every shown button, remove action and chip stays inside its group; a closed menu's items show nowhere.
          outside: [...document.querySelectorAll('[data-slot="input-group"]')].flatMap((group) => {
            let frame = group.getBoundingClientRect()
            return [...group.querySelectorAll('button, label, [data-slot="attachment"]')]
              .filter((part) => part.checkVisibility())
              .filter((part) => {
                let box = part.getBoundingClientRect()
                return box.right > frame.right + 0.5 || box.left < frame.left - 0.5
              })
              .map((part) => part.getAttribute('aria-label') ?? part.textContent?.trim())
          }),
        }))
        let label = `${colorScheme}, root font size ${fontSize || 'default'}`
        assert.equal(width, 320, `${label}: ${width}px, ${overflowing}`)
        assert.deepEqual(outside, [], label)
      }
    }
  })
})
