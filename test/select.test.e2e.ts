import type { Locator, Page as BrowserPage } from 'playwright'
import * as assert from 'remix/assert'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { contrastRatio } from '../scripts/color.ts'
import { findAccessibilityViolations, withMoreContrast } from './accessibility.ts'
import { createSelectExamples } from './fixtures/select/server.tsx'
import { createHold } from './held-entry.ts'
import type { Hold } from './held-entry.ts'
import { paintColors, toRgba } from './paint.ts'
import { phase, probe } from './phases.ts'
import { serveExamples } from './serve-examples.ts'
import { suppressValidationMessages } from './validation.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#104).
const it = probe('select')

interface OpenOptions {
  // off: the browser runs no script. never: scripting is on, but the page's scripts never load.
  javaScript?: 'on' | 'off' | 'never'
  // Holds the page's entry module, and with it hydration, until its release().
  hold?: Hold
  colorScheme?: 'light' | 'dark'
}

// Pages open with reduced motion, so the list shows without a fade and every read sees the final style.
// serveExamples() closes the contexts a test opens beside the runner's page before its server (#104).
async function open(t: TestContext, { javaScript = 'on', hold, colorScheme = 'light' }: OpenOptions = {}) {
  let served = await serveExamples(t, 'select', createSelectExamples)
  let { newPage } = served
  // A page without JavaScript never answers the watchdog's checks.
  let page =
    javaScript === 'off'
      ? await newPage('no JavaScript', { javaScriptEnabled: false }, { watchdog: false })
      : served.page

  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  if (javaScript === 'never') await withoutScripts(page)
  if (hold) await hold.attach(page, '**/entry.ts*')
  await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
  // A held entry module also holds the load event, so such a page is read once it commits.
  await page.goto('/', { waitUntil: hold ? 'commit' : 'load' })
  phase(t, 'open: navigated')
  if (javaScript === 'on' && !hold) {
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    phase(t, 'open: hydrated')
  }
  return { page, errors, newPage }
}

/** Keeps the module scripts from loading, so the page stays as the server rendered it. */
function withoutScripts(page: BrowserPage) {
  return page.route('**/assets/**', (route) =>
    route.request().url().endsWith('.css') ? route.continue() : route.abort(),
  )
}

type Page = Awaited<ReturnType<typeof open>>['page']

function example(page: Page, title: string) {
  return page.locator(`[data-example="${title}"]`)
}

function trigger(page: Page, title: string, index = 0) {
  return example(page, title).locator('[data-slot="select-trigger"]').nth(index)
}

function value(page: Page, title: string, index = 0) {
  return trigger(page, title, index).locator('[data-slot="select-value"]').innerText()
}

/**
 * The list of the example's nth trigger. Once the select runs, the list renders through a portal at the end of the
 * body, or of the dialog or form around it (#827), so the trigger names it with aria-controls.
 */
function content(page: Page, title: string, index = 0) {
  let control = `(//*[@data-example="${title}"]//*[@data-slot="select-trigger"])[${index + 1}]/@aria-controls`
  return page.locator(`xpath=//*[@data-slot="select-content"][@id = ${control}]`)
}

/** A CSS selector of the list `content()` finds, for the helpers that take one. */
async function contentSelector(page: Page, title: string, index = 0) {
  let id = await trigger(page, title, index).getAttribute('aria-controls')
  assert.ok(id, `${title} names no list`)
  return `[data-slot="select-content"][id="${id}"]`
}

/** Where the text inside an element shows, such as an option's label. */
function textBox(element: Locator) {
  return element.evaluate((node) => {
    let range = node.ownerDocument.createRange()
    range.selectNodeContents(node)
    let { x, y, width, height } = range.getBoundingClientRect()
    return { x, y, width, height }
  })
}

/** Where the mark an element draws in its ::after shows, such as the trigger's chevron or an option's check. */
function markBox(element: Locator) {
  return element.evaluate((node) => {
    let box = node.getBoundingClientRect()
    let mark = getComputedStyle(node, '::after')
    return {
      x: box.left + parseFloat(mark.left),
      y: box.top + parseFloat(mark.top),
      width: parseFloat(mark.width),
      height: parseFloat(mark.height),
    }
  })
}

function isOpen(page: Page, title: string, index = 0) {
  return content(page, title, index).evaluate((element) => element.matches(':popover-open'))
}

/** Waits for the list to show or hide, after the render that follows an interaction. */
function waitOpen(page: Page, title: string, open = true, index = 0) {
  return page.waitForFunction(
    ([title, open, index]) => {
      let trigger = document.querySelectorAll(`[data-example="${title}"] [data-slot="select-trigger"]`)[index]
      let list = document.getElementById(trigger?.getAttribute('aria-controls') ?? '')
      return list?.closest('[data-slot="select-content"]')?.matches(':popover-open') === open
    },
    [title, open, index] as const,
    { timeout: 5000 },
  )
}

function waitHighlighted(page: Page, title: string, text: string) {
  return page.waitForFunction(
    ([title, text]) => {
      let button = document.querySelector(`[data-example="${title}"] [data-slot="select-trigger"]`)
      let id = button?.getAttribute('aria-activedescendant')
      return Boolean(id) && document.getElementById(id!)?.textContent?.trim() === text
    },
    [title, text] as const,
    { timeout: 5000 },
  )
}

async function echoed(page: Page) {
  await page.locator('[data-echo="fields"]').waitFor()
  return page
    .locator('[data-echo="fields"] > div')
    .evaluateAll((rows) =>
      rows.map((row) => [row.querySelector('dt')?.textContent, row.querySelector('dd')?.textContent]),
    )
}

describe('Select examples', () => {
  it('work as native selects without JavaScript: labels, required, submit and reset', async (t) => {
    let { page } = await open(t, { javaScript: 'off' })
    let form = example(page, 'Required')
    let country = form.getByLabel('Billing country')

    assert.equal(await form.locator('[data-slot="select-trigger"]').isVisible(), false)
    assert.equal(await country.evaluate((element) => element.tagName), 'SELECT')
    assert.equal(
      await country.getAttribute('aria-describedby'),
      await form.locator('p[id$="-hint"]').getAttribute('id'),
    )
    assert.equal(await country.evaluate((select: HTMLSelectElement) => select.validity.valueMissing), true)
    assert.deepEqual(
      await country.locator('optgroup').evaluateAll((groups) => groups.map((group) => group.getAttribute('label'))),
      ['Europe', 'Elsewhere'],
    )
    assert.deepEqual(
      await example(page, 'Basic')
        .locator('select optgroup')
        .evaluateAll((groups) =>
          groups.map((group) => [group.getAttribute('label'), group.querySelectorAll('option').length]),
        ),
      [['Fruits', 5]],
      'the items and group a component renders keep their optgroup',
    )

    await form.getByRole('button', { name: 'Save' }).click()
    assert.equal(new URL(page.url()).pathname, '/', 'the browser blocks the empty required select')

    await country.selectOption('CH')
    await form.getByRole('button', { name: 'Reset' }).click()
    assert.equal(await country.inputValue(), '')
    await country.selectOption('JP')
    await form.getByRole('button', { name: 'Save' }).click()
    assert.deepEqual(await echoed(page), [['country', 'JP']])
  })

  it('keep the native select when the script never loads', async (t) => {
    let { page } = await open(t, { javaScript: 'never' })
    let basic = example(page, 'Basic')
    let native = basic.getByRole('combobox', { name: 'Fruit' })

    assert.equal(await native.evaluate((element) => element.tagName), 'SELECT')
    await native.selectOption('banana')
    assert.equal(await native.inputValue(), 'banana')
    assert.equal(await basic.locator('[data-slot="select-trigger"]').isVisible(), false)
  })

  it('keep a choice made in the native select before hydration', async (t) => {
    // Created before anything awaits, so its teardown settles the held entry even if the test fails first.
    let hold = createHold(t, { record: (step) => phase(t, step) })
    let { page, errors } = await open(t, { hold })
    let form = example(page, 'Required')
    await form.getByLabel('Billing country').waitFor()

    await form.getByLabel('Billing country').selectOption('DE')
    await form.getByLabel('Billing country').focus()
    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await trigger(page, 'Required').waitFor({ state: 'visible' })

    // Focus moves on from the native select, which hides, to the trigger.
    await page.waitForFunction(
      () => document.activeElement?.matches('[data-example="Required"] [data-slot="select-trigger"]'),
      undefined,
      { timeout: 5000 },
    )
    assert.equal(await value(page, 'Required'), 'Germany')
    assert.equal(await form.locator('select').inputValue(), 'DE')
    assert.equal(await form.getByLabel('Billing country').getAttribute('role'), 'combobox')
    assert.equal(
      await form.getByLabel('Billing country').evaluate((element) => element.tagName),
      'BUTTON',
      'the label names the trigger once it runs',
    )
    assert.deepEqual(errors, [])
  })

  it('leave focus elsewhere on the page where it is through hydration', async (t) => {
    // Created before anything awaits, so its teardown settles the held entry even if the test fails first.
    let hold = createHold(t, { record: (step) => phase(t, step) })
    let { page } = await open(t, { hold })
    let search = example(page, 'Inline').getByRole('textbox', { name: 'Search' })
    await search.waitFor()

    await search.focus()
    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await trigger(page, 'Required').waitFor({ state: 'visible' })
    await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 100)))

    assert.equal(await search.evaluate((element) => element === document.activeElement), true)
  })

  it('choose with the keyboard: open, move, type, choose, cancel and move on', async (t) => {
    let { page } = await open(t)
    await example(page, 'Groups').locator('h3').click()
    await page.keyboard.press('Tab')
    assert.equal(await trigger(page, 'Groups').evaluate((element) => element === document.activeElement), true)

    await page.keyboard.press('ArrowDown')
    await waitOpen(page, 'Groups')
    await waitHighlighted(page, 'Groups', 'Apple')
    await page.keyboard.press('ArrowDown')
    await waitHighlighted(page, 'Groups', 'Banana')
    await page.keyboard.type('sp')
    await waitHighlighted(page, 'Groups', 'Spinach')
    await page.keyboard.press('Enter')
    await waitOpen(page, 'Groups', false)
    assert.equal(await value(page, 'Groups'), 'Spinach')

    await page.keyboard.press('Enter')
    await waitOpen(page, 'Groups')
    await waitHighlighted(page, 'Groups', 'Spinach')
    await page.keyboard.press('Home')
    await waitHighlighted(page, 'Groups', 'Apple')
    await page.keyboard.press('Escape')
    await waitOpen(page, 'Groups', false)
    assert.equal(await value(page, 'Groups'), 'Spinach')

    // Tab closes without choosing and moves on, past the page the open list kept still.
    await page.keyboard.press('ArrowDown')
    await waitOpen(page, 'Groups')
    await page.keyboard.press('Tab')
    await waitOpen(page, 'Groups', false)
    // The select moves focus on in a later task, so focus on the Groups trigger is no answer yet.
    await page.waitForFunction(() => !document.activeElement?.closest('[data-example="Groups"]'))
    assert.equal(await trigger(page, 'Icons').evaluate((element) => element === document.activeElement), true)
    assert.equal(await value(page, 'Groups'), 'Spinach')
    assert.equal(await page.locator('[inert]').count(), 0)
  })

  it('choose by typing on the closed trigger, as a native select does', async (t) => {
    let { page } = await open(t)
    await trigger(page, 'Groups').focus()

    await page.keyboard.type('b')
    await page.waitForFunction(() =>
      document.querySelector('[data-example="Groups"] [data-slot="select-value"]')?.textContent?.includes('Banana'),
    )
    assert.equal(await isOpen(page, 'Groups'), false)
  })

  it('choose with the pointer, by a click or by dragging from the trigger, and close on a click outside', async (t) => {
    let { page } = await open(t)

    await trigger(page, 'Groups').click()
    await waitOpen(page, 'Groups')
    assert.equal(
      await content(page, 'Groups').evaluate((element) => element.parentElement === document.body),
      true,
      'the list renders at the end of the body',
    )
    await content(page, 'Groups').getByRole('option', { name: 'Carrot' }).click()
    await waitOpen(page, 'Groups', false)
    assert.equal(await value(page, 'Groups'), 'Carrot')
    assert.equal(await trigger(page, 'Groups').evaluate((element) => element === document.activeElement), true)

    // Mid-window, so the lined-up list has room below the trigger.
    await trigger(page, 'Sizes', 1).evaluate((element) => element.scrollIntoView({ block: 'center' }))
    let from = (await trigger(page, 'Sizes', 1).boundingBox())!
    await page.mouse.move(from.x + 20, from.y + from.height / 2)
    await page.mouse.down()
    await waitOpen(page, 'Sizes', true, 1)
    let banana = (await content(page, 'Sizes', 1).getByRole('option', { name: 'Banana' }).boundingBox())!
    await page.mouse.move(banana.x + 20, banana.y + banana.height / 2, { steps: 5 })
    await page.mouse.up()
    await waitOpen(page, 'Sizes', false, 1)
    assert.equal(await value(page, 'Sizes', 1), 'Banana')

    await trigger(page, 'Groups').click()
    await waitOpen(page, 'Groups')
    await page.mouse.click(5, 5)
    await waitOpen(page, 'Groups', false)
    assert.equal(await value(page, 'Groups'), 'Carrot')
  })

  it('commit a choice by keys and by pointer at once, while the list beside the trigger still fades out', async (t) => {
    let { page, errors } = await open(t)
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' })
    // A fade of seconds, so the choice shows while the list still fades out.
    await page.evaluate(() => document.documentElement.style.setProperty('--duration-fast', '3s'))
    let button = trigger(page, 'Sides', 3)
    let popup = await contentSelector(page, 'Sides', 3)
    await example(page, 'Sides')
      .locator('select')
      .nth(3)
      .evaluate((native: HTMLSelectElement, popup) => {
        let changes: Array<[string, boolean]> = []
        Object.assign(window, { changes })
        native.addEventListener('change', () =>
          changes.push([native.value, document.querySelector(popup)!.matches(':popover-open')]),
        )
      }, popup)
    let changes = () => page.evaluate(() => (window as unknown as { changes: Array<[string, boolean]> }).changes)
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

    await button.click()
    await shown()
    await page.keyboard.press('ArrowDown')
    let handle = await button.elementHandle()
    await page.waitForFunction(
      (button) => document.getElementById(button!.getAttribute('aria-activedescendant') ?? '')?.textContent === 'Apple',
      handle,
      { timeout: 5000 },
    )
    await page.keyboard.press('Enter')
    await page.waitForFunction(() => (window as unknown as { changes: unknown[] }).changes.length === 1)
    assert.deepEqual(await changes(), [['apple', true]], 'the change listener reads the new value while the list shows')
    assert.equal(await closing(), true, 'the list still fades out')
    assert.equal(await value(page, 'Sides', 3), 'Apple', 'the trigger shows the choice during the fade')

    // Opening during the fade keeps the list, and a click chooses while the next fade runs.
    await button.click()
    await shown()
    await page.locator(popup).getByRole('option', { name: 'Banana' }).click()
    await page.waitForFunction(() => (window as unknown as { changes: unknown[] }).changes.length === 2)
    assert.deepEqual((await changes())[1], ['banana', true])
    assert.equal(await closing(), true)
    assert.equal(await value(page, 'Sides', 3), 'Banana')

    await page.waitForFunction((popup) => !document.querySelector(popup)?.matches(':popover-open'), popup, {
      timeout: 10_000,
    })
    assert.ok(await button.evaluate((element) => element === document.activeElement))
    assert.deepEqual(errors, [])
  })

  it('line the chosen item up with the trigger, and place the list on every side', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 1280, height: 900 })

    await trigger(page, 'Item aligned').scrollIntoViewIfNeeded()
    await trigger(page, 'Item aligned').click()
    await waitOpen(page, 'Item aligned')
    assert.equal(await content(page, 'Item aligned').getAttribute('data-side'), 'none')
    let text = await textBox(content(page, 'Item aligned').getByRole('option', { name: 'Banana' }))
    let shown = (await trigger(page, 'Item aligned').locator('[data-slot="select-value"]').boundingBox())!
    assert.ok(Math.abs(text.x - shown.x) <= 1, `text at ${text.x}, value at ${shown.x}`)
    assert.ok(Math.abs(text.y + text.height / 2 - (shown.y + shown.height / 2)) <= 1.5)
    await page.keyboard.press('Escape')

    for (let [index, side] of ['left', 'left', 'top', 'bottom', 'right', 'right'].entries()) {
      await trigger(page, 'Sides', index).click()
      await waitOpen(page, 'Sides', true, index)
      let list = (await content(page, 'Sides', index).boundingBox())!
      let button = (await trigger(page, 'Sides', index).boundingBox())!
      assert.equal(await content(page, 'Sides', index).getAttribute('data-side'), side)
      if (side === 'bottom') assert.ok(Math.abs(list.y - (button.y + button.height + 4)) <= 1)
      if (side === 'top') assert.ok(Math.abs(list.y + list.height + 4 - button.y) <= 1)
      if (side === 'left') assert.ok(Math.abs(list.x + list.width + 4 - button.x) <= 1)
      if (side === 'right') assert.ok(Math.abs(list.x - (button.x + button.width + 4)) <= 1)
      await page.keyboard.press('Escape')
      await waitOpen(page, 'Sides', false, index)
    }
  })

  it('send one value from the enhanced form, check required on the trigger, and reset', async (t) => {
    let { page } = await open(t)
    let form = example(page, 'Required')

    await form.getByRole('button', { name: 'Save' }).click()
    await page.waitForFunction(() =>
      document.querySelector('[data-example="Required"] [data-slot="select-trigger"]')?.matches(':focus'),
    )
    assert.equal(new URL(page.url()).pathname, '/')
    assert.equal(await trigger(page, 'Required').getAttribute('aria-invalid'), 'true')

    await page.keyboard.press('ArrowDown')
    await waitOpen(page, 'Required')
    await page.keyboard.type('sw')
    await waitHighlighted(page, 'Required', 'Switzerland')
    await page.keyboard.press('Enter')
    await waitOpen(page, 'Required', false)
    assert.equal(await trigger(page, 'Required').getAttribute('aria-invalid'), null)

    await form.getByRole('button', { name: 'Reset' }).click()
    await page.waitForFunction(() =>
      document
        .querySelector('[data-example="Required"] [data-slot="select-trigger"]')
        ?.hasAttribute('data-placeholder'),
    )
    await trigger(page, 'Required').click()
    await waitOpen(page, 'Required')
    await content(page, 'Required').getByRole('option', { name: 'Canada' }).click()
    await waitOpen(page, 'Required', false)
    await form.getByRole('button', { name: 'Save' }).click()
    assert.deepEqual(await echoed(page), [['country', 'CA']])
  })

  it('keep the list open for several choices, and show the server’s select outside any client entry', async (t) => {
    let { page, errors } = await open(t)

    await trigger(page, 'Multiple').click()
    await waitOpen(page, 'Multiple')
    await content(page, 'Multiple').getByRole('option', { name: 'Apple', exact: true }).click()
    await content(page, 'Multiple').getByRole('option', { name: 'Grapes' }).click()
    await page.waitForFunction(
      () =>
        document.querySelector('[data-example="Multiple"] [data-slot="select-value"]')?.textContent ===
        '2 fruits selected',
    )
    assert.equal(await isOpen(page, 'Multiple'), true)
    assert.deepEqual(
      await example(page, 'Multiple')
        .locator('select')
        .evaluate((select: HTMLSelectElement) => [...select.selectedOptions].map((option) => option.value)),
      ['apple', 'grapes'],
    )
    await page.keyboard.press('Escape')

    let serverOnly = example(page, 'Server only')
    assert.equal(await serverOnly.locator('[data-slot="select-trigger"]').isVisible(), false)
    let native = serverOnly.getByRole('combobox', { name: 'Invoice status' })
    assert.equal(await native.evaluate((element) => element.tagName), 'SELECT')
    await native.selectOption('paid')
    assert.equal(await native.inputValue(), 'paid')
    assert.deepEqual(errors, [])
  })

  it('close only the list on Escape inside a dialog', async (t) => {
    let { page } = await open(t)

    await example(page, 'In a dialog').getByRole('button', { name: 'Open dialog' }).click()
    let dialog = page.getByRole('dialog', { name: 'Select example' })
    await dialog.waitFor()
    let inside = dialog.locator('[data-slot="select-trigger"]')
    await inside.click()
    // Once it runs, the dialog renders through a portal into the body (#825), so its trigger names the list it opens.
    let listId = await inside.getAttribute('aria-controls')
    assert.ok(listId, 'the select in the dialog names no list')
    let list = page.locator(`[data-slot="select-content"][id="${listId}"]`)
    let listOpen = (open: boolean) =>
      page.waitForFunction(
        ([id, open]) => document.getElementById(id)?.matches(':popover-open') === open,
        [listId, open] as const,
        { timeout: 5000 },
      )
    await listOpen(true)
    assert.ok(await list.evaluate((element) => element.getBoundingClientRect().height > 0))
    assert.equal(
      await list.evaluate((element) => element.parentElement?.matches('dialog:modal')),
      true,
      'the list renders inside the modal dialog',
    )
    await list.getByRole('option', { name: 'Banana' }).click()
    await listOpen(false)
    assert.equal(await inside.locator('[data-slot="select-value"]').innerText(), 'Banana')
    assert.equal(await inside.evaluate((element) => element === document.activeElement), true)
    await page.keyboard.press('ArrowDown')
    await listOpen(true)
    await page.keyboard.press('Escape')
    await listOpen(false)
    assert.equal(await dialog.isVisible(), true)
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
  })

  it('pass axe-core before hydration, after it, with a list open, and in the dark theme', async (t) => {
    let { page: served, newPage } = await open(t)
    assert.deepEqual(await findAccessibilityViolations(served), [])

    await trigger(served, 'Groups').click()
    await waitOpen(served, 'Groups')
    assert.deepEqual(await findAccessibilityViolations(served), [], 'with the list open')
    await served.keyboard.press('Escape')
    await served.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
    assert.deepEqual(await findAccessibilityViolations(served), [], 'dark')

    let page = await newPage('before hydration')
    await withoutScripts(page)
    await page.goto('/')
    assert.deepEqual(await findAccessibilityViolations(page), [], 'before hydration')
  })

  it('keep 4.5:1 for the value, the placeholder, the items and the highlighted item in both themes, with and without more contrast', async (t) => {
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
      // A hovered trigger that shows its placeholder.
      await trigger(page, 'Basic').hover()
      check(await paintColors(page, '[data-example="Basic"] [data-slot="select-trigger"]'), `${colorScheme} hovered`)
      check(
        [
          ...(await paintColors(page, '[data-example="Groups"] [data-slot="select-trigger"]')),
          ...(await paintColors(page, '[data-example="Controlled"] [data-slot="select-trigger"]')),
        ],
        colorScheme,
      )
    }

    // The list opens over the trigger with nothing chosen, so it starts on its first item.
    await trigger(page, 'Groups').click()
    await waitOpen(page, 'Groups')
    await waitHighlighted(page, 'Groups', 'Apple')
    for (let [colorScheme, contrast] of looks) {
      await page.emulateMedia({ colorScheme, contrast, reducedMotion: 'reduce' })
      check(
        [
          ...(await paintColors(page, `${await contentSelector(page, 'Groups')} [role=option]`)),
          ...(await paintColors(page, `${await contentSelector(page, 'Groups')} [data-slot="select-label"]`)),
        ],
        colorScheme,
      )
    }
  })

  it('draw the focus ring, the highlighted item and the edges in forced colors', async (t) => {
    let { page } = await open(t)
    await trigger(page, 'Groups').focus()
    await page.keyboard.press('ArrowDown')
    await waitHighlighted(page, 'Groups', 'Apple')

    for (let forcedColors of ['none', 'active'] as const) {
      await page.emulateMedia({ colorScheme: 'light', forcedColors, reducedMotion: 'reduce' })
      if (forcedColors === 'active') await page.waitForFunction(() => matchMedia('(forced-colors: active)').matches)
      let styles = await example(page, 'Groups').evaluate((figure) => {
        let trigger = figure.querySelector('[data-slot="select-trigger"]')!
        let list = document.getElementById(trigger.getAttribute('aria-controls')!)!
        let outline = (element: Element) => {
          let style = getComputedStyle(element)
          return { style: style.outlineStyle, width: parseFloat(style.outlineWidth) }
        }
        let border = (element: Element) => {
          let style = getComputedStyle(element)
          return { style: style.borderTopStyle, width: parseFloat(style.borderTopWidth), color: style.borderTopColor }
        }
        return {
          trigger: outline(figure.querySelector('[data-slot="select-trigger"]')!),
          item: outline(list.querySelector('[role=option][data-highlighted]')!),
          other: outline(list.querySelector('[role=option]:not([data-highlighted])')!),
          content: border(list.closest('[data-slot="select-content"]')!),
          triggerEdge: border(figure.querySelector('[data-slot="select-trigger"]')!),
        }
      })
      // The highlighted item shows where the keys are, so the open trigger keeps its ring only in forced colors.
      assert.equal(styles.trigger.style, forcedColors === 'active' ? 'solid' : 'none', `${forcedColors} focus ring`)
      assert.equal(styles.other.style, 'none', forcedColors)
      assert.equal(styles.content.style, 'solid', forcedColors)
      assert.equal(styles.triggerEdge.style, 'solid', forcedColors)
      if (forcedColors === 'active') {
        assert.equal(styles.item.style, 'solid', 'the highlighted item keeps an outline')
        assert.ok(styles.item.width >= 2)
      }
    }
  })

  it('match Nova’s sizes: 32 and 28px triggers without a shadow, 28px items and 24px labels', async (t) => {
    let { page } = await open(t)
    let size = (locator: Locator) =>
      locator.evaluate((element) => {
        let { boxShadow } = getComputedStyle(element)
        return { height: (element as HTMLElement).offsetHeight, boxShadow }
      })

    assert.deepEqual(await size(trigger(page, 'Basic')), { height: 32, boxShadow: 'none' })
    let small = example(page, 'Sizes').locator('[data-slot="select-trigger"][data-size="sm"]')
    assert.deepEqual(await size(small.first()), { height: 28, boxShadow: 'none' })

    await trigger(page, 'Basic').click()
    await waitOpen(page, 'Basic')
    assert.equal((await size(content(page, 'Basic').getByRole('option', { name: 'Banana' }))).height, 28)
    assert.equal((await size(content(page, 'Basic').locator('[data-slot="select-label"]'))).height, 24)
  })

  it('draw the trigger’s ring for the keyboard, not for a press or while an item is highlighted', async (t) => {
    let { page } = await open(t)
    let ring = () => trigger(page, 'Basic').evaluate((element) => getComputedStyle(element).outlineStyle)

    await trigger(page, 'Basic').click()
    await waitOpen(page, 'Basic')
    assert.equal(await ring(), 'none', 'pressed')
    await content(page, 'Basic').getByRole('option', { name: 'Banana' }).click()
    await waitOpen(page, 'Basic', false)
    assert.equal(await ring(), 'none', 'chosen with the pointer')
    await trigger(page, 'Basic').click()
    await waitOpen(page, 'Basic')
    await page.mouse.click(4, 4)
    await waitOpen(page, 'Basic', false)
    await page.waitForFunction(() => document.activeElement?.getAttribute('role') === 'combobox')
    assert.equal(await ring(), 'none', 'closed with a press outside')

    await page.keyboard.press('Enter')
    await waitHighlighted(page, 'Basic', 'Banana')
    assert.equal(await ring(), 'none', 'the highlighted item shows the focus')
    await page.keyboard.press('Escape')
    await waitOpen(page, 'Basic', false)
    assert.equal(await ring(), 'solid', 'closed with a key')
  })

  // Regression: a tap outside left the keyboard's focus mark on the trigger once a key had moved in the list; https://github.com/janhesters/remixcn/issues/1659
  it('clear the focus mark after a tap outside the list, and bring it back for the next key', async (t) => {
    let { newPage } = await open(t)
    let page = await newPage('touch', {
      hasTouch: true,
      reducedMotion: 'reduce',
      viewport: { width: 390, height: 844 },
    })
    await page.goto('/')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    let look = (title: string) =>
      trigger(page, title).evaluate((element) => {
        for (let animation of element.getAnimations()) animation.finish()
        let { borderTopColor, boxShadow, outlineStyle } = getComputedStyle(element)
        return { borderTopColor, boxShadow, outlineStyle }
      })
    let focused = (title: string) =>
      page.waitForFunction(
        (title) => document.activeElement === document.querySelector(`[data-example="${title}"] [role="combobox"]`),
        title,
        { timeout: 5000 },
      )

    for (let title of ['Basic', 'Invalid']) {
      let rest = await look(title)
      // WebKit focuses no button on a tap, and Firefox draws no ring for the keys that follow one.
      await trigger(page, title).focus()
      await trigger(page, title).tap()
      await waitOpen(page, title)
      await page.keyboard.press('ArrowDown')
      await waitHighlighted(page, title, 'Apple')
      await page.touchscreen.tap(4, 700)
      await waitOpen(page, title, false)
      await focused(title)
      assert.deepEqual(await look(title), rest, `${title}: closed with a tap outside`)

      await page.keyboard.press('Enter')
      await waitOpen(page, title)
      await page.keyboard.press('Escape')
      await waitOpen(page, title, false)
      await focused(title)
      let keyed = await look(title)
      assert.equal(keyed.outlineStyle, 'solid', `${title}: closed with a key`)
      if (title === 'Invalid') assert.equal(keyed.borderTopColor, rest.borderTopColor, 'the invalid border stays')
      await trigger(page, title).blur()
    }
  })

  // Regression: an invalid trigger's border turned gray while pressed or once a key highlighted an option; https://github.com/janhesters/remixcn/issues/1635
  it('keep an invalid trigger’s border while it’s pressed, opened, used with keys and closed', async (t) => {
    let { page } = await open(t)
    let border = (title: string) =>
      trigger(page, title).evaluate((element) => {
        for (let animation of element.getAnimations()) animation.finish()
        return getComputedStyle(element).borderTopColor
      })

    let check = async (when: string) => {
      let red = await border('Invalid')
      assert.notEqual(red, await border('Basic'), `${when}: at rest`)

      await trigger(page, 'Invalid').hover()
      await page.mouse.down()
      await waitOpen(page, 'Invalid')
      assert.equal(await border('Invalid'), red, `${when}: pressed`)
      await page.mouse.up()
      await page.keyboard.press('ArrowDown')
      await waitHighlighted(page, 'Invalid', 'Apple')
      assert.equal(await border('Invalid'), red, `${when}: a key highlighted an option`)
      await page.mouse.click(4, 4)
      await waitOpen(page, 'Invalid', false)
      await page.waitForFunction(() => document.activeElement?.getAttribute('role') === 'combobox')
      assert.equal(await border('Invalid'), red, `${when}: closed with a press outside`)

      await page.keyboard.press('Enter')
      await waitHighlighted(page, 'Invalid', 'Select a fruit')
      assert.equal(await border('Invalid'), red, `${when}: opened with a key`)
      await page.keyboard.press('Escape')
      await waitOpen(page, 'Invalid', false)
      assert.equal(await border('Invalid'), red, `${when}: closed with a key`)
      await trigger(page, 'Invalid').blur()
    }

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
      await check(colorScheme)
      await withMoreContrast(page, () => check(`${colorScheme}, more contrast`))
    }
  })

  it('give a required trigger its normal border back once a choice is valid', async (t) => {
    let { page } = await open(t)
    let border = () =>
      trigger(page, 'Required').evaluate((element) => {
        for (let animation of element.getAnimations()) animation.finish()
        return getComputedStyle(element).borderTopColor
      })
    let normal = await border()

    await suppressValidationMessages(page)
    await example(page, 'Required').getByRole('button', { name: 'Save' }).click()
    await page.waitForFunction(() =>
      document
        .querySelector('[data-example="Required"] [data-slot="select-trigger"]')
        ?.matches('[aria-invalid="true"]'),
    )
    let red = await border()
    assert.notEqual(red, normal, 'refused')
    await trigger(page, 'Required').click()
    await waitOpen(page, 'Required')
    assert.equal(await border(), red, 'open')
    await content(page, 'Required').getByRole('option', { name: 'Canada' }).click()
    await waitOpen(page, 'Required', false)
    assert.equal(await trigger(page, 'Required').getAttribute('aria-invalid'), null)
    assert.equal(await border(), normal, 'chosen')
  })

  it('clear the highlight when the pointer leaves the list, and start the keys from the top', async (t) => {
    let { page } = await open(t)
    let marked = content(page, 'Basic').locator('[data-highlighted]')
    let banana = content(page, 'Basic').getByRole('option', { name: 'Banana' })

    await trigger(page, 'Basic').press('Enter')
    await waitOpen(page, 'Basic')
    await banana.hover()
    await waitHighlighted(page, 'Basic', 'Banana')
    // A highlight the keys moved on stays while the pointer rests and leaves.
    await page.keyboard.press('ArrowDown')
    await waitHighlighted(page, 'Basic', 'Blueberry')
    await page.mouse.move(4, 4, { steps: 2 })
    assert.equal(await marked.innerText(), 'Blueberry')

    await banana.hover()
    await waitHighlighted(page, 'Basic', 'Banana')
    await page.mouse.move(4, 4)
    await marked.waitFor({ state: 'detached' })
    assert.equal(await trigger(page, 'Basic').getAttribute('aria-activedescendant'), null)
    await page.keyboard.press('ArrowDown')
    let first = await content(page, 'Basic').getByRole('option').first().innerText()
    await waitHighlighted(page, 'Basic', first)
  })

  it('show the list at once with reduced motion, and fade it in beside the trigger otherwise', async (t) => {
    let { page } = await open(t)
    let duration = () =>
      content(page, 'Sides', 3).evaluate((element) => getComputedStyle(element).transitionDuration.split(',')[0])

    assert.equal(await duration(), '0s')
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' })
    await page.waitForFunction(() => matchMedia('(prefers-reduced-motion: no-preference)').matches)
    assert.notEqual(await duration(), '0s')
    assert.equal(
      await content(page, 'Item aligned').evaluate((element) => getComputedStyle(element).transitionProperty),
      'none',
      'the list over the trigger shows at once, as in shadcn',
    )
  })

  it('mirror the chevron, the check and the lined-up list in right-to-left text', async (t) => {
    let { page } = await open(t)
    let rtl = 'الفواكه'
    let button = trigger(page, rtl)

    let chevron = await markBox(button)
    let shown = (await button.locator('[data-slot="select-value"]').boundingBox())!
    assert.ok(chevron.x + chevron.width <= shown.x, 'the chevron sits on the left, at the end')

    await button.click()
    await waitOpen(page, rtl)
    await content(page, rtl).getByRole('option', { name: 'موز' }).click()
    await waitOpen(page, rtl, false)
    await button.click()
    await waitOpen(page, rtl)
    let option = content(page, rtl).getByRole('option', { name: 'موز' })
    let check = await markBox(option)
    let text = await textBox(option)
    assert.ok(check.x + check.width <= text.x, 'the check sits on the left')
    let value = (await button.locator('[data-slot="select-value"]').boundingBox())!
    assert.ok(Math.abs(text.x + text.width - (value.x + value.width)) <= 1.5, 'the text lines up on the right')
  })

  it('fit 320px without scrolling sideways, also with text at 200% and a list open', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 640 })
    let overflow = () =>
      page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

    assert.equal(await overflow(), 0)
    await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))
    assert.equal(await overflow(), 0)

    await trigger(page, 'Plan').scrollIntoViewIfNeeded()
    await trigger(page, 'Plan').click()
    await waitOpen(page, 'Plan')
    let fits = await content(page, 'Plan').evaluate((list) => {
      let box = list.getBoundingClientRect()
      return {
        inside: box.left >= 0 && box.right <= innerWidth && box.top >= 0 && box.bottom <= innerHeight,
        sideways: list.scrollWidth - list.clientWidth,
      }
    })
    assert.deepEqual(fits, { inside: true, sideways: 0 })
    assert.equal(await overflow(), 0)
  })
})
