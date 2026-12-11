import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createImageStatusPage } from './fixtures/image-status/server.tsx'
import { createHold } from './held-entry.ts'
import type { Hold } from './held-entry.ts'
import { phase } from './phases.ts'
import { serveExamples } from './serve-examples.ts'

// The page shows two avatars built from plain elements and imageStatus():
// Ada's photo loads and Grace's fails, until a button gives Grace a photo that
// loads. Another button removes Ada's photo. CSS alone hides a fallback once
// its image loads, and an image once it fails.

interface OpenOptions {
  javaScript?: boolean
  // Holds the page's requests that match, until its release().
  hold?: { hold: Hold; pattern: string }
}

async function open(t: TestContext, { javaScript = true, hold }: OpenOptions = {}) {
  let served = await serveExamples(t, 'image status', createImageStatusPage)
  // A page without JavaScript never answers the watchdog's checks.
  let page = javaScript
    ? served.page
    : await served.newPage('no JavaScript', { javaScriptEnabled: false }, { watchdog: false })

  let errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    // The failing photo's 404 is the browser's own report.
    if (message.type() === 'error' && !/404|Not Found/i.test(message.text())) errors.push(message.text())
  })
  if (hold) await hold.hold.attach(page, hold.pattern)
  // A held request also holds the load event, and a held entry module DOMContentLoaded, so such a page is read
  // once it commits and its photos are in the page.
  await page.goto('/', { waitUntil: hold ? 'commit' : 'load' })
  await page.getByTestId('grace').locator('img').waitFor({ state: 'attached' })
  phase(t, 'open: navigated')
  return { page, errors }
}

type Page = Awaited<ReturnType<typeof open>>['page']

const hydrated = (page: Page) => page.locator('html[data-hydrated]').waitFor({ state: 'attached' })
const box = (page: Page, name: 'ada' | 'grace') => page.getByTestId(name)
const status = (page: Page, name: 'ada' | 'grace') => box(page, name).getAttribute('data-image-status')

/** Waits until the box shows the status, with the last one seen in the failure. */
async function expectStatus(page: Page, name: 'ada' | 'grace', expected: string | null) {
  await page
    .waitForFunction(
      ([name, expected]) =>
        document.querySelector(`[data-testid="${name}"]`)?.getAttribute('data-image-status') === expected,
      [name, expected] as const,
      { timeout: 5000 },
    )
    .catch(async () => assert.equal(await status(page, name), expected, `${name}'s status`))
}

const imagesSettled = (page: Page) =>
  page.waitForFunction(() => [...document.images].every((image) => image.complete), undefined, { timeout: 5000 })

describe('imageStatus', () => {
  it('renders each image with its alt text and its fallback before any script, with no status', async (t) => {
    let { page } = await open(t, { javaScript: false })
    await imagesSettled(page)

    let html = await page.locator('main').innerHTML()
    assert.equal(html.includes('data-image-status'), false, 'the server writes no status')
    assert.equal(await page.getByRole('img', { name: 'Ada Lovelace' }).count(), 1)
    assert.equal(await page.getByRole('img', { name: 'Grace Hopper' }).count(), 1)
    assert.equal(await box(page, 'ada').locator('[data-fallback]').innerText(), 'AL')
    assert.equal(await box(page, 'grace').locator('[data-fallback]').innerText(), 'GH')
    assert.equal(
      await page.getByRole('img', { name: 'Ada Lovelace' }).evaluate((image: HTMLImageElement) => image.naturalWidth),
      1,
      'the browser loads the photo itself',
    )
  })

  it('reads photos that loaded or failed before hydration, and keeps the page accessible meanwhile', async (t) => {
    let hold = createHold(t, { record: (step) => phase(t, step) })
    let { page, errors } = await open(t, { hold: { hold, pattern: '**/entry.ts*' } })
    await imagesSettled(page)
    assert.equal(await page.locator('[data-image-status]').count(), 0, 'nothing runs before hydration')
    assert.deepEqual(await findAccessibilityViolations(page), [])

    hold.release()
    await hydrated(page)
    await expectStatus(page, 'ada', 'loaded')
    await expectStatus(page, 'grace', 'error')
    assert.equal(await box(page, 'ada').locator('[data-fallback]').isVisible(), false, "Ada's photo hides AL")
    assert.equal(await page.getByRole('img', { name: 'Grace Hopper' }).isVisible(), false, 'the broken photo hides')
    assert.equal(await box(page, 'grace').locator('[data-fallback]').isVisible(), true, 'GH shows')
    assert.deepEqual(errors, [])
  })

  it('follows a load, a new photo after a failure and a removed photo once it runs', async (t) => {
    let hold = createHold(t, { record: (step) => phase(t, step) })
    let { page, errors } = await open(t, { hold: { hold, pattern: '**/images/ada.png' } })
    await hydrated(page)

    await expectStatus(page, 'ada', 'loading')
    assert.equal(await box(page, 'ada').locator('[data-fallback]').isVisible(), true, 'AL shows while it loads')
    hold.release()
    await expectStatus(page, 'ada', 'loaded')
    assert.equal(await box(page, 'ada').locator('[data-fallback]').isVisible(), false)
    assert.equal(await page.getByRole('img', { name: 'Ada Lovelace' }).isVisible(), true)

    await expectStatus(page, 'grace', 'error')
    await page.getByRole('button', { name: "Use Grace's new photo" }).click()
    await expectStatus(page, 'grace', 'loaded')
    assert.equal(await page.getByRole('img', { name: 'Grace Hopper' }).isVisible(), true)
    assert.equal(await box(page, 'grace').locator('[data-fallback]').isVisible(), false)

    await page.getByRole('button', { name: "Remove Ada's photo" }).click()
    await expectStatus(page, 'ada', null)
    assert.equal(await box(page, 'ada').locator('[data-fallback]').isVisible(), true, 'AL shows again')

    assert.deepEqual(await findAccessibilityViolations(page), [])
    assert.deepEqual(errors, [])
  })
})
