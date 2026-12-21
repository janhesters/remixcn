import * as assert from 'remix/assert'
import { describe } from 'remix/test'
import type { TestContext } from 'remix/test'

import { findAccessibilityViolations } from './accessibility.ts'
import { createPopupExamples } from './fixtures/popup/server.tsx'
import { createHold } from './held-entry.ts'
import { phase, probe } from './phases.ts'
import { serveExamples } from './serve-examples.ts'

// Each test records its phases, so one that fails or never finishes says where it was (#655).
const it = probe('popup')

async function open(t: TestContext) {
  let { page, newPage } = await serveExamples(t, 'popup', createPopupExamples)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  return { page, newPage }
}

type Page = Awaited<ReturnType<typeof open>>['page']

const basic = '[data-surface="basic"]'
const modal = '[data-surface="modal"]'
const nestedParent = '[data-surface="nested-parent"]'
const nestedChild = '[data-surface="nested-child"]'

function isOpen(page: Page, selector: string) {
  return page.locator(selector).evaluate((element) => element.matches(':popover-open'))
}

function waitOpen(page: Page, selector: string, open = true) {
  return page.waitForFunction(
    ([selector, open]) => document.querySelector(selector as string)?.matches(':popover-open') === open,
    [selector, open] as const,
  )
}

function focused(page: Page) {
  return page.evaluate(() => {
    let active = document.activeElement
    return active ? `${active.tagName.toLowerCase()} ${active.textContent?.trim() ?? ''}`.trim() : 'nothing'
  })
}

/** Waits for focus to arrive where `expected` describes it, as focused() does, and fails with where it is after 5 seconds. */
async function focusArrives(page: Page, expected: string) {
  try {
    await page.waitForFunction(
      (expected) => {
        let active = document.activeElement
        let now = active ? `${active.tagName.toLowerCase()} ${active.textContent?.trim() ?? ''}`.trim() : 'nothing'
        return now === expected
      },
      expected,
      { timeout: 5000 },
    )
  } catch {
    assert.equal(await focused(page), expected)
  }
}

/** Waits for focus to arrive on the element `selector` names, and fails with where it is after 5 seconds. */
async function focusOn(page: Page, selector: string) {
  try {
    await page.waitForFunction((selector) => document.activeElement?.matches(selector) === true, selector, {
      timeout: 5000,
    })
  } catch {
    assert.fail(`focus never reached ${selector}: it is on ${await focused(page)}`)
  }
}

describe('popup', () => {
  it("wire a button trigger and its surface natively in the server's HTML, without JavaScript", async (t) => {
    let { newPage } = await open(t)
    // A page without JavaScript never answers the watchdog's checks.
    let page = await newPage('static', { javaScriptEnabled: false }, { watchdog: false })
    await page.goto('/')
    phase(t, 'static page loaded')

    let trigger = page.getByRole('button', { name: 'Reminders', exact: true })
    assert.equal(await trigger.getAttribute('popovertarget'), 'reminder-popup')
    assert.equal(await trigger.getAttribute('aria-controls'), 'reminder-popup')
    assert.equal(await trigger.getAttribute('aria-expanded'), null)
    assert.equal(await page.locator(basic).getAttribute('id'), 'reminder-popup')
    assert.equal(await page.locator(basic).getAttribute('popover'), 'auto')

    await trigger.click()
    assert.equal(await isOpen(page, basic), true)
    await page.keyboard.press('Escape')
    assert.equal(await isOpen(page, basic), false)

    await trigger.click()
    await page.locator(basic).getByRole('button', { name: 'Close' }).click()
    assert.equal(await isOpen(page, basic), false)

    await trigger.click()
    await page.locator('h1').click()
    assert.equal(await isOpen(page, basic), false)
  })

  it('keep a popup the browser opened before late hydration open beside its trigger, with its field and focus', async (t) => {
    let hold = createHold(t, { record: (step) => phase(t, step) })
    let { page } = await open(t)
    await hold.attach(page, (url) => /\.(ts|tsx|js)$/.test(url.pathname))
    await page.goto('/', { waitUntil: 'commit' })

    let trigger = page.getByRole('button', { name: 'Reminders', exact: true })
    await trigger.click()
    assert.equal(await isOpen(page, basic), true)
    let field = page.locator(basic).getByRole('textbox', { name: 'Days after due' })
    await field.fill('14')
    let node = await field.evaluateHandle((element) => element)
    phase(t, 'opened natively and edited before the script')

    hold.release()
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await page.locator(`${basic}[data-open][data-side]`).waitFor({ state: 'attached' })
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))

    assert.equal(await isOpen(page, basic), true)
    assert.equal(await page.locator(basic).getAttribute('popover'), 'manual')
    assert.equal(await trigger.getAttribute('popovertarget'), null)
    assert.equal(await trigger.getAttribute('aria-expanded'), 'true')
    assert.equal(
      await node.evaluate((element) => element === document.activeElement && element.isConnected),
      true,
      `focus is on ${await focused(page)}`,
    )
    assert.equal(await node.evaluate((element: HTMLInputElement) => element.value), '14')
    // Beside its trigger now, not in the middle of the window.
    let triggerBox = (await trigger.boundingBox())!
    let surfaceBox = (await page.locator(basic).boundingBox())!
    assert.ok(
      Math.abs(surfaceBox.y - (triggerBox.y + triggerBox.height)) <= 1,
      JSON.stringify({ triggerBox, surfaceBox }),
    )

    await page.keyboard.press('Escape')
    await waitOpen(page, basic, false)
    assert.equal(await trigger.evaluate((element) => element === document.activeElement), true)
  })

  it('move an untouched surface into the body once it runs, and keep its Tab order, focus return and axe-core checks', async (t) => {
    let { page } = await open(t)
    await page.goto('/')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await page.waitForFunction((selector) => document.querySelector(selector)?.parentElement === document.body, basic)

    let trigger = page.getByRole('button', { name: 'Reminders', exact: true })
    assert.equal(await trigger.getAttribute('aria-expanded'), 'false')
    await trigger.click()
    await waitOpen(page, basic)
    await focusArrives(page, 'input')
    assert.deepEqual(await findAccessibilityViolations(page), [])

    // Tab moves on from the surface's last control to the page after its trigger, which closes it.
    await page.keyboard.press('Tab')
    assert.equal(await focused(page), 'button Close')
    await page.keyboard.press('Tab')
    await waitOpen(page, basic, false)
    assert.equal(await focused(page), 'button Modal reminders')

    await page.keyboard.press('Shift+Tab')
    await page.keyboard.press('Enter')
    await waitOpen(page, basic)
    await page.locator(basic).getByRole('button', { name: 'Close' }).click()
    await waitOpen(page, basic, false)
    assert.equal(await trigger.evaluate((element) => element === document.activeElement), true)
  })

  it('keep a parent open while pointer and keyboard focus move into its child in a body portal, and close both once focus leaves', async (t) => {
    let { page } = await open(t)
    await page.goto('/nested')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })
    await page.waitForFunction(
      (selector) => document.querySelector(selector)?.parentElement === document.body,
      nestedChild,
    )

    let parentTrigger = page.getByRole('button', { name: 'Reminder settings' })
    let childTrigger = page.getByRole('button', { name: 'Channel' })
    let days = `${nestedParent} input[name="days"]`
    let email = `${nestedChild} input[name="email"]`
    await parentTrigger.click()
    await waitOpen(page, nestedParent)
    await focusOn(page, days)
    await childTrigger.click()
    await waitOpen(page, nestedChild)
    await focusOn(page, email)
    assert.equal(
      await page
        .locator(nestedChild)
        .evaluate((child, parent) => !document.querySelector(parent)!.contains(child), nestedParent),
      true,
    )
    phase(t, 'opened the child with the pointer')
    assert.equal(await isOpen(page, nestedParent), true)

    await page.keyboard.press('Tab')
    await focusArrives(page, 'button Done')
    await page.locator(email).click()
    await focusOn(page, email)
    await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 50)))
    assert.equal(await isOpen(page, nestedParent), true)
    assert.equal(await isOpen(page, nestedChild), true)
    assert.deepEqual(await findAccessibilityViolations(page), [])

    await page.keyboard.press('Escape')
    await waitOpen(page, nestedChild, false)
    await focusArrives(page, 'button Channel')
    assert.equal(await isOpen(page, nestedParent), true)

    await page.keyboard.press('Enter')
    await waitOpen(page, nestedChild)
    await focusOn(page, email)
    phase(t, 'opened the child from the keyboard')
    assert.equal(await isOpen(page, nestedParent), true)

    // Tab moves as if the child's surface sat at its trigger, inside the parent's.
    await page.keyboard.press('Shift+Tab')
    await focusArrives(page, 'button Channel')
    await page.keyboard.press('Tab')
    await focusOn(page, email)
    assert.equal(await isOpen(page, nestedParent), true)
    assert.equal(await isOpen(page, nestedChild), true)

    // Tab past the child's last control leaves the whole branch for the page after the parent, which closes both.
    await page.keyboard.press('Tab')
    await focusArrives(page, 'button Done')
    await page.keyboard.press('Tab')
    await focusArrives(page, 'button After the popups')
    await waitOpen(page, nestedChild, false)
    await waitOpen(page, nestedParent, false)
  })

  it('keep the page waiting behind a modal popup until it closes', async (t) => {
    let { page } = await open(t)
    await page.goto('/')
    await page.locator('html[data-ready]').waitFor({ state: 'attached' })

    let trigger = page.getByRole('button', { name: 'Modal reminders' })
    await trigger.click()
    await waitOpen(page, modal)
    let after = page.getByRole('button', { name: 'After the popups' })
    assert.equal(await after.evaluate((element) => element.closest('[inert]') !== null), true)
    assert.deepEqual(await findAccessibilityViolations(page), [])

    // Tab and Shift+Tab wrap inside the modal popup, past its Close button and back from its first field.
    await focusArrives(page, 'input')
    await page.keyboard.press('Shift+Tab')
    assert.equal(await focused(page), 'button Close')
    await page.keyboard.press('Tab')
    assert.equal(await focused(page), 'input')
    await page.keyboard.press('Tab')
    assert.equal(await focused(page), 'button Close')
    await page.keyboard.press('Tab')
    assert.equal(await focused(page), 'input')
    assert.equal(await isOpen(page, modal), true)

    await page.keyboard.press('Escape')
    await waitOpen(page, modal, false)
    assert.equal(await after.evaluate((element) => element.closest('[inert]') !== null), false)
    assert.equal(await trigger.evaluate((element) => element === document.activeElement), true)
  })
})
