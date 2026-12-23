import type { BrowserContext, BrowserContextOptions } from 'playwright'
import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { contrastRatio } from '../scripts/color.ts'
import { findAccessibilityViolations } from './accessibility.ts'
import { createComboboxExamples } from './fixtures/combobox/server.tsx'
import { paintColors, toRgba } from './paint.ts'
import { probe } from './phases.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#219).
const it = probe('combobox')

interface OpenOptions {
  // off: the browser runs no script. never: scripting is on, but the page's scripts never load.
  javaScript?: 'on' | 'off' | 'never'
  // Holds the page's entry module, and with it hydration, until this settles.
  hold?: Promise<void>
  colorScheme?: 'light' | 'dark'
}

// Pages open with reduced motion, so the list shows without a fade and every read sees the final style.
async function open(t: TestContext, { javaScript = 'on', hold, colorScheme = 'light' }: OpenOptions = {}) {
  let examples = await createComboboxExamples()
  t.after(() => void examples.close())

  let server = await createTestServer(examples.fetch)
  // The runner runs cleanups in the order they were added, and t.serve() adds the close of its page
  // and server. So a context a test opens beside that page closes first: on Node 24.3.0 a connection
  // it keeps open, even one that never sent a request, holds the server's close, and this file never
  // reported in CI (#219).
  let contexts: BrowserContext[] = []
  t.after(() => Promise.all(contexts.map((context) => context.close())))
  let page = await t.serve(server)
  let browser = page.context().browser()!
  let newContext = async (options: BrowserContextOptions = {}) => {
    let context = await browser.newContext({ baseURL: server.baseUrl, ...options })
    contexts.push(context)
    return context
  }
  if (javaScript === 'off') page = await (await newContext({ javaScriptEnabled: false })).newPage()

  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  if (javaScript === 'never') {
    await page.route('**/assets/**', (route) =>
      route.request().url().endsWith('.css') ? route.continue() : route.abort(),
    )
  }
  if (hold) {
    await page.route('**/entry.ts*', async (route) => {
      await hold
      await route.continue()
    })
  }
  await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
  // Firefox holds load until the entry hydrated every client entry, so a hydrated page is read once
  // its DOM is in, and a held entry module also holds the load event.
  if (javaScript === 'on') {
    await page.goto('/', { waitUntil: hold ? 'commit' : 'domcontentloaded' })
    if (!hold) await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
  } else await page.goto('/')
  return { page, newContext, errors }
}

type Page = Awaited<ReturnType<typeof open>>['page']

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`)
}

function input(page: Page, title: string, index = 0) {
  return example(page, title).locator('input[role="combobox"]').nth(index)
}

/**
 * The popup of the example's nth combobox. Once the combobox runs, the popup renders through a portal at the end of
 * the body, or of the dialog or form around it (#827), so its input, or its trigger when the search sits in the popup,
 * names it with aria-controls.
 */
function content(page: Page, title: string, index = 0) {
  let control = `(//*[@data-example="${title}"]//*[@role="combobox"])[${index + 1}]/@aria-controls`
  return page.locator(`xpath=//*[@data-slot="combobox-content"][@id = ${control} or .//*[@id = ${control}]]`)
}

/** A CSS selector of the popup `content()` finds, for the helpers that take one. */
async function contentSelector(page: Page, title: string, index = 0) {
  let id = await content(page, title, index).getAttribute('id')
  assert.ok(id, `${title} has no popup`)
  return `[id="${id}"]`
}

/** Waits for the list to show or hide, after the render that follows an interaction. */
function waitOpen(page: Page, title: string, open = true, index = 0) {
  return page.waitForFunction(
    ([title, open, index]) => {
      let control = document.querySelectorAll(`[data-example="${title}"] [role="combobox"]`)[index]
      let target = document.getElementById(control?.getAttribute('aria-controls') ?? '')
      return target?.closest('[data-slot="combobox-content"]')?.matches(':popover-open') === open
    },
    [title, open, index] as const,
    { timeout: 5000 },
  )
}

/** Waits until the popup shows exactly these items, or any item at all. */
function waitItems(page: Page, title: string, texts: readonly string[] | 'any', index = 0) {
  return page.waitForFunction(
    ([title, texts, index]) => {
      let control = document.querySelectorAll(`[data-example="${title}"] [role="combobox"]`)[index]
      let target = document.getElementById(control?.getAttribute('aria-controls') ?? '')
      let popup = target?.closest('[data-slot="combobox-content"]')
      let shown = [...(popup?.querySelectorAll('[role="option"]:not([hidden])') ?? [])].map((option) =>
        option.textContent?.trim(),
      )
      return texts === 'any' ? shown.length > 0 : JSON.stringify(shown) === JSON.stringify(texts)
    },
    [title, texts, index] as const,
    { timeout: 5000 },
  )
}

/** Waits until the input's aria-activedescendant points at the one shown option with this text, or at none. */
function waitHighlighted(page: Page, title: string, text: string | null, index = 0) {
  return page.waitForFunction(
    ([title, text, index]) => {
      let field = document.querySelectorAll(`[data-example="${title}"] input[role="combobox"]`)[index]
      let id = field?.getAttribute('aria-activedescendant')
      if (text === null) return field !== undefined && !id
      let options = id ? document.querySelectorAll(`[id="${id}"]`) : []
      let option = options[0]
      return (
        options.length === 1 &&
        option.getAttribute('role') === 'option' &&
        option.getClientRects().length > 0 &&
        option.textContent?.trim() === text
      )
    },
    [title, text, index] as const,
    { timeout: 5000 },
  )
}

function shownItems(page: Page, title: string, index = 0) {
  return content(page, title, index)
    .locator('[role="option"]:not([hidden])')
    .evaluateAll((options) => options.map((option) => option.textContent?.trim()))
}

async function echoed(page: Page) {
  await page.locator('[data-echo="fields"]').waitFor()
  return page
    .locator('[data-echo="fields"] > div')
    .evaluateAll((rows) =>
      rows.map((row) => [row.querySelector('dt')?.textContent, row.querySelector('dd')?.textContent]),
    )
}

function chipTexts(page: Page, title: string) {
  return example(page, title)
    .locator('[data-slot="combobox-chip"]')
    .evaluateAll((chips) => chips.map((chip) => chip.textContent?.trim()))
}

/** Where the mark an element draws in its ::after shows, such as a chosen item's check. */
function markBox(element: ReturnType<Page['locator']>) {
  return element.evaluate((node) => {
    let box = node.getBoundingClientRect()
    let mark = getComputedStyle(node, '::after')
    return { x: box.left + parseFloat(mark.left), width: parseFloat(mark.width) }
  })
}

function isFocused(locator: ReturnType<Page['locator']>) {
  return locator.evaluate((element) => element === document.activeElement)
}

/**
 * Waits up to five seconds until the element holds focus. A choice in a popup
 * gives focus back to the trigger in a timer after the popup closes, so a
 * check made as it closes can run first on a slow runner.
 */
async function waitFocused(page: Page, locator: ReturnType<Page['locator']>) {
  let element = await locator.elementHandle()
  await page.waitForFunction((target) => target === document.activeElement, element, { timeout: 5000 })
}

describe('Combobox examples', () => {
  it('work as native selects without JavaScript: labels, required, submit and reset', async (t) => {
    let { page } = await open(t, { javaScript: 'off' })
    let form = example(page, 'Required')
    let framework = form.getByLabel('Framework')

    assert.equal(await form.locator('input[role="combobox"]').isVisible(), false)
    assert.equal(await framework.evaluate((element) => element.tagName), 'SELECT')
    assert.equal(
      await framework.getAttribute('aria-describedby'),
      await form.locator('p[id$="-hint"]').getAttribute('id'),
    )
    assert.equal(await framework.evaluate((select: HTMLSelectElement) => select.validity.valueMissing), true)

    await form.getByRole('button', { name: 'Submit' }).click()
    assert.equal(new URL(page.url()).pathname, '/', 'the browser blocks the empty required select')

    await framework.selectOption('Astro')
    await form.getByRole('button', { name: 'Reset' }).click()
    assert.equal(await framework.inputValue(), '')
    await framework.selectOption('Remix')
    await form.getByRole('button', { name: 'Submit' }).click()
    assert.deepEqual(await echoed(page), [['framework', 'Remix']])
  })

  it('keep the native selects, single and multiple, when the script never loads', async (t) => {
    let { page } = await open(t, { javaScript: 'never' })
    let basic = example(page, 'Basic')
    let native = basic.getByRole('combobox', { name: 'Framework' })

    assert.equal(await native.evaluate((element) => element.tagName), 'SELECT')
    await native.selectOption('Remix')
    assert.equal(await native.inputValue(), 'Remix')
    assert.equal(await basic.locator('input[role="combobox"]').isVisible(), false)

    let multiple = example(page, 'Multiple').getByRole('listbox', { name: 'Frameworks' })
    assert.equal(await multiple.evaluate((element) => element.tagName), 'SELECT')
    assert.deepEqual(
      await multiple.evaluate((select: HTMLSelectElement) => [...select.selectedOptions].map((option) => option.value)),
      ['Next.js'],
    )
    assert.equal(await example(page, 'Multiple').locator('[data-slot="combobox-chips"]').isVisible(), false)
  })

  it('keep a choice made in the native select before hydration, and move its focus to the input', async (t) => {
    let release!: () => void
    let hold = new Promise<void>((resolve) => (release = resolve))
    let { page, errors } = await open(t, { hold })
    let form = example(page, 'Required')
    await form.getByLabel('Framework').waitFor()

    await form.getByLabel('Framework').selectOption('Astro')
    await form.getByLabel('Framework').focus()
    release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    await input(page, 'Required').waitFor({ state: 'visible' })

    await page.waitForFunction(
      () => document.activeElement?.matches('[data-example="Required"] input[role="combobox"]'),
      undefined,
      { timeout: 5000 },
    )
    assert.equal(await input(page, 'Required').inputValue(), 'Astro')
    assert.equal(await form.locator('select').inputValue(), 'Astro')
    assert.equal(
      await form.getByRole('combobox', { name: 'Framework' }).evaluate((element) => element.tagName),
      'INPUT',
      'the label names the input once it runs',
    )
    assert.deepEqual(errors, [])
  })

  it('keep an item with an empty value chosen in the native selects before hydration, apart from the placeholder', async (t) => {
    let release!: () => void
    let hold = new Promise<void>((resolve) => (release = resolve))
    let { page, errors } = await open(t, { hold })
    let form = example(page, 'Empty values')
    let status = form.getByLabel('Status')
    let labels = form.getByLabel('Labels')
    await status.waitFor()

    // The server chose Open and Urgent. None and Unlabelled send an empty value, as the placeholder does.
    await status.selectOption({ label: 'None' })
    await labels.selectOption([{ label: 'Unlabelled' }, { label: 'Urgent' }, { label: 'Billing' }])
    release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    await input(page, 'Empty values').waitFor({ state: 'visible' })

    let field = input(page, 'Empty values')
    assert.equal(await field.inputValue(), 'None')
    assert.deepEqual(await chipTexts(page, 'Empty values'), ['Unlabelled', 'Urgent', 'Billing'])
    let chosen = (name: string) =>
      form
        .locator(`select[name="${name}"]`)
        .evaluate((select: HTMLSelectElement) =>
          [...select.selectedOptions].map((option) => [option.value, option.textContent]),
        )
    assert.deepEqual(await chosen('status'), [['', 'None']])
    assert.deepEqual(await chosen('labels'), [
      ['', 'Unlabelled'],
      ['urgent', 'Urgent'],
      ['billing', 'Billing'],
    ])

    await field.click()
    await waitOpen(page, 'Empty values')
    assert.equal(
      await content(page, 'Empty values').getByRole('option', { name: 'None' }).getAttribute('aria-selected'),
      'true',
    )
    await page.keyboard.press('Escape')
    await waitOpen(page, 'Empty values', false)

    await form.getByRole('button', { name: 'Submit' }).click()
    assert.deepEqual(await echoed(page), [
      ['status', ''],
      ['labels', ''],
      ['labels', 'urgent'],
      ['labels', 'billing'],
    ])
    assert.deepEqual(errors, [])
  })

  it('keep an item with an empty value that the list registers, written by hand or only filtered, through hydration', async (t) => {
    let release!: () => void
    let hold = new Promise<void>((resolve) => (release = resolve))
    let { page, errors } = await open(t, { hold })
    let form = example(page, 'Empty values, listed')
    await form.getByLabel('Owner').waitFor()

    // The server chose Ada and Today; None sends an empty value, as the placeholder does.
    await form.getByLabel('Owner').selectOption({ label: 'None' })
    await form.getByLabel('Due').selectOption({ label: 'None' })
    release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    await input(page, 'Empty values, listed').waitFor({ state: 'visible' })

    for (let index of [0, 1]) {
      assert.equal(await input(page, 'Empty values, listed', index).inputValue(), 'None')
      await input(page, 'Empty values, listed', index).click()
      await waitOpen(page, 'Empty values, listed', true, index)
      assert.equal(
        await content(page, 'Empty values, listed', index)
          .getByRole('option', { name: 'None' })
          .getAttribute('aria-selected'),
        'true',
      )
      await page.keyboard.press('Escape')
      await waitOpen(page, 'Empty values, listed', false, index)
    }

    await form.getByRole('button', { name: 'Submit' }).click()
    assert.deepEqual(await echoed(page), [
      ['owner', ''],
      ['due', ''],
    ])
    assert.deepEqual(errors, [])
  })

  it('clear the choice when the native select went back to its placeholder before hydration', async (t) => {
    let release!: () => void
    let hold = new Promise<void>((resolve) => (release = resolve))
    let { page, errors } = await open(t, { hold })
    let form = example(page, 'Empty values')
    let status = form.getByLabel('Status')
    await status.waitFor()

    // The placeholder is hidden from the list, so the browser reaches it only as a restored or scripted choice.
    assert.equal(
      await status.evaluate((select: HTMLSelectElement) => {
        select.selectedIndex = 0
        return select.selectedOptions[0]?.textContent
      }),
      'Select a status',
    )
    release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    await input(page, 'Empty values').waitFor({ state: 'visible' })

    let field = input(page, 'Empty values')
    assert.equal(await field.inputValue(), '')
    await field.click()
    await waitOpen(page, 'Empty values')
    assert.equal(await content(page, 'Empty values').locator('[role="option"][aria-selected="true"]').count(), 0)
    await page.keyboard.press('Escape')
    await waitOpen(page, 'Empty values', false)

    await form.getByRole('button', { name: 'Submit' }).click()
    assert.deepEqual(await echoed(page), [
      ['status', ''],
      ['labels', 'urgent'],
    ])
    assert.deepEqual(errors, [])
  })

  it('filter as you type, choose with the keys, and send the chosen value, not the typed text', async (t) => {
    let { page, errors } = await open(t)
    let form = example(page, 'Required')
    let field = input(page, 'Required')

    await field.click()
    await waitOpen(page, 'Required')
    await page.keyboard.type('ux')
    await waitItems(page, 'Required', ['Nuxt.js'])
    await page.keyboard.press('ArrowDown')
    await waitHighlighted(page, 'Required', 'Nuxt.js')
    await page.keyboard.press('Enter')
    await waitOpen(page, 'Required', false)
    assert.equal(await field.inputValue(), 'Nuxt.js')

    // Typed text that isn't chosen goes back to the chosen label.
    await page.keyboard.press('Backspace')
    await page.keyboard.press('Backspace')
    await page.keyboard.type('xyz')
    await waitOpen(page, 'Required')
    assert.ok(await content(page, 'Required').getByText('No items found.').isVisible())
    await page.keyboard.press('Escape')
    await waitOpen(page, 'Required', false)
    assert.equal(await field.inputValue(), 'Nuxt.js')

    await form.getByRole('button', { name: 'Submit' }).click()
    assert.deepEqual(await echoed(page), [['framework', 'Nuxt.js']])
    assert.deepEqual(errors, [])
  })

  it('pass through the input between the last and first item, skip disabled items, and choose with a click', async (t) => {
    let { page } = await open(t)
    let field = input(page, 'Disabled items')

    await field.focus()
    await page.keyboard.press('ArrowDown')
    await waitHighlighted(page, 'Disabled items', 'Next.js')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    await waitHighlighted(page, 'Disabled items', 'Astro', 0)
    await page.keyboard.press('ArrowDown')
    await waitHighlighted(page, 'Disabled items', null)
    await page.keyboard.press('ArrowUp')
    await waitHighlighted(page, 'Disabled items', 'Astro')

    await content(page, 'Disabled items').getByRole('option', { name: 'Remix' }).click({ force: true })
    assert.equal(await field.inputValue(), '', 'a disabled item is never chosen')
    await content(page, 'Disabled items').getByRole('option', { name: 'SvelteKit' }).click()
    await waitOpen(page, 'Disabled items', false)
    assert.equal(await field.inputValue(), 'SvelteKit')
    assert.ok(await isFocused(field))
  })

  it('keep the list beside its input, also flipped above it, through the renders the keys cause', async (t) => {
    let { page } = await open(t)
    let field = input(page, 'Groups')
    // At the window's bottom, so the list has no room below and flips above the input.
    await field.evaluate((element) => element.scrollIntoView({ block: 'end' }))
    await field.click()
    await waitOpen(page, 'Groups')
    for (let step = 0; step < 3; step++) await page.keyboard.press('ArrowDown')
    await waitHighlighted(page, 'Groups', '(GMT-6) Chicago')

    let popup = await content(page, 'Groups').elementHandle()
    let boxes = await example(page, 'Groups').evaluate((figure, popup) => {
      let group = figure.querySelector('[data-slot="input-group"]')!.getBoundingClientRect()
      return { side: popup!.getAttribute('data-side'), group, list: popup!.getBoundingClientRect() }
    }, popup)
    assert.equal(boxes.side, 'top')
    assert.ok(
      Math.abs(boxes.list.bottom - (boxes.group.top - 6)) < 1.5,
      `${boxes.list.bottom} ends 6px above ${boxes.group.top}`,
    )
    assert.ok(Math.abs(boxes.list.left - boxes.group.left) < 1.5, `${boxes.list.left} starts at ${boxes.group.left}`)
  })

  it('remove chips with real keys and buttons, and keep focus in the combobox', async (t) => {
    let { page } = await open(t)
    let chips = () => chipTexts(page, 'Multiple invalid')
    let field = example(page, 'Multiple invalid').getByRole('combobox', { name: 'Frameworks', exact: true })

    await field.focus()
    assert.deepEqual(await chips(), ['Next.js', 'SvelteKit', 'Next.js', 'SvelteKit', 'Nuxt.js'])
    await page.keyboard.press('Backspace')
    await page.waitForFunction(
      () => document.querySelectorAll('[data-example="Multiple invalid"] [data-slot="combobox-chip"]').length === 4,
    )
    await page.keyboard.press('ArrowLeft')
    assert.equal(await page.evaluate(() => document.activeElement?.textContent?.trim()), 'SvelteKit')
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('Delete')
    await page.waitForFunction(
      () => document.querySelectorAll('[data-example="Multiple invalid"] [data-slot="combobox-chip"]').length === 3,
    )
    // The chip that took the removed one's place has focus, in the same task as the removal.
    assert.deepEqual(
      await page.evaluate(() => [
        document.activeElement?.getAttribute('data-slot'),
        document.activeElement?.textContent?.trim(),
      ]),
      ['combobox-chip', 'SvelteKit'],
      'focus moves to the chip that took its place',
    )
    await page.keyboard.press('ArrowRight')
    await page.keyboard.type('a')
    await waitOpen(page, 'Multiple invalid', true, 1)

    let multiple = example(page, 'Multiple')
    await multiple.getByRole('button', { name: 'Remove Next.js' }).click()
    await page.waitForFunction(
      () => document.querySelectorAll('[data-example="Multiple"] [data-slot="combobox-chip"]').length === 0,
    )
    let chipInput = multiple.locator('input[role="combobox"]')
    await page.waitForFunction(
      () => document.activeElement?.matches('[data-example="Multiple"] input[role="combobox"]'),
      undefined,
      { timeout: 5000 },
    )
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    assert.deepEqual(await chipTexts(page, 'Multiple'), ['Next.js', 'SvelteKit'])
    assert.ok(await isFocused(chipInput))
  })

  it('search once an input method commits its text', async (t) => {
    let { page } = await open(t)
    if (page.context().browser()?.browserType().name() !== 'chromium') return
    let field = input(page, 'Auto highlight')
    await field.focus()
    let session = await page.context().newCDPSession(page)

    await session.send('Input.imeSetComposition', { text: 'r', selectionStart: 1, selectionEnd: 1 })
    await session.send('Input.imeSetComposition', { text: 're', selectionStart: 2, selectionEnd: 2 })
    assert.equal(await field.inputValue(), 're', 'the composing text stays')
    assert.equal(await shownItems(page, 'Auto highlight').then((items) => items.length), 5, 'no search while composing')
    await session.send('Input.insertText', { text: 'rem' })
    await waitHighlighted(page, 'Auto highlight', 'Remix')
    assert.deepEqual(await shownItems(page, 'Auto highlight'), ['Remix'])
  })

  it('show an input method’s drafts over the committed search’s matches until it commits', async (t) => {
    let { page } = await open(t)
    if (page.context().browser()?.browserType().name() !== 'chromium') return
    let field = input(page, 'Basic')
    await field.focus()
    let session = await page.context().newCDPSession(page)

    await page.keyboard.type('e')
    await waitItems(page, 'Basic', ['Next.js', 'SvelteKit', 'Remix'])
    for (let draft of ['x', 'xs', 'xt']) {
      await session.send('Input.imeSetComposition', {
        text: draft,
        selectionStart: draft.length,
        selectionEnd: draft.length,
      })
      assert.equal(await field.inputValue(), `e${draft}`, 'the input shows the draft')
      assert.deepEqual(
        await shownItems(page, 'Basic'),
        ['Next.js', 'SvelteKit', 'Remix'],
        `e${draft} filters nothing yet`,
      )
    }
    await session.send('Input.insertText', { text: 'x' })
    await waitItems(page, 'Basic', ['Next.js'])
    assert.equal(await field.inputValue(), 'ex')

    await page.keyboard.press('ArrowDown')
    await waitHighlighted(page, 'Basic', 'Next.js')
    await page.keyboard.press('Enter')
    await waitOpen(page, 'Basic', false)
    assert.equal(await field.inputValue(), 'Next.js')
  })

  it('say how many items match once a search rests, and the empty text when none does', async (t) => {
    let { page } = await open(t)
    let status = content(page, 'Basic').getByRole('status')
    await input(page, 'Basic').click()
    await waitOpen(page, 'Basic')

    await page.keyboard.type('t')
    await status.filter({ hasText: /^4 results available\.$/ }).waitFor()
    await page.keyboard.type('x')
    await status.filter({ hasText: /^No items found\.$/ }).waitFor()
  })

  it('clear the value and the text with a button that shows while there is something to clear', async (t) => {
    let { page, errors } = await open(t)
    let field = input(page, 'Clear button')
    let box = example(page, 'Clear button')
    let clear = box.getByRole('button', { name: 'Clear', exact: true })
    let toggle = box.getByRole('button', { name: 'Show suggestions' })

    assert.equal(await field.inputValue(), 'Next.js')
    assert.ok(await clear.isVisible())
    assert.equal(await toggle.isVisible(), false, 'the chevron gives way')
    await clear.click()
    await toggle.waitFor()
    assert.equal(await clear.isVisible(), false)
    assert.equal(await field.inputValue(), '')
    assert.equal(await box.locator('select').inputValue(), '')
    await waitFocused(page, field)
    assert.deepEqual(errors, [])
  })

  it('keep focus off the input when a finger opens the list, up to its choice, and take it with a mouse', async (t) => {
    let { page: mousePage, newContext, errors } = await open(t)
    let page = await (await newContext({ hasTouch: true, reducedMotion: 'reduce' })).newPage()
    await page.goto('/', { waitUntil: 'domcontentloaded' })
    await page.locator('html[data-ready]').waitFor({ state: 'attached', timeout: 30_000 })
    let toggle = example(page, 'Clear button').getByRole('button', { name: 'Show suggestions' })
    let clear = example(page, 'Clear button').getByRole('button', { name: 'Clear', exact: true })

    await clear.tap()
    await toggle.waitFor()
    await toggle.tap()
    await waitOpen(page, 'Clear button')
    await waitFocused(page, toggle)
    await content(page, 'Clear button').getByRole('option', { name: 'Remix' }).tap()
    await waitOpen(page, 'Clear button', false)
    assert.equal(await input(page, 'Clear button').inputValue(), 'Remix')
    await waitFocused(page, clear)

    await example(mousePage, 'Basic').getByRole('button', { name: 'Show suggestions' }).click()
    await waitOpen(mousePage, 'Basic')
    await waitFocused(mousePage, input(mousePage, 'Basic'))
    await content(mousePage, 'Basic').getByRole('option', { name: 'Remix' }).hover()
    await content(mousePage, 'Basic').locator('[data-highlighted]').waitFor()
    await mousePage.mouse.move(2, 2)
    await content(mousePage, 'Basic').locator('[data-highlighted]').waitFor({ state: 'detached' })
    await mousePage.keyboard.press('Enter')
    await waitOpen(mousePage, 'Basic', false)
    assert.equal(await input(mousePage, 'Basic').inputValue(), '')
    assert.deepEqual(errors, [])
  })

  it('leave an open chevron without a fill, except under the mouse in the dark theme', async (t) => {
    let { page } = await open(t)
    let toggle = example(page, 'Basic').getByRole('button', { name: 'Show suggestions' })
    let button = await toggle.elementHandle()
    let fills = (wanted: { hovered: boolean; filled: boolean }) =>
      page.waitForFunction(
        ({ button, hovered, filled }) => {
          let probe = document.createElement('div')
          probe.style.backgroundColor = 'color-mix(in oklab, var(--muted) 50%, transparent)'
          button!.parentElement!.append(probe)
          let fill = filled ? getComputedStyle(probe).backgroundColor : 'rgba(0, 0, 0, 0)'
          probe.remove()
          return button!.matches(':hover') === hovered && getComputedStyle(button!).backgroundColor === fill
        },
        { button, ...wanted },
        { timeout: 5_000 },
      )

    await toggle.click()
    await waitOpen(page, 'Basic')
    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
      await toggle.hover()
      await fills({ hovered: true, filled: colorScheme === 'dark' })
      await page.mouse.move(2, 2)
      await fills({ hovered: false, filled: false })
    }
  })

  it('drop the answer to an older search that arrives late', async (t) => {
    let { page } = await open(t)
    let field = input(page, 'Async results')

    await field.click()
    // A one-letter search would answer after 500ms, a two-letter one after 350ms.
    await page.keyboard.type('h')
    await page.keyboard.type('a')
    await content(page, 'Async results').getByText('Searching…').waitFor()
    await waitItems(page, 'Async results', 'any')
    let names = () =>
      content(page, 'Async results')
        .locator('[role="option"] > span > span:first-child')
        .evaluateAll((spans) => spans.map((span) => span.textContent))
    assert.deepEqual(await names(), ['Dmitri Halvorsen', 'Hana Sorensen'])
    // Long after the answer to “h” would have come, the list still holds the answer to “ha”.
    await page.waitForTimeout(400)
    assert.deepEqual(await names(), ['Dmitri Halvorsen', 'Hana Sorensen'])
    assert.equal(await content(page, 'Async results').getByText('Searching…').count(), 0)
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await waitOpen(page, 'Async results', false)
    assert.equal(await field.inputValue(), 'Dmitri Halvorsen')
  })

  it('open a popup with a search from its trigger, and give focus back on a choice', async (t) => {
    let { page } = await open(t)
    let popup = example(page, 'In a popup')
    let trigger = popup.getByRole('combobox', { name: 'Country' })

    await trigger.focus()
    await page.keyboard.press('Enter')
    await waitOpen(page, 'In a popup')
    let search = content(page, 'In a popup').locator('input')
    await waitFocused(page, search)
    assert.equal(
      await content(page, 'In a popup').evaluate((element) => element.parentElement === document.body),
      true,
      'the popup renders at the end of the body',
    )
    assert.equal(await page.getByRole('dialog', { name: 'Country' }).count(), 1)
    await page.keyboard.type('ja')
    await waitItems(page, 'In a popup', ['Japan'])
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await waitOpen(page, 'In a popup', false)
    assert.equal(await trigger.innerText(), 'Japan')
    // Regression: WebKit checked focus before the close's timer gave it back; https://github.com/janhesters/remixcn/actions/runs/46948273558/job/143702862204
    await waitFocused(page, trigger)
    assert.equal(await search.inputValue(), '')
  })

  it('close only the list on Escape inside a dialog', async (t) => {
    let { page } = await open(t)

    await example(page, 'In a dialog').getByRole('button', { name: 'Open dialog' }).click()
    let dialog = page.getByRole('dialog', { name: 'Select framework' })
    await dialog.waitFor()
    await dialog.getByRole('combobox', { name: 'Framework' }).click()
    // Once it runs, the dialog renders through a portal into the body (#825), and the list stays inside it.
    let list = dialog.locator('[data-slot="combobox-content"]')
    let listOpen = (open: boolean) =>
      page.waitForFunction(
        (open) =>
          document.querySelector('dialog[open] [data-slot="combobox-content"]')?.matches(':popover-open') === open,
        open,
        { timeout: 5000 },
      )
    await listOpen(true)
    assert.ok(await list.evaluate((element) => element.getBoundingClientRect().height > 0))
    await page.keyboard.press('Escape')
    await listOpen(false)
    assert.equal(await dialog.isVisible(), true)
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
  })

  it('commit a choice in a dialog by keys and by pointer while the list still fades out', async (t) => {
    let { page, errors } = await open(t)
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' })
    // A fade of seconds, so the choice shows while the list still fades out.
    await page.evaluate(() => document.documentElement.style.setProperty('--duration-fast', '3s'))
    await example(page, 'In a dialog').getByRole('button', { name: 'Open dialog' }).click()
    let dialog = page.getByRole('dialog', { name: 'Select framework' })
    await dialog.waitFor()
    let field = dialog.getByRole('combobox', { name: 'Framework' })
    await page.evaluate(() => {
      let changes: Array<[string, string, boolean]> = []
      Object.assign(window, { changes })
      document.addEventListener('change', (event) => {
        let native = event.target as HTMLSelectElement
        let dialog = native.closest('dialog')
        if (!dialog) return
        let input = dialog.querySelector<HTMLInputElement>('input[role="combobox"]')!
        let popup = dialog.querySelector('[data-slot="combobox-content"]')!
        changes.push([native.value, input.value, popup.matches(':popover-open')])
      })
    })
    let changes = () => page.evaluate(() => (window as unknown as { changes: unknown[] }).changes)
    let popup = 'dialog[open] [data-slot="combobox-content"]'
    let shown = () =>
      page.waitForFunction(
        (popup) => {
          let element = document.querySelector(popup)
          return element?.matches(':popover-open:not([data-closed])') && getComputedStyle(element).opacity === '1'
        },
        popup,
        { timeout: 10_000 },
      )
    let closing = () =>
      page.evaluate((popup) => document.querySelector(popup)?.matches(':popover-open[data-closed][inert]'), popup)

    await field.click()
    await shown()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await page.waitForFunction(() => (window as unknown as { changes: unknown[] }).changes.length === 1)
    assert.deepEqual(await changes(), [['SvelteKit', 'SvelteKit', true]], 'the change listener reads the new value')
    assert.equal(await closing(), true, 'the list still fades out')
    assert.equal(await field.inputValue(), 'SvelteKit')

    // Opening during the fade keeps the list, and a press chooses while the next fade runs.
    await field.click()
    await shown()
    await dialog.getByRole('option', { name: 'Remix' }).click()
    await page.waitForFunction(() => (window as unknown as { changes: unknown[] }).changes.length === 2)
    assert.deepEqual((await changes())[1], ['Remix', 'Remix', true])
    assert.equal(await closing(), true)
    assert.equal(await field.inputValue(), 'Remix')

    await page.waitForFunction((popup) => !document.querySelector(popup)?.matches(':popover-open'), popup, {
      timeout: 10_000,
    })
    assert.equal(await dialog.isVisible(), true, 'the dialog stays open')
    assert.ok(await isFocused(field))
    assert.deepEqual(errors, [])
  })

  it('leave the combobox the page renders outside any client entry a native select', async (t) => {
    let { page, errors } = await open(t)
    let native = example(page, 'Server only').getByRole('combobox', { name: 'Invoice status' })

    assert.equal(await native.evaluate((element) => element.tagName), 'SELECT')
    await native.selectOption('Paid')
    assert.equal(await native.inputValue(), 'Paid')
    assert.deepEqual(errors, [])
  })

  it('pass axe-core before hydration, after it, with lists open, and in the dark theme', async (t) => {
    let { page: served, newContext } = await open(t)
    assert.deepEqual(await findAccessibilityViolations(served), [])

    await input(served, 'Groups').click()
    await served.keyboard.type('o')
    await waitOpen(served, 'Groups')
    await served.keyboard.press('ArrowDown')
    assert.deepEqual(await findAccessibilityViolations(served), [], 'with the list open')
    await served.keyboard.press('Escape')
    await input(served, 'Multiple').click()
    await waitOpen(served, 'Multiple')
    await served.keyboard.type('zz')
    assert.deepEqual(await findAccessibilityViolations(served), [], 'with no results')
    await served.keyboard.press('Escape')
    await served.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
    assert.deepEqual(await findAccessibilityViolations(served), [], 'dark')

    let page = await (await newContext()).newPage()
    // Keep the module scripts from loading, so the page stays as the server rendered it.
    await page.route('**/assets/**', (route) =>
      route.request().url().endsWith('.css') ? route.continue() : route.abort(),
    )
    await page.goto('/')
    assert.deepEqual(await findAccessibilityViolations(page), [], 'before hydration')
  })

  it('keep 4.5:1 for the text, the placeholder, the chips, the items and the highlighted item in both themes, with and without more contrast', async (t) => {
    let { page } = await open(t)
    let looks = [
      ['light', 'no-preference'],
      ['dark', 'no-preference'],
      ['light', 'more'],
      ['dark', 'more'],
    ] as const
    let check = (samples: Awaited<ReturnType<typeof paintColors>>, colorScheme: string) => {
      for (let { label, background, text } of samples) {
        let ratio = contrastRatio(toRgba(text), toRgba(background))
        assert.ok(ratio >= 4.5, `${colorScheme} ${label}: ${ratio.toFixed(2)}`)
      }
    }
    for (let [colorScheme, contrast] of looks) {
      await page.emulateMedia({ colorScheme, contrast, reducedMotion: 'reduce' })
      check(
        [
          ...(await paintColors(page, '[data-example="Controlled"] input[role="combobox"]')),
          ...(await paintColors(page, '[data-example="Multiple"] [data-slot="combobox-chip"]')),
        ],
        colorScheme,
      )
    }

    // The list opens below its input. Flipped above it, it is placed through a position-try
    // fallback, and Firefox's getComputedStyle then keeps reporting that element's background from
    // before a color scheme change, also seconds later, while the page paints the new one. Its items
    // report the new colors at once, so a flipped list measures stale contrast that nobody sees.
    await input(page, 'Groups').evaluate((element) => element.scrollIntoView({ block: 'start' }))
    await input(page, 'Groups').click()
    await page.keyboard.press('ArrowDown')
    await waitHighlighted(page, 'Groups', '(GMT-5) New York')
    assert.equal(await content(page, 'Groups').getAttribute('data-side'), 'bottom')
    for (let [colorScheme, contrast] of looks) {
      await page.emulateMedia({ colorScheme, contrast, reducedMotion: 'reduce' })
      check(
        [
          ...(await paintColors(page, `${await contentSelector(page, 'Groups')} [role=option]`)),
          ...(await paintColors(page, `${await contentSelector(page, 'Groups')} [data-slot="combobox-label"]`)),
        ],
        colorScheme,
      )
    }
    await page.keyboard.type('zz')
    for (let [colorScheme, contrast] of looks) {
      await page.emulateMedia({ colorScheme, contrast, reducedMotion: 'reduce' })
      check(
        await paintColors(page, `${await contentSelector(page, 'Groups')} [data-slot="combobox-empty"]`),
        `${colorScheme} empty`,
      )
    }
  })

  it('draw the focus ring, the highlighted item, the chips and the edges in forced colors', async (t) => {
    let { page } = await open(t)
    // The list hides while its anchor is out of view, so the box comes into view first.
    await input(page, 'Multiple').scrollIntoViewIfNeeded()
    await input(page, 'Multiple').focus()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowDown')
    await waitHighlighted(page, 'Multiple', 'SvelteKit')

    for (let forcedColors of ['none', 'active'] as const) {
      await page.emulateMedia({ colorScheme: 'light', forcedColors, reducedMotion: 'reduce' })
      if (forcedColors === 'active') await page.waitForFunction(() => matchMedia('(forced-colors: active)').matches)
      let popup = await content(page, 'Multiple').elementHandle()
      let styles = await example(page, 'Multiple').evaluate((figure, popup) => {
        let outline = (element: Element) => {
          let style = getComputedStyle(element)
          return { style: style.outlineStyle, width: parseFloat(style.outlineWidth) }
        }
        let border = (element: Element) => {
          let style = getComputedStyle(element)
          return { style: style.borderTopStyle, width: parseFloat(style.borderTopWidth) }
        }
        return {
          box: outline(figure.querySelector('[data-slot="combobox-chips"]')!),
          item: outline(popup!.querySelector('[role=option][data-highlighted]')!),
          other: outline(popup!.querySelector('[role=option]:not([data-highlighted])')!),
          content: border(popup!),
          edge: border(figure.querySelector('[data-slot="combobox-chips"]')!),
          chip: border(figure.querySelector('[data-slot="combobox-chip"]')!),
        }
      }, popup)
      assert.equal(styles.box.style, 'solid', `${forcedColors} focus ring`)
      assert.ok(styles.box.width >= 2)
      assert.equal(styles.other.style, 'none', forcedColors)
      assert.equal(styles.content.style, 'solid', forcedColors)
      assert.equal(styles.edge.style, 'solid', forcedColors)
      if (forcedColors === 'active') {
        assert.equal(styles.item.style, 'solid', 'the highlighted item keeps an outline')
        assert.ok(styles.item.width >= 2)
        assert.equal(styles.chip.style, 'solid', 'a chip keeps its edge')
      }
    }
  })

  it('show the list at once with reduced motion, and fade it in otherwise', async (t) => {
    let { page } = await open(t)
    let duration = () =>
      content(page, 'Basic').evaluate((element) => getComputedStyle(element).transitionDuration.split(',')[0])

    assert.equal(await duration(), '0s')
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' })
    await page.waitForFunction(() => matchMedia('(prefers-reduced-motion: no-preference)').matches)
    assert.notEqual(await duration(), '0s')
  })

  it('mirror the chevron, the checks and the chips’ keys in right-to-left text', async (t) => {
    let { page } = await open(t)
    let single = 'Basic, right to left'
    let field = input(page, single)

    let chevron = (await example(page, single).locator('[data-slot="combobox-toggle"]').first().boundingBox())!
    let box = (await field.boundingBox())!
    assert.ok(chevron.x < box.x, 'the chevron sits on the left, at the end')

    await field.click()
    await waitOpen(page, single)
    await content(page, single).getByRole('option', { name: 'Remix' }).click()
    await waitOpen(page, single, false)
    await field.click()
    await waitOpen(page, single)
    let option = content(page, single).getByRole('option', { name: 'Remix' })
    let check = await markBox(option)
    let row = (await option.boundingBox())!
    assert.ok(check.width > 0, 'the chosen item draws its check')
    assert.ok(check.x < row.x + row.width / 2, 'the check sits on the left')
    await page.keyboard.press('Escape')
    await waitOpen(page, single, false)

    let rtl = 'الفئات'
    let chipsInput = input(page, rtl)
    assert.equal(await chipsInput.getAttribute('placeholder'), 'أضف فئات')
    await chipsInput.focus()
    // The chips come before the input, on its right: ArrowRight reaches them.
    await page.keyboard.press('ArrowRight')
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute('data-slot')), 'combobox-chip')
    await page.keyboard.press('ArrowLeft')
    assert.ok(await isFocused(chipsInput))
  })

  it('fit 320px without scrolling sideways, also with text at 200% and a list open', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })
    let overflow = () =>
      page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

    assert.equal(await overflow(), 0)
    await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))
    assert.equal(await overflow(), 0)

    for (let title of ['Custom items', 'Multiple']) {
      await input(page, title).scrollIntoViewIfNeeded()
      await input(page, title).click()
      await waitOpen(page, title)
      let fits = await content(page, title).evaluate((popup) => {
        let box = popup.getBoundingClientRect()
        let scroller = popup.querySelector('[role=listbox]')!
        return {
          inside: box.left >= 0 && box.right <= innerWidth + 0.5,
          sideways: scroller.scrollWidth - scroller.clientWidth,
        }
      })
      assert.deepEqual(fits, { inside: true, sideways: 0 }, title)
      assert.equal(await overflow(), 0, title)
      await page.keyboard.press('Escape')
      await waitOpen(page, title, false)
    }
  })
})
