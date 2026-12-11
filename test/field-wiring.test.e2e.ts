import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'
import type { BrowserContext, Page } from 'playwright'
import { expect } from 'playwright/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createFieldWiringPage } from './fixtures/field-wiring/server.tsx'

interface OpenOptions {
  javaScriptEnabled?: boolean
  /** Aborts every script the page asks for, as a failed load would, so the page stays as the server wrote it. */
  blockScripts?: boolean
  path?: string
}

// axe never returns on a page whose context has JavaScript off, so the
// checks that run a script in the page read the server's HTML with the page's
// own scripts blocked instead.
async function open(t: TestContext, { javaScriptEnabled = true, blockScripts = false, path = '/' }: OpenOptions = {}) {
  let fixture = await createFieldWiringPage()
  t.after(() => void fixture.close())

  let server = await createTestServer(fixture.fetch)
  // The runner closes its own page and server in the order cleanups were
  // added, so a context a test opens beside them closes first.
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
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  if (blockScripts) {
    await page.route('**/assets/**', (route) =>
      new URL(route.request().url()).pathname.endsWith('.css') ? route.continue() : route.abort(),
    )
  }
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto(path)
  if (javaScriptEnabled && !blockScripts) await page.locator('html[data-ready]').waitFor({ state: 'attached' })
  return { page, errors }
}

/** Lists duplicate ids and for, aria-describedby or aria-labelledby ids that name nothing. */
function checkReferences(page: Page) {
  return page.evaluate(() => {
    let problems: string[] = []
    let ids = [...document.querySelectorAll('[id]')].map((element) => element.id)
    for (let id of ids.filter((id, index) => ids.indexOf(id) !== index)) problems.push(`duplicate id ${id}`)
    for (let element of document.querySelectorAll('[for], [aria-describedby], [aria-labelledby]')) {
      for (let name of ['for', 'aria-describedby', 'aria-labelledby']) {
        for (let id of (element.getAttribute(name) ?? '').split(/\s+/).filter(Boolean)) {
          if (!document.getElementById(id)) problems.push(`${name}="${id}" names nothing`)
        }
      }
    }
    return problems
  })
}

async function assertServerFields(page: Page) {
  let form = page.locator('[data-form="server"]')
  let customer = form.getByRole('textbox', { name: 'Customer' })
  await expect(customer).toHaveAccessibleDescription('As it appears on invoices. Enter the customer.')
  assert.equal(await customer.getAttribute('aria-invalid'), 'true')

  let amount = form.getByRole('textbox', { name: 'Amount' })
  await expect(amount).toHaveAccessibleDescription('In francs. Before tax.')
  assert.equal(await amount.getAttribute('aria-invalid'), null)

  let reference = form.getByRole('textbox', { name: 'Reference' })
  assert.equal(await reference.getAttribute('id'), 'reference-number')
  await expect(reference).toHaveAccessibleDescription('We keep it for ten years. Printed on the invoice.')
}

async function assertPlainForm(page: Page) {
  let iban = page.locator('[data-form="plain"]').getByRole('textbox', { name: 'IBAN' })
  await expect(iban).toHaveAccessibleDescription('Two letters, then digits. Check the IBAN.')
  await iban.fill('CH93 0076 2011 6238 5295 7')
  await page.getByRole('button', { name: 'Send IBAN' }).click()
  await expect(page.getByRole('heading', { name: 'Sent' })).toBeVisible()
  assert.equal(
    await page
      .locator('li')
      .allTextContents()
      .then((items) => items.join('\n')),
    'iban=CH93 0076 2011 6238 5295 7',
  )
}

describe('field wiring', () => {
  it('names and describes each field in the server HTML, without JavaScript', async (t) => {
    let { page } = await open(t, { javaScriptEnabled: false })

    await assertServerFields(page)
    let email = page.locator('[data-island="email"]').getByRole('textbox', { name: 'Billing email' })
    // The description a component of its own renders links once the browser inserts it.
    await expect(email).toHaveAccessibleDescription('We send invoices here.')
  })

  it('writes server HTML whose ids are unique and whose links all resolve, with no axe violations', async (t) => {
    let { page } = await open(t, { blockScripts: true, path: '/?error=1' })
    await expect(page.locator('html')).not.toHaveAttribute('data-ready', /.*/)

    await assertServerFields(page)
    let email = page.locator('[data-island="email"]').getByRole('textbox', { name: 'Billing email' })
    await expect(email).toHaveAccessibleDescription(
      'We send invoices here. Enter an email address like name@example.com.',
    )
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    assert.deepEqual(await checkReferences(page), [])
    assert.deepEqual(await findAccessibilityViolations(page), [])
  })

  it('links a plain form with explicit for and id without a Context or JavaScript, and posts it', async (t) => {
    let { page } = await open(t, { javaScriptEnabled: false })
    await assertPlainForm(page)
  })

  it('keeps the server fields linked once the page hydrates, and posts the plain form', async (t) => {
    let { page, errors } = await open(t)
    await assertServerFields(page)
    assert.deepEqual(await checkReferences(page), [])
    await assertPlainForm(page)
    assert.deepEqual(errors, [])
  })

  it('links the error a server rendered, and keeps it linked after hydration until it clears', async (t) => {
    let { page, errors } = await open(t, { path: '/?error=1' })
    let island = page.locator('[data-island="email"]')
    let email = island.getByRole('textbox', { name: 'Billing email' })

    await expect(email).toHaveAccessibleDescription(
      'We send invoices here. Only one address. Enter an email address like name@example.com.',
    )
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    assert.deepEqual(await checkReferences(page), [])

    await island.getByRole('button', { name: 'Clear' }).click()
    await expect(island.getByRole('alert')).toHaveCount(0)
    await expect(email).toHaveAccessibleDescription('We send invoices here. Only one address.')
    await expect(email).not.toHaveAttribute('aria-invalid', /.*/)
    assert.deepEqual(await checkReferences(page), [])
    assert.deepEqual(errors, [])
  })

  it('links an error that shows in the browser from the keyboard, and lets it go once the value is fixed', async (t) => {
    let { page, errors } = await open(t)
    let island = page.locator('[data-island="email"]')
    let email = island.getByRole('textbox', { name: 'Billing email' })
    await expect(email).toHaveAccessibleDescription('We send invoices here. Only one address.')

    await email.fill('ada')
    await email.press('Tab')
    await page.keyboard.press('Enter')
    await expect(island.getByRole('alert')).toHaveText('Enter an email address like name@example.com.')
    await expect(email).toHaveAccessibleDescription(
      'We send invoices here. Only one address. Enter an email address like name@example.com.',
    )
    await expect(email).toHaveAttribute('aria-invalid', 'true')
    assert.deepEqual(await findAccessibilityViolations(page), [])

    await email.fill('ada@example.com')
    await island.getByRole('button', { name: 'Check' }).click()
    await expect(island.getByRole('alert')).toHaveCount(0)
    await expect(email).toHaveAccessibleDescription('We send invoices here. Only one address.')
    await expect(email).not.toHaveAttribute('aria-invalid', /.*/)
    assert.deepEqual(await checkReferences(page), [])
    assert.deepEqual(errors, [])
  })
})
