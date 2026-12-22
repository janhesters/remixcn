import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'
import type { BrowserContext, Route } from 'playwright'

import { sharedRules } from '../apps/docs/app/content/forms.tsx'
import { findAccessibilityViolations } from './accessibility.ts'
import { createFormExamples } from './fixtures/form/server.tsx'
import { tags } from './html.ts'

// Pages open with reduced motion, so transitions take 0s and every read sees the final style.
async function open(t: TestContext, { javaScriptEnabled = true } = {}) {
  let examples = await createFormExamples()
  t.after(() => void examples.close())

  let server = await createTestServer(examples.fetch)
  // The context a test opens beside t.serve()'s page closes first, so it can't hold the server's close (#93, #140).
  let contexts: BrowserContext[] = []
  t.after(() => Promise.all(contexts.map((context) => context.close())))
  let page = await t.serve(server)
  if (!javaScriptEnabled) {
    let context = await page.context().browser()!.newContext({ javaScriptEnabled: false, baseURL: server.baseUrl })
    contexts.push(context)
    page = await context.newPage()
  }

  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto('/')
  if (javaScriptEnabled) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  return { page, server, errors }
}

type Page = Awaited<ReturnType<typeof open>>['page']

const labels = {
  customer: 'Customer (required)',
  email: 'Billing email (required)',
  amount: 'Amount (required)',
  currency: 'Currency',
  due: 'Due date (required)',
  note: 'Note',
}

function form(page: Page) {
  return page.locator('#invoice-form')
}

function control(page: Page, name: keyof typeof labels) {
  return form(page).getByLabel(labels[name], { exact: true })
}

async function fill(page: Page, values: Partial<Record<keyof typeof labels, string>>) {
  for (let [name, value] of Object.entries(values) as Array<[keyof typeof labels, string]>) {
    if (name === 'currency') await control(page, name).selectOption(value)
    else await control(page, name).fill(value)
  }
}

const valid = { customer: 'Globex AG', email: 'ap@globex.example', amount: '120', due: '2026-12-01' }

function submit(page: Page) {
  return form(page).getByRole('button', { name: 'Create invoice' }).click()
}

function focusedId(page: Page) {
  return page.evaluate(() => document.activeElement?.id ?? '')
}

/**
 * Waits until focus reaches the element with this id. A browser applies `autofocus` at its next rendering
 * update, not when it parses the HTML, and WebKit holds those updates for a page it treats as busy. Polling
 * from Node also works on a page without JavaScript, where a page's own timers and frames don't run.
 */
async function waitForFocus(page: Page, id: string, message: string) {
  let deadline = Date.now() + 5_000
  let focused = await focusedId(page)
  while (focused !== id && Date.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, 50))
    focused = await focusedId(page)
  }
  assert.equal(focused, id, message)
}

/** Lists duplicate ids, references to missing ids, and empty alerts on the page. */
function checkReferences(page: Page) {
  return page.evaluate(() => {
    let problems: string[] = []
    let ids = [...document.querySelectorAll('[id]')].map((element) => element.id)
    for (let id of ids.filter((id, index) => ids.indexOf(id) !== index)) problems.push(`duplicate id ${id}`)
    for (let element of document.querySelectorAll('[aria-describedby], [aria-labelledby], label[for]')) {
      for (let attribute of ['aria-describedby', 'aria-labelledby', 'for']) {
        for (let id of (element.getAttribute(attribute) ?? '').split(/\s+/).filter(Boolean)) {
          if (!document.getElementById(id)) problems.push(`${attribute} names missing ${id}`)
        }
      }
    }
    for (let alert of document.querySelectorAll('[role="alert"], [role="status"]')) {
      if (!alert.textContent?.trim()) problems.push(`empty live region ${alert.outerHTML.slice(0, 80)}`)
    }
    return problems
  })
}

async function expectSaved(page: Page, number: string, text: RegExp) {
  await page.locator('#invoice-form-notice').waitFor()
  // Regression: Firefox rendered the saved notice before the in-place navigation committed its URL, so a read right after it saw no query; https://github.com/janhesters/remixcn/actions/runs/47006184933/job/143912073355
  await page.waitForURL((url) => url.search === `?created=${number}`, { timeout: 5000 })
  assert.equal(await page.locator('#invoice-form-notice').getAttribute('role'), 'status')
  assert.match((await page.locator('#invoice-form-notice').textContent()) ?? '', text)
  assert.equal(await form(page).locator('[aria-invalid="true"]').count(), 0)
  assert.equal(await form(page).locator('[role="alert"]').count(), 0)
}

/** Checks the rejected amount: its value, error, references and focus. */
async function expectAmountRejected(page: Page) {
  let amount = control(page, 'amount')
  await page.locator('#invoice-form-amount-error').waitFor()
  assert.equal(await amount.inputValue(), '25000')
  assert.equal(await amount.getAttribute('aria-invalid'), 'true')
  assert.equal(await amount.getAttribute('aria-describedby'), 'invoice-form-amount-hint invoice-form-amount-error')
  assert.equal(
    await page.locator('#invoice-form-amount-error').textContent(),
    'Invoices over 10,000 need a second approver.',
  )
  assert.equal(await page.locator('#invoice-form-amount-error').getAttribute('role'), 'alert')
  await waitForFocus(page, 'invoice-form-amount', 'the rejected field has focus')
  assert.equal(await control(page, 'customer').inputValue(), 'Globex AG')
  assert.equal(await control(page, 'customer').getAttribute('aria-invalid'), 'false')
  assert.equal(await control(page, 'due').inputValue(), '2026-12-01')
  assert.deepEqual(await checkReferences(page), [])
}

describe('Form recipe', () => {
  it('renders literal states and stable references on the server, and hydrates without errors', async (t) => {
    let { page, server, errors } = await open(t)
    let html = await (await fetch(server.baseUrl)).text()
    let controls = tags(html).filter((tag) => tag.attributes.get('id')?.startsWith('invoice-form-'))

    assert.deepEqual(
      [...new Set(controls.flatMap((tag) => tag.attributes.get('aria-invalid') ?? []))],
      ['false'],
      'aria-invalid is "false", never empty',
    )
    assert.equal(tags(html, 'form')[0]?.attributes.get('method'), 'post')
    assert.equal(tags(html, 'form')[0]?.attributes.get('action'), '/invoices')
    let busy = tags(html).filter((tag) => tag.attributes.has('data-pending') || tag.attributes.has('aria-busy'))
    assert.deepEqual(busy, [], 'the server renders no pending marks')
    assert.deepEqual(await checkReferences(page), [])
    assert.deepEqual(errors, [])
  })

  it("passes axe-core's WCAG 2.2 A and AA rules, also with errors, in both color schemes", async (t) => {
    let { page } = await open(t)

    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
      assert.deepEqual(await findAccessibilityViolations(page), [], colorScheme)
    }
    await fill(page, { ...valid, amount: '25000' })
    await submit(page)
    await page.locator('#invoice-form-amount-error').waitFor()
    for (let colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
      assert.deepEqual(await findAccessibilityViolations(page), [], `${colorScheme} with an error`)
    }
  })

  it('posts a valid invoice, follows the redirect, says what was saved and starts an empty form', async (t) => {
    let { page, errors } = await open(t)
    await fill(page, { ...valid, currency: 'EUR', note: 'Thanks!' })
    await submit(page)

    await expectSaved(page, 'INV-1001', /Invoice INV-1001 for Globex AG over EUR 120\.00, due 2026-12-01/)
    assert.equal(await control(page, 'customer').inputValue(), '')
    assert.equal(await control(page, 'currency').inputValue(), 'CHF')
    assert.equal(await control(page, 'note').inputValue(), '')
    assert.equal(await form(page).getAttribute('aria-describedby'), 'invoice-form-notice')
    assert.deepEqual(await checkReferences(page), [])
    assert.deepEqual(errors, [])
  })

  it('keeps a field the server rejected, with its value and error, usable by keyboard, and recovers once corrected', async (t) => {
    let { page } = await open(t)
    await fill(page, { ...valid, amount: '25000' })
    await submit(page)

    await expectAmountRejected(page)
    await page.keyboard.press('Tab')
    assert.equal(await focusedId(page), 'invoice-form-currency')
    await page.keyboard.press('Shift+Tab')
    assert.equal(await focusedId(page), 'invoice-form-amount')
    assert.equal(
      await control(page, 'amount').evaluate((element) => element.matches(':focus-visible')),
      true,
      'keyboard focus shows its ring',
    )

    await page.keyboard.press('ControlOrMeta+A')
    await page.keyboard.type('9500')
    assert.equal(await control(page, 'amount').getAttribute('aria-invalid'), 'false')
    assert.equal(await control(page, 'amount').getAttribute('aria-describedby'), 'invoice-form-amount-hint')
    assert.equal(await page.locator('#invoice-form-amount-error').count(), 0)
    await page.keyboard.press('Enter')

    await expectSaved(page, 'INV-1001', /Globex AG over CHF 9500\.00/)
  })

  it('reports a refused save for the whole form without marking a field invalid, and recovers', async (t) => {
    let { page } = await open(t)
    await fill(page, { ...valid, customer: 'Closed Account Ltd' })
    await submit(page)
    await page.locator('#invoice-form-error').waitFor()

    assert.equal(await form(page).getAttribute('aria-describedby'), 'invoice-form-error')
    assert.equal(await page.locator('#invoice-form-error').getAttribute('role'), 'alert')
    assert.match(
      (await page.locator('#invoice-form-error').textContent()) ?? '',
      /closed account, so nothing was saved/,
    )
    assert.equal(await form(page).locator('[aria-invalid="true"]').count(), 0)
    assert.equal(await form(page).locator('[data-slot="field-error"]').count(), 0)
    assert.equal(await control(page, 'customer').inputValue(), 'Closed Account Ltd')
    assert.deepEqual(await checkReferences(page), [])

    await fill(page, { customer: 'Globex AG' })
    await submit(page)
    await expectSaved(page, 'INV-1001', /Globex AG/)
  })

  it('marks the submit button busy while its post is on its way, and only until the answer renders', async (t) => {
    let { page, errors } = await open(t)
    let held: Route[] = []
    await page.route('**/invoices', (route) =>
      route.request().method() === 'POST' ? void held.push(route) : route.continue(),
    )
    let button = form(page).getByRole('button', { name: 'Create invoice' })
    let marks = (locator: typeof button) =>
      locator.evaluate((element) => [element.getAttribute('data-pending'), element.getAttribute('aria-busy')])

    await fill(page, { ...valid, amount: '25000' })
    await control(page, 'amount').press('Enter')
    await page.waitForFunction(() => document.querySelector('#invoice-form button[type="submit"][data-pending]'))
    // The marks can show before Playwright hands the post to the route.
    let deadline = Date.now() + 5_000
    while (held.length === 0) {
      if (Date.now() > deadline) throw new Error('No POST to /invoices arrived')
      await new Promise((done) => setTimeout(done, 20))
    }
    assert.equal(held.length, 1, 'the post is held')
    assert.deepEqual(await marks(button), ['', 'true'])
    assert.deepEqual(await marks(form(page)), [null, null], 'the form itself stays readable')
    assert.deepEqual(await marks(form(page).getByRole('button', { name: 'Reset' })), [null, null])
    assert.deepEqual(await findAccessibilityViolations(page), [])

    await held[0]!.continue()
    await expectAmountRejected(page)
    await page.waitForFunction(() => !document.querySelector('#invoice-form [data-pending]'))
    assert.deepEqual(await marks(button), [null, null])

    await page.unroute('**/invoices')
    await fill(page, { amount: '300' })
    await submit(page)
    await expectSaved(page, 'INV-1001', /Globex AG over CHF 300\.00/)
    await page.waitForFunction(() => !document.querySelector('#invoice-form [data-pending]'))
    assert.deepEqual(errors, [])
  })

  it("shows the browser's messages in FieldError once hydrated, focuses the first, clears each when fixed, and resets", async (t) => {
    let { page } = await open(t)
    await submit(page)
    await page.locator('#invoice-form-customer-error').waitFor()

    assert.equal(new URL(page.url()).pathname, '/', 'the browser keeps an incomplete form')
    assert.equal(await focusedId(page), 'invoice-form-customer')
    for (let name of ['customer', 'email', 'amount', 'due'] as const) {
      assert.equal(await control(page, name).getAttribute('aria-invalid'), 'true', name)
      assert.ok((await page.locator(`#invoice-form-${name}-error`).textContent())?.trim(), name)
    }
    assert.equal(await control(page, 'currency').getAttribute('aria-invalid'), 'false')

    let emailError = page.locator('#invoice-form-email-error')
    let missing = await emailError.textContent()
    await fill(page, { customer: 'Globex AG', email: 'ap@' })
    assert.equal(await control(page, 'customer').getAttribute('aria-invalid'), 'false')
    assert.equal(await control(page, 'email').getAttribute('aria-invalid'), 'true', 'a field stays invalid until valid')
    assert.equal(
      await emailError.textContent(),
      await control(page, 'email').evaluate((input: HTMLInputElement) => input.validationMessage),
      'the message follows the current problem',
    )
    assert.notEqual(await emailError.textContent(), missing)
    assert.deepEqual(await checkReferences(page), [])

    await form(page).getByRole('button', { name: 'Reset' }).click()
    assert.equal(await control(page, 'customer').inputValue(), '')
    assert.equal(await form(page).locator('[role="alert"]').count(), 0)
    assert.equal(await form(page).locator('[aria-invalid="true"]').count(), 0)
  })

  it("refuses the Forms guide's amount and impossible date in the browser, and the server refuses them too", async (t) => {
    let { page, server } = await open(t)
    let amount = control(page, 'amount')
    await amount.fill(sharedRules.amount.value)
    assert.equal(await amount.inputValue(), sharedRules.amount.value, 'the amount keeps what was typed')
    assert.equal(
      await amount.evaluate((input: HTMLInputElement) => input.validity.stepMismatch),
      true,
      `${sharedRules.amount.value} doesn't fit step ${sharedRules.amount.step}`,
    )

    let due = control(page, 'due')
    await due.fill(valid.due)
    assert.equal(await due.inputValue(), valid.due)
    // Assigned in the page, since fill() may refuse a day that doesn't exist before the input sanitizes it.
    await due.evaluate((input: HTMLInputElement, value) => (input.value = value), sharedRules.due.value)
    assert.equal(await due.inputValue(), '', `the date input drops ${sharedRules.due.value}`)
    assert.equal(
      await due.evaluate((input: HTMLInputElement) => input.validity.valueMissing),
      true,
      'the emptied required date is missing',
    )

    // A post that skips the browser, as a script or another client may send it.
    let post = async (fields: Record<string, string>) => {
      let body = new URLSearchParams({ ...valid, currency: 'CHF', ...fields })
      let response = await fetch(new URL('/invoices', server.baseUrl), { method: 'POST', body })
      return { status: response.status, html: await response.text() }
    }
    let amountPost = await post({ amount: sharedRules.amount.value })
    assert.equal(amountPost.status, 400)
    assert.match(amountPost.html, /Enter an amount in steps of 0\.05, such as 10\.05\./)
    let duePost = await post({ due: sharedRules.due.value })
    assert.equal(duePost.status, 400)
    assert.match(duePost.html, /Enter a due date that exists, in 2026 or later\./)
  })

  it('validates, rejects, recovers and resets without JavaScript', async (t) => {
    let { page } = await open(t, { javaScriptEnabled: false })
    let invalid = () =>
      form(page).evaluate((element: HTMLFormElement) =>
        [...element.querySelectorAll<HTMLInputElement>(':invalid:not(fieldset)')].map((control) => control.name),
      )

    await submit(page)
    assert.equal(new URL(page.url()).pathname, '/', 'the browser checks required fields')
    assert.deepEqual(await invalid(), ['customer', 'email', 'amount', 'due'])
    await fill(page, { ...valid, email: 'ap@' })
    await control(page, 'email').press('Enter')
    assert.equal(new URL(page.url()).pathname, '/', 'the browser checks the email type')
    assert.deepEqual(await invalid(), ['email'])

    await fill(page, { email: 'ap@globex.example', amount: '25000' })
    await control(page, 'amount').press('Enter')
    await page.waitForURL(/\/invoices$/)
    await expectAmountRejected(page)

    await fill(page, { customer: 'Initech', amount: '300' })
    await form(page).getByRole('button', { name: 'Reset' }).click()
    assert.equal(await control(page, 'customer').inputValue(), 'Globex AG', 'reset returns to what the server rendered')
    assert.equal(await control(page, 'amount').inputValue(), '25000')

    await fill(page, { amount: '300' })
    await submit(page)
    await page.waitForURL(/\?created=INV-1001$/)
    await expectSaved(page, 'INV-1001', /Globex AG over CHF 300\.00/)
    assert.equal(await control(page, 'customer').inputValue(), '')
  })

  it('keeps what the user typed before hydration, and drops the error a typed fix answered', async (t) => {
    let examples = await createFormExamples()
    t.after(() => void examples.close())
    let page = await t.serve(await createTestServer(examples.fetch))
    let release!: () => void
    let held = new Promise<void>((resolve) => (release = resolve))
    await page.route(/entry\.ts/, async (route) => {
      await held
      // The page that asked may be gone by now.
      await route.continue().catch(() => {})
    })

    // A module script holds DOMContentLoaded, so wait for the server's HTML instead.
    await page.goto('/', { waitUntil: 'commit' })
    await control(page, 'customer').waitFor()
    await fill(page, { ...valid, amount: '25000', currency: 'EUR' })
    await submit(page)
    await page.waitForURL(/\/invoices$/, { waitUntil: 'commit' })
    await page.locator('#invoice-form-amount-error').waitFor()
    await fill(page, { amount: '150', currency: 'USD', note: 'Typed before the script ran.' })
    release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })

    assert.equal(await control(page, 'amount').inputValue(), '150')
    assert.equal(await control(page, 'currency').inputValue(), 'USD', 'hydration keeps the currency picked before it')
    assert.equal(await control(page, 'note').inputValue(), 'Typed before the script ran.')
    assert.equal(await control(page, 'amount').getAttribute('aria-invalid'), 'false', 'the typed fix answers the error')
    assert.equal(await page.locator('#invoice-form-amount-error').count(), 0)
    assert.deepEqual(await checkReferences(page), [])

    await submit(page)
    await expectSaved(page, 'INV-1001', /Globex AG over USD 150\.00/)
  })

  it('resets a refused invoice to the currency the server sent back, not the one the form started on', async (t) => {
    let { page } = await open(t)
    await fill(page, { ...valid, amount: '25000', currency: 'EUR' })
    await submit(page)
    await expectAmountRejected(page)
    assert.equal(await control(page, 'currency').inputValue(), 'EUR')

    await fill(page, { currency: 'USD' })
    await form(page).getByRole('button', { name: 'Reset' }).click()
    assert.equal(await control(page, 'currency').inputValue(), 'EUR')
  })

  it('fits 320px without scrolling sideways, also with an error and text at 200%', async (t) => {
    let { page } = await open(t)
    await page.setViewportSize({ width: 320, height: 800 })
    let overflow = () =>
      page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

    assert.equal(await overflow(), 0)
    await fill(page, { ...valid, customer: 'Closed Account Ltd' })
    await submit(page)
    await page.locator('#invoice-form-error').waitFor()
    await page.evaluate(() => (document.documentElement.style.fontSize = '32px'))
    assert.equal(await overflow(), 0)
  })
})
