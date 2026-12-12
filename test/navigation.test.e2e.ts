import * as assert from 'remix/assert'
import { createTestServer } from 'remix/node-fetch-server/test'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'
import type { BrowserContext, Page, Route } from 'playwright'

import { findAccessibilityViolations } from './accessibility.ts'
import { createNavigationPage } from './fixtures/navigation/server.tsx'

async function open(t: TestContext, { javaScriptEnabled = true } = {}) {
  let fixture = await createNavigationPage()
  t.after(() => void fixture.close())

  let server = await createTestServer(fixture.fetch)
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
  return { page, errors }
}

/**
 * Holds every request with this method to `path` until the test lets it go
 * or fails it, so the navigation it starts stays pending meanwhile. Requests
 * go in the order they arrive.
 */
async function holdRequests(page: Page, path: string, method = 'POST') {
  let held: Route[] = []
  await page.route(`**${path}`, (route) => {
    if (route.request().method() !== method) return route.continue()
    held.push(route)
  })

  async function next() {
    let deadline = Date.now() + 5_000
    while (held.length === 0) {
      if (Date.now() > deadline) throw new Error(`No ${method} to ${path} arrived`)
      await new Promise((done) => setTimeout(done, 20))
    }
    return held.shift()!
  }

  return {
    /** Sends the oldest held request on to the server. */
    release: async () => (await next()).continue(),
    /** Fails the oldest held request as a lost connection does. */
    fail: async () => (await next()).abort('connectionreset'),
    /** Waits for a request to arrive, and keeps holding it. */
    arrived: async () => {
      let route = await next()
      held.unshift(route)
    },
  }
}

interface Marks {
  pending: string | null
  busy: string | null
}

const idle: Marks = { pending: null, busy: null }
const running: Marks = { pending: '', busy: 'true' }

async function marks(page: Page, selector: string): Promise<Marks> {
  return page.locator(selector).evaluate((element) => ({
    pending: element.getAttribute('data-pending'),
    busy: element.getAttribute('aria-busy'),
  }))
}

async function waitForMarks(page: Page, selector: string, expected: Marks, message: string) {
  try {
    await page.waitForFunction(
      ([selector, expected]) => {
        let element = document.querySelector(selector)
        return (
          element?.getAttribute('data-pending') === expected.pending &&
          element?.getAttribute('aria-busy') === expected.busy
        )
      },
      [selector, expected] as const,
      { timeout: 5_000 },
    )
  } catch {
    assert.deepEqual(await marks(page, selector), expected, message)
  }
}

const save = '#invoice-form button[value="save"]'
const archive = '#invoice-form button[value="archive"]'
const invoiceForm = '#invoice-form'
const reminderForm = '#reminder-form'
const remindAll = '#reminder-form button[name="everyone"]'
const invoiceLink = '#reminder-form a'

function status(page: Page) {
  return page.getByRole('status').textContent()
}

describe('pending', () => {
  it('marks the submit button while its post is pending, and only that button, until the page renders', async (t) => {
    let { page, errors } = await open(t)
    let posts = await holdRequests(page, '/invoices')

    await page.locator(save).click()
    await posts.arrived()
    await waitForMarks(page, save, running, 'Save is pending while its post is held')
    assert.deepEqual(await marks(page, archive), idle, 'the other button of the form stays idle')
    assert.deepEqual(await marks(page, invoiceForm), idle, 'the form stays idle')
    assert.deepEqual(await marks(page, reminderForm), idle, 'the other form stays idle')
    assert.deepEqual(await findAccessibilityViolations(page), [])

    await posts.release()
    await page.getByRole('status').getByText('Saved the invoice for Globex AG.').waitFor()
    await waitForMarks(page, save, idle, 'Save is idle once the page rendered')
    assert.deepEqual(await findAccessibilityViolations(page), [])
    assert.deepEqual(errors, [])
  })

  it('ends the marks when the post fails', async (t) => {
    let { page } = await open(t)
    let posts = await holdRequests(page, '/invoices')

    await page.locator(save).click()
    await posts.arrived()
    await waitForMarks(page, save, running, 'Save is pending while its post is held')

    await posts.fail()
    await waitForMarks(page, save, idle, 'Save is idle once its post failed')
    assert.equal(await status(page), '', 'the failed post rendered nothing')
  })

  it('moves the marks to the newest submission, and keeps them on a repeated one until it renders', async (t) => {
    let { page } = await open(t)
    let posts = await holdRequests(page, '/invoices')

    await page.locator(save).click()
    await posts.arrived()
    await waitForMarks(page, save, running, 'Save is pending')

    await page.locator(archive).click()
    await waitForMarks(page, archive, running, 'Archive is pending')
    await waitForMarks(page, save, idle, 'Archive replaced Save’s navigation')

    await page.locator(archive).click()
    await waitForMarks(page, archive, running, 'Archive stays pending for its repeated post')
    await posts.release()
    await posts.release()
    await waitForMarks(page, archive, running, 'the replaced posts end no marks of the newest one')

    await posts.release()
    await page.getByRole('status').getByText('Archived the invoice for Globex AG.').waitFor()
    await waitForMarks(page, archive, idle, 'Archive is idle once its newest post rendered')
    assert.deepEqual(await marks(page, save), idle)
  })

  it('marks a form for each submission of its own', async (t) => {
    let { page } = await open(t)
    let posts = await holdRequests(page, '/reminders')

    await page.getByRole('button', { name: 'Send reminder' }).click()
    await posts.arrived()
    await waitForMarks(page, reminderForm, running, 'the form is pending')
    assert.deepEqual(await marks(page, remindAll), idle, 'its disabled button stays idle')
    assert.equal(await page.locator(remindAll).isDisabled(), true)

    await posts.release()
    await page.getByRole('status').getByText('Sent a reminder for INV-1001.').waitFor()
    await waitForMarks(page, reminderForm, idle, 'the form is idle once the page rendered')
  })

  it('leaves a form idle while a link inside it navigates, and ends its marks when the link replaces its post', async (t) => {
    let { page, errors } = await open(t)
    let visits = await holdRequests(page, '/invoices/INV-1001', 'GET')
    let posts = await holdRequests(page, '/reminders')

    await page.locator(invoiceLink).press('Enter')
    await visits.arrived()
    assert.deepEqual(await marks(page, reminderForm), idle, 'the link’s navigation marks no idle form')
    await visits.release()
    await page.getByRole('status').getByText('Viewing INV-1001.').waitFor()
    assert.deepEqual(await marks(page, reminderForm), idle)

    await page.getByRole('button', { name: 'Send reminder' }).click()
    await posts.arrived()
    await waitForMarks(page, reminderForm, running, 'the form is pending')
    await page.locator(invoiceLink).press('Enter')
    await visits.arrived()
    await waitForMarks(page, reminderForm, idle, 'the link replaced the post, so the form is idle')

    await visits.release()
    await page.getByRole('status').getByText('Viewing INV-1001.').waitFor()
    assert.deepEqual(await marks(page, reminderForm), idle, 'the link’s page brings no marks')
    assert.deepEqual(errors, [])
  })

  it('posts natively and keeps a disabled submit button disabled without JavaScript', async (t) => {
    let { page } = await open(t, { javaScriptEnabled: false })

    for (let selector of [save, archive, invoiceForm, reminderForm, remindAll]) {
      assert.deepEqual(await marks(page, selector), idle, `${selector} has no marks in the server's HTML`)
    }
    assert.equal(await page.locator(remindAll).isDisabled(), true)
    await page.locator(remindAll).click({ force: true })
    assert.equal(new URL(page.url()).pathname, '/', 'the disabled button sent nothing')

    await page.getByRole('button', { name: 'Send reminder' }).click()
    await page.getByRole('status').getByText('Sent a reminder for INV-1001.').waitFor()
    assert.equal(new URL(page.url()).pathname, '/reminders')

    await page.goto('/')
    await page.locator(save).click()
    await page.getByRole('status').getByText('Saved the invoice for Globex AG.').waitFor()
    assert.equal(new URL(page.url()).pathname, '/invoices')
  })
})
